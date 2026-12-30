import { ApiError, request } from '../accountApi';
import type { PublicTrial, TrialAnswers, TrialStanding, TrialView } from './types';

const post = <T>(action: string, body: unknown) => request<T>('POST', `/api/account?action=${action}`, body);

export const fetchTrial = () => request<PublicTrial>('GET', '/api/account?resource=trial');
/** The latest result of whoever is signed in, wherever it was made. */
export const fetchLastTrial = () => request<{ last: TrialStanding | null }>('GET', '/api/account?resource=trial-last').then((r) => r.last);
export interface HandIn {
  secret: string;
  run: string;
  answers: TrialAnswers;
  /** Not asked of a signed-in learner. */
  email?: string;
  consent?: boolean;
  utm?: Record<string, string>;
  lang: string;
}
export const submitTrial = (work: HandIn) => post<TrialView>('trial-submit', work);
export const openTrial = (by: { secret: string } | { token: string } | { id: string }) => post<TrialView>('trial-open', by);
/** Sends the link again, or to another address. */
export const mailTrial = (secret: string, email?: string) => post<TrialView>('trial-mail', { secret, email });
/** The server answered and could not, or nothing answered at all. */
export type Failure = 'offline' | 'server';
export const failureOf = (e: unknown): Failure => (e instanceof ApiError ? 'server' : 'offline');
/** A number for the report. If it does not arrive, the learner has lost nothing. */
export const tellStep = (run: string, step: 'started' | 'finished', utm?: Record<string, string>) => void post('trial-step', { run, step, utm }).catch(() => undefined);
