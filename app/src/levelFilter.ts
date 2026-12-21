import type { ExamLevel, UserRole } from './users';

/** What the level switch shows (Spec - Egzamin i luki §6.2). */
export type LevelFilterValue = 'P' | 'R' | 'all';

/**
 * The default comes from the profile, whoever set it. A teacher has no level of their own and a learner without one
 * sees everything.
 */
export const defaultLevelFilter = (role: UserRole, level: ExamLevel | undefined): LevelFilterValue =>
  role === 'teacher' || !level ? 'all' : level === 'rozszerzona' ? 'R' : 'P';

/**
 * Basic: P tasks shown, R tasks folded away. Extended or all: everything, P first and then R, as in the exam (an
 * extended-level learner usually sits the basic paper too).
 */
export const splitByLevel = <T extends { level: 'P' | 'R' }>(items: T[], filter: LevelFilterValue): { shown: T[]; folded: T[] } => {
  const p = items.filter((i) => i.level !== 'R');
  const r = items.filter((i) => i.level === 'R');
  return filter === 'P' ? { shown: p, folded: r } : { shown: [...p, ...r], folded: [] };
};
