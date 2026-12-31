import type { AttemptMeta, ExamHome, ExamKeyView, ExamPart, ExamReview, ExamRun, ExamStanding, PaperCard } from '../../../src/exam/types.js';
import { hasFullAccess } from '../access.js';
import { recordActivity } from '../activity.js';
import { aiReport, underDailyBound, writingAiGet, writingAiPost } from '../ai/routes.js';
import { aiFor, markAttempt, otherExamMarked } from '../ai/store.js';
import { badRequest, db, json, notFound, requireUser, unauthorized, type SessionUser } from '../http.js';
import { addHit, hitCount } from '../rateLimit.js';
import { isUuid } from '../schedule.js';
import { ownOralMocks, validOralPoints } from '../progress.js';
import { LATE_HOURS, abortAttempt, attemptsOf, closeExpired, loadAttempt, parsePatch, saveAttempt, saveCheck, saveCredit, saveTeacherCredit, saveTeacherMark, startAttempt, stateOf, type Attempt } from './attempts.js';
import { isRepeat, isSettled, resultOf } from './marks.js';
import { EXAM_MINUTES, publicPaper, type ExamPaper } from './paper.js';
import { paperById, papers } from './papers.js';
import { countWords } from './words.js';
import { cleanCheck, pointsOfCheck, validCheck, validPoints } from './writing.js';

// The mock exam, served by api/progress.ts: the Hobby plan has no room for a thirteenth function.
// GET exams | exam&attempt= | exam-review&attempt= | exam-ai&attempt=,
// POST exam-start | exam-save | exam-finish | exam-abort | exam-check | exam-credit | exam-ai.
// The teacher: GET exam-key&paper=, exam-review of a learner of the class; POST exam-credit, exam-mark and oral-mark for one.

const MAX_STARTS_PER_DAY = 30;
const MAX_COMMENT = 2000;

const closed = (): Response => json({ error: 'closed' }, 403);
/** The attempt is not in the state the request needs: handed in, broken off or still running. */
const wrongState = (state: string): Response => json({ error: 'wrong_state', state }, 409);

const fullAccess = async (user: SessionUser | null): Promise<boolean> => {
  if (!user) return false;
  const [row] = await db()`select email from users where id = ${user.id}`;
  return hasFullAccess(row?.email);
};

/** A paper that is not released yet is seen by teachers only. */
const visible = (paper: ExamPaper, user: SessionUser | null): boolean => paper.released || user?.role === 'teacher';

const metaOf = (a: Attempt, all: readonly Attempt[]): AttemptMeta => ({
  id: a.id,
  paperId: a.paperId,
  state: stateOf(a),
  startedAt: a.startedAt.toISOString(),
  endsAt: a.endsAt.toISOString(),
  submittedAt: (a.submittedAt ?? (stateOf(a) === 'done' ? a.endsAt : null))?.toISOString() ?? null,
  repeat: stateOf(a) === 'done' && isRepeat(a, all),
});

const standing = (a: Attempt, all: readonly Attempt[]): ExamStanding => {
  const paper = paperById(a.paperId);
  // Time ran out and nobody has opened the result: answers typed offline may still come, so no score is told yet.
  if (!paper || !isSettled(a)) return { ...metaOf(a, all), points: null, max: null, percent: null, passed: null };
  const { points, max, percent, passed } = resultOf(a, paper);
  return { ...metaOf(a, all), points, max, percent, passed };
};

/** `ai`: the text would be marked by the AI. */
const cardOf = (p: ExamPaper, open: boolean, ai: boolean): PaperCard => ({
  id: p.id,
  level: p.level,
  number: p.number,
  minutes: EXAM_MINUTES[p.level],
  free: p.free,
  open,
  released: p.released,
  parts: (['listening', 'reading', 'language'] as ExamPart[]).map((part) => {
    const own = p.tasks.filter((t) => t.part === part);
    return { part, tasks: own.length, items: own.reduce((n, t) => n + t.items.length, 0) };
  }),
  writingTypes: p.writing.level === 'P' ? [p.writing.type] : p.writing.topics.map((t) => t.type),
  ai: ai && p.level === 'P',
});

/** Whether the AI will mark the next text of this account: said before the text is sent. */
const aiWaits = async (user: SessionUser | null, full: boolean): Promise<boolean> => !!user && aiFor(user, full) && (full || !(await otherExamMarked(user.id)));

const home = async (user: SessionUser | null): Promise<Response> => {
  const [full, attempts] = await Promise.all([fullAccess(user), user ? attemptsOf(user.id) : []]);
  const ai = await aiWaits(user, full);
  const body: ExamHome = {
    now: new Date().toISOString(),
    papers: papers.filter((p) => visible(p, user)).map((p) => cardOf(p, !!user && (p.free || full), ai)),
    attempts: attempts.filter((a) => !a.abortedAt).map((a) => standing(a, attempts)),
  };
  return json(body);
};

const runOf = async (a: Attempt, paper: ExamPaper, user: SessionUser): Promise<ExamRun> => ({
  attempt: { ...metaOf(a, []), repeat: false },
  now: a.now.toISOString(),
  paper: publicPaper(paper, user.role === 'teacher'),
  answers: a.answers,
  text: a.text,
  topicIndex: a.topicIndex,
  heard: a.heard,
  place: a.place,
  paused: a.paused,
  ai: paper.level === 'P' && (await aiWaits(user, await fullAccess(user))),
});

/** The learner's own attempt; anybody else's looks as if it did not exist. */
const own = async (user: SessionUser, id: unknown): Promise<{ a: Attempt; paper: ExamPaper } | null> => {
  if (typeof id !== 'string' || !isUuid(id)) return null;
  const a = await loadAttempt(id);
  const paper = a && paperById(a.paperId);
  return a && paper && a.userId === user.id ? { a, paper } : null;
};

/** The work of a learner in the teacher's class. */
const ofClass = async (user: SessionUser, id: unknown): Promise<{ a: Attempt; paper: ExamPaper; learner: { id: string; name: string } } | null> => {
  if (user.role !== 'teacher' || typeof id !== 'string' || !isUuid(id)) return null;
  const a = await loadAttempt(id);
  const paper = a && paperById(a.paperId);
  if (!a || !paper) return null;
  const [row] = await db()`select u.id, u.name from teacher_students l join users u on u.id = l.student_id where l.teacher_id = ${user.id} and l.student_id = ${a.userId}`;
  return row ? { a, paper, learner: { id: row.id as string, name: row.name as string } } : null;
};

const keyOf = (paper: ExamPaper): ExamKeyView => ({
  paper: publicPaper(paper),
  keys: paper.keys,
  transcripts: paper.recordings.map(({ task, texts }) => ({ task, texts: texts.map(({ label, lines }) => ({ label, lines: lines.map(({ speaker, text }) => ({ speaker, text })) })) })),
  models: paper.models,
});

/** The AI marks a text of the basic level: one exam of every account, all of them with full access. A failure uses nothing up. */
const aiAccess = async (user: SessionUser, a: Attempt, paper: ExamPaper): Promise<'free' | 'full' | null> => {
  if (a.userId !== user.id || paper.writing.level !== 'P' || a.teacherPoints || (a.ai && a.ai.state !== 'failed') || !countWords(a.text)) return null;
  const full = await fullAccess(user);
  if (!aiFor(user, full)) return null;
  if (full) return 'full';
  return (await otherExamMarked(user.id, a.id)) ? null : 'free';
};
const aiOpen = async (user: SessionUser, a: Attempt, paper: ExamPaper): Promise<boolean> => !!(await aiAccess(user, a, paper));

/** With the points, which stay in view when the teacher's count instead. */
const aiOf = (a: Attempt): ExamReview['ai'] => (a.ai?.marks ? { ...a.ai, points: pointsOfCheck(a.ai.marks.check, countWords(a.text)) } : a.ai);

export const reviewOf = (a: Attempt, paper: ExamPaper, all: readonly Attempt[], open = false): ExamReview => ({
  ...keyOf(paper),
  attempt: metaOf(a, all),
  answers: a.answers,
  text: a.text,
  topicIndex: a.topicIndex,
  words: countWords(a.text),
  check: a.check,
  ai: aiOf(a),
  aiOpen: open,
  teacherPoints: a.teacherPoints,
  teacherComment: a.teacherComment,
  teacherCredits: a.teacherCredits,
  result: resultOf(a, paper),
});

/** How the marking goes, and the result with it. */
const aiStanding = async (user: SessionUser, a: Attempt, paper: ExamPaper): Promise<Pick<ExamReview, 'ai' | 'aiOpen' | 'result'>> => ({ ai: aiOf(a), aiOpen: await aiOpen(user, a, paper), result: resultOf(a, paper) });

export const examGet = async (req: Request, params: URLSearchParams): Promise<Response> => {
  const user = await requireUser(req);
  const resource = params.get('resource');
  if (resource === 'exams') return home(user);
  if (!user) return unauthorized();
  if (resource === 'exam-key') {
    const paper = paperById(params.get('paper'));
    if (!paper || user.role !== 'teacher') return notFound();
    return paper.free || (await fullAccess(user)) ? json(keyOf(paper)) : closed();
  }
  if (resource === 'writing-ai') return writingAiGet(user, params);
  const id = params.get('attempt');
  const work = resource === 'exam-review' || resource === 'exam-ai' ? await ofClass(user, id) : null;
  const found = work ?? (await own(user, id));
  if (!found) return notFound();
  const state = stateOf(found.a);
  if (resource === 'exam-ai') return isSettled(found.a) ? json(await aiStanding(user, found.a, found.paper)) : wrongState(state);
  if (resource === 'exam') return state === 'open' ? json(await runOf(found.a, found.paper, user)) : wrongState(state);
  if (resource !== 'exam-review') return notFound();
  if (state !== 'done') return wrongState(work && state === 'open' ? 'waiting' : state);
  // From the moment the key is shown the answers cannot change, so time that ran out becomes a submission first.
  // The teacher does not cut off the answers still on their way from the learner's browser: they wait for the learner, or for a day.
  await closeExpired(found.a.userId, found.a.paperId, true, work ? LATE_HOURS : 0);
  const all = await attemptsOf(found.a.userId);
  // A pause saved at the same moment may have moved the end: without a submission there is no key.
  const now = all.find((x) => x.id === found.a.id);
  if (!now || !isSettled(now)) return wrongState(work ? 'waiting' : now ? stateOf(now) : 'done');
  return json({ ...reviewOf(now, found.paper, all, await aiOpen(user, now, found.paper)), ...(work ? { learner: work.learner } : {}) });
};

/** The teacher's points for a mock oral exam the learner has saved. */
const oralMark = async (user: SessionUser, { student, at, points }: Record<string, unknown>): Promise<Response> => {
  if (user.role !== 'teacher' || typeof student !== 'string' || typeof at !== 'string') return notFound();
  if (!validOralPoints(points)) return badRequest();
  const [row] = await db()`select u.progress_meta from teacher_students l join users u on u.id = l.student_id where l.teacher_id = ${user.id} and l.student_id = ${student}`;
  const mock = ownOralMocks((row?.progress_meta as { oralMocks?: unknown } | undefined)?.oralMocks)?.find((m) => m.at === at);
  if (!mock || mock.tasks.length !== 3) return notFound();
  const { tasks, range, accuracy, pronunciation, fluency } = points as Record<string, unknown>;
  await db()`
    insert into oral_marks (student_id, at, points, teacher_id) values (${student}, ${at}, ${JSON.stringify({ tasks, range, accuracy, pronunciation, fluency })}::jsonb, ${user.id})
    on conflict (student_id, at) do update set points = excluded.points, teacher_id = excluded.teacher_id, updated_at = now()`;
  return json({ ok: true });
};

export const examPost = async (req: Request, params: URLSearchParams): Promise<Response> => {
  const user = await requireUser(req);
  if (!user) return unauthorized();
  await recordActivity(user.id);
  const body = ((await req.json().catch(() => null)) ?? {}) as Record<string, unknown>;
  const resource = params.get('resource');

  if (resource === 'writing-ai') return writingAiPost(user, body);
  if (resource === 'ai-report') return aiReport(user, body.id);
  if (resource === 'exam-start') {
    const paper = paperById(body.paper);
    if (!paper || !visible(paper, user)) return notFound();
    if (!paper.free && !(await fullAccess(user))) return closed();
    const limit = `exam-start:${user.id}`;
    if ((await hitCount(limit, 24 * 60)) >= MAX_STARTS_PER_DAY) return json({ error: 'too_many' }, 429);
    await addHit(limit);
    return json(await runOf(await startAttempt(user.id, paper), paper, user));
  }

  if (resource === 'oral-mark') return oralMark(user, body);

  const work = resource === 'exam-credit' || resource === 'exam-mark' ? await ofClass(user, body.attempt) : null;
  const found = work ?? (await own(user, body.attempt));
  if (!found) return notFound();
  const { a, paper } = found;

  if (resource === 'exam-save' || resource === 'exam-finish') {
    const patch = parsePatch(body.patch, paper);
    if (!patch) return badRequest();
    if (await saveAttempt(a.id, patch, resource === 'exam-finish')) return json({ ok: true });
    const now = await loadAttempt(a.id);
    return wrongState(now ? stateOf(now) : 'done');
  }
  if (resource === 'exam-abort') {
    if (await abortAttempt(a.id)) return json({ ok: true });
    const now = await loadAttempt(a.id);
    return wrongState(now ? stateOf(now) : 'done');
  }

  // The rest is about a finished work whose key the learner has seen.
  if (!isSettled(a)) return wrongState(stateOf(a));
  if (resource === 'exam-check') {
    if (!validCheck(body.check, paper.level)) return badRequest();
    await saveCheck(a.id, cleanCheck(body.check));
  } else if (resource === 'exam-ai') {
    const access = await aiAccess(user, a, paper);
    if (paper.writing.level !== 'P' || !access) return a.ai ? json(await aiStanding(user, a, paper)) : closed();
    if (!(await underDailyBound(user.id))) return json({ error: 'too_many' }, 429);
    await markAttempt(user.id, a.id, paper.writing, a.text, access === 'free');
    const now = (await loadAttempt(a.id)) ?? a;
    return now.ai ? json(await aiStanding(user, now, paper), 202) : closed();
  } else if (resource === 'exam-mark') {
    const { points, comment } = body;
    if (!work) return notFound();
    if (!validPoints(points, paper.level) || typeof comment !== 'string' || comment.length > MAX_COMMENT || !countWords(a.text)) return badRequest();
    const { tresc, spojnosc, zakres, poprawnosc } = points;
    await saveTeacherMark(a.id, user.id, { tresc, spojnosc, zakres, poprawnosc }, comment.trim());
  } else if (resource === 'exam-credit') {
    const { item, on } = body;
    if (typeof item !== 'string' || typeof on !== 'boolean') return badRequest();
    const { creditable, credited } = resultOf(a, paper);
    if (!creditable.includes(item) && !credited.includes(item)) return badRequest();
    if (work) await saveTeacherCredit(a.id, user.id, item, on);
    // What the teacher has decided the learner does not change.
    else if (item in a.teacherCredits) return wrongState('teacher');
    else await saveCredit(a.id, item, on);
  } else return notFound();
  const fresh = await loadAttempt(a.id);
  return json({ result: resultOf(fresh ?? a, paper), teacherCredits: (fresh ?? a).teacherCredits });
};
