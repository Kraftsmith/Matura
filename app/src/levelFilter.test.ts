import { describe, expect, it } from 'vitest';
import { defaultLevelFilter, nextLevelChoice, splitByLevel } from './levelFilter';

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

  it('moves with the arrow keys like any radio group, round the ends; other keys do nothing', () => {
    expect(nextLevelChoice('P', 'ArrowRight')).toBe('R');
    expect(nextLevelChoice('R', 'ArrowDown')).toBe('all');
    expect(nextLevelChoice('all', 'ArrowRight')).toBe('P');
    expect(nextLevelChoice('P', 'ArrowLeft')).toBe('all');
    expect(nextLevelChoice('R', 'ArrowUp')).toBe('P');
    expect(nextLevelChoice('R', 'Home')).toBe('P');
    expect(nextLevelChoice('P', 'End')).toBe('all');
    expect(nextLevelChoice('P', 'Tab')).toBeUndefined();
    expect(nextLevelChoice('P', ' ')).toBeUndefined();
  });
});
