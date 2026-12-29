import { describe, expect, it } from 'vitest';
import { validCheck } from '../../api/_lib/exam/writing';
import type { WritingCheck } from './types';
import { checkOf, draftOf, isFull } from './writingDraft';

const P: WritingCheck = { level: 'P', bullets: [2, 1, 2, 0], spojnosc: 2, zakres: 1, poprawnosc: 2 };
const R: WritingCheck = { level: 'R', content: [2, 1, 2, 0, 1], form: [1, 0, 1, 0], spojnosc: 2, zakres: 3, poprawnosc: 1 };

describe('marks of the text', () => {
  it.each([P, R])('come back from what was saved', (check) => {
    const draft = draftOf(check.level, check);
    expect(isFull(draft, false)).toBe(true);
    expect(checkOf(check.level, draft, false)).toEqual(check);
    expect(validCheck(checkOf(check.level, draft, false), check.level)).toBe(true);
  });
  it.each(['P', 'R'] as const)('all have to be chosen (%s)', (level) => {
    const empty = draftOf(level, null);
    expect(isFull(empty, false)).toBe(false);
    const content = { ...empty, content: empty.content.map(() => 0), form: empty.form.map(() => 0) };
    expect(isFull(content, false)).toBe(false);
    // A short text gets points for the content only.
    expect(isFull(content, true)).toBe(true);
    expect(checkOf(level, { ...content, zakres: 3 }, true)).toMatchObject({ spojnosc: 0, zakres: 0, poprawnosc: 0 });
  });
});
