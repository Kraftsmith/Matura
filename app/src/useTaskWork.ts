import type { GapFillItem, LanguageUseExercise, ReadingSet, ListeningSet, TestQuestion, WritingPrompt } from './types';
import type { EssayWork, GapWork, LanguageWork, ListeningWork, TestWork } from './progress-context';
import { isGapCorrect, scoreOf, solvedAnswers as solvedExercise, type ExerciseAnswers } from './languageUse';
import { scoreOfSet, solvedAnswers as solvedSet, type SetAnswers } from './listeningCheck';
import { withSetResult, withTaskResults } from './progressOps';
import { isTestAnswerCorrect } from './progressSummary';
import { countWords, essaysOf, modelOf, promptLimits, withEssay, wordHint } from './writing';
import { useProgress } from './useProgress';

/**
 * The work on one task: its answers, checking and results. They live in the progress, so they survive a reload and
 * the teacher can read them. One place for the module's own pages and the lessons, which show the same tasks.
 */

/** idle: answering; checked: the answers are marked; revealed: the key was shown, nothing is saved as a result. */
export type WorkPhase = 'idle' | 'checked' | 'revealed';

const phaseOf = (work: { checked: boolean; revealed?: boolean } | undefined): WorkPhase => (work?.revealed ? 'revealed' : work?.checked ? 'checked' : 'idle');
const hasText = (values: string[]) => values.some((v) => v.trim());

const NO_ANSWERS: Record<string, string> = {};
const NO_IDS: string[] = [];

/** A reading or listening set in the exam's format. */
export const useExamSetWork = (moduleId: string, part: 'reading' | 'listening', set: ReadingSet | ListeningSet) => {
  const { getModule, updateModule } = useProgress();
  const field = part === 'reading' ? 'readingWork' : 'listeningWork';
  const work = getModule(moduleId)[field]?.[set.id];
  const answers: SetAnswers = work?.answers ?? NO_ANSWERS;
  const selfAccepted = work?.selfAccepted ?? NO_IDS;
  const typed = hasText(Object.values(answers));

  const save = (patch: Partial<ListeningWork> | undefined, score?: { percent: number; attempt: boolean; selfAccepted?: string[] }) =>
    updateModule(moduleId, (m) => {
      const next = { ...m[field] };
      if (patch) next[set.id] = { ...(next[set.id] ?? { answers: {}, checked: false }), ...patch, at: new Date().toISOString() };
      else delete next[set.id];
      const withWork = { ...m, [field]: next };
      return score ? withSetResult(withWork, part, set.id, score.percent, score.attempt, score.selfAccepted) : withWork;
    });

  return {
    answers,
    selfAccepted,
    typed,
    phase: phaseOf(work),
    complete: set.items.every((i) => answers[i.id]?.trim()),
    score: scoreOfSet(set, answers, selfAccepted),
    setAnswer: (itemId: string, value: string) => save({ answers: { ...answers, [itemId]: value } }),
    // Pressing the button with nothing answered shows the marks but is not an attempt.
    check: () => save({ checked: true, selfAccepted: [] }, typed ? { percent: scoreOfSet(set, answers).percent, attempt: true } : undefined),
    reset: () => save(undefined),
    reveal: () => save({ answers: solvedSet(set), checked: true, revealed: true, selfAccepted: [] }),
    accept: (itemId: string) => {
      const accepted = [...selfAccepted, itemId];
      save({ selfAccepted: accepted }, { percent: scoreOfSet(set, answers, accepted).percent, attempt: false, selfAccepted: accepted });
    },
  };
};

/** An exercise of "Środki językowe". */
export const useExerciseWork = (moduleId: string, exercise: LanguageUseExercise, onResult: (scorePercent: number) => void) => {
  const { getModule, updateModule } = useProgress();
  const work = getModule(moduleId).exerciseWork?.[exercise.id];
  const answers: ExerciseAnswers = work?.answers ?? NO_ANSWERS;
  const typed = hasText(Object.values(answers));
  const score = scoreOf(exercise, answers);

  const save = (patch: Partial<LanguageWork> | undefined) =>
    updateModule(moduleId, (m) => {
      const next = { ...m.exerciseWork };
      if (patch) next[exercise.id] = { ...(next[exercise.id] ?? { answers: {}, checked: false }), ...patch, at: new Date().toISOString() };
      else delete next[exercise.id];
      return { ...m, exerciseWork: next };
    });

  return {
    answers,
    typed,
    score,
    phase: phaseOf(work),
    setAnswers: (next: ExerciseAnswers) => save({ answers: next }),
    check: () => {
      save({ checked: true });
      // Pressing the button on an empty exercise shows the key's marks but is not an attempt.
      if (typed) onResult(score.percent);
    },
    reset: () => save(undefined),
    reveal: () => save({ answers: solvedExercise(exercise), checked: true, revealed: true }),
  };
};

/** The gap-fill sentences under a text. */
export const useGapWork = (moduleId: string, textId: string, items: GapFillItem[]) => {
  const { getModule, updateModule } = useProgress();
  const saved = getModule(moduleId).gapWork?.[textId];
  const values = items.map((_, i) => saved?.values[i] ?? '');
  const correct = items.filter((item, i) => isGapCorrect(item, values[i])).length;

  const save = (patch: Partial<GapWork>) =>
    updateModule(moduleId, (m) => ({
      ...m,
      gapWork: { ...m.gapWork, [textId]: { values: [], checked: false, ...m.gapWork?.[textId], ...patch, at: new Date().toISOString() } },
    }));

  return {
    values,
    correct,
    typed: hasText(values),
    complete: values.every((v) => v.trim()),
    phase: phaseOf(saved),
    setValue: (index: number, value: string) => save({ values: values.map((v, i) => (i === index ? value : v)) }),
    check: () => save({ checked: true, best: hasText(values) ? Math.max(saved?.best ?? 0, correct) : saved?.best }),
    reset: () => save({ values: [], checked: false, revealed: false }),
    reveal: () => save({ values: items.map((item) => item.answer), checked: true, revealed: true }),
  };
};

/**
 * One press of "check": the marks of the fresh tasks, and whether the run is complete now. A run can also be complete with
 * nothing fresh: two halves, a guest's and the account's, joined into one. Its score is still to be saved.
 */
export const checkRun = (work: TestWork | undefined, tasks: TestQuestion[], runTasks: TestQuestion[], isCorrect: (q: TestQuestion) => boolean) => {
  const before = work?.checked ?? {};
  const fresh = tasks.filter((q) => !before[q.id]);
  const checked: Record<string, boolean> = { ...before, ...Object.fromEntries(fresh.map((q) => [q.id, true])) };
  const first: Record<string, boolean> = { ...Object.fromEntries(fresh.map((q) => [q.id, isCorrect(q)])), ...work?.first };
  return { fresh, checked, first, complete: !work?.finished && runTasks.length > 0 && runTasks.every((q) => checked[q.id]) };
};

/**
 * The module test. `runTasks`: the tasks the run is made of; for a basic-level learner the P tasks, the R ones being
 * folded away as extra (Spec - Egzamin i luki §6.2), for the others all of them.
 */
export const useTestWork = (moduleId: string, runTasks: TestQuestion[], onScoreSave?: (score: number) => void) => {
  const { getModule, updateModule } = useProgress();
  const work = getModule(moduleId).testWork;
  const answers = work?.answers ?? NO_ANSWERS;
  const checkedIds: Record<string, boolean> = work?.checked ?? {};
  const isCorrect = (q: TestQuestion): boolean => isTestAnswerCorrect(q, answers[q.id]);

  const save = (next: Partial<TestWork>) => updateModule(moduleId, (m) => ({ ...m, testWork: { answers: {}, checked: {}, ...m.testWork, ...next } }));

  return {
    answers,
    checkedIds,
    isCorrect,
    setAnswer: (id: string, value: string) => save({ answers: { ...answers, [id]: value } }),
    /**
     * Checks the tasks that are not checked yet. Each keeps a result of its own, so one task can be homework. Once every
     * task has been checked, in one go or one by one, the run is complete and its score is saved, once: it counts how
     * each task came out the first time, so trying one again is practice and does not change it.
     */
    check: (tasks: TestQuestion[]): number | undefined => {
      const { fresh, checked, first, complete } = checkRun(work, tasks, runTasks, isCorrect);
      if (fresh.length === 0 && !complete) return undefined;
      const results = fresh.map((q) => ({ id: q.id, answer: answers[q.id] ?? '', correct: isCorrect(q) }));
      updateModule(moduleId, (m) => withTaskResults({ ...m, testWork: { answers: {}, ...m.testWork, checked, first, finished: complete || m.testWork?.finished } }, results));
      if (!complete) return undefined;
      const score = Math.round((runTasks.filter((q) => first[q.id] ?? isCorrect(q)).length / runTasks.length) * 100);
      onScoreSave?.(score);
      return score;
    },
    /** These tasks again, the rest of the test as it was. */
    tryAgain: (ids: string[]) => {
      const without = <T,>(map: Record<string, T>) => Object.fromEntries(Object.entries(map).filter(([key]) => !ids.includes(key))) as Record<string, T>;
      save({ answers: without(answers), checked: without(checkedIds), finished: work?.finished || runTasks.every((q) => checkedIds[q.id]) });
    },
  };
};

/** A writing task: the text, the chosen topic, the self-check. */
export const useEssayWork = (moduleId: string, prompt: WritingPrompt) => {
  const { getModule, updateModule } = useProgress();
  const work: EssayWork | undefined = essaysOf(getModule(moduleId), moduleId)[prompt.id];
  const text = work?.text ?? '';
  const topicIndex = prompt.level === 'R' ? (work?.topicIndex ?? 0) : 0;
  const words = countWords(text);
  const topic = prompt.level === 'R' ? prompt.topics[topicIndex] : undefined;
  const save = (patch: Partial<EssayWork>) => updateModule(moduleId, (m) => withEssay(m, moduleId, prompt.id, patch));

  return {
    text,
    topicIndex,
    words,
    selfCheck: work?.selfCheck,
    limits: promptLimits(prompt),
    hint: wordHint(prompt.level, words),
    model: modelOf(prompt, topicIndex),
    type: prompt.level === 'P' ? prompt.type : topic!.type,
    plan: prompt.level === 'P' ? prompt.samplePlan : topic!.samplePlan,
    save,
    // The self-check marks the elements and the form of one topic, so a new topic starts it afresh.
    pickTopic: (i: number) => {
      if (i !== topicIndex) save({ topicIndex: i, selfCheck: undefined });
    },
  };
};
