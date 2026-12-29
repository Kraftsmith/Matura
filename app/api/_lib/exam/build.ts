import type { ExamItem, ExamKey, ExamTask, ReviewLink } from '../../../src/exam/types.js';

/** An item as it is written: the question and its key side by side. */
export interface WrittenItem extends Omit<ExamItem, 'id'> {
  answer: string | string[];
  strict?: boolean;
  evidence?: string;
  why: string;
  review?: ReviewLink;
}

export type WrittenTask = Omit<ExamTask, 'n' | 'items'> & { items: WrittenItem[] };

/** Numbers the tasks and items in order and takes the key apart from the questions. */
export const assemble = (written: readonly WrittenTask[]): { tasks: ExamTask[]; keys: Record<string, ExamKey> } => {
  const keys: Record<string, ExamKey> = {};
  const tasks = written.map(({ items, ...task }, i): ExamTask => ({
    ...task,
    n: i + 1,
    items: items.map(({ answer, strict, evidence, why, review, ...item }, j): ExamItem => {
      const id = `${i + 1}.${j + 1}`;
      keys[id] = { answer, strict, evidence, explanationPl: why, review };
      return { id, ...item };
    }),
  }));
  return { tasks, keys };
};
