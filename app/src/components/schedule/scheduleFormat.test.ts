import { describe, expect, it } from 'vitest';
import { freePaperNames, type TFunction } from './scheduleFormat';

const t = ((key: string, vars?: { n: number }) => (vars ? `${key} ${vars.n}` : key)) as unknown as TFunction;

describe('the free papers named to the teacher', () => {
  it('carry their level, as both levels have a paper 1', () => {
    const papers = [{ id: 'p1', free: true }, { id: 'p2', free: false }, { id: 'r1', free: true }];
    expect(freePaperNames(t, papers)).toBe('exam.paper 1 (exam.level.P), exam.paper 1 (exam.level.R)');
    expect(freePaperNames(t, [papers[0], { id: 'r1', free: false }])).toBe('exam.paper 1 (exam.level.P)');
  });
});
