import type { TrialAnswers, TrialPart } from './types';

/**
 * The short trial matura as this browser remembers it. The work goes with the rest of a learner's data when they sign
 * out; the random number that only counts this browser once stays.
 */
export const ATTEMPT_KEY = 'matura.trial.v1';
export const RUN_KEY = 'matura.guest.trialRun';
/** Written by the public site: the tags of the ad this visit came from. */
const UTM_KEY = 'site.utm';

export const TRIAL_PARTS: readonly TrialPart[] = ['listening', 'reading', 'language'];

export interface Attempt {
  /** Opens the result; made here, so that handing in twice gives one result. */
  secret: string;
  answers: TrialAnswers;
  part: TrialPart;
  /** Both plays are over: there is no third. A recording cut off before that starts again. */
  heard: boolean;
  /** 'finished': all is answered but not handed in yet. 'handedIn': the result is on the server. */
  stage: 'running' | 'finished' | 'handedIn';
}

type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

const text = (v: unknown): v is string => typeof v === 'string';

export const parseAttempt = (raw: string | null): Attempt | undefined => {
  try {
    const v = JSON.parse(raw ?? 'null') as Partial<Attempt> | null;
    if (!v || !text(v.secret) || !/^[\w-]{43}$/.test(v.secret) || !v.answers || typeof v.answers !== 'object') return undefined;
    return {
      secret: v.secret,
      answers: Object.fromEntries(Object.entries(v.answers).filter(([, a]) => text(a) && a)) as TrialAnswers,
      part: TRIAL_PARTS.find((p) => p === v.part) ?? 'listening',
      heard: v.heard === true,
      stage: v.stage === 'finished' || v.stage === 'handedIn' ? v.stage : 'running',
    };
  } catch {
    return undefined;
  }
};

export const newSecret = (): string => {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
};

const storage = (): Store | undefined => {
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
};
// A browser that keeps nothing, or has no room left: the work lasts until the page is closed.
const memory = new Map<string, string>();
const read = (key: string): string | null => {
  // What could not be written is newer than what is stored.
  const kept = memory.get(key);
  if (kept !== undefined) return kept;
  try {
    return storage()?.getItem(key) ?? null;
  } catch {
    return null;
  }
};
const write = (key: string, value: string) => {
  try {
    const place = storage();
    if (!place) throw new Error('storage');
    place.setItem(key, value);
    memory.delete(key);
  } catch {
    memory.set(key, value);
  }
};

export const readAttempt = (): Attempt | undefined => parseAttempt(read(ATTEMPT_KEY));
export const startAttempt = (): Attempt => {
  const fresh: Attempt = { secret: newSecret(), answers: {}, part: 'listening', heard: false, stage: 'running' };
  write(ATTEMPT_KEY, JSON.stringify(fresh));
  return fresh;
};
export const dropAttempt = () => {
  memory.delete(ATTEMPT_KEY);
  try {
    storage()?.removeItem(ATTEMPT_KEY);
  } catch {
    /* nothing to remove */
  }
};
/** Before a new try: a result that is on the server would open instead of the start. An exam in progress stays. */
export const dropHandedIn = () => {
  if (readAttempt()?.stage === 'handedIn') dropAttempt();
};
/** Changes what is stored, not what a screen remembers: another tab may have gone on. Undefined when the attempt is another one by now. */
export const changeAttempt = (secret: string, change: (now: Attempt) => Partial<Attempt>): Attempt | undefined => {
  const now = readAttempt();
  if (now?.secret !== secret) return undefined;
  const next = { ...now, ...change(now) };
  write(ATTEMPT_KEY, JSON.stringify(next));
  return next;
};

/** A second click on the chosen answer takes it back. */
export const withAnswer = (answers: TrialAnswers, id: string, letter: string): TrialAnswers => {
  const next = { ...answers };
  if (next[id] === letter) delete next[id];
  else next[id] = letter;
  return next;
};

export const runId = (): string => {
  const known = read(RUN_KEY);
  if (known && /^[0-9a-f-]{36}$/.test(known)) return known;
  const bytes = [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join('');
  const made = `${bytes.slice(0, 8)}-${bytes.slice(8, 12)}-${bytes.slice(12, 16)}-${bytes.slice(16, 20)}-${bytes.slice(20)}`;
  write(RUN_KEY, made);
  return made;
};

export const utmOfVisit = (): Record<string, string> | undefined => {
  try {
    const v: unknown = JSON.parse(window.sessionStorage.getItem(UTM_KEY) ?? 'null');
    return v && typeof v === 'object' ? (v as Record<string, string>) : undefined;
  } catch {
    return undefined;
  }
};
