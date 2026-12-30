import { ApiError } from '../accountApi';
import { fetchLastTrial, openTrial } from './api';
import { dropAttempt, readAttempt } from './attempt';
import type { TrialStanding } from './types';

/** `id` only for a result of the account; one handed in without signing in opens by what this browser remembers. */
export type LastTrial = Omit<TrialStanding, 'id'> & Partial<Pick<TrialStanding, 'id'>>;

/** For an account only what is its own: the result this browser remembers may be of whoever sat here before. */
export const loadLast = async (guest: boolean): Promise<LastTrial | null> => {
  if (!guest) return fetchLastTrial();
  const own = readAttempt();
  if (own?.stage !== 'handedIn') return null;
  try {
    const { at, result } = await openTrial({ secret: own.secret });
    return { ...result, at };
  } catch (e) {
    if (!(e instanceof ApiError) || e.status !== 404) throw e;
    // No longer on the server, for example deleted with an account. Another tab may have started a new one meanwhile.
    if (readAttempt()?.secret === own.secret) dropAttempt();
    return null;
  }
};
