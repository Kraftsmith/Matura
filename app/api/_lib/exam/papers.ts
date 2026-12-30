import type { ExamPaper } from './paper.js';
import { p1 } from './papers/p1.js';
import { p2 } from './papers/p2.js';
import { p3 } from './papers/p3.js';
import { r1 } from './papers/r1.js';
import { r2 } from './papers/r2.js';

/** Every written paper, in the order the learner sees them. */
export const papers: readonly ExamPaper[] = [p1, p2, p3, r1, r2];

export const paperById = (id: unknown): ExamPaper | undefined => papers.find((p) => p.id === id);
