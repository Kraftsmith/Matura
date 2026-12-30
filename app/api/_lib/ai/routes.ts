import type { TextChecks } from '../../../src/exam/types.js';
import { hasFullAccess } from '../access.js';
import { countWords } from '../exam/words.js';
import { badRequest, db, json, notFound, type SessionUser } from '../http.js';
import { deliver } from '../mail.js';
import { addHit, hitCount } from '../rateLimit.js';
import { isUuid } from '../schedule.js';
import { aiFor, checksOf, leftFor, markTask, reportMarks } from './store.js';
import { moduleTask } from './tasks.js';

// AI marks for the writing tasks of the modules, and the report of any AI marks, served by api/progress.ts.
// GET writing-ai&task=[&student=], POST writing-ai { task, text } | ai-report { id }.

/** As long as the field of the exam lets it be. */
const MAX_TEXT = 10_000;
/** Texts sent to the AI by one account in a day, failures counted: a bound for the bill, far above honest work. */
export const MAX_AI_PER_DAY = 20;

/** Counts one more text sent. The hit goes in before the count: many requests at once do not all see an empty day. */
export const underDailyBound = async (userId: string): Promise<boolean> => {
  const key = `writing-ai:${userId}`;
  await addHit(key);
  return (await hitCount(key, 24 * 60)) <= MAX_AI_PER_DAY;
};
const tooMany = () => json({ error: 'too_many' }, 429);

const isFull = async (user: SessionUser): Promise<boolean> => {
  const [row] = await db()`select email from users where id = ${user.id}`;
  return hasFullAccess(row?.email);
};

const standing = async (user: SessionUser, full: boolean, taskId: string): Promise<TextChecks> => {
  const on = aiFor(user, full);
  const [checks, left] = await Promise.all([checksOf(user.id, taskId), on ? leftFor(user.id, full) : 'ok' as const]);
  return { on, left, checks };
};

export const writingAiGet = async (user: SessionUser, params: URLSearchParams): Promise<Response> => {
  const found = moduleTask(params.get('task'));
  if (!found) return notFound();
  const student = params.get('student');
  if (student !== null) {
    if (user.role !== 'teacher') return notFound();
    const [link] = await db()`select 1 from teacher_students where teacher_id = ${user.id} and student_id = ${student}`;
    return link ? json({ on: false, left: 'ok', checks: await checksOf(student, found.id) } satisfies TextChecks) : notFound();
  }
  return json(await standing(user, await isFull(user), found.id));
};

export const writingAiPost = async (user: SessionUser, body: Record<string, unknown>): Promise<Response> => {
  const found = moduleTask(body.task);
  if (!found) return notFound();
  const { text } = body;
  if (typeof text !== 'string' || text.length > MAX_TEXT || !countWords(text)) return badRequest();
  const full = await isFull(user);
  if (!aiFor(user, full) || !(full || found.free)) return json({ error: 'closed' }, 403);
  if (!(await underDailyBound(user.id))) return tooMany();
  await markTask(user.id, found, text, full);
  // Refused for a limit or a check still going on: the answer says which.
  return json(await standing(user, full, found.id), 202);
};

/** "Zgłoś ocenę": our copy of the marks is found by the number; whose they are the mail does not say. */
export const aiReport = async (user: SessionUser, id: unknown): Promise<Response> => {
  if (typeof id !== 'string' || !isUuid(id)) return notFound();
  const to = process.env.CONTACT_TO;
  const sent = await reportMarks(user.id, id, async (place) => {
    if (!to) throw Object.assign(new Error('mail'), { code: 'no_contact_to' });
    await deliver('aiReport', to, 'pl', undefined, { id, place });
  });
  return sent === 'missing' ? notFound() : sent === 'failed' ? json({ error: 'mail' }, 502) : json({ ok: true });
};
