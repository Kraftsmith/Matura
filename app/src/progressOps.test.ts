import { describe, expect, it } from 'vitest';
import { emptyModuleProgress, emptyProgressState, type ModuleProgress, type ProgressState } from './progress-context';
import { countGuestWork, mergeGuestProgress, opSetCardStatus, withTaskResults } from './progressOps';
import type { UserFlashcard } from './types';
import { essaysOf, legacyPromptId } from './writing';

const card = (front: string): UserFlashcard => ({
  id: `u-${front}`,
  front,
  partOfSpeech: 'noun',
  backMeaningPl: front,
  exampleSentence: '',
  category: 'x',
  source: 'manual',
  createdAt: '2026-01-01T00:00:00.000Z',
});

const guest = (): ProgressState => ({
  version: 1,
  modules: {
    czlowiek: {
      mastered: ['czl-1'],
      review: ['czl-2'],
      gapWork: { 'czl-txt-1': { values: ['a'], checked: true, at: 't' }, 'czl-txt-2': { values: ['b'], checked: true, revealed: true, at: 't' } },
      exerciseWork: { 'czl-sj-1': { answers: { a: 'b' }, checked: true, at: 't' } },
      test: { best: 90, last: 90, attempts: 1, lastAt: 't' },
    },
  },
  cards: { czlowiek: [card('scruffy'), card('stubborn')] },
});

describe('guest progress moving into an account', () => {
  it('counts what the guest checked and wrote, not what was revealed', () => {
    expect(countGuestWork(guest())).toEqual({ exercises: 3, cards: 2 });
    expect(countGuestWork(emptyProgressState())).toEqual({ exercises: 0, cards: 0 });
  });

  it('takes a whole topic the account has not touched', () => {
    const merged = mergeGuestProgress(emptyProgressState(), guest());
    expect(merged.modules.czlowiek.test?.best).toBe(90);
    expect(merged.cards?.czlowiek.map((c) => c.front)).toEqual(['scruffy', 'stubborn']);
  });

  it('keeps the account\'s work and adds only what it lacks', () => {
    const account: ProgressState = {
      version: 1,
      modules: {
        czlowiek: {
          mastered: ['czl-2'],
          review: [],
          gapWork: { 'czl-txt-1': { values: ['mine'], checked: true, at: 't' } },
          test: { best: 95, last: 95, attempts: 2, lastAt: 't' },
        },
      },
      cards: { czlowiek: [card('Scruffy')] },
    };
    const merged = mergeGuestProgress(account, guest());
    const m = merged.modules.czlowiek;
    expect(m.gapWork?.['czl-txt-1'].values).toEqual(['mine']);
    expect(m.gapWork?.['czl-txt-2']).toBeDefined();
    expect(m.exerciseWork?.['czl-sj-1']).toBeDefined();
    expect(m.test?.best).toBe(95);
    // The account already decided about czl-2; czl-1 is new.
    expect(m.mastered).toEqual(['czl-2', 'czl-1']);
    expect(m.review).toEqual([]);
    expect(merged.cards?.czlowiek.map((c) => c.front)).toEqual(['Scruffy', 'stubborn']);
  });

  it('card statuses move a card between the lists', () => {
    const s = opSetCardStatus(opSetCardStatus(emptyProgressState(), 'czlowiek', 'c1', 'review'), 'czlowiek', 'c1', 'mastered');
    expect(s.modules.czlowiek).toMatchObject({ mastered: ['c1'], review: [] });
  });
});

describe('results of single tasks of the test', () => {
  const at = '2026-11-29T10:00:00.000Z';

  it('keeps the last answer of each task, its time and the number of attempts', () => {
    const once = withTaskResults(emptyModuleProgress(), [{ id: 't1', answer: ' looks ', correct: false }], at);
    expect(once.testTasks).toEqual({ t1: { answer: 'looks', correct: false, attempts: 1, lastAt: at } });
    const twice = withTaskResults(once, [{ id: 't1', answer: 'look', correct: true }, { id: 't2', answer: 'is', correct: true }], '2026-11-30T10:00:00.000Z');
    expect(twice.testTasks).toEqual({
      t1: { answer: 'look', correct: true, attempts: 2, lastAt: '2026-11-30T10:00:00.000Z' },
      t2: { answer: 'is', correct: true, attempts: 1, lastAt: '2026-11-30T10:00:00.000Z' },
    });
    expect(once.testTasks?.t1.attempts).toBe(1);
  });

  it('a task checked empty was not attempted', () => {
    const m = emptyModuleProgress();
    expect(withTaskResults(m, [{ id: 't1', answer: '  ', correct: false }], at)).toBe(m);
  });

  it('come over from the guest, the account\'s own first', () => {
    const account: ProgressState = { ...emptyProgressState(), modules: { czlowiek: { ...emptyModuleProgress(), testTasks: { t1: { answer: 'mine', correct: true, attempts: 1, lastAt: at } } } } };
    const guest: ProgressState = { ...emptyProgressState(), modules: { czlowiek: withTaskResults(emptyModuleProgress(), [{ id: 't1', answer: 'guest', correct: false }, { id: 't2', answer: 'guest', correct: true }], at) } };
    const merged = mergeGuestProgress(account, guest).modules.czlowiek.testTasks;
    expect(merged?.t1.answer).toBe('mine');
    expect(merged?.t2.answer).toBe('guest');
  });
});

describe('guest work that is not an exercise', () => {
  const only = (m: Partial<ModuleProgress>): ProgressState => ({ ...emptyProgressState(), modules: { czlowiek: { ...emptyModuleProgress(), ...m } } });
  const at = '2026-12-01T10:00:00.000Z';

  it('counts an essay, a test checked task by task and the oral notes, so they are offered and not dropped', () => {
    expect(countGuestWork(only({ essays: { 'czlowiek-p': { text: 'My friend is kind.', at } } }))).toEqual({ exercises: 1, cards: 0 });
    expect(countGuestWork(only({ essay: { text: 'An old essay.', at } }))).toEqual({ exercises: 1, cards: 0 });
    expect(countGuestWork(only({ testTasks: { t1: { answer: 'is', correct: true, attempts: 1, lastAt: at } } }))).toEqual({ exercises: 1, cards: 0 });
    expect(countGuestWork(only({ testWork: { answers: { t1: 'is' }, checked: { t1: true } } }))).toEqual({ exercises: 1, cards: 0 });
    expect(countGuestWork(only({ pictureNotes: { 1: 'a girl in a park', 2: 'she smiles' } }))).toEqual({ exercises: 1, cards: 0 });
    // The finished test and its tasks are one test.
    expect(countGuestWork(only({ test: { best: 50, last: 50, attempts: 1, lastAt: at }, testTasks: { t1: { answer: 'is', correct: true, attempts: 1, lastAt: at } } })).exercises).toBe(1);
  });

  it('does not count what holds no text', () => {
    expect(countGuestWork(only({ essays: { 'czlowiek-r': { text: '  ', at, topicIndex: 1 } }, pictureNotes: { 1: ' ' }, testWork: { answers: { t1: 'is' }, checked: {} } }))).toEqual({ exercises: 0, cards: 0 });
  });
});

describe('merging guest work into an account, nothing lost', () => {
  const at = '2026-12-01T10:00:00.000Z';
  const later = '2026-12-02T10:00:00.000Z';
  const state = (m: Partial<ModuleProgress>): ProgressState => ({ ...emptyProgressState(), modules: { czlowiek: { ...emptyModuleProgress(), ...m } } });
  const merge = (account: Partial<ModuleProgress>, guest: Partial<ModuleProgress>) => mergeGuestProgress(state(account), state(guest)).modules.czlowiek;
  const legacy = legacyPromptId('czlowiek');
  const other = legacy === 'czlowiek-p' ? 'czlowiek-r' : 'czlowiek-p';

  it('keeps the account\'s old single essay when the guest wrote the same task, and adds the guest\'s other essays', () => {
    const m = merge({ essay: { text: 'The account wrote this long ago.', at } }, { essays: { [legacy]: { text: 'A guest draft.', at: later }, [other]: { text: 'The guest wrote this.', at: later } } });
    expect(m.essay).toBeUndefined();
    expect(essaysOf(m, 'czlowiek')[legacy].text).toBe('The account wrote this long ago.');
    expect(essaysOf(m, 'czlowiek')[other].text).toBe('The guest wrote this.');
  });

  it('keeps the account\'s essay of a task over the guest\'s, unless the account\'s has no text', () => {
    const m = merge(
      { essays: { [legacy]: { text: 'Mine.', at }, [other]: { text: '', at, topicIndex: 1 } } },
      { essays: { [legacy]: { text: 'Guest.', at: later }, [other]: { text: 'Guest text.', at: later } } },
    );
    expect(m.essays?.[legacy].text).toBe('Mine.');
    expect(m.essays?.[other].text).toBe('Guest text.');
  });

  it('brings the guest\'s old single essay to an account without one, and leaves the account\'s alone when the guest wrote none', () => {
    expect(essaysOf(merge({}, { essay: { text: 'Guest essay.', at } }), 'czlowiek')[legacy].text).toBe('Guest essay.');
    const untouched = merge({ essay: { text: 'Mine.', at } }, { gapWork: {} });
    expect(untouched.essay?.text).toBe('Mine.');
    expect(untouched.essays).toBeUndefined();
  });

  it('keeps the better best of an exercise, a reading and a listening set, the later check and every attempt', () => {
    const result = (best: number, last: number, attempts: number, lastAt: string) => ({ best, last, attempts, lastAt });
    const m = merge(
      { exercises: { e1: result(60, 60, 2, at) }, reading: { r1: result(90, 70, 1, later) }, listening: { l1: result(40, 40, 1, at) } },
      { exercises: { e1: result(100, 100, 1, later), e2: result(50, 50, 1, at) }, reading: { r1: result(80, 80, 1, at) }, listening: { l1: result(75, 75, 3, later) } },
    );
    expect(m.exercises).toEqual({ e1: result(100, 100, 3, later), e2: result(50, 50, 1, at) });
    expect(m.reading).toEqual({ r1: result(90, 70, 2, later) });
    expect(m.listening).toEqual({ l1: result(75, 75, 4, later) });
  });

  it('keeps the learner\'s own marks ("Uznaję") with the best result they belong to', () => {
    const result = (best: number, lastAt: string, selfAccepted?: string[]) => ({ best, last: best, attempts: 1, lastAt, ...(selfAccepted ? { selfAccepted } : {}) });
    const guestBetter = merge({ reading: { r1: result(50, later, ['2']) } }, { reading: { r1: result(100, at, ['4']) } });
    expect(guestBetter.reading?.r1).toEqual({ best: 100, last: 50, attempts: 2, lastAt: later, selfAccepted: ['4'] });
    const accountBetter = merge({ listening: { l1: result(90, at) } }, { listening: { l1: result(60, later, ['1']) } });
    expect(accountBetter.listening?.l1).toEqual({ best: 90, last: 60, attempts: 2, lastAt: later });
  });

  it('keeps the better best of a gap-fill, with the account\'s answers', () => {
    const m = merge({ gapWork: { g1: { values: ['mine'], checked: true, best: 2, at } } }, { gapWork: { g1: { values: ['guest'], checked: true, best: 5, at: later } } });
    expect(m.gapWork?.g1).toEqual({ values: ['mine'], checked: true, best: 5, at });
  });

  it('joins the oral notes question by question; the account\'s note wins unless it is empty', () => {
    const m = merge({ pictureNotes: { 1: 'mine', 2: '' } }, { pictureNotes: { 1: 'guest', 2: 'guest two', 3: 'guest three' } });
    expect(m.pictureNotes).toEqual({ 1: 'mine', 2: 'guest two', 3: 'guest three' });
    expect(merge({ pictureNotes: { 1: 'mine' } }, {}).pictureNotes).toEqual({ 1: 'mine' });
  });
});

