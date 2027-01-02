import type { ModuleResults } from '../../../src/admin/types.js';
import { countWords } from '../exam/words.js';

const fields = (v: unknown): [string, Record<string, unknown>][] =>
  v && typeof v === 'object' && !Array.isArray(v) ? Object.entries(v).filter((e): e is [string, Record<string, unknown>] => !!e[1] && typeof e[1] === 'object') : [];

const best = (v: unknown): Record<string, number> => Object.fromEntries(fields(v).flatMap(([id, r]) => (typeof r.best === 'number' ? [[id, r.best]] : [])));
const words = (text: unknown): number => (typeof text === 'string' ? countWords(text) : 0);

/**
 * A learner's saved module in numbers: their answers and texts stay on the server. The course's lists of tasks do not
 * load in a function, so which tasks are done is counted in the browser, with the function of the teacher's page.
 * The app wrote the data, but nothing checked its inside: whatever has another shape is left out.
 */
export const resultsOf = (data: Record<string, unknown>): ModuleResults => {
  const test = (data.test as { best?: unknown } | null | undefined)?.best;
  const essay = (data.essay as { text?: unknown } | null | undefined)?.text;
  return {
    ...(typeof test === 'number' && { test }),
    right: fields(data.testTasks).flatMap(([id, r]) => (r.correct === true ? [id] : [])),
    listening: best(data.listening),
    reading: best(data.reading),
    exercises: best(data.exercises),
    speaking: Object.fromEntries(fields(data.speaking).flatMap(([task, r]) => (Array.isArray(r.marks) ? [[task, r.marks.filter(Boolean).length]] : []))),
    essays: Object.fromEntries(fields(data.essays).map(([id, r]) => [id, words(r.text)])),
    ...(typeof essay === 'string' && { essay: words(essay) }),
  };
};
