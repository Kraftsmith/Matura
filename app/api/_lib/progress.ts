import { isModuleId } from './notes.js';

/** Far above any real module; stops a learner filling the database with whatever they like. */
const MAX_BYTES = 256 * 1024;

const stringArray = (v: unknown) => Array.isArray(v) && v.every((s) => typeof s === 'string');

/** One module of a learner's work: what they did in it and the flashcards they added to it. */
export const validModuleData = (v: unknown): v is { module?: Record<string, unknown>; cards?: unknown[] } => {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return false;
  const { module, cards } = v as { module?: { mastered?: unknown; review?: unknown }; cards?: unknown };
  if (module !== undefined && (typeof module !== 'object' || !stringArray(module.mastered) || !stringArray(module.review))) return false;
  if (cards !== undefined && !Array.isArray(cards)) return false;
  return JSON.stringify(v).length <= MAX_BYTES;
};

/** How many mock oral exams the server keeps; the app sends only the latest ones. */
export const MAX_ORAL_MOCKS = 50;
const ORAL_TASKS = ['rola', 'opis', 'material'];
const MARKS = ['none', 'addressed', 'developed'];

/** Finished mock oral exams (Spec - Egzamin i luki §7.5): the date, the drawn tasks and the learner's four marks for each. */
export const validOralMocks = (v: unknown): boolean => {
  if (v === undefined) return true;
  if (!Array.isArray(v) || v.length > MAX_ORAL_MOCKS) return false;
  return v.every((r) => {
    if (!r || typeof r !== 'object') return false;
    const { at, tasks } = r as { at?: unknown; tasks?: unknown };
    if (typeof at !== 'string' || at.length > 40 || !Array.isArray(tasks) || tasks.length > 3) return false;
    return tasks.every((t) => {
      const { task, moduleId, marks } = (t ?? {}) as { task?: unknown; moduleId?: unknown; marks?: unknown };
      return ORAL_TASKS.includes(task as string) && isModuleId(moduleId as string) && Array.isArray(marks) && marks.length === 4 && marks.every((m) => MARKS.includes(m as string));
    });
  });
};

export const validModuleKey = (id: string | null): id is string => isModuleId(id);

/** Back to the shape the app keeps in memory (ProgressState). */
export const toProgressState = (rows: Record<string, unknown>[], meta: unknown) => {
  const modules: Record<string, unknown> = {};
  const cards: Record<string, unknown> = {};
  for (const row of rows) {
    const data = row.data as { module?: unknown; cards?: unknown };
    if (data.module) modules[row.module_id as string] = data.module;
    if (data.cards) cards[row.module_id as string] = data.cards;
  }
  return { version: 1, modules, cards, ...(meta as object) };
};
