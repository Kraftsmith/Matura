import { allModules } from '../data/modulesData';
import { moduleTaskCount } from '../maturaCoverage';
import type { ModuleProgress } from '../progress-context';
import { addDays, clockOf, dayOf, today } from '../time';
import { monthOf } from './chart';
import type { AdminPerson, ModuleResults } from './types';

export interface PersonRow extends Omit<AdminPerson, 'modules' | 'level'> {
  /** Tasks done, as on the teacher's page. */
  exercises: number;
}

const each = <T, U>(record: Record<string, T>, f: (v: T) => U): Record<string, U> => Object.fromEntries(Object.entries(record).map(([id, v]) => [id, f(v)]));

/** The numbers of the server back in the shape of a learner's progress, for `moduleTaskCount`: the rule for a task done stays in one place. */
export const progressOf = (r: ModuleResults): ModuleProgress => {
  const result = (best: number) => ({ best, last: best, attempts: 1, lastAt: '' });
  const text = (words: number) => ({ text: 'x '.repeat(words), at: '' });
  return {
    mastered: [],
    review: [],
    ...(r.test !== undefined && { test: result(r.test) }),
    testTasks: Object.fromEntries(r.right.map((id) => [id, { answer: '', correct: true, attempts: 1, lastAt: '' }])),
    listening: each(r.listening, result),
    reading: each(r.reading, result),
    exercises: each(r.exercises, result),
    speaking: each(r.speaking, (marked) => ({ marks: Array.from({ length: marked }, () => 'none' as const), at: '' })),
    essays: each(r.essays, text),
    ...(r.essay !== undefined && { essay: text(r.essay) }),
  };
};

export const rowsOf = (people: AdminPerson[]): PersonRow[] =>
  people.map(({ modules, level, ...person }) => ({
    ...person,
    exercises: allModules.reduce((sum, m) => sum + (modules[m.id] ? moduleTaskCount(m, { version: 1, modules: { [m.id]: progressOf(modules[m.id]) } }, level).done : 0), 0),
  }));

export type SortKey = 'name' | 'role' | 'signedUp' | 'lastActive' | 'exams' | 'exercises';
export const textOfPerson = (r: PersonRow) => `${r.name} ${r.email}`;

/** "today", "yesterday", "12 Feb 2027". */
export const dayText = (iso: string): string => {
  const day = dayOf(iso);
  if (day === today()) return 'today';
  if (day === addDays(today(), -1)) return 'yesterday';
  return `${Number(day.slice(8))} ${monthOf(day)} ${day.slice(0, 4)}`;
};

/** "today, 14:20", or "never". */
export const momentText = (iso: string | null): string => (iso ? `${dayText(iso)}, ${clockOf(iso)}` : 'never');
