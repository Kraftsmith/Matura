import { describe, expect, it } from 'vitest';
import { LEVEL_FACTS, ORAL_POINTS, ORAL_THRESHOLD, dayMonth } from './facts';

describe('facts of the exam', () => {
  it('give the thresholds from the official per cent', () => {
    expect(LEVEL_FACTS.P).toMatchObject({ points: 60, threshold: 18, minutes: 120 });
    expect(LEVEL_FACTS.R).toMatchObject({ points: 60, threshold: null, minutes: 150 });
    expect([ORAL_POINTS, ORAL_THRESHOLD]).toEqual([30, 9]);
  });
  it('write a day in both languages', () => {
    expect(dayMonth('2026-12-29T12:00:00Z', 'pl')).toBe('29 grudnia');
    expect(dayMonth('2026-12-29T12:00:00Z', 'en')).toBe('29 December');
  });
});
