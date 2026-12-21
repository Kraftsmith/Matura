import { describe, expect, it } from 'vitest';
import { defaultLevelFilter, splitByLevel } from './levelFilter';

describe('the level switch', () => {
  it('starts from the profile; a teacher or a learner without a level sees everything', () => {
    expect(defaultLevelFilter('student', 'podstawowa')).toBe('P');
    expect(defaultLevelFilter('student', 'rozszerzona')).toBe('R');
    expect(defaultLevelFilter('student', undefined)).toBe('all');
    expect(defaultLevelFilter('teacher', 'podstawowa')).toBe('all');
  });

  it('folds R tasks away at the basic level and puts P first otherwise', () => {
    const items = [{ id: 1, level: 'R' as const }, { id: 2, level: 'P' as const }, { id: 3, level: 'R' as const }];
    expect(splitByLevel(items, 'P')).toEqual({ shown: [items[1]], folded: [items[0], items[2]] });
    expect(splitByLevel(items, 'R').shown.map((i) => i.id)).toEqual([2, 1, 3]);
    expect(splitByLevel(items, 'all')).toEqual(splitByLevel(items, 'R'));
  });
});
