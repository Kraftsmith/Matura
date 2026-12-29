import type { ExamLevel, ExamStanding, PaperCard } from './types';

export type CardState =
  | { kind: 'running'; attempt: ExamStanding }
  | { kind: 'done'; attempt: ExamStanding }
  | { kind: 'new' }
  | { kind: 'register' }
  | { kind: 'price' };

/** What the card of a paper shows. A running attempt comes before an older result, and the first result before its repeats. */
export const cardState = (paper: PaperCard, attempts: readonly ExamStanding[], guest: boolean): CardState => {
  const own = attempts.filter((a) => a.paperId === paper.id);
  const running = own.find((a) => a.state === 'open');
  if (running) return { kind: 'running', attempt: running };
  const main = own.find((a) => a.state === 'done' && !a.repeat);
  if (main) return { kind: 'done', attempt: main };
  if (paper.open) return { kind: 'new' };
  return { kind: guest && paper.free ? 'register' : 'price' };
};

/** The level of the profile first; without one, the basic paper everybody sits. */
export const levelOrder = (level?: string | null): ExamLevel[] => (level === 'rozszerzona' ? ['R', 'P'] : ['P', 'R']);
