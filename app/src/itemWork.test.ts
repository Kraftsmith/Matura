import { describe, expect, it } from 'vitest';
import { countGuestWork, hasGuestWork } from './guest/guestWork';
import { homeworkItemStatus, workForItem } from './homework';
import { isAnswered, tally } from './answered';
import * as W from './itemWork';
import { gapMeaning, itemKeys, placedReplies, solvedAnswers } from './languageUse';
import { evidenceOf, isOpen, placedLetters, solvedAnswers as solvedSet } from './listeningCheck';
import { allModules } from './data/modulesData';
import { languageUseExercisesByModule } from './data/languageUseExercises';
import { readingSetsByModule } from './data/reading';
import { listeningSetsByModule } from './data/listening';
import { vocabularyExercisesByText } from './data/vocabularyExercises';
import { vocabularyTextsByModule } from './data/vocabularyTexts';
import { emptyModuleProgress, emptyProgressState, type ModuleProgress, type ProgressState } from './progress-context';
import { mergeGuestProgress, opUpdateModule } from './progressOps';
import { startedTally, summarizeModule } from './progressSummary';
import type { HomeworkItem } from './schedule';

const T1 = '2026-12-30T10:00:00.000Z';
const T2 = '2026-12-30T11:00:00.000Z';
const T3 = '2026-12-30T12:00:00.000Z';
const empty = emptyModuleProgress();
const module = allModules.find((m) => m.id === 'czlowiek')!;
const ex = languageUseExercisesByModule.czlowiek.find((e) => e.type === 'matching')!;
const keys = itemKeys(ex);
const right = solvedAnswers(ex);
const textId = 'czl-txt-1';
const gaps = vocabularyExercisesByText[textId].items;
const set = [...readingSetsByModule.czlowiek, ...(listeningSetsByModule.czlowiek ?? [])].find((s) => s.items.length > 1 && s.items.some((i) => isOpen(s, i) && !i.strict))!;
const part = readingSetsByModule.czlowiek.some((s) => s === set) ? 'reading' : 'listening';
const field = part === 'reading' ? 'readingWork' : 'listeningWork';

const state = (m: ModuleProgress): ProgressState => ({ ...emptyProgressState(), modules: { czlowiek: m } });
const item = (target: string): HomeworkItem => ({ id: target, position: 0, kind: 'link', target, text: '', createdAt: '2026-11-01T10:00:00Z' });
const status = (target: string, m: ModuleProgress) => homeworkItemStatus(item(target), state(m), '2026-11-01T10:00:00Z');
const answerAll = (m: ModuleProgress, value: (key: string) => string = (k) => right[k], at = T1) => keys.reduce((x, k) => W.withExerciseAnswer(x, ex, k, value(k), at), m);
const gapsAll = (m: ModuleProgress, value: (i: number) => string = (i) => gaps[i].answer, at = T1) => gaps.reduce((x, _, i) => W.withGapAnswer(x, textId, gaps, i, value(i), at), m);

describe('an exercise answered question by question', () => {
  it('keeps the first answer, and a later one changes nothing', () => {
    const once = W.withExerciseAnswer(empty, ex, keys[0], 'wrong', T1);
    expect(W.withExerciseAnswer(once, ex, keys[0], right[keys[0]], T2)).toBe(once);
    expect(W.withExerciseDraft(once, ex, { [keys[0]]: right[keys[0]], [keys[1]]: 'x' }, T2).exerciseWork?.[ex.id].answers).toEqual({ [keys[0]]: 'wrong', [keys[1]]: 'x' });
    expect(W.withExerciseDraft(once, ex, {}, T2).exerciseWork?.[ex.id].answers).toEqual({ [keys[0]]: 'wrong' });
    const gap = W.withGapAnswer(empty, textId, gaps, 1, 'zzz', T1);
    expect(W.withGapAnswer(gap, textId, gaps, 1, gaps[1].answer, T2)).toBe(gap);
    expect(W.withGapDraft(gap, textId, gaps, 1, 'other', T2)).toBe(gap);
    const s = W.withSetAnswer(empty, part, set, set.items[0].id, 'zzz', T1);
    expect(W.withSetAnswer(s, part, set, set.items[0].id, 'other', T2)).toBe(s);
    expect(W.withSetDraft(s, part, set, set.items[0].id, 'other', T2)).toBe(s);
  });

  it('takes no empty answer', () => {
    expect(W.withExerciseAnswer(empty, ex, keys[0], ' ')).toBe(empty);
    expect(W.withGapAnswer(empty, textId, gaps, 0, ' ')).toBe(empty);
    expect(W.withSetAnswer(empty, part, set, set.items[0].id, '')).toBe(empty);
    expect(W.withTestAnswer(empty, module.testQuestions[0], ' ', module.testQuestions)).toBe(empty);
  });

  it('saves the result with the last answer, once', () => {
    const before = keys.slice(0, -1).reduce((x, k) => W.withExerciseAnswer(x, ex, k, right[k], T1), empty);
    expect(before.exercises).toBeUndefined();
    expect(before.exerciseWork?.[ex.id].checked).toBe(false);
    const done = W.withExerciseAnswer(before, ex, keys.at(-1)!, 'wrong', T2);
    expect(done.exerciseWork?.[ex.id].checked).toBe(true);
    expect(done.exercises?.[ex.id]).toMatchObject({ attempts: 1, last: Math.round((100 * (keys.length - 1)) / keys.length) });
    expect(W.withExerciseAnswer(done, ex, keys.at(-1)!, right[keys.at(-1)!], T3)).toBe(done);
  });

  it('counts the right answers of the answered questions', () => {
    const two = W.withExerciseAnswer(W.withExerciseAnswer(empty, ex, keys[0], right[keys[0]]), ex, keys[1], 'wrong');
    const draft = W.withExerciseDraft(two, ex, { [keys[2]]: right[keys[2]] });
    const work = draft.exerciseWork?.[ex.id];
    expect(tally(work, keys, (k) => work?.answers[k] === right[k])).toEqual({ answered: 2, correct: 1, total: keys.length });
  });

  it('loses nothing of answers given one right after another', () => {
    // Each update is applied to what the one before it left, as the providers' setState does.
    const s = keys.reduce((x, k) => opUpdateModule(x, 'czlowiek', (m) => W.withExerciseAnswer(m, ex, k, right[k])), emptyProgressState());
    expect(s.modules.czlowiek.exerciseWork?.[ex.id].answered).toEqual(keys);
    expect(s.modules.czlowiek.exercises?.[ex.id]).toMatchObject({ best: 100, attempts: 1 });
  });

  it('shows the key for the rest only, and saves no result', () => {
    const m = W.withExerciseRevealed(W.withExerciseAnswer(empty, ex, keys[0], 'wrong', T1), ex, T2);
    expect(m.exerciseWork?.[ex.id]).toMatchObject({ checked: true, revealed: true, answered: [keys[0]], answers: { ...right, [keys[0]]: 'wrong' } });
    expect(m.exercises).toBeUndefined();
    const g = W.withGapsRevealed(W.withGapAnswer(empty, textId, gaps, 0, 'zzz', T1), textId, gaps, T2).gapWork![textId];
    expect(g.values).toEqual(['zzz', ...gaps.slice(1).map((x) => x.answer)]);
    expect(g.best).toBeUndefined();
    const s = W.withSetRevealed(W.withSetAnswer(empty, part, set, set.items[0].id, 'zzz', T1), part, set, T2);
    expect(s[field]?.[set.id].answers).toEqual({ ...solvedSet(set), [set.items[0].id]: 'zzz' });
    expect(s[part]).toBeUndefined();
    // The counter is of the learner's answers, not of the key's.
    expect(tally(m.exerciseWork?.[ex.id], keys, () => true)).toMatchObject({ answered: 1 });
    expect(tally(W.withExerciseRevealed(empty, ex).exerciseWork?.[ex.id], keys, () => true)).toMatchObject({ answered: 0, correct: 0 });
    // One checked as a whole still has a key to show.
    const whole = { ...empty, exerciseWork: { [ex.id]: { answers: { [keys[0]]: 'wrong' }, checked: true, at: T1 } } };
    expect(W.withExerciseRevealed(whole, ex, T2).exerciseWork?.[ex.id]).toMatchObject({ revealed: true, answers: { ...right, [keys[0]]: 'wrong' }, answered: [keys[0]] });
    // A finished exercise has nothing left to show.
    const done = answerAll(empty);
    expect(W.withExerciseRevealed(done, ex)).toBe(done);
    const old = { ...empty, exerciseWork: { [ex.id]: { answers: { ...right, [keys[0]]: 'wrong' }, checked: true, at: T1 } } };
    expect(W.withExerciseRevealed(old, ex)).toBe(old);
  });

  it('counts "Uznaję" right after the question, in the result once the set is finished, and in a finished one', () => {
    const open = set.items.find((i) => isOpen(set, i) && !i.strict)!;
    const key = solvedSet(set);
    const others = set.items.filter((i) => i !== open);
    expect(W.withSelfAccepted(empty, part, set, open.id)).toBe(empty);
    const accepted = W.withSelfAccepted(W.withSetAnswer(empty, part, set, open.id, 'zzqx', T1), part, set, open.id, T1);
    expect(accepted[part]).toBeUndefined();
    const done = others.reduce((x, i) => W.withSetAnswer(x, part, set, i.id, key[i.id], T2), accepted);
    expect(done[part]?.[set.id]).toMatchObject({ best: 100, attempts: 1, selfAccepted: [open.id] });
    const late = W.withSetAnswer(others.reduce((x, i) => W.withSetAnswer(x, part, set, i.id, key[i.id], T1), empty), part, set, open.id, 'zzqx', T1);
    expect(late[part]?.[set.id].best).toBeLessThan(100);
    expect(W.withSelfAccepted(late, part, set, open.id, T2)[part]?.[set.id]).toMatchObject({ best: 100, attempts: 1, selfAccepted: [open.id] });
  });
});

describe('the module test', () => {
  const run = module.testQuestions.slice(0, 3);
  const all = (m: ModuleProgress, wrong: string[] = []) => run.reduce((x, q) => W.withTestAnswer(x, q, wrong.includes(q.id) ? 'zzz' : q.correctAnswers[0], run, T1), m);

  it('saves each answer, and the score with the last one', () => {
    const one = W.withTestAnswer(empty, run[0], run[0].correctAnswers[0], run, T1);
    expect(one).toMatchObject({ testWork: { checked: { [run[0].id]: true } }, testTasks: { [run[0].id]: { correct: true, attempts: 1 } } });
    expect(one.test).toBeUndefined();
    expect(W.withTestAnswer(one, run[0], 'zzz', run)).toBe(one);
    expect(W.withTestDraft(one, run[0], 'zzz')).toBe(one);
    expect(all(empty, [run[1].id])).toMatchObject({ test: { last: 67, attempts: 1 }, testWork: { finished: true } });
  });

  it('another try is practice: the score of the run stays', () => {
    const again = all(W.withTestReset(all(empty, [run[1].id]), run.map((q) => q.id), run));
    expect(again.test).toMatchObject({ last: 67, attempts: 1 });
    expect(again.testTasks?.[run[1].id]).toMatchObject({ correct: true, attempts: 2 });
  });

  it('a run joined of two halves gets its score, once', () => {
    const half = (q: (typeof run)[number][]) => q.reduce((x, y) => W.withTestAnswer(x, y, y.correctAnswers[0], run, T1), empty);
    const merged = mergeGuestProgress(state(half(run.slice(0, 1))), state(half(run.slice(1)))).modules.czlowiek;
    expect(merged.test).toBeUndefined();
    const settled = W.withRunSettled(merged, run);
    expect(settled.test).toMatchObject({ last: 100, attempts: 1 });
    expect(W.withRunSettled(settled, run)).toBe(settled);
    expect(W.withRunSettled(empty, run)).toBe(empty);
    // Finished before first tries were kept: the score was saved then, opening the page is not another attempt.
    const old = { ...empty, testWork: { answers: Object.fromEntries(run.map((q) => [q.id, q.correctAnswers[0]])), checked: Object.fromEntries(run.map((q) => [q.id, true])) } };
    expect(W.withRunSettled(old, run)).toBe(old);
  });
});

describe('homework and the teacher', () => {
  const target = `czlowiek/srodki/${ex.id}`;

  it('is done with the last answer; until then the teacher sees the marks of what was answered', () => {
    const one = W.withExerciseDraft(W.withExerciseAnswer(empty, ex, keys[0], right[keys[0]], T1), ex, { [keys[1]]: right[keys[1]] });
    expect(status(target, one).state).toBe('todo');
    const work = workForItem(item(target), state(one))!;
    expect(work.answers?.map((a) => a.correct)).toEqual([true, undefined]);
    expect(work.score).toEqual({ correct: 1, total: keys.length, partial: true });
    expect(status(target, answerAll(empty)).state).toBe('done');
    expect(workForItem(item(target), state(answerAll(empty)))?.score).toEqual({ correct: keys.length, total: keys.length });
  });

  it('with the key shown is not done, and only the answers from before it are the learner\'s', () => {
    const m = W.withExerciseRevealed(W.withExerciseAnswer(empty, ex, keys[0], right[keys[0]], T1), ex, T2);
    expect(status(target, m)).toMatchObject({ state: 'todo', evidence: { revealed: true } });
    expect(workForItem(item(target), state(m))?.answers).toHaveLength(1);
    expect(summarizeModule(module, m).work.languageUse[0]).toMatchObject({ revealed: true, best: undefined });
    expect(summarizeModule(module, m).work.languageUse[0].answers).toHaveLength(1);
    const text = `czlowiek/slownictwo/${textId}`;
    expect(status(text, W.withGapsRevealed(empty, textId, gaps, T1)).state).toBe('todo');
    // Shown before the questions were answered one by one, it counted: it still does.
    expect(status(text, { ...empty, gapWork: { [textId]: { values: gaps.map((g) => g.answer), checked: true, revealed: true, at: T1 } } }).state).toBe('done');
  });

  it('a gap-fill done once stays done, with its date, while it is tried again', () => {
    const text = `czlowiek/slownictwo/${textId}`;
    const again = W.withGapAnswer(W.withGapsReset(gapsAll(empty), textId, T2), textId, gaps, 0, 'zzz', T3);
    expect(status(text, again)).toMatchObject({ state: 'done', evidence: { at: T1, score: { value: gaps.length } } });
    const old = W.withGapsReset({ ...empty, gapWork: { [textId]: { values: ['x'], checked: true, best: 3, at: T1 } } }, textId, T2);
    expect(status(text, old).evidence).toMatchObject({ at: T1, score: { value: 3 } });
  });
});

describe('the teacher\'s view of started gap-fills and sets', () => {
  it('marks what was answered, with "Uznaję" at once', () => {
    const gap = W.withGapDraft(W.withGapAnswer(empty, textId, gaps, 0, 'zzz', T1), textId, gaps, 1, 'typed', T1);
    expect(workForItem(item(`czlowiek/slownictwo/${textId}`), state(gap))?.answers?.map((a) => a.correct)).toEqual([false, undefined]);
    expect(workForItem(item(`czlowiek/slownictwo/${textId}`), state(W.withGapsRevealed(gap, textId, gaps)))?.answers).toHaveLength(1);
    const open = set.items.find((i) => isOpen(set, i) && !i.strict)!;
    const target = `czlowiek/${part === 'reading' ? 'czytanie' : 'sluchanie'}/${set.id}`;
    const accepted = W.withSelfAccepted(W.withSetAnswer(empty, part, set, open.id, 'zzqx', T1), part, set, open.id, T1);
    expect(workForItem(item(target), state(accepted))).toMatchObject({ answers: [{ correct: true, selfAccepted: true }], score: { correct: 1, partial: true } });
    expect(workForItem(item(target), state(W.withSetRevealed(accepted, part, set)))?.answers).toHaveLength(1);
  });
});

describe('work from before, and a guest\'s work', () => {
  it('reads old work: a checked exercise is answered whole, an unchecked one not at all', () => {
    const old = { answers: { [keys[0]]: right[keys[0]] }, checked: true, at: T1 };
    expect(keys.every((k) => isAnswered(old, k))).toBe(true);
    expect(isAnswered({ ...old, checked: false }, keys[0])).toBe(false);
    // What was typed waits for the learner to confirm it.
    const m = W.withExerciseAnswer({ ...empty, exerciseWork: { [ex.id]: { ...old, checked: false } } }, ex, keys[0], right[keys[0]], T2);
    expect(m.exerciseWork?.[ex.id].answered).toEqual([keys[0]]);
  });

  it('moves the answers and marks of a started exercise to the account', () => {
    const guest = W.withExerciseAnswer(empty, ex, keys[0], right[keys[0]], T1);
    expect(hasGuestWork(state(guest))).toBe(true);
    expect(countGuestWork(state(guest), [module]).exercises).toBe(0);
    expect(mergeGuestProgress(emptyProgressState(), state(guest)).modules.czlowiek.exerciseWork).toEqual(guest.exerciseWork);
    expect(hasGuestWork(state(W.withExerciseRevealed(guest, ex)))).toBe(true);
    expect(hasGuestWork(state(W.withExerciseRevealed(empty, ex)))).toBe(false);
  });

  it('of two versions takes the one that got further, not a few answers given later', () => {
    const done = answerAll(empty, undefined, T1);
    const started = W.withExerciseAnswer(empty, ex, keys[0], 'wrong', T3);
    for (const [a, g] of [[done, started], [started, done]]) expect(mergeGuestProgress(state(a), state(g)).modules.czlowiek.exerciseWork).toEqual(done.exerciseWork);
    const later = answerAll(empty, () => 'wrong', T2);
    expect(mergeGuestProgress(state(done), state(later)).modules.czlowiek.exerciseWork).toEqual(later.exerciseWork);
    const shown = W.withExerciseRevealed(started, ex, T3);
    const further = keys.slice(0, 2).reduce((x, k) => W.withExerciseAnswer(x, ex, k, right[k], T1), empty);
    expect(mergeGuestProgress(state(shown), state(further)).modules.czlowiek.exerciseWork).toEqual(further.exerciseWork);
  });

  it('joins two started halves: every answer comes with its mark, a question of both keeps one of them', () => {
    const [k0, k1, k2] = keys;
    const mine = W.withExerciseAnswer(empty, ex, k0, right[k0], T1);
    const theirs = W.withExerciseDraft(W.withExerciseAnswer(empty, ex, k1, 'wrong', T2), ex, { [k2]: 'draft' }, T2);
    for (const [a, g] of [[mine, theirs], [theirs, mine]]) {
      const work = mergeGuestProgress(state(a), state(g)).modules.czlowiek.exerciseWork![ex.id];
      expect(work).toMatchObject({ answers: { [k0]: right[k0], [k1]: 'wrong', [k2]: 'draft' }, checked: false, at: T2 });
      expect([...work.answered!].sort()).toEqual([k0, k1].sort());
    }
    const both = W.withExerciseAnswer(W.withExerciseAnswer(empty, ex, k0, 'wrong', T1), ex, k1, right[k1], T1);
    expect(mergeGuestProgress(state(mine), state(both)).modules.czlowiek.exerciseWork![ex.id].answers).toEqual({ [k0]: 'wrong', [k1]: right[k1] });
  });

  it('takes no key for an answer when one half had it shown', () => {
    const shown = W.withExerciseRevealed(W.withExerciseAnswer(empty, ex, keys[0], 'wrong', T1), ex, T3);
    const other = [1, 2].reduce((x, i) => W.withExerciseAnswer(x, ex, keys[i], 'x', T2), empty);
    expect(mergeGuestProgress(state(other), state(shown)).modules.czlowiek.exerciseWork![ex.id].answers).toEqual({ [keys[0]]: 'wrong', [keys[1]]: 'x', [keys[2]]: 'x' });
  });

  it('counts an exercise whose every answer is the learner\'s own, whichever half had the key shown', () => {
    const half = (from: number, to: number, at: string) => keys.slice(from, to).reduce((x, k) => W.withExerciseAnswer(x, ex, k, right[k], at), empty);
    const cut = keys.length - 1;
    for (const [shown, other] of [[W.withExerciseRevealed(half(0, cut, T1), ex, T1), half(cut, keys.length, T2)], [W.withExerciseRevealed(half(0, 1, T1), ex, T1), half(1, keys.length, T2)]]) {
      expect(W.withExerciseSettled(shown, ex)).toBe(shown);
      const m = W.withExerciseSettled(mergeGuestProgress(state(shown), state(other)).modules.czlowiek, ex);
      expect(m.exerciseWork?.[ex.id]).toMatchObject({ checked: true, answers: right });
      expect(m.exerciseWork?.[ex.id].revealed).toBeUndefined();
      expect(m.exercises?.[ex.id]).toMatchObject({ best: 100, attempts: 1 });
    }
  });

  it('saves the result of an exercise joined from two halves, once, with the marks of both', () => {
    const only = (i: number) => (_: unknown, n: number) => n % 2 === i;
    const merged = (a: ModuleProgress, g: ModuleProgress) => mergeGuestProgress(state(a), state(g)).modules.czlowiek;
    const half = (i: number, at: string) => keys.filter(only(i)).reduce((x, k) => W.withExerciseAnswer(x, ex, k, right[k], at), empty);
    const whole = W.withExerciseSettled(merged(half(0, T1), half(1, T2)), ex);
    expect(whole.exerciseWork?.[ex.id].checked).toBe(true);
    expect(whole.exercises?.[ex.id]).toMatchObject({ best: 100, attempts: 1, lastAt: T2 });
    expect(W.withExerciseSettled(whole, ex)).toBe(whole);
    expect(W.withExerciseSettled(half(0, T1), ex)).toEqual(half(0, T1));

    const gapHalf = (i: number, at: string) => gaps.reduce((x, g, n) => (n % 2 === i ? W.withGapAnswer(x, textId, gaps, n, g.answer, at) : x), empty);
    expect(W.withGapsSettled(merged(gapHalf(0, T1), gapHalf(1, T2)), textId, gaps).gapWork?.[textId]).toMatchObject({ values: gaps.map((g) => g.answer), checked: true, best: gaps.length, doneAt: T2 });

    const open = set.items.find((i) => isOpen(set, i) && !i.strict)!;
    const accepted = W.withSelfAccepted(W.withSetAnswer(empty, part, set, open.id, 'zzz', T1), part, set, open.id, T1);
    const rest = set.items.filter((i) => i !== open).reduce((x, i) => W.withSetAnswer(x, part, set, i.id, solvedSet(set)[i.id], T2), empty);
    const settled = W.withSetSettled(merged(accepted, rest), part, set);
    expect(settled[field]?.[set.id]).toMatchObject({ checked: true, selfAccepted: [open.id] });
    expect(settled[part]?.[set.id]).toMatchObject({ best: 100, attempts: 1 });
  });

  it('keeps the later date a gap-fill was finished on, of old work too', () => {
    const old = { ...empty, gapWork: { [textId]: { values: gaps.map((g) => g.answer), checked: true, best: gaps.length, at: T3 } } };
    const merged = mergeGuestProgress(state(old), state(gapsAll(empty, undefined, T1))).modules.czlowiek;
    expect(status(`czlowiek/slownictwo/${textId}`, merged)).toMatchObject({ state: 'done', evidence: { at: T3 } });
  });

  it('keeps a gap-fill closed before this change done, whatever is merged into it or done with it', () => {
    const text = `czlowiek/slownictwo/${textId}`;
    const closed = (over: object) => ({ ...empty, gapWork: { [textId]: { values: gaps.map((x) => x.answer), checked: true, at: T1, ...over } } });
    const partial = W.withGapAnswer(empty, textId, gaps, 0, 'zzz', T3);
    const shown = W.withGapsRevealed(empty, textId, gaps, T3);
    for (const old of [closed({ revealed: true }), closed({ revealed: true, best: 2 }), closed({ best: 2 })]) {
      for (const g of [partial, shown]) expect(status(text, mergeGuestProgress(state(old), state(g)).modules.czlowiek)).toMatchObject({ state: 'done', evidence: { at: T1 } });
      expect(status(text, W.withGapsReset(old, textId, T3))).toMatchObject({ state: 'done', evidence: { at: T1 } });
      expect(status(text, W.withGapsRevealed(old, textId, gaps, T3))).toMatchObject({ state: 'done', evidence: { at: T1 } });
    }
  });

  it('keeps the account\'s first try at a test question it is trying again', () => {
    const q = module.testQuestions[0];
    const wrong = W.withTestReset(W.withTestAnswer(empty, q, 'zzz', module.testQuestions, T1), [q.id], module.testQuestions);
    const guest = W.withTestAnswer(empty, q, q.correctAnswers[0], module.testQuestions, T2);
    const other = W.withTestDraft(wrong, module.testQuestions[1], 'x');
    for (const a of [W.withTestDraft(wrong, q, 'draft'), other, wrong]) expect(mergeGuestProgress(state(a), state(guest)).modules.czlowiek.testWork).toMatchObject({ checked: { [q.id]: true }, first: { [q.id]: false } });
  });

  it('takes the guest\'s checked answer to a test question the account only typed', () => {
    const q = module.testQuestions[0];
    const typed = W.withTestDraft(empty, q, 'mine');
    const checked = W.withTestAnswer(empty, q, 'zzz', module.testQuestions, T1);
    for (const [a, g] of [[typed, checked], [checked, typed]]) expect(mergeGuestProgress(state(a), state(g)).modules.czlowiek.testWork).toMatchObject({ answers: { [q.id]: 'zzz' }, checked: { [q.id]: true }, first: { [q.id]: false } });
  });
});

describe('an exercise begun and not finished, in the cabinet', () => {
  it('counts the checked answers; one only typed is not checked', () => {
    const draft = W.withGapDraft(empty, textId, gaps, 1, 'x', T1);
    const answersOf = (m: ModuleProgress) => summarizeModule(module, m).work.exercises[0].answers;
    expect(startedTally(answersOf(draft))).toBeUndefined();
    expect(startedTally(answersOf(W.withGapAnswer(draft, textId, gaps, 0, gaps[0].answer, T1)))).toEqual({ n: 1, max: 1 });
  });
});

describe('matching', () => {
  it('spends the replies whose sentence is known, not the wrong ones', () => {
    if (ex.type !== 'matching') throw new Error('not a matching exercise');
    const wrong = ex.replies.find((r) => r.id !== ex.answers[keys[0]])!.id;
    const work = W.withExerciseAnswer(empty, ex, keys[0], wrong, T1).exerciseWork![ex.id];
    expect([...placedReplies(ex, (k) => isAnswered(work, k))]).toEqual([ex.answers[keys[0]]]);
    expect(W.withExerciseReset({ ...empty, exerciseWork: { [ex.id]: work, other: work } }, ex).exerciseWork).toEqual({ other: work });
  });
});

describe('a reading or listening set', () => {
  const [first] = set.items;

  it('marks only the places of the answered questions', () => {
    const work = W.withSetAnswer(empty, part, set, first.id, 'x', T1)[field]![set.id];
    expect(evidenceOf(set, (k) => isAnswered(work, k))).toEqual([first.evidence]);
    expect(evidenceOf(set, (k) => isAnswered(undefined, k))).toEqual([]);
  });

  it('spends a letter only where each has one question', () => {
    const item = (id: string, answer: string) => ({ id, answer, evidence: '' });
    const options = ['a', 'b', 'c'].map((id) => ({ id, text: id }));
    const only1 = (id: string) => id === '1';
    expect([...placedLetters({ options, items: [item('1', 'B'), item('2', 'C')] }, only1)]).toEqual(['B']);
    expect([...placedLetters({ options, items: [item('1', 'B'), item('2', 'B')] }, only1)]).toEqual([]);
  });

  it('starts again without touching the other sets', () => {
    const work = W.withSetAnswer(empty, part, set, first.id, 'x', T1)[field]![set.id];
    expect(W.withSetReset({ ...empty, [field]: { [set.id]: work, other: work } }, part, set)[field]).toEqual({ other: work });
  });

  it('explains every question', () => {
    const sets = [...Object.values(readingSetsByModule), ...Object.values(listeningSetsByModule)].flat();
    expect(sets.flatMap((s) => s.items.filter((i) => !i.explanation?.pl).map((i) => `${s.id}/${i.id}`))).toEqual([]);
  });
});

describe('the gaps under the texts', () => {
  it('have a meaning to show for every word, with its translation', () => {
    const missing = Object.values(vocabularyTextsByModule)
      .flat()
      .flatMap((text) => (vocabularyExercisesByText[text.id]?.items ?? []).filter((i) => !gapMeaning(i, text.glossary)?.polish).map((i) => `${text.id}: ${i.answer}`));
    expect(missing).toEqual([]);
  });
});
