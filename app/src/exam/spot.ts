import type { Spot } from './recording';

/** Where the recording of a running exam was cut off, to the second. Kept in this browser; goes with the rest when the learner signs out. */
const keyOf = (userId: string, attempt: string) => `matura.examspot_${userId}_${attempt}`;

export const keepSpot = (userId: string, attempt: string, spot: Spot) => {
  try {
    localStorage.setItem(keyOf(userId, attempt), JSON.stringify(spot));
  } catch {
    /* no storage: the line cut off starts again */
  }
};

export const readSpot = (userId: string, attempt: string): Spot | undefined => {
  try {
    const { at, rest, from } = JSON.parse(localStorage.getItem(keyOf(userId, attempt)) ?? '{}') as Partial<Spot>;
    return [at, rest, from].every((x) => typeof x === 'number' && x >= 0) ? ({ at, rest, from } as Spot) : undefined;
  } catch {
    return undefined;
  }
};

export const dropSpot = (userId: string, attempt: string) => {
  try {
    localStorage.removeItem(keyOf(userId, attempt));
  } catch {
    /* no storage */
  }
};
