import type { WritingPromptP } from '../../../src/types/index.js';
import { isFreeAccountModule } from '../../../src/data/access.js';
import { writingPromptsByModule } from '../../../src/data/writingPrompts.js';
import type { WritingTask } from './writing.js';

/** A writing task of a module at the basic level, from our own data: the browser sends only its id, so nothing else can be marked. */
export const moduleTask = (id: unknown): { id: string; free: boolean; task: WritingTask } | null => {
  for (const [moduleId, prompts] of Object.entries(writingPromptsByModule)) {
    const p = prompts.find((x): x is WritingPromptP => x.id === id && x.level === 'P');
    if (p) return { id: p.id, free: isFreeAccountModule(moduleId), task: { type: p.type, promptPl: p.taskPrompt, bullets: p.bulletPoints } };
  }
  return null;
};
