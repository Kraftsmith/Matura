import { describe, expect, it } from 'vitest';
import type { ListeningSet } from './types';
import { listeningSetsByModule, validateListeningSets } from './data/listening';
import { canSelfAccept, isItemCorrect, keyText, openVerdict, scoreOfSet, solvedAnswers } from './listeningCheck';
import { emptyModuleProgress, emptyProgressState } from './progress-context';
import { mergeGuestProgress, withListeningResult } from './progressOps';
import { parseTarget, targetKind, describeTarget, moduleTargets } from './courseTargets';
import { parseHash, toHash } from './routing';
import { homeworkItemStatus, workForItem } from './homework';
import type { HomeworkItem } from './schedule';

const set = (id: string): ListeningSet => listeningSetsByModule.czlowiek.find((s) => s.id === id)!;

describe('listening data', () => {
  it('has no broken keys, missing evidence or unknown formats', () => {
    expect(validateListeningSets()).toEqual([]);
  });

  it('catches evidence that is not in the transcript and a key outside the letters', () => {
    const broken: ListeningSet = { ...set('czl-sl-2'), id: 'x-sl-1', items: [{ ...set('czl-sl-2').items[0], answer: 'D', evidence: 'not in the recording' }] };
    const problems = validateListeningSets({ test: [broken] });
    expect(problems.some((p) => p.includes('evidence'))).toBe(true);
    expect(problems.some((p) => p.includes('letters'))).toBe(true);
  });

  it('gives a matching set one extra statement', () => {
    const s = set('czl-sl-1');
    expect(s.options!.length).toBe(s.items.length + 1);
  });

  it('has the three basic-level tasks of the 2026 paper: 5 + 6 + 4 points, with a fifth gap by the rule of five questions', () => {
    expect(listeningSetsByModule.czlowiek.filter((s) => s.level === 'P').map((s) => s.items.length)).toEqual([5, 6, 5]);
  });

  it('takes II.9 only at the extended level and wants one gap in a sentence to complete', () => {
    const p = set('czl-sl-3');
    expect(validateListeningSets({ test: [{ ...p, id: 'x-sl-1', requirements: ['II.9'] }] }).some((m) => m.includes('requirement'))).toBe(true);
    expect(validateListeningSets({ test: [{ ...p, id: 'x-sl-1', level: 'R', requirements: ['II.9'] }] })).toEqual([]);
    const noGap: ListeningSet = { ...p, id: 'x-sl-2', level: 'R', format: 'sentence-completion', items: [{ ...p.items[0], prompt: 'The first meeting is on Thursday.' }] };
    expect(validateListeningSets({ test: [noGap] }).some((m) => m.includes('one gap'))).toBe(true);
  });
});

describe('checking listening answers', () => {
  it('marks closed items by the letter', () => {
    const s = set('czl-sl-2');
    expect(isItemCorrect(s, s.items[0], 'B')).toBe(true);
    expect(isItemCorrect(s, s.items[0], 'A')).toBe(false);
    expect(isItemCorrect(s, s.items[0], '')).toBe(false);
    expect(keyText(s, s.items[0])).toBe('B. To ask her to meet someone instead of her.');
  });

  it('accepts any listed form of an open answer, whatever the case and spaces', () => {
    const s = set('czl-sl-3');
    expect(openVerdict(s, s.items[0], 'Half past  two')).toBe('right');
    expect(openVerdict(s, s.items[0], '2:30')).toBe('right');
    expect(openVerdict(s, s.items[0], '')).toBe('empty');
  });

  it('does not let the learner accept a misspelt number, time or frequent word', () => {
    const s = set('czl-sl-3');
    const twice = s.items[2];
    expect(openVerdict(s, twice, 'twise')).toBe('wrong');
    expect(canSelfAccept(s, twice, 'twise')).toBe(false);
    expect(isItemCorrect(s, twice, 'twise', [twice.id])).toBe(false);
  });

  it('counts an open answer the learner accepted where the key allows it', () => {
    const s = set('czl-sl-3');
    const photo = s.items[1];
    expect(canSelfAccept(s, photo, 'passport photo')).toBe(true);
    expect(isItemCorrect(s, photo, 'passport photo')).toBe(false);
    expect(isItemCorrect(s, photo, 'passport photo', [photo.id])).toBe(true);
  });

  it('scores the key as full marks', () => {
    for (const s of listeningSetsByModule.czlowiek) expect(scoreOfSet(s, solvedAnswers(s)).percent).toBe(100);
  });
});

describe('listening progress and homework', () => {
  it('keeps the best result, and an accepted answer is not a new attempt', () => {
    let m = withListeningResult(emptyModuleProgress(), 'czl-sl-1', 60);
    m = withListeningResult(m, 'czl-sl-1', 40);
    m = withListeningResult(m, 'czl-sl-1', 80, false);
    expect(m.listening?.['czl-sl-1']).toMatchObject({ best: 80, last: 80, attempts: 2 });
  });

  it('adds a guest’s listening work to the account', () => {
    const guest = emptyProgressState();
    guest.modules.czlowiek = { ...emptyModuleProgress(), listeningWork: { 'czl-sl-1': { answers: { '1': 'A' }, checked: true, at: '2026-12-21' } } };
    const merged = mergeGuestProgress(emptyProgressState(), guest);
    expect(merged.modules.czlowiek.listeningWork?.['czl-sl-1'].answers['1']).toBe('A');
  });

  it('gives every set an address and a homework target that counts by itself', () => {
    expect(parseHash('#czlowiek/sluchanie/czl-sl-2')).toEqual({ moduleId: 'czlowiek', section: 'sluchanie', item: 'czl-sl-2' });
    expect(parseHash('#czlowiek/sluchanie/nope')).toEqual({ moduleId: 'czlowiek', section: 'sluchanie', item: undefined });
    expect(toHash({ moduleId: 'czlowiek', section: 'sluchanie', item: 'czl-sl-2' })).toBe('czlowiek/sluchanie/czl-sl-2');
    const target = parseTarget('czlowiek/sluchanie/czl-sl-2')!;
    expect(targetKind(target)).toBe('exercise');
    expect(describeTarget(target)?.item).toEqual({ text: 'Wygląd i charakter', key: 'hw.listeningN', n: 2 });
    expect(moduleTargets('czlowiek').filter((t) => t.section === 'sluchanie').map((t) => t.item)).toEqual(['czl-sl-1', 'czl-sl-2', 'czl-sl-3', 'czl-sl-4']);
  });

  it('shows the teacher the result and the answers of a listening set', () => {
    const state = emptyProgressState();
    state.modules.czlowiek = withListeningResult(
      { ...emptyModuleProgress(), listeningWork: { 'czl-sl-2': { answers: { '1': 'B', '2': 'A' }, checked: true, at: '2026-12-21T10:00:00Z' } } },
      'czl-sl-2',
      20,
    );
    const item: HomeworkItem = { kind: 'link', target: 'czlowiek/sluchanie/czl-sl-2' } as HomeworkItem;
    const work = workForItem(item, state);
    expect(work?.answers?.slice(0, 2)).toEqual([
      { label: '1. Why is Kate calling Ola?', answer: 'B. To ask her to meet someone instead of her.', correct: true },
      { label: '2. How will Ola recognise Jack?', answer: 'A. He has long curly hair.', correct: false, expected: 'C. He will be carrying a red bag.' },
    ]);
    // Checked with questions left empty: they are in the list and in the total.
    expect(work?.answers?.[2]).toMatchObject({ answer: '', correct: false });
    expect(work?.score).toEqual({ correct: 1, total: 6 });
    const status = homeworkItemStatus(item, state, '2026-01-01T00:00:00Z');
    expect(status.state).toBe('done');
    expect(status.evidence).toMatchObject({ kind: 'exercise', score: { value: 20, unit: 'percent' }, warn: true });
  });
});
