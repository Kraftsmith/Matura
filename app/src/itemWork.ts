import type { GapFillItem, LanguageUseExercise, ListeningSet, ReadingSet, TestQuestion } from './types';
import type { ModuleProgress, TestWork } from './progress-context';
import { isGapCorrect, itemKeys, scoreOf, solvedAnswers as solvedExercise } from './languageUse';
import { scoreOfSet, solvedAnswers as solvedSet } from './listeningCheck';
import { withExerciseResult, withSetResult, withTaskResults, withTestResult } from './progressOps';
import { isTestAnswerCorrect } from './progressSummary';
import { answeredKeys, gapsDoneAt, isAnswered, isToSettle } from './answered';

/**
 * An exercise is checked question by question (Claude Doc "Упражнения", "Проверка ответа"): the first answer counts and
 * stays, the result is saved with the last one. Pure operations on a module's work, so that several answers in a row,
 * each applied to what the one before it left, lose nothing.
 */

/**
 * The key for the questions without an answer; what was answered stays as it was. An exercise answered to its last
 * question has nothing left to show; one checked as a whole with some left empty, before the questions were checked one by one, still does.
 */
const keyUnder = <T,>(key: Record<string, T>, own: Record<string, T>, answered: string[]): Record<string, T> => ({
  ...key,
  ...Object.fromEntries(answered.filter((k) => k in own).map((k) => [k, own[k]])),
});

const now = () => new Date().toISOString();

/* ---------- Reading and listening sets ---------- */

export type SetPart = 'reading' | 'listening';
export type AnySet = ReadingSet | ListeningSet;
const workField = { reading: 'readingWork', listening: 'listeningWork' } as const;

const setWork = (m: ModuleProgress, part: SetPart, set: AnySet) => m[workField[part]]?.[set.id] ?? { answers: {}, checked: false, at: '' };
const withSetWork = (m: ModuleProgress, part: SetPart, set: AnySet, work: ReturnType<typeof setWork>, at: string): ModuleProgress => ({
  ...m,
  [workField[part]]: { ...m[workField[part]], [set.id]: { ...work, at } },
});

/** Typed or chosen, not answered yet. */
export const withSetDraft = (m: ModuleProgress, part: SetPart, set: AnySet, itemId: string, value: string, at = now()): ModuleProgress => {
  const work = setWork(m, part, set);
  return isAnswered(work, itemId) ? m : withSetWork(m, part, set, { ...work, answers: { ...work.answers, [itemId]: value } }, at);
};

export const withSetAnswer = (m: ModuleProgress, part: SetPart, set: AnySet, itemId: string, value: string, at = now()): ModuleProgress => {
  const work = setWork(m, part, set);
  if (!value.trim() || isAnswered(work, itemId)) return m;
  const answers = { ...work.answers, [itemId]: value };
  return withSetSettled(withSetWork(m, part, set, { ...work, answers, answered: [...(work.answered ?? []), itemId] }, at), part, set);
};

/** Closes a set whose every question has its answer and saves the result: with the last answer, or when a guest's half joins the account's. */
export const withSetSettled = (m: ModuleProgress, part: SetPart, set: AnySet): ModuleProgress => {
  const work = setWork(m, part, set);
  if (!isToSettle(work, set.items.map((i) => i.id))) return m;
  const { revealed: _key, ...own } = work;
  return withSetResult(withSetWork(m, part, set, { ...own, checked: true }, work.at), part, set.id, scoreOfSet(set, work.answers, work.selfAccepted).percent, true, work.selfAccepted, work.at);
};

/** "Uznaję swoją odpowiedź", right after the question is checked; a finished set gets its result corrected. */
export const withSelfAccepted = (m: ModuleProgress, part: SetPart, set: AnySet, itemId: string, at = now()): ModuleProgress => {
  const work = setWork(m, part, set);
  if (work.revealed || !isAnswered(work, itemId) || work.selfAccepted?.includes(itemId)) return m;
  const selfAccepted = [...(work.selfAccepted ?? []), itemId];
  const next = withSetWork(m, part, set, { ...work, selfAccepted }, at);
  return work.checked ? withSetResult(next, part, set.id, scoreOfSet(set, work.answers, selfAccepted).percent, false, selfAccepted, at) : next;
};

export const withSetReset = (m: ModuleProgress, part: SetPart, set: AnySet): ModuleProgress => {
  const { [set.id]: _again, ...rest } = m[workField[part]] ?? {};
  return { ...m, [workField[part]]: rest };
};

export const withSetRevealed = (m: ModuleProgress, part: SetPart, set: AnySet, at = now()): ModuleProgress => {
  const work = setWork(m, part, set);
  if (work.revealed) return m;
  const answered = answeredKeys(work, Object.keys(work.answers).filter((k) => work.answers[k].trim()));
  if (set.items.every((i) => answered.includes(i.id))) return m;
  return withSetWork(m, part, set, { ...work, answers: keyUnder(solvedSet(set), work.answers, answered), answered, checked: true, revealed: true }, at);
};

/* ---------- "Środki językowe" ---------- */

const exerciseWork = (m: ModuleProgress, ex: LanguageUseExercise) => m.exerciseWork?.[ex.id] ?? { answers: {}, checked: false, at: '' };
const withWork = (m: ModuleProgress, ex: LanguageUseExercise, work: ReturnType<typeof exerciseWork>, at: string): ModuleProgress => ({
  ...m,
  exerciseWork: { ...m.exerciseWork, [ex.id]: { ...work, at } },
});

/** Replaces what is typed or placed and not answered yet; the answered questions keep their answers. */
export const withExerciseDraft = (m: ModuleProgress, ex: LanguageUseExercise, answers: Record<string, string>, at = now()): ModuleProgress => {
  const work = exerciseWork(m, ex);
  return work.checked ? m : withWork(m, ex, { ...work, answers: keyUnder(answers, work.answers, work.answered ?? []) }, at);
};

export const withExerciseAnswer = (m: ModuleProgress, ex: LanguageUseExercise, key: string, value: string, at = now()): ModuleProgress => {
  const work = exerciseWork(m, ex);
  if (!value.trim() || isAnswered(work, key)) return m;
  const answers = { ...work.answers, [key]: value };
  return withExerciseSettled(withWork(m, ex, { ...work, answers, answered: [...(work.answered ?? []), key] }, at), ex);
};

/** As withSetSettled. */
export const withExerciseSettled = (m: ModuleProgress, ex: LanguageUseExercise): ModuleProgress => {
  const work = exerciseWork(m, ex);
  if (!isToSettle(work, itemKeys(ex))) return m;
  const { revealed: _key, ...own } = work;
  return withExerciseResult(withWork(m, ex, { ...own, checked: true }, work.at), ex.id, scoreOf(ex, work.answers).percent, work.at);
};

export const withExerciseReset = (m: ModuleProgress, ex: LanguageUseExercise): ModuleProgress => {
  const { [ex.id]: _again, ...exerciseWork } = m.exerciseWork ?? {};
  return { ...m, exerciseWork };
};

export const withExerciseRevealed = (m: ModuleProgress, ex: LanguageUseExercise, at = now()): ModuleProgress => {
  const work = exerciseWork(m, ex);
  if (work.revealed) return m;
  const answered = answeredKeys(work, Object.keys(work.answers).filter((k) => work.answers[k].trim()));
  if (itemKeys(ex).every((k) => answered.includes(k))) return m;
  return withWork(m, ex, { ...work, answers: keyUnder(solvedExercise(ex), work.answers, answered), answered, checked: true, revealed: true }, at);
};

/* ---------- The gap-fill under a text: the questions are named by their index ---------- */

const gapWork = (m: ModuleProgress, textId: string) => m.gapWork?.[textId] ?? { values: [], checked: false, at: '' };
const withGaps = (m: ModuleProgress, textId: string, work: ReturnType<typeof gapWork>, at: string): ModuleProgress => ({ ...m, gapWork: { ...m.gapWork, [textId]: { ...work, at } } });

export const withGapDraft = (m: ModuleProgress, textId: string, items: GapFillItem[], index: number, value: string, at = now()): ModuleProgress => {
  const work = gapWork(m, textId);
  return isAnswered(work, String(index)) ? m : withGaps(m, textId, { ...work, values: items.map((_, i) => (i === index ? value : (work.values[i] ?? ''))) }, at);
};

export const withGapAnswer = (m: ModuleProgress, textId: string, items: GapFillItem[], index: number, value: string, at = now()): ModuleProgress => {
  const work = gapWork(m, textId);
  if (!value.trim() || isAnswered(work, String(index))) return m;
  const values = items.map((_, i) => (i === index ? value : (work.values[i] ?? '')));
  return withGapsSettled(withGaps(m, textId, { ...work, values, answered: [...(work.answered ?? []), String(index)] }, at), textId, items);
};

/** As withSetSettled. */
export const withGapsSettled = (m: ModuleProgress, textId: string, items: GapFillItem[]): ModuleProgress => {
  const work = gapWork(m, textId);
  if (!isToSettle(work, items.map((_, i) => String(i)))) return m;
  const { revealed: _key, ...own } = work;
  const best = Math.max(work.best ?? 0, items.filter((item, i) => isGapCorrect(item, work.values[i])).length);
  return withGaps(m, textId, { ...own, checked: true, best, doneAt: work.at }, work.at);
};

export const withGapsRevealed = (m: ModuleProgress, textId: string, items: GapFillItem[], at = now()): ModuleProgress => {
  const work = gapWork(m, textId);
  if (work.revealed) return m;
  const answered = answeredKeys(work, items.flatMap((_, i) => (work.values[i]?.trim() ? [String(i)] : [])));
  if (items.every((_, i) => answered.includes(String(i)))) return m;
  const values = items.map((item, i) => (answered.includes(String(i)) ? (work.values[i] ?? '') : item.answer));
  const doneAt = gapsDoneAt(work);
  return withGaps(m, textId, { ...work, values, answered, checked: true, revealed: true, ...(doneAt ? { doneAt } : {}) }, at);
};

/** Another try: the answers go, the best result and its date stay. */
export const withGapsReset = (m: ModuleProgress, textId: string, at = now()): ModuleProgress => {
  const work = gapWork(m, textId);
  const doneAt = gapsDoneAt(work);
  return withGaps(m, textId, { values: [], checked: false, at, ...(work.best === undefined ? {} : { best: work.best }), ...(doneAt ? { doneAt } : {}) }, at);
};

/* ---------- The module test: its questions have always been checked one by one ---------- */

/**
 * One check: the marks of the fresh tasks, and whether the run is complete now. A run can also be complete with
 * nothing fresh: two halves, a guest's and the account's, joined into one. Its score is still to be saved.
 */
export const checkRun = (work: TestWork | undefined, tasks: TestQuestion[], runTasks: TestQuestion[], isCorrect: (q: TestQuestion) => boolean) => {
  const before = work?.checked ?? {};
  const fresh = tasks.filter((q) => !before[q.id]);
  const checked: Record<string, boolean> = { ...before, ...Object.fromEntries(fresh.map((q) => [q.id, true])) };
  const first: Record<string, boolean> = { ...Object.fromEntries(fresh.map((q) => [q.id, isCorrect(q)])), ...work?.first };
  return { fresh, checked, first, complete: !work?.finished && runTasks.length > 0 && runTasks.every((q) => checked[q.id]) };
};

export const withTestDraft = (m: ModuleProgress, q: TestQuestion, value: string): ModuleProgress =>
  m.testWork?.checked[q.id] ? m : { ...m, testWork: { checked: {}, ...m.testWork, answers: { ...m.testWork?.answers, [q.id]: value } } };

/**
 * Checks one task. It keeps a result of its own, so one task can be homework. Once every task of the run has been
 * checked its score is saved, once: it counts how each task came out the first time, so another try is practice.
 */
export const withTestAnswer = (m: ModuleProgress, q: TestQuestion, value: string, runTasks: TestQuestion[], at = now()): ModuleProgress => {
  if (!value.trim() || m.testWork?.checked[q.id]) return m;
  const answers = { ...m.testWork?.answers, [q.id]: value };
  const isCorrect = (x: TestQuestion) => isTestAnswerCorrect(x, answers[x.id]);
  const { checked, first, complete } = checkRun(m.testWork, [q], runTasks, isCorrect);
  const next = withTaskResults({ ...m, testWork: { ...m.testWork, answers, checked, first, finished: complete || m.testWork?.finished } }, [{ id: q.id, answer: value, correct: isCorrect(q) }], at);
  return complete ? withTestResult(next, Math.round((runTasks.filter((x) => first[x.id] ?? isCorrect(x)).length / runTasks.length) * 100), at) : next;
};

/** Saves the score of a run that is complete with nothing left to answer: two halves, a guest's and the account's, joined. */
export const withRunSettled = (m: ModuleProgress, runTasks: TestQuestion[]): ModuleProgress => {
  const isCorrect = (q: TestQuestion) => isTestAnswerCorrect(q, m.testWork?.answers[q.id]);
  const { first, complete } = checkRun(m.testWork, [], runTasks, isCorrect);
  // A run without `first` was finished before first tries were kept: its score is saved already.
  if (!complete || !m.testWork?.first) return m;
  return withTestResult({ ...m, testWork: { ...m.testWork, finished: true } }, Math.round((runTasks.filter((q) => first[q.id] ?? isCorrect(q)).length / runTasks.length) * 100));
};

/** These tasks again, the rest of the test as it was. */
export const withTestReset = (m: ModuleProgress, ids: string[], runTasks: TestQuestion[]): ModuleProgress => {
  const work = m.testWork;
  if (!work) return m;
  const without = <T,>(map: Record<string, T>) => Object.fromEntries(Object.entries(map).filter(([key]) => !ids.includes(key))) as Record<string, T>;
  return { ...m, testWork: { ...work, answers: without(work.answers), checked: without(work.checked), finished: work.finished || runTasks.every((q) => work.checked[q.id]) } };
};
