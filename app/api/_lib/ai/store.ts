import { waitUntil } from '@vercel/functions';
import type { AiReview, TextCheck, TextChecks } from '../../../src/exam/types.js';
import { countWords } from '../exam/words.js';
import { pointsOfCheck } from '../exam/writing.js';
import type { SessionUser } from '../http.js';
import { db } from '../http.js';
import { aiReady } from './claude.js';
import { markWriting, type WritingTask } from './writing.js';

// Marks of the AI: one row for each text sent. The work goes on after the response, and the page asks how it went.

/** Two tries of 100 seconds and a margin: a row still working after that died with its function. */
const WORKING_SECONDS = 240;
/** Texts of the modules in a day with full access (contract D4). A failure is not counted. */
const MODULE_PER_DAY = 5;

/**
 * Everybody once WRITING_AI_LEARNERS is 'on' (Spec/stories/egzamin/03). Until then the teachers who try the marks out:
 * those with full access, because anyone may call themselves a teacher when they register.
 */
export const aiFor = (user: Pick<SessionUser, 'role'>, full: boolean): boolean => aiReady() && (process.env.WRITING_AI_LEARNERS === 'on' || (user.role === 'teacher' && full));

/** A row as the page gets it. A dead one counts as failed. */
export const toAiReview = (row: unknown, now: Date): AiReview | null => {
  if (!row) return null;
  const { id, status, started_at, marks, reported_at } = row as { id: string; status: string; started_at: string; marks: AiReview['marks']; reported_at: string | null };
  if (status === 'done' && marks) return { id, state: 'done', marks, reported: !!reported_at };
  const alive = status === 'working' && now.getTime() - new Date(started_at).getTime() < WORKING_SECONDS * 1000;
  return { id, state: alive ? 'working' : 'failed' };
};

/** A dead run holds no place any longer. */
const buryDead = (userId: string) => db()`update writing_ai set status = 'failed' where user_id = ${userId} and status = 'working' and started_at < now() - make_interval(secs => ${WORKING_SECONDS})`;

/** The one free place of the account is taken, or a text of the modules is being marked: the indexes writing_ai_free and writing_ai_busy. */
const placeTaken = (e: unknown): boolean => (e as { code?: string } | null)?.code === '23505';

/** Takes the text of an exam for marking: once, or again after a failure. Null when it is being marked or already is, or the free check has gone. */
const claimAttempt = async (userId: string, attemptId: string, free: boolean): Promise<{ id: string; tries: number } | null> => {
  const slot = free ? 'exam' : null;
  await buryDead(userId);
  try {
    const [row] = await db()`
      insert into writing_ai (user_id, attempt_id, free_slot) values (${userId}, ${attemptId}, ${slot})
      on conflict (attempt_id) do update set status = 'working', started_at = now(), tries = writing_ai.tries + 1, free_slot = excluded.free_slot
        where writing_ai.status = 'failed'
      returning id, tries`;
    return row ? { id: row.id as string, tries: row.tries as number } : null;
  } catch (e) {
    if (placeTaken(e)) return null;
    throw e;
  }
};

/** `tries` and the status keep a run that was given up from writing over the one after it, or from taking the free check twice. */
const finish = async (id: string, tries: number, task: WritingTask, body: string): Promise<void> => {
  try {
    const { marks, model } = await markWriting(task, body);
    await db()`update writing_ai set status = 'done', marks = ${JSON.stringify(marks)}::jsonb, model = ${model}, finished_at = now() where id = ${id} and tries = ${tries} and status = 'working'`;
  } catch (e) {
    // Never the text itself: only the kind of the failure.
    console.error('writing_ai_error', e instanceof Error ? `${e.name} ${(e as { status?: number }).status ?? ''} ${e.message.startsWith('ai_') ? e.message : ''}`.trim() : 'unknown');
    await db()`update writing_ai set status = 'failed', finished_at = now() where id = ${id} and tries = ${tries} and status = 'working'`;
  }
};

/** False when the text is already being marked or is marked, or the `free` check has gone to another one. */
export const markAttempt = async (userId: string, attemptId: string, task: WritingTask, body: string, free: boolean): Promise<boolean> => {
  const row = await claimAttempt(userId, attemptId, free);
  if (!row) return false;
  waitUntil(finish(row.id, row.tries, task, body));
  return true;
};

/** Whether another exam of the account, or any without `attemptId`, has its marks or is getting them. */
export const otherExamMarked = async (userId: string, attemptId: string | null = null): Promise<boolean> => {
  const rows = await db()`
    select 1 from writing_ai where user_id = ${userId} and attempt_id is not null and attempt_id is distinct from ${attemptId}::uuid
      and (status = 'done' or (status = 'working' and started_at > now() - make_interval(secs => ${WORKING_SECONDS}))) limit 1`;
  return rows.length > 0;
};

/* ---------- Texts of the modules ---------- */

/** Whether one more text of the modules can be marked now: one in all for a free account, five a day with full access, and one at a time. */
export const leftFor = async (userId: string, full: boolean): Promise<TextChecks['left']> => {
  const [{ used, today, busy }] = await db()`
    select count(*) filter (where status = 'done')::int as used,
      count(*) filter (where status = 'working')::int as busy,
      count(*) filter (where status = 'done' and started_at >= date_trunc('day', now() at time zone 'Europe/Warsaw') at time zone 'Europe/Warsaw')::int as today
    from writing_ai where user_id = ${userId} and task_id is not null
      and (status = 'done' or (status = 'working' and started_at > now() - make_interval(secs => ${WORKING_SECONDS})))`;
  if (full ? (today as number) >= MODULE_PER_DAY : used) return full ? 'today' : 'used';
  return busy ? 'busy' : 'ok';
};

/** Nothing happens over the limit, or while another text of the account is being marked. */
export const markTask = async (userId: string, { id, task }: { id: string; task: WritingTask }, body: string, full: boolean): Promise<void> => {
  await buryDead(userId);
  let row: Record<string, unknown> | undefined;
  try {
    // The place is taken first and the day counted after: two requests cannot both hold a place.
    [row] = await db()`insert into writing_ai (user_id, task_id, body, free_slot) values (${userId}, ${id}, ${body}, ${full ? null : 'module'}) returning id, tries`;
  } catch (e) {
    if (placeTaken(e)) return;
    throw e;
  }
  const [{ earlier }] = await db()`
    select count(*)::int as earlier from writing_ai where user_id = ${userId} and task_id is not null and status = 'done'
      and (not ${full} or started_at >= date_trunc('day', now() at time zone 'Europe/Warsaw') at time zone 'Europe/Warsaw')`;
  if ((earlier as number) >= (full ? MODULE_PER_DAY : 1)) {
    await db()`delete from writing_ai where id = ${row.id}`;
    return;
  }
  waitUntil(finish(row.id as string, row.tries as number, task, body));
};

/** The last two marked texts of a task, and above them the last try while it goes on or when it failed; the newest first. */
export const checksOf = async (userId: string, taskId: string): Promise<TextCheck[]> => {
  const rows = await db()`
    (select *, now() as now from writing_ai where user_id = ${userId} and task_id = ${taskId} and status <> 'done' order by started_at desc limit 1)
    union all
    (select *, now() as now from writing_ai where user_id = ${userId} and task_id = ${taskId} and status = 'done' order by started_at desc limit 2)`;
  const all = rows
    .map((r) => {
      const text = r.body as string;
      const ai = toAiReview(r, new Date(r.now as string)) as AiReview;
      return { ...ai, at: new Date(r.started_at as string).toISOString(), text, ...(ai.marks ? { points: pointsOfCheck(ai.marks.check, countWords(text)) } : {}) };
    })
    .sort((a, b) => b.at.localeCompare(a.at));
  // A failure followed by marks is no news.
  return all.filter((c, i) => c.state === 'done' || i === 0);
};

/** Sends the marks to us once. A mail that did not go leaves the button to be pressed again. */
export const reportMarks = async (userId: string, id: string, send: (place: string) => Promise<void>): Promise<'sent' | 'missing' | 'failed'> => {
  const [row] = await db()`
    update writing_ai set reported_at = now() where id = ${id} and user_id = ${userId} and status = 'done' and reported_at is null
    returning task_id, (select paper_id from exam_attempts a where a.id = attempt_id) as paper_id`;
  if (!row) {
    const [was] = await db()`select 1 from writing_ai where id = ${id} and user_id = ${userId} and reported_at is not null`;
    return was ? 'sent' : 'missing';
  }
  try {
    await send((row.task_id ?? row.paper_id) as string);
    return 'sent';
  } catch (e) {
    console.error('ai_report_error', (e as { code?: string }).code ?? 'unknown');
    await db()`update writing_ai set reported_at = null where id = ${id}`;
    return 'failed';
  }
};
