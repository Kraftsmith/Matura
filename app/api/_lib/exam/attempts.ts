import type { AiReview, AttemptPatch, AttemptState, WritingCheck, WritingPoints } from '../../../src/exam/types.js';
import { toAiReview } from '../ai/store.js';
import { db } from '../http.js';
import { EXAM_MINUTES, type ExamPaper } from './paper.js';

/** Answers typed without a connection before the end still arrive this long after it (contract D9). */
export const LATE_HOURS = 24;
/** The clock stands until the recording plays again. A week is no rule of the exam, only a bound for what the browser may send. */
export const MAX_PAUSE_SECONDS = 7 * 24 * 60 * 60;
export const MAX_ANSWER = 200;
export const MAX_TEXT = 10_000;
/** Lines of the recording, both plays; far above any paper. */
const MAX_HEARD = 2000;

export interface Attempt {
  id: string;
  userId: string;
  paperId: string;
  startedAt: Date;
  endsAt: Date;
  now: Date;
  submittedAt: Date | null;
  /** The clock handed it in when a new attempt began; the result has not been opened. */
  closedByClock: boolean;
  abortedAt: Date | null;
  answers: Record<string, string>;
  text: string;
  topicIndex: 0 | 1 | undefined;
  heard: number;
  place: number;
  paused: number;
  credited: string[];
  check: WritingCheck | null;
  ai: AiReview | null;
  teacherPoints: WritingPoints | null;
  teacherComment: string;
  /** Open answers the teacher has ruled on. */
  teacherCredits: Record<string, boolean>;
}

type Row = Record<string, unknown>;

export const toAttempt = (r: Row): Attempt => ({
  id: r.id as string,
  userId: r.user_id as string,
  paperId: r.paper_id as string,
  startedAt: new Date(r.started_at as string),
  endsAt: new Date(r.ends_at as string),
  now: new Date(r.now as string),
  submittedAt: r.submitted_at ? new Date(r.submitted_at as string) : null,
  closedByClock: r.closed_by_clock === true,
  abortedAt: r.aborted_at ? new Date(r.aborted_at as string) : null,
  answers: r.answers as Record<string, string>,
  text: r.body as string,
  topicIndex: (r.topic_index ?? undefined) as 0 | 1 | undefined,
  heard: r.heard as number,
  place: r.place as number,
  paused: r.paused_seconds as number,
  credited: r.credited as string[],
  check: (r.self_check ?? null) as WritingCheck | null,
  ai: toAiReview(r.ai, new Date(r.now as string)),
  teacherPoints: (r.teacher_points ?? null) as WritingPoints | null,
  teacherComment: r.teacher_comment as string,
  teacherCredits: r.teacher_credits as Record<string, boolean>,
});

export const stateOf = (a: Attempt): AttemptState => (a.abortedAt ? 'aborted' : a.submittedAt || a.now >= a.endsAt ? 'done' : 'open');

/** The answers counted beyond the key: the learner's own, then the teacher's word on them. */
export const effectiveCredits = (a: Attempt): string[] => [...new Set([...a.credited, ...Object.keys(a.teacherCredits)])].filter((id) => a.teacherCredits[id] ?? true);

export const loadAttempt = async (id: string): Promise<Attempt | null> => {
  const [row] = await db()`
    select *, started_at + make_interval(mins => minutes, secs => paused_seconds) as ends_at, now() as now,
      (select to_jsonb(w) from writing_ai w where w.attempt_id = exam_attempts.id) as ai
    from exam_attempts where id = ${id}`;
  return row ? toAttempt(row) : null;
};

export const attemptsOf = async (userId: string): Promise<Attempt[]> => {
  const rows = await db()`
    select *, started_at + make_interval(mins => minutes, secs => paused_seconds) as ends_at, now() as now,
      (select to_jsonb(w) from writing_ai w where w.attempt_id = exam_attempts.id) as ai
    from exam_attempts where user_id = ${userId} order by started_at, id`;
  return rows.map(toAttempt);
};

/** Hands in the attempts whose time has run out. Once `opened` the result is seen and the answers cannot change; until then late ones are taken. */
export const closeExpired = async (userId: string, paperId: string, opened: boolean, lateHours = 0): Promise<void> => {
  await db()`
    update exam_attempts set submitted_at = started_at + make_interval(mins => minutes, secs => paused_seconds), closed_by_clock = ${!opened}::boolean
    where user_id = ${userId} and paper_id = ${paperId} and (submitted_at is null or closed_by_clock) and aborted_at is null
      and started_at + make_interval(mins => minutes, secs => paused_seconds, hours => ${lateHours}::int) <= now()`;
};

/** A second click or a second device gets the attempt already running: one open attempt for a paper. */
export const startAttempt = async (userId: string, paper: ExamPaper): Promise<Attempt> => {
  const sql = db();
  // The running attempt may be handed in between the statements; then the next round inserts a new one.
  for (let round = 0; round < 3; round++) {
    await closeExpired(userId, paper.id, false);
    const [added] = await sql`
      insert into exam_attempts (user_id, paper_id, minutes) values (${userId}, ${paper.id}, ${EXAM_MINUTES[paper.level]})
      on conflict (user_id, paper_id) where submitted_at is null and aborted_at is null do nothing returning id`;
    const [row] = added
      ? [added]
      : await sql`select id from exam_attempts where user_id = ${userId} and paper_id = ${paper.id} and submitted_at is null and aborted_at is null`;
    const attempt = row && (await loadAttempt(row.id as string));
    if (attempt && stateOf(attempt) === 'open') return attempt;
  }
  throw new Error('exam-start: no open attempt after three rounds');
};

/** Only what changed travels: two open pages do not wipe out each other's answers, and a repeated request does no harm. */
export const parsePatch = (v: unknown, paper: ExamPaper): AttemptPatch | null => {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
  const { answers = {}, text, topicIndex, heard, place, paused } = v as Record<string, unknown>;
  if (!answers || typeof answers !== 'object' || Array.isArray(answers)) return null;
  const ids = new Set(paper.tasks.flatMap((t) => t.items.map((i) => i.id)));
  if (Object.entries(answers).some(([id, a]) => !ids.has(id) || typeof a !== 'string' || a.length > MAX_ANSWER)) return null;
  if (text !== undefined && (typeof text !== 'string' || text.length > MAX_TEXT)) return null;
  if (topicIndex !== undefined && topicIndex !== 0 && topicIndex !== 1) return null;
  const count = (x: unknown, max: number) => x === undefined || (typeof x === 'number' && Number.isInteger(x) && x >= 0 && x <= max);
  if (!count(heard, MAX_HEARD) || !count(place, 3) || !count(paused, MAX_PAUSE_SECONDS)) return null;
  return { answers: answers as Record<string, string>, text, topicIndex, heard, place, paused } as AttemptPatch;
};

/** False when the work is already handed in, broken off or too late. The end of an attempt the clock has closed does not move any more. */
export const saveAttempt = async (id: string, p: AttemptPatch, submit = false): Promise<boolean> => {
  const paused = p.paused ?? 0;
  const rows = await db()`
    update exam_attempts set
      answers = answers || ${JSON.stringify(p.answers ?? {})}::jsonb,
      body = coalesce(${p.text ?? null}::text, body),
      topic_index = coalesce(${p.topicIndex ?? null}::smallint, topic_index),
      heard = greatest(heard, ${p.heard ?? 0}::int),
      place = coalesce(${p.place ?? null}::smallint, place),
      paused_seconds = case when closed_by_clock then paused_seconds else greatest(paused_seconds, ${paused}::int) end,
      submitted_at = case when ${submit}::boolean
        then least(now(), started_at + make_interval(mins => minutes, secs => case when closed_by_clock then paused_seconds else greatest(paused_seconds, ${paused}::int) end)) else submitted_at end,
      closed_by_clock = closed_by_clock and not ${submit}::boolean
    where id = ${id} and (submitted_at is null or closed_by_clock) and aborted_at is null
      and now() <= started_at + make_interval(mins => minutes, secs => case when closed_by_clock then paused_seconds else greatest(paused_seconds, ${paused}::int) end, hours => ${LATE_HOURS}::int)
    returning id`;
  return rows.length > 0;
};

export const abortAttempt = async (id: string): Promise<boolean> => {
  const rows = await db()`
    update exam_attempts set aborted_at = now()
    where id = ${id} and submitted_at is null and aborted_at is null
      and now() < started_at + make_interval(mins => minutes, secs => paused_seconds)
    returning id`;
  return rows.length > 0;
};

export const saveCheck = async (id: string, check: WritingCheck): Promise<void> => {
  await db()`update exam_attempts set self_check = ${JSON.stringify(check)}::jsonb where id = ${id}`;
};

export const saveCredit = async (id: string, item: string, on: boolean): Promise<void> => {
  await db()`
    update exam_attempts set credited = (credited - ${item}::text) || (case when ${on}::boolean then ${JSON.stringify([item])}::jsonb else '[]'::jsonb end)
    where id = ${id}`;
};

export const saveTeacherCredit = async (id: string, teacherId: string, item: string, on: boolean): Promise<void> => {
  await db()`update exam_attempts set teacher_credits = teacher_credits || ${JSON.stringify({ [item]: on })}::jsonb, teacher_id = ${teacherId} where id = ${id}`;
};

export const saveTeacherMark = async (id: string, teacherId: string, points: WritingPoints, comment: string): Promise<void> => {
  await db()`update exam_attempts set teacher_points = ${JSON.stringify(points)}::jsonb, teacher_comment = ${comment}, teacher_id = ${teacherId} where id = ${id}`;
};
