import { waitUntil } from '@vercel/functions';
import type { AiReview } from '../../../src/exam/types.js';
import type { SessionUser } from '../http.js';
import { db } from '../http.js';
import { aiReady } from './claude.js';
import { markWriting, type WritingTask } from './writing.js';

// Marks of the AI: one row for each text sent. The work goes on after the response, and the page asks how it went.

/** Two tries of 100 seconds and a margin: a row still working after that died with its function. */
const WORKING_SECONDS = 240;

/**
 * Everybody once WRITING_AI_LEARNERS is 'on' (Spec/stories/egzamin/03). Until then the teachers who try the marks out:
 * those with full access, because anyone may call themselves a teacher when they register.
 */
export const aiFor = (user: Pick<SessionUser, 'role'>, full: boolean): boolean => aiReady() && (process.env.WRITING_AI_LEARNERS === 'on' || (user.role === 'teacher' && full));

/** A row as the page gets it. A dead one counts as failed. */
export const toAiReview = (row: unknown, now: Date): AiReview | null => {
  if (!row) return null;
  const { status, started_at, marks } = row as { status: string; started_at: string; marks: AiReview['marks'] };
  if (status === 'done' && marks) return { state: 'done', marks };
  const alive = status === 'working' && now.getTime() - new Date(started_at).getTime() < WORKING_SECONDS * 1000;
  return { state: alive ? 'working' : 'failed' };
};

/** Two rows in the one free place of the account: the index writing_ai_free. */
const placeTaken = (e: unknown): boolean => (e as { code?: string } | null)?.code === '23505';

/** Takes the text of an exam for marking: once, or again after a failure. Null when it is being marked or already is, or the free check has gone. */
const claimAttempt = async (userId: string, attemptId: string, free: boolean): Promise<{ id: string; tries: number } | null> => {
  const slot = free ? 'exam' : null;
  // A dead run holds the free place no longer.
  await db()`update writing_ai set status = 'failed' where user_id = ${userId} and status = 'working' and started_at < now() - make_interval(secs => ${WORKING_SECONDS})`;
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

/** `tries` keeps a run that was given up from writing over the one after it. */
const finish = async (id: string, tries: number, task: WritingTask, body: string): Promise<void> => {
  try {
    const { marks, model } = await markWriting(task, body);
    await db()`update writing_ai set status = 'done', marks = ${JSON.stringify(marks)}::jsonb, model = ${model}, finished_at = now() where id = ${id} and tries = ${tries}`;
  } catch (e) {
    // Never the text itself: only the kind of the failure.
    console.error('writing_ai_error', e instanceof Error ? `${e.name} ${(e as { status?: number }).status ?? ''} ${e.message.startsWith('ai_') ? e.message : ''}`.trim() : 'unknown');
    await db()`update writing_ai set status = 'failed', finished_at = now() where id = ${id} and tries = ${tries}`;
  }
};

/** False when the text is already being marked or is marked, or the `free` check has gone to another one. */
export const markAttempt = async (userId: string, attemptId: string, task: WritingTask, body: string, free: boolean): Promise<boolean> => {
  const row = await claimAttempt(userId, attemptId, free);
  if (!row) return false;
  waitUntil(finish(row.id, row.tries, task, body));
  return true;
};

/** Whether another exam of the account has its marks, or is getting them. */
export const otherExamMarked = async (userId: string, attemptId: string): Promise<boolean> => {
  const rows = await db()`
    select 1 from writing_ai where user_id = ${userId} and attempt_id <> ${attemptId}
      and (status = 'done' or (status = 'working' and started_at > now() - make_interval(secs => ${WORKING_SECONDS}))) limit 1`;
  return rows.length > 0;
};
