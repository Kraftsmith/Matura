import { describe, expect, it } from 'vitest';
import { readingSetsByModule } from './data/reading';
import { validateReadingSets } from './readingCheck';
import { canSelfAccept, isItemCorrect, openVerdict, scoreOfSet, solvedAnswers, wordCount } from './listeningCheck';
import { parseHash } from './routing';
import { describeTarget, moduleTargets, parseTarget, targetKind, targetString } from './courseTargets';
import { homeworkItemStatus } from './homework';
import { emptyModuleProgress, emptyProgressState } from './progress-context';
import { mergeGuestProgress, withSetResult } from './progressOps';
import type { ReadingSet } from './types';

const set = (id: string) => readingSetsByModule.czlowiek.find((s) => s.id === id)!;
const anySet = (id: string) => Object.values(readingSetsByModule).flat().find((s) => s.id === id)!;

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
    const tooLong: ReadingSet = { ...headings, options: undefined, items: [{ id: '1', answer: ['one two three'], answerLanguage: 'en', maxWords: 2, evidence: headings.items[0].evidence }] };
    expect(validateReadingSets({ x: [tooLong] }).some((p) => p.includes('longer than 2 words'))).toBe(true);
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

  it('stop a set the screen would number or mark wrongly (Spec - Egzamin i luki §8.2)', () => {
    const headings = set('czl-czyt-1');
    const body = headings.texts[0].body;
    const extraParagraph: ReadingSet = { ...headings, texts: [{ ...headings.texts[0], body: `A short introduction.\n\n${body}` }] };
    expect(validateReadingSets({ x: [extraParagraph] }).some((p) => p.includes('one paragraph per item'))).toBe(true);
    expect(validateReadingSets({ x: [{ ...headings, items: [] }] }).some((p) => p.includes('no items'))).toBe(true);
    expect(validateReadingSets({ x: [{ ...headings, items: [headings.items[0], headings.items[0], ...headings.items.slice(2)] }] }).some((p) => p.includes('item id is used twice'))).toBe(true);
    // The evidence has to stand verbatim and once: a straight apostrophe for a curly one, or a phrase across a gap, would not be marked.
    const open = anySet('sp-czyt-1');
    const curly = open.items[0].evidence;
    expect(curly).toContain('’');
    const straight: ReadingSet = { ...open, items: [{ ...open.items[0], evidence: curly.replace(/[‘’]/g, "'") }, ...open.items.slice(1)] };
    expect(validateReadingSets({ x: [straight] }).some((p) => p.includes('evidence is not in the text'))).toBe(true);
    const twice: ReadingSet = { ...open, items: [{ ...open.items[0], evidence: 'volunteers' }, ...open.items.slice(1)] };
    expect(validateReadingSets({ x: [twice] }).some((p) => p.includes('times'))).toBe(true);
    const gapped: ReadingSet = { ...headings, format: 'gapped-text', texts: [{ body: 'One two [[1]] three four.' }], options: headings.options!.slice(0, 2), items: [{ ...headings.items[0], id: '1', answer: 'A', evidence: 'two three' }] };
    expect(validateReadingSets({ x: [gapped] }).some((p) => p.includes('evidence is not in the text'))).toBe(true);
  });
});

describe('open reading answers in the wrong language (Spec - Egzamin i luki §8.2, §17.6)', () => {
  const pl = anySet('sp-czyt-1');
  const en = anySet('zak-czyt-2');

  it('give an English answer to a Polish gap 0, with no self-acceptance', () => {
    const tail = pl.items[0];
    expect(openVerdict(pl, tail, 'tail walker')).toBe('wrongLanguage');
    expect(openVerdict(pl, tail, 'a volunteer')).toBe('wrongLanguage');
    expect(canSelfAccept(pl, tail, 'tail walker')).toBe(false);
    expect(isItemCorrect(pl, tail, 'tail walker', [tail.id])).toBe(false);
    // Half English, half the key: still English.
    expect(openVerdict(pl, pl.items[4], 'kawiarni near the playground')).toBe('wrongLanguage');
  });

  it('give a Polish answer to an English gap 0, with no self-acceptance', () => {
    expect(openVerdict(en, en.items[1], 'narzędzia')).toBe('wrongLanguage');
    expect(openVerdict(en, en.items[2], 'do wanny')).toBe('wrongLanguage');
    expect(canSelfAccept(en, en.items[2], 'do wanny')).toBe(false);
  });

  it('let a wrong answer in the right language be self-accepted, and say nothing of the language', () => {
    expect(openVerdict(pl, pl.items[4], 'placu zabaw')).toBe('wrong');
    expect(canSelfAccept(pl, pl.items[4], 'placu zabaw')).toBe(true);
    expect(openVerdict(pl, pl.items[0], 'osoba z obsługi')).toBe('wrong');
    expect(openVerdict(en, en.items[0], 'box')).toBe('wrong');
    expect(canSelfAccept(en, en.items[0], 'box')).toBe(true);
    expect(openVerdict(en, en.items[0], 'chemistry teacher')).toBe('wrong');
  });

  it('count a dash between spaces as no word and a hyphenated word as one', () => {
    expect(wordCount('5 – 10 minut')).toBe(3);
    expect(wordCount('well-known place')).toBe(2);
    expect(openVerdict(pl, pl.items[1], '5 – 10 minut')).not.toBe('tooLong');
  });
});

describe('answers the learner counted themselves', () => {
  it('stay with the best result they raised, so a new try does not leave it unmarked (§8.3)', () => {
    let m = withSetResult(emptyModuleProgress(), 'reading', 's', 60);
    m = withSetResult(m, 'reading', 's', 80, false, ['3']);
    expect(m.reading?.s).toMatchObject({ best: 80, attempts: 1, selfAccepted: ['3'] });
    // A weaker try later keeps the marks of the best.
    m = withSetResult(m, 'reading', 's', 40);
    expect(m.reading?.s).toMatchObject({ best: 80, last: 40, attempts: 2, selfAccepted: ['3'] });
    // The best reached again on its own: no marks.
    m = withSetResult(m, 'reading', 's', 80);
    expect(m.reading?.s.selfAccepted).toBeUndefined();
  });
});
