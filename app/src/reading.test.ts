import { describe, expect, it } from 'vitest';
import { readingSetsByModule } from './data/reading';
import { validateReadingSets } from './readingCheck';
import { isItemCorrect, scoreOfSet, solvedAnswers } from './listeningCheck';
import { parseHash } from './routing';
import { describeTarget, moduleTargets, parseTarget, targetKind, targetString } from './courseTargets';
import { homeworkItemStatus } from './homework';
import { emptyModuleProgress, emptyProgressState } from './progress-context';
import { mergeGuestProgress, withSetResult } from './progressOps';
import type { ReadingSet } from './types';

const set = (id: string) => readingSetsByModule.czlowiek.find((s) => s.id === id)!;

describe('reading sets', () => {
  it('have a valid key, evidence in the text and the paper format', () => {
    expect(validateReadingSets()).toEqual([]);
  });

  it('catch broken data', () => {
    const headings = set('czl-czyt-1');
    const broken: ReadingSet = { ...headings, options: headings.options!.slice(0, 5), items: [{ ...headings.items[0], answer: 'Z', evidence: 'not in the text at all' }] };
    const problems = validateReadingSets({ czlowiek: [broken] });
    expect(problems.some((p) => p.includes('not one of the letters'))).toBe(true);
    expect(problems.some((p) => p.includes('evidence is not in the text'))).toBe(true);
    expect(problems.some((p) => p.includes('needs 3 options'))).toBe(true);
    const gapped: ReadingSet = { ...headings, format: 'gapped-text', texts: [{ body: 'One [[2]] two [[1]].' }], options: headings.options!.slice(0, 2), items: [{ ...headings.items[0], id: '1' }] };
    expect(validateReadingSets({ x: [gapped] }).some((p) => p.includes('gaps'))).toBe(true);
    const open: ReadingSet = { ...headings, options: undefined, items: [{ id: '1', answer: ['a'], evidence: headings.items[0].evidence }] };
    expect(validateReadingSets({ x: [open] }).some((p) => p.includes('language of the answer'))).toBe(true);
  });

  it('score with the shared checks; the key scores 100%', () => {
    const s = set('czl-czyt-2');
    expect(scoreOfSet(s, solvedAnswers(s)).percent).toBe(100);
    const wrong = s.items[0].answer === 'A' ? 'B' : 'A';
    expect(isItemCorrect(s, s.items[0], wrong)).toBe(false);
  });

  it('have an address, a homework target that counts itself, and progress that merges', () => {
    expect(parseHash('#czlowiek/czytanie/czl-czyt-1')).toMatchObject({ section: 'czytanie', item: 'czl-czyt-1' });
    expect(parseHash('#czlowiek/czytanie/nope').item).toBeUndefined();
    const target = parseTarget('czlowiek/czytanie/czl-czyt-1')!;
    expect(targetKind(target)).toBe('exercise');
    expect(describeTarget(target)?.item?.key).toBe('hw.readingN');
    expect(moduleTargets('czlowiek').map(targetString)).toContain('czlowiek/czytanie/czl-czyt-2');

    const state = emptyProgressState();
    state.modules.czlowiek = withSetResult(emptyModuleProgress(), 'reading', 'czl-czyt-1', 75);
    const item = { id: 'i', position: 0, kind: 'link' as const, target: 'czlowiek/czytanie/czl-czyt-1', text: '', createdAt: '2020-01-01T00:00:00Z' };
    expect(homeworkItemStatus(item, state, '2020-01-01T00:00:00Z')).toMatchObject({ state: 'done', evidence: { kind: 'exercise', score: { value: 75 } } });

    const account = emptyProgressState();
    account.modules.czlowiek = emptyModuleProgress();
    expect(mergeGuestProgress(account, state).modules.czlowiek.reading?.['czl-czyt-1']?.best).toBe(75);
  });
});
