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

/** The switch's choices in the order it shows them. */
export const LEVEL_CHOICES: LevelFilterValue[] = ['P', 'R', 'all'];

/** Where an arrow key, Home or End moves the switch, as in any radio group; undefined for any other key. */
export const nextLevelChoice = (value: LevelFilterValue, key: string): LevelFilterValue | undefined => {
  if (key === 'Home') return LEVEL_CHOICES[0];
  if (key === 'End') return LEVEL_CHOICES[LEVEL_CHOICES.length - 1];
  const step = key === 'ArrowRight' || key === 'ArrowDown' ? 1 : key === 'ArrowLeft' || key === 'ArrowUp' ? -1 : 0;
  if (!step) return undefined;
  const at = LEVEL_CHOICES.indexOf(value);
  return LEVEL_CHOICES[(at + step + LEVEL_CHOICES.length) % LEVEL_CHOICES.length];
};
