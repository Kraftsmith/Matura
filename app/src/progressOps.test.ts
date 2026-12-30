import { describe, expect, it } from 'vitest';
import { emptyModuleProgress, emptyProgressState, type ModuleProgress, type ProgressState } from './progress-context';
import { mergeGuestProgress, opSetCardStatus, withTaskResults } from './progressOps';
import type { ElementMark, UserFlashcard } from './types';
import { checkRun } from './itemWork';
import { allModules } from './data/modulesData';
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

describe('merging guest work into an account, nothing lost', () => {
  const at = '2026-12-01T10:00:00.000Z';
  const later = '2026-12-02T10:00:00.000Z';
  const state = (m: Partial<ModuleProgress>): ProgressState => ({ ...emptyProgressState(), modules: { czlowiek: { ...emptyModuleProgress(), ...m } } });
  const merge = (account: Partial<ModuleProgress>, guest: Partial<ModuleProgress>) => mergeGuestProgress(state(account), state(guest)).modules.czlowiek;
  const legacy = legacyPromptId('czlowiek');
  const other = legacy === 'czlowiek-p' ? 'czlowiek-r' : 'czlowiek-p';

  it('keeps the later of the account\'s old single essay and the guest\'s text of the same task, and adds the guest\'s other essays', () => {
    const m = merge({ essay: { text: 'The account wrote this.', at: later } }, { essays: { [legacy]: { text: 'An older guest draft.', at }, [other]: { text: 'The guest wrote this.', at: later } } });
    expect(m.essay).toBeUndefined();
    expect(essaysOf(m, 'czlowiek')[legacy].text).toBe('The account wrote this.');
    expect(essaysOf(m, 'czlowiek')[other].text).toBe('The guest wrote this.');
  });

  it('takes the later essay of a task, but an empty one never hides a text', () => {
    const m = merge(
      { essays: { [legacy]: { text: 'Mine.', at }, [other]: { text: '', at: later, topicIndex: 1 } } },
      { essays: { [legacy]: { text: 'Guest.', at: later }, [other]: { text: 'Guest text.', at } } },
    );
    expect(m.essays?.[legacy].text).toBe('Guest.');
    expect(m.essays?.[other].text).toBe('Guest text.');
    const mine = merge({ essays: { [legacy]: { text: 'Mine.', at } } }, { essays: { [legacy]: { text: '  ', at: later } } });
    expect(mine.essays?.[legacy].text).toBe('Mine.');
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

  it('takes the later answers of a gap-fill and the better best of the two', () => {
    const g = (values: string[], best: number, when: string, revealed?: boolean) => ({ values, checked: true, best, at: when, ...(revealed ? { revealed } : {}) });
    expect(merge({ gapWork: { g1: g(['mine'], 5, at) } }, { gapWork: { g1: g(['guest'], 2, later) } }).gapWork?.g1).toEqual(g(['guest'], 5, later));
    expect(merge({ gapWork: { g1: g(['mine'], 2, later) } }, { gapWork: { g1: g(['guest'], 5, at) } }).gapWork?.g1).toEqual(g(['mine'], 5, later));
    // Cleared or revealed later: the learner's own answers stay.
    expect(merge({ gapWork: { g1: g(['mine'], 2, at) } }, { gapWork: { g1: g([], 2, later) } }).gapWork?.g1.values).toEqual(['mine']);
    expect(merge({ gapWork: { g1: g(['mine'], 2, at) } }, { gapWork: { g1: g(['key'], 2, later, true) } }).gapWork?.g1.values).toEqual(['mine']);
  });

  it('takes the later answers of an exercise, a listening and a reading set, never empty ones over real ones', () => {
    const w = (a: string, when: string) => ({ answers: (a ? { q: a } : {}) as Record<string, string>, checked: true, at: when });
    const m = merge(
      { exerciseWork: { e: w('mine', at) }, listeningWork: { l: w('mine', later) }, readingWork: { r: w('mine', at) } },
      { exerciseWork: { e: w('guest', later) }, listeningWork: { l: w('guest', at) }, readingWork: { r: w('', later), r2: w('guest', at) } },
    );
    expect(m.exerciseWork?.e.answers.q).toBe('guest');
    expect(m.listeningWork?.l.answers.q).toBe('mine');
    expect(m.readingWork?.r.answers.q).toBe('mine');
    expect(m.readingWork?.r2.answers.q).toBe('guest');
  });

  it('takes the later result of a test and of its tasks, with the better best and every attempt', () => {
    const m = merge(
      { test: { best: 90, last: 90, attempts: 2, lastAt: at }, testTasks: { t1: { answer: 'mine', correct: true, attempts: 1, lastAt: at } } },
      { test: { best: 60, last: 60, attempts: 1, lastAt: later }, testTasks: { t1: { answer: 'guest', correct: false, attempts: 2, lastAt: later } } },
    );
    expect(m.test).toEqual({ best: 90, last: 60, attempts: 3, lastAt: later });
    expect(m.testTasks?.t1).toEqual({ answer: 'guest', correct: false, attempts: 3, lastAt: later });
  });

  it('keeps the account\'s answers in a running test and fills the tasks it left empty', () => {
    const m = merge(
      { testWork: { answers: { t1: 'mine', t2: '' }, checked: { t1: true }, first: { t1: true } } },
      { testWork: { answers: { t1: 'guest', t2: 'guest', t3: 'guest' }, checked: { t1: true, t2: true }, first: { t1: false, t2: false } } },
    );
    expect(m.testWork).toEqual({ answers: { t1: 'mine', t2: 'guest', t3: 'guest' }, checked: { t1: true, t2: true }, first: { t1: true, t2: false } });
  });

  it('gives a task the account checked empty the guest\'s answer, and leaves the account\'s run unfinished', () => {
    const m = merge(
      { testWork: { answers: { t1: '', t2: 'mine' }, checked: { t1: true }, first: { t1: false } } },
      { testWork: { answers: { t1: 'draft', t2: 'guest', t3: ' ' }, checked: { t2: true, t3: true }, finished: true } },
    );
    // A checked answer comes before one that is only typed.
    expect(m.testWork).toEqual({ answers: { t1: 'draft', t2: 'guest' }, checked: { t2: true }, first: {} });
    expect(merge({}, { testWork: { answers: { t1: 'guest' }, checked: { t1: true }, finished: true } }).testWork?.finished).toBe(true);
  });

  it('takes nothing from a test that was only checked empty', () => {
    const empty = { test: { best: 0, last: 0, attempts: 1, lastAt: later }, testWork: { answers: {}, checked: { t1: true, t2: true }, first: { t1: false, t2: false }, finished: true } };
    const passed = { best: 90, last: 90, attempts: 1, lastAt: at };
    expect(merge({ test: passed }, empty)).toMatchObject({ test: passed });
    expect(merge({}, empty).test).toBeUndefined();
    expect(merge({}, empty).testWork).toBeUndefined();
    const draft = { answers: { t1: 'is' }, checked: {} };
    expect(merge(empty, { testWork: draft, test: passed })).toMatchObject({ test: passed, testWork: draft });
  });

  it('two halves of a test joined into one run can still be scored, once', () => {
    const tasks = allModules.find((m) => m.id === 'czlowiek')!.testQuestions;
    const half = (list: typeof tasks) => ({ testWork: { answers: Object.fromEntries(list.map((q) => [q.id, 'x'])), checked: Object.fromEntries(list.map((q) => [q.id, true])), first: Object.fromEntries(list.map((q) => [q.id, true])) } });
    const { testWork } = merge(half(tasks.slice(0, 50)), half(tasks.slice(50)));
    const run = checkRun(testWork, tasks, tasks, () => false);
    expect(run).toMatchObject({ fresh: [], complete: true });
    expect(Object.values(run.first).every(Boolean)).toBe(true);
    expect(checkRun({ ...testWork!, finished: true }, tasks, tasks, () => false).complete).toBe(false);
  });

  it('keeps a self-check: of an essay written on paper, of an oral task, and the later marks of an equal result', () => {
    const selfCheck = { bullets: [], spojnosc: 1, zakres: 1, poprawnosc: 1 };
    const paper = merge({ essays: { [other]: { text: '', at, selfCheck } } }, { essays: { [other]: { text: '', at: later, topicIndex: 1 } } });
    expect(paper.essays?.[other].selfCheck).toEqual(selfCheck);
    // A text and a self-check done on paper: both stay, whichever side has which.
    const text = { [other]: { text: 'Mine.', at } };
    const onPaper = { [other]: { text: '', at: later, selfCheck } };
    expect(merge({ essays: text }, { essays: onPaper }).essays?.[other]).toEqual({ text: 'Mine.', at, selfCheck });
    expect(merge({ essays: onPaper }, { essays: text }).essays?.[other]).toEqual({ text: 'Mine.', at, selfCheck });
    // Marks of another topic do not belong to this text.
    expect(merge({ essays: text }, { essays: { [other]: { ...onPaper[other], topicIndex: 1 } } }).essays?.[other]).toEqual(text[other]);
    const oral = (a: ElementMark[], g: ElementMark[]) => merge({ speaking: { rola: { marks: a, at } } }, { speaking: { rola: { marks: g, at: later } } }).speaking?.rola?.marks;
    const whole: ElementMark[] = ['developed', 'none', 'none', 'none'];
    expect(oral(whole, ['addressed'])).toEqual(whole);
    // "Not addressed" everywhere is a verdict, not an empty form.
    expect(oral(whole, ['none', 'none', 'none', 'none'])).toEqual(['none', 'none', 'none', 'none']);
    expect(oral(['none'], [])).toEqual(['none']);
    const tie = merge({ reading: { r: { best: 80, last: 80, attempts: 1, lastAt: at } } }, { reading: { r: { best: 80, last: 80, attempts: 1, lastAt: later, selfAccepted: ['3'] } } });
    expect(tie.reading?.r.selfAccepted).toEqual(['3']);
  });

  it('joins the oral notes question by question; the account\'s note wins unless it is empty', () => {
    const m = merge({ pictureNotes: { 1: 'mine', 2: '' } }, { pictureNotes: { 1: 'guest', 2: 'guest two', 3: 'guest three' } });
    expect(m.pictureNotes).toEqual({ 1: 'mine', 2: 'guest two', 3: 'guest three' });
    expect(merge({ pictureNotes: { 1: 'mine' } }, {}).pictureNotes).toEqual({ 1: 'mine' });
  });
});

describe('cards of a guest and of the account', () => {
  const deck = (...cards: UserFlashcard[]): ProgressState => ({ ...emptyProgressState(), cards: { czlowiek: cards } });
  const withStatuses = (s: ProgressState, m: Partial<ModuleProgress>): ProgressState => ({ ...s, modules: { czlowiek: { ...emptyModuleProgress(), ...m } } });
  const mine = { ...card('scruffy'), id: 'u-mine', backMeaningPl: 'stare', exampleSentence: 'A scruffy dog.' };
  const theirs = { ...card('Scruffy'), id: 'u-guest', backMeaningPl: 'niechlujny', createdAt: '2026-02-01T00:00:00.000Z' };

  it('joins the same card: the later text, the account\'s id, no field emptied, the status not lost', () => {
    const merged = mergeGuestProgress(deck(mine), withStatuses(deck(theirs), { mastered: ['u-guest'] }));
    expect(merged.cards?.czlowiek).toHaveLength(1);
    expect(merged.cards?.czlowiek[0]).toMatchObject({ id: 'u-mine', backMeaningPl: 'niechlujny', exampleSentence: 'A scruffy dog.' });
    expect(merged.modules.czlowiek.mastered).toEqual(['u-mine']);
  });

  it('keeps the account\'s card when it is the later one, and the account\'s status', () => {
    const edited = { ...mine, updatedAt: '2026-03-01T00:00:00.000Z' };
    const merged = mergeGuestProgress(withStatuses(deck(edited), { review: ['u-mine'] }), withStatuses(deck(theirs), { mastered: ['u-guest'] }));
    expect(merged.cards?.czlowiek).toEqual([edited]);
    expect(merged.modules.czlowiek).toMatchObject({ mastered: [], review: ['u-mine'] });
    // A field only the older card has filled is not lost.
    const bare = mergeGuestProgress(deck({ ...edited, exampleSentence: '' }), deck({ ...theirs, exampleSentence: 'His scruffy coat.' }));
    expect(bare.cards?.czlowiek[0]).toEqual({ ...edited, front: 'scruffy', exampleSentence: 'His scruffy coat.' });
  });
});
