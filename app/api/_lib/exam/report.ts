import { papers } from './papers.js';
import { validatePapers } from './validate.js';

/** What the build checks (vite.config.ts); the functions do not load it. */
export const examReport = (): string[] => validatePapers(papers);
