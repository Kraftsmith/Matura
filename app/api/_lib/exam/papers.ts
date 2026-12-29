import type { ExamPaper } from './paper.js';

/** Every written paper, in the order the learner sees them. */
export const papers: readonly ExamPaper[] = [];

export const paperById = (id: unknown): ExamPaper | undefined => papers.find((p) => p.id === id);
