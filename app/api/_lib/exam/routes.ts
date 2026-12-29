import type { AttemptMeta, ExamHome, ExamPart, ExamReview, ExamRun, ExamStanding, PaperCard } from '../../../src/exam/types.js';
import { hasFullAccess } from '../access.js';
import { badRequest, db, json, notFound, requireUser, unauthorized, type SessionUser } from '../http.js';
import { addHit, hitCount } from '../rateLimit.js';
import { isUuid } from '../schedule.js';
import { abortAttempt, attemptsOf, closeExpired, loadAttempt, parsePatch, saveAttempt, saveCheck, saveCredit, startAttempt, stateOf, type Attempt } from './attempts.js';
import { EXAM_MINUTES, publicPaper, type ExamPaper } from './paper.js';
import { paperById, papers } from './papers.js';
import { scorePaper } from './score.js';
import { countWords } from './words.js';
import { cleanCheck, pointsOfCheck, validCheck } from './writing.js';

// The mock exam, served by api/progress.ts: the Hobby plan has no room for a thirteenth function.
// GET exams | exam&attempt= | exam-review&attempt=, POST exam-start | exam-save | exam-finish | exam-abort | exam-check | exam-credit.

const MAX_STARTS_PER_DAY = 30;

const closed = (): Response => json({ error: 'closed' }, 403);
/** The attempt is not in the state the request needs: handed in, broken off or still running. */
const wrongState = (state: string): Response => json({ error: 'wrong_state', state }, 409);

const fullAccess = async (user: SessionUser | null): Promise<boolean> => {
  if (!user) return false;
  const [row] = await db()`select email from users where id = ${user.id}`;
  return hasFullAccess(row?.email);
};

/** A paper nobody has sat against the clock yet is seen by teachers only. */
const visible = (paper: ExamPaper, user: SessionUser | null): boolean => paper.released || user?.role === 'teacher';

/** The first finished attempt is the result; the later ones are repeats. */
export const isRepeat = (a: Attempt, all: readonly Attempt[]): boolean => all.find((x) => x.paperId === a.paperId && stateOf(x) === 'done')?.id !== a.id;

const metaOf = (a: Attempt, all: readonly Attempt[]): AttemptMeta => ({
  id: a.id,
  paperId: a.paperId,
  state: stateOf(a),
  startedAt: a.startedAt.toISOString(),
  endsAt: a.endsAt.toISOString(),
  submittedAt: (a.submittedAt ?? (stateOf(a) === 'done' ? a.endsAt : null))?.toISOString() ?? null,
  repeat: stateOf(a) === 'done' && isRepeat(a, all),
});

const resultOf = (a: Attempt, paper: ExamPaper) => {
  const work = { answers: a.answers, text: a.text, topicIndex: a.topicIndex };
  const writing = a.teacherPoints ?? (a.check && pointsOfCheck(a.check, countWords(a.text)));
  return scorePaper(paper, work, a.credited, writing);
};

const standing = (a: Attempt, all: readonly Attempt[]): ExamStanding => {
  const paper = paperById(a.paperId);
  // Time ran out and nobody has opened the result: answers typed offline may still come, so no score is told yet.
  if (!paper || !a.submittedAt || a.closedByClock) return { ...metaOf(a, all), points: null, max: null, percent: null, passed: null };
  const { points, max, percent, passed } = resultOf(a, paper);
  return { ...metaOf(a, all), points, max, percent, passed };
};

const cardOf = (p: ExamPaper, open: boolean): PaperCard => ({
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
});

const home = async (user: SessionUser | null): Promise<Response> => {
  const [full, attempts] = await Promise.all([fullAccess(user), user ? attemptsOf(user.id) : []]);
  const body: ExamHome = {
    now: new Date().toISOString(),
    papers: papers.filter((p) => visible(p, user)).map((p) => cardOf(p, !!user && (p.free || full))),
    attempts: attempts.filter((a) => !a.abortedAt).map((a) => standing(a, attempts)),
  };
  return json(body);
};

const runOf = (a: Attempt, paper: ExamPaper): ExamRun => ({
  attempt: { ...metaOf(a, []), repeat: false },
  now: a.now.toISOString(),
  paper: publicPaper(paper),
  answers: a.answers,
  text: a.text,
  topicIndex: a.topicIndex,
  heard: a.heard,
  place: a.place,
  paused: a.paused,
});

/** The learner's own attempt; anybody else's looks as if it did not exist. */
const own = async (user: SessionUser, id: unknown): Promise<{ a: Attempt; paper: ExamPaper } | null> => {
  if (typeof id !== 'string' || !isUuid(id)) return null;
  const a = await loadAttempt(id);
  const paper = a && paperById(a.paperId);
  return a && paper && a.userId === user.id ? { a, paper } : null;
};

export const reviewOf = (a: Attempt, paper: ExamPaper, all: readonly Attempt[]): ExamReview => ({
  attempt: metaOf(a, all),
  paper: publicPaper(paper),
  keys: paper.keys,
  transcripts: paper.recordings.map(({ task, texts }) => ({ task, texts: texts.map(({ label, lines }) => ({ label, lines: lines.map(({ speaker, text }) => ({ speaker, text })) })) })),
  models: paper.models,
  answers: a.answers,
  text: a.text,
  topicIndex: a.topicIndex,
  words: countWords(a.text),
  check: a.check,
  teacherPoints: a.teacherPoints,
  result: resultOf(a, paper),
});

export const examGet = async (req: Request, params: URLSearchParams): Promise<Response> => {
  const user = await requireUser(req);
  const resource = params.get('resource');
  if (resource === 'exams') return home(user);
  if (!user) return unauthorized();
  const found = await own(user, params.get('attempt'));
  if (!found) return notFound();
  const state = stateOf(found.a);
  if (resource === 'exam') return state === 'open' ? json(runOf(found.a, found.paper)) : wrongState(state);
  if (resource !== 'exam-review') return notFound();
  if (state !== 'done') return wrongState(state);
  // From the moment the key is shown the answers cannot change, so time that ran out becomes a submission first.
  await closeExpired(user.id, found.a.paperId, true);
  const all = await attemptsOf(user.id);
  // A pause saved at the same moment may have moved the end: without a submission there is no key.
  const now = all.find((x) => x.id === found.a.id);
  if (!now?.submittedAt || now.closedByClock) return wrongState(now ? stateOf(now) : 'done');
  return json(reviewOf(now, found.paper, all));
};

export const examPost = async (req: Request, params: URLSearchParams): Promise<Response> => {
  const user = await requireUser(req);
  if (!user) return unauthorized();
  const body = ((await req.json().catch(() => null)) ?? {}) as Record<string, unknown>;
  const resource = params.get('resource');

  if (resource === 'exam-start') {
    const paper = paperById(body.paper);
    if (!paper || !visible(paper, user)) return notFound();
    if (!paper.free && !(await fullAccess(user))) return closed();
    const limit = `exam-start:${user.id}`;
    if ((await hitCount(limit, 24 * 60)) >= MAX_STARTS_PER_DAY) return json({ error: 'too_many' }, 429);
    await addHit(limit);
    return json(runOf(await startAttempt(user.id, paper), paper));
  }

  const found = await own(user, body.attempt);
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
  if (!a.submittedAt || a.closedByClock) return wrongState(stateOf(a));
  if (resource === 'exam-check') {
    if (!validCheck(body.check, paper.level)) return badRequest();
    await saveCheck(a.id, cleanCheck(body.check));
  } else if (resource === 'exam-credit') {
    const { item, on } = body;
    if (typeof item !== 'string' || typeof on !== 'boolean') return badRequest();
    const { creditable, credited } = resultOf(a, paper);
    if (!creditable.includes(item) && !credited.includes(item)) return badRequest();
    await saveCredit(a.id, item, on);
  } else return notFound();
  const fresh = await loadAttempt(a.id);
  return json({ result: resultOf(fresh ?? a, paper) });
};
