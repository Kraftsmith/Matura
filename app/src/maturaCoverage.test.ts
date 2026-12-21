import { readingSetsByModule } from './data/reading';
import { describe, expect, it } from 'vitest';
import { courseCoverage, daysTo } from './maturaCoverage';
import { emptyModuleProgress, emptyProgressState } from './progress-context';
import { parseHash, toHash } from './routing';
import { examFacts, matura } from './data/exam';

describe('the Matura section', () => {
  it('has its own address', () => {
    expect(parseHash('#matura')).toMatchObject({ section: 'matura' });
    expect(toHash({ moduleId: 'czlowiek', section: 'matura' })).toBe('matura');
  });

  it('counts listening sets at the level and points at the first one not done', () => {
    const state = emptyProgressState();
    state.modules.czlowiek = { ...emptyModuleProgress(), listening: { 'czl-sl-1': { best: 80, last: 80, attempts: 1, lastAt: '2026-12-21' } } };
    const listening = courseCoverage('P', state).find((c) => c.part === 'listening')!;
    expect(listening).toEqual({ part: 'listening', total: 3, done: 1, next: 'czlowiek/sluchanie/czl-sl-2' });
    expect(courseCoverage('R', state).find((c) => c.part === 'listening')!.total).toBe(0);
  });

  it('counts reading sets and writing tasks at the level', () => {
    const pReading = Object.values(readingSetsByModule).flat().filter((s) => s.level === 'P').length;
    expect(courseCoverage('P', undefined).find((c) => c.part === 'reading')).toEqual({ part: 'reading', total: pReading, done: 0, next: 'czlowiek/czytanie/czl-czyt-1' });
    expect(courseCoverage('R', undefined).find((c) => c.part === 'writing')).toMatchObject({ total: 1, next: 'czlowiek/pisanie/czlowiek-r' });
    expect(courseCoverage('P', undefined).find((c) => c.part === 'writing')!.total).toBe(14);
  });

  it('counts days to the exam and stops after it', () => {
    expect(daysTo(matura.writtenDate, new Date('2027-05-05T10:00:00').getTime())).toBe(1);
    expect(daysTo(matura.writtenDate, new Date('2027-05-07T10:00:00').getTime())).toBeUndefined();
  });

  it('gives every fact a source and a date of checking', () => {
    for (const [id, f] of Object.entries(examFacts)) {
      expect(f.source, id).toBeTruthy();
      expect(f.sourceUrl, id).toMatch(/^https:\/\//);
      expect(f.checkedOn, id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});
