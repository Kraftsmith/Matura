import { describe, expect, it } from 'vitest';
import { allModules } from '../data/modulesData';
import { emptyModuleProgress, emptyProgressState, type ModuleProgress, type ProgressState } from '../progress-context';
import { testExercises } from '../testOrder';
import type { UserFlashcard } from '../types';
import { countGuestWork, firstWorkAt, hasGuestWork } from './guestWork';
import { answeredLater, justFinished, offerAfterExercise, offerOnReturn, parsePrompt, started } from './savePrompt';

const at = '2026-12-01T10:00:00.000Z';
const only = (m: Partial<ModuleProgress>): ProgressState => ({ ...emptyProgressState(), modules: { czlowiek: { ...emptyModuleProgress(), ...m } } });
const count = (m: Partial<ModuleProgress>) => countGuestWork(only(m), allModules);
const result = { best: 50, last: 50, attempts: 1, lastAt: at };
const task = { answer: 'is', correct: true, attempts: 1, lastAt: at };
const card = (id: string): UserFlashcard => ({ id, front: id, partOfSpeech: 'noun', backMeaningPl: id, exampleSentence: '', category: 'x', source: 'manual', createdAt: at });

const czlowiek = allModules.find((m) => m.id === 'czlowiek')!;
const [first, second] = testExercises(czlowiek);
const tasksOf = (ids: string[]) => Object.fromEntries(ids.map((id) => [id, task]));

describe('what a guest has done', () => {
  it('counts an exercise once, however its trace was kept', () => {
    expect(count({ exercises: { e1: result }, exerciseWork: { e1: { answers: { a: 'b' }, checked: true, at } } }).exercises).toBe(1);
    // "Try again" cleared the answers, the key was shown later: the exercise was still done.
    expect(count({ exercises: { e1: result } }).exercises).toBe(1);
    expect(count({ reading: { r1: result }, readingWork: { r1: { answers: { a: 'b' }, checked: true, revealed: true, at } } }).exercises).toBe(1);
    expect(count({ gapWork: { g1: { values: [], checked: false, best: 3, at } } }).exercises).toBe(1);
  });

  it('does not count what was only revealed, checked empty or left unfinished', () => {
    expect(count({ exerciseWork: { e1: { answers: { a: 'b' }, checked: true, revealed: true, at }, e2: { answers: {}, checked: true, at }, e3: { answers: { a: 'b' }, checked: false, at } } }).exercises).toBe(0);
    expect(count({ gapWork: { g1: { values: ['a'], checked: true, revealed: true, at } } }).exercises).toBe(0);
    expect(count({ essays: { 'czlowiek-r': { text: '  ', at, topicIndex: 1 } } }).exercises).toBe(0);
  });

  it('counts a grammar exercise when its last question is answered, not each question', () => {
    const ids = first.questions.map((q) => q.id);
    expect(ids.length).toBeGreaterThan(1);
    expect(count({ testTasks: tasksOf(ids.slice(1)) }).exercises).toBe(0);
    expect(count({ testTasks: tasksOf(ids) }).exercises).toBe(1);
    // Checked with a gap left, then started over: the same count before and after.
    const gaps = { testTasks: tasksOf(ids.slice(1)), test: result };
    const run = { answers: {}, checked: Object.fromEntries(ids.map((id) => [id, true])) };
    expect([count({ ...gaps, testWork: run }).exercises, count(gaps).exercises]).toEqual([0, 0]);
    // "Check all" on an empty test is not an exercise.
    const empty = { test: { ...result, best: 0, last: 0 }, testWork: run };
    expect(count(empty).exercises).toBe(0);
    expect(hasGuestWork(only(empty))).toBe(false);
    expect(count({ testTasks: tasksOf([...ids, ...second.questions.map((q) => q.id)]), test: result }).exercises).toBe(2);
    expect(count({ test: result }).exercises).toBe(1);
  });

  it('counts finished essays, whole oral self-checks and mock exams', () => {
    const words = (n: number) => Array.from({ length: n }, () => 'word').join(' ');
    const essays = (id: string, n: number) => count({ essays: { [id]: { text: words(n), at } } }).exercises;
    expect([essays('czlowiek-p', 1), essays('czlowiek-p', 100), essays('czlowiek-r-2', 100), essays('czlowiek-r-2', 200)]).toEqual([0, 1, 0, 1]);
    // Written on paper and marked here.
    expect(count({ essays: { 'czlowiek-p': { text: '', at, selfCheck: { bullets: [], spojnosc: 1, zakres: 1, poprawnosc: 1 } } } }).exercises).toBe(1);
    expect(count({ speaking: { rola: { marks: ['none', 'addressed', 'developed', 'none'], at } } }).exercises).toBe(1);
    expect(count({ speaking: { rola: { marks: ['developed'], at }, material: { marks: [], at } } }).exercises).toBe(0);
    expect(countGuestWork({ ...emptyProgressState(), oralMocks: [{ at, tasks: [] }] }, allModules).exercises).toBe(1);
  });

  it('counts the cards added or marked, each once', () => {
    const s: ProgressState = { ...only({ mastered: ['czl-1', 'u-1'], review: ['czl-2'] }), cards: { czlowiek: [card('u-1'), card('u-2')] } };
    expect(countGuestWork(s, allModules).cards).toBe(4);
  });

  it('knows about work too small to count, so it is not lost', () => {
    expect(hasGuestWork(undefined)).toBe(false);
    expect(hasGuestWork(emptyProgressState())).toBe(false);
    expect(hasGuestWork({ ...only({ exerciseWork: { e: { answers: {}, checked: true, at } }, pictureNotes: { 1: ' ' } }), lastModuleId: 'czlowiek' })).toBe(false);
    // A key that was only shown is not the learner's work.
    const key = { answers: { a: 'key' }, checked: true, revealed: true, at };
    expect(hasGuestWork(only({ gapWork: { g: { values: ['key'], checked: true, revealed: true, at } }, readingWork: { r: key }, exerciseWork: { e: key } }))).toBe(false);
    expect(hasGuestWork(only({ essays: { 'czlowiek-p': { text: 'A draft', at } } }))).toBe(true);
    expect(hasGuestWork(only({ pictureNotes: { 1: 'a girl' } }))).toBe(true);
    expect(hasGuestWork(only({ testWork: { answers: { t1: 'is' }, checked: {} } }))).toBe(true);
    expect(hasGuestWork(only({ gapWork: { g: { values: ['a'], checked: false, at } } }))).toBe(true);
    expect(hasGuestWork(only({ review: ['czl-1'] }))).toBe(true);
  });
});

describe('when the account is offered', () => {
  const work = (exercises: number, cards = 0) => ({ exercises, cards });
  const day1 = '2026-12-29';
  const day2 = '2026-12-30';

  it('under a result from the third finished exercise on', () => {
    expect(offerAfterExercise(work(2, 20), {}, day1)).toBe(false);
    expect(offerAfterExercise(work(3), {}, day1)).toBe(true);
    expect(offerAfterExercise(work(4), {}, day1)).toBe(true);
  });

  it('on the dashboard on a later day than the work began', () => {
    expect(offerOnReturn(true, work(1), { startedOn: day1 }, day1)).toBe(false);
    expect(offerOnReturn(true, work(1), { startedOn: day1 }, day2)).toBe(true);
    expect(offerOnReturn(true, work(0), { startedOn: day1 }, day2)).toBe(true);
    expect(offerOnReturn(false, work(0), { startedOn: day1 }, day2)).toBe(false);
    expect(offerOnReturn(true, work(1), {}, day2)).toBe(false);
  });

  it('after "Później" only on another day and only with new work', () => {
    const later = answeredLater(work(3, 2), { startedOn: day1 }, day1);
    expect(offerAfterExercise(work(5, 9), later, day1)).toBe(false);
    expect(offerAfterExercise(work(3, 2), later, day2)).toBe(false);
    expect(offerOnReturn(true, work(3, 2), later, day2)).toBe(false);
    expect(offerAfterExercise(work(4, 2), later, day2)).toBe(true);
    expect(offerOnReturn(true, work(3, 3), later, day2)).toBe(true);
    const again = answeredLater(work(4, 2), later, day2);
    expect(offerOnReturn(true, work(9, 9), again, day2)).toBe(false);
  });

  it('reads its state back and ignores a broken one', () => {
    const state = answeredLater(work(3, 2), { startedOn: day1 }, day2);
    expect(parsePrompt(JSON.stringify(state))).toEqual(state);
    for (const raw of [null, '', '{', '[]', '1', '{"startedOn":"x","later":{"on":"2026-12-29"}}']) expect(parsePrompt(raw)).toEqual({});
  });
});

describe('an exercise finished on this page', () => {
  it('is one that became finished here, not one found finished', () => {
    expect(justFinished(false, true, false)).toBe(true);
    expect(justFinished(undefined, true, false)).toBe(false);
    expect(justFinished(true, true, false)).toBe(false);
    expect(justFinished(false, false, false)).toBe(false);
    expect(justFinished(undefined, true, true)).toBe(true);
  });
});

describe('the day the work began', () => {
  it('is taken from the work itself when it was done on the public site earlier', () => {
    const work = only({ exercises: { a: { ...result, lastAt: '2026-12-03T10:00:00.000Z' }, b: result }, pictureNotes: { q: '"at":"2020-01-01T00:00:00.000Z"' } });
    expect(firstWorkAt(work)).toBe(at);
    expect(firstWorkAt(only({}))).toBeUndefined();
    expect(started(true, {}, '2026-12-03', '2026-12-01')).toEqual({ startedOn: '2026-12-01' });
    expect(started(true, {}, '2026-12-03', '2026-12-09')).toEqual({ startedOn: '2026-12-03' });
  });

  it('is noted once, forgotten with the work, and a "Później" of today survives a reset', () => {
    const first = started(true, {}, '2026-12-01');
    expect(first).toEqual({ startedOn: '2026-12-01' });
    expect(started(true, first, '2026-12-02')).toBe(first);
    const none = {};
    expect(started(false, none, '2026-12-01')).toBe(none);
    const reset = started(false, answeredLater({ exercises: 5, cards: 2 }, first, '2026-12-02'), '2026-12-02');
    expect(offerAfterExercise({ exercises: 3, cards: 0 }, reset, '2026-12-02')).toBe(false);
    expect(offerAfterExercise({ exercises: 3, cards: 0 }, reset, '2026-12-03')).toBe(true);
  });
});
