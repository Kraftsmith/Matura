import { ApiError } from '../accountApi';
import { finishExam, saveExam } from './api';
import type { AttemptPatch } from './types';

/**
 * What the learner has done and the server has not confirmed yet, kept in the browser: it survives a lost connection
 * and a closed page. One entry for an attempt, under the learner's id, so another account in the same browser does
 * not send it.
 */
export interface Unsent extends AttemptPatch {
  /** The work was handed in while there was no connection. */
  finish?: boolean;
}

/** 'matura.': goes from the browser when the learner signs out, like everything of theirs. */
const PREFIX = 'matura.exam';
const keyOf = (userId: string, attempt: string) => `${PREFIX}_${userId}_${attempt}`;
/** For a browser without storage: at least until the page is closed. */
const memory = new Map<string, Unsent>();

export const unsent = (userId: string, attempt: string): Unsent | undefined => {
  const key = keyOf(userId, attempt);
  try {
    const raw = localStorage.getItem(key);
    // Empty: another tab may have sent it. The copy in memory is there only when the storage took nothing.
    return memory.get(key) ?? (raw ? (JSON.parse(raw) as Unsent) : undefined);
  } catch {
    return memory.get(key);
  }
};

const put = (userId: string, attempt: string, value: Unsent | undefined) => {
  const key = keyOf(userId, attempt);
  memory.delete(key);
  try {
    if (value) localStorage.setItem(key, JSON.stringify(value));
    else localStorage.removeItem(key);
  } catch {
    if (value) memory.set(key, value);
  }
};

export const addUnsent = (userId: string, attempt: string, patch: Unsent) => {
  const now = unsent(userId, attempt);
  put(userId, attempt, { ...now, ...patch, ...(now?.answers || patch.answers ? { answers: { ...now?.answers, ...patch.answers } } : {}) });
};

export const dropUnsent = (userId: string, attempt: string) => put(userId, attempt, undefined);

/** What is left after `sent` has arrived: anything changed while it travelled stays. */
export const without = (now: Unsent, sent: Unsent): Unsent | undefined => {
  const left = Object.fromEntries(Object.entries(now).filter(([k, v]) => k !== 'answers' && v !== sent[k as keyof Unsent])) as Unsent;
  const answers = Object.fromEntries(Object.entries(now.answers ?? {}).filter(([id, a]) => a !== sent.answers?.[id]));
  if (Object.keys(answers).length) left.answers = answers;
  return Object.keys(left).length ? left : undefined;
};

/** 'closed': the attempt takes no more answers. 'offline', 'server': no connection, or the server does not take them now; try again later. */
export type SendResult = 'sent' | 'closed' | 'offline' | 'server' | 'signedOut';

const running = new Map<string, Promise<SendResult>>();

const sendNow = async (userId: string, attempt: string): Promise<SendResult> => {
  for (;;) {
    const now = unsent(userId, attempt);
    if (!now) return 'sent';
    const { finish, ...patch } = now;
    try {
      await (finish ? finishExam : saveExam)(attempt, patch);
    } catch (e) {
      if (!(e instanceof ApiError)) return 'offline';
      // 404: somebody else has signed in in this browser meanwhile. The answers wait for their owner.
      if (e.status === 401 || e.status === 404) return 'signedOut';
      if (e.status !== 409) return 'server';
      // Handed in or broken off elsewhere: nothing will take these answers.
      put(userId, attempt, undefined);
      return 'closed';
    }
    if (finish) {
      put(userId, attempt, undefined);
      return 'closed';
    }
    const latest = unsent(userId, attempt);
    put(userId, attempt, latest && without(latest, now));
  }
};

/** Another tab sends from the same store: the lock keeps its older answer from arriving after a newer one. */
const alone = async (key: string, work: () => Promise<SendResult>): Promise<SendResult> => {
  if (typeof navigator === 'undefined' || !navigator.locks) return work();
  let begun = false;
  try {
    return await navigator.locks.request(`send ${key}`, () => {
      begun = true;
      return work();
    });
  } catch (e) {
    // A browser that keeps no storage for the page refuses the lock too.
    if (begun) throw e;
    return work();
  }
};

/** One request at a time for an attempt, so an older answer cannot arrive after a newer one. */
export const send = (userId: string, attempt: string): Promise<SendResult> => {
  const key = keyOf(userId, attempt);
  const going = running.get(key);
  // What was added after the running request read the store is sent by its next round.
  if (going) return going;
  const p = alone(key, async () => {
    try {
      return await sendNow(userId, attempt);
    } finally {
      // At once, not when the lock is given back: what is added from here on needs a request of its own.
      running.delete(key);
    }
  });
  running.set(key, p);
  return p;
};

/** Sends what is left of all attempts of this learner; called before a list or a result is read. */
export const sendAll = async (userId: string): Promise<void> => {
  const start = `${PREFIX}_${userId}_`;
  const attempts = new Set([...memory.keys()].filter((k) => k.startsWith(start)));
  try {
    for (const k of Object.keys(localStorage)) if (k.startsWith(start)) attempts.add(k);
  } catch {
    /* no storage */
  }
  await Promise.all([...attempts].map((k) => send(userId, k.slice(start.length))));
};
