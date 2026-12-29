import type { ExamPaper } from './paper.js';
import { p1 } from './papers/p1.js';

/** Every written paper, in the order the learner sees them. */
export const papers: readonly ExamPaper[] = [p1];

export const paperById = (id: unknown): ExamPaper | undefined => papers.find((p) => p.id === id);
