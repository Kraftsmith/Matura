import type { GapFillItem, LanguageUseExercise, ReadingSet, ListeningSet, TestQuestion, WritingPrompt } from './types';
import type { EssayWork, GapWork, LanguageWork, ListeningWork } from './progress-context';
import { isGapCorrect, isItemCorrect, itemKeys, scoreOf, type ExerciseAnswers } from './languageUse';
import { isItemCorrect as isSetItemCorrect, scoreOfSet, type SetAnswers } from './listeningCheck';
import { withSetResult } from './progressOps';
import { useEffect } from 'react';
import { isAnswered, isOwnAnswer, tally, type Tally } from './answered';
import {
  withRunSettled,
  withExerciseAnswer,
  withExerciseDraft,
  withExerciseRevealed,
  withGapAnswer,
  withGapDraft,
  withGapsReset,
  withGapsRevealed,
  withSelfAccepted,
  withSetAnswer,
  withSetDraft,
  withSetRevealed,
  withTestAnswer,
  withTestDraft,
  withTestReset,
} from './itemWork';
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
    tally: tally(work, set.items.map((i) => i.id), (id) => isSetItemCorrect(set, set.items.find((i) => i.id === id)!, answers[id], selfAccepted)),
    isAnswered: (itemId: string) => isAnswered(work, itemId),
    /** Typed, not checked. */
    setAnswer: (itemId: string, value: string) => updateModule(moduleId, (m) => withSetDraft(m, part, set, itemId, value)),
    /** The learner's answer to one question: checked at once, for good. */
    answer: (itemId: string, value: string) => updateModule(moduleId, (m) => withSetAnswer(m, part, set, itemId, value)),
    // Pressing the button with nothing answered shows the marks but is not an attempt.
    check: () => save({ checked: true, selfAccepted: [] }, typed ? { percent: scoreOfSet(set, answers).percent, attempt: true } : undefined),
    reset: () => save(undefined),
    reveal: () => updateModule(moduleId, (m) => withSetRevealed(m, part, set)),
    accept: (itemId: string) => updateModule(moduleId, (m) => withSelfAccepted(m, part, set, itemId)),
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
    tally: tally(work, itemKeys(exercise), (key) => isItemCorrect(exercise, key, answers[key])),
    isAnswered: (key: string) => isAnswered(work, key),
    isOwn: (key: string) => !!work && isOwnAnswer(work, key),
    setAnswers: (next: ExerciseAnswers) => updateModule(moduleId, (m) => withExerciseDraft(m, exercise, next)),
    /** The learner's answer to one question: checked at once, for good. */
    answer: (key: string, value: string) => updateModule(moduleId, (m) => withExerciseAnswer(m, exercise, key, value)),
    check: () => {
      save({ checked: true });
      // Pressing the button on an empty exercise shows the key's marks but is not an attempt.
      if (typed) onResult(score.percent);
    },
    reset: () => save(undefined),
    reveal: () => updateModule(moduleId, (m) => withExerciseRevealed(m, exercise)),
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
    tally: tally(saved, items.map((_, i) => String(i)), (key) => isGapCorrect(items[Number(key)], values[Number(key)])),
    isAnswered: (index: number) => isAnswered(saved, String(index)),
    setValue: (index: number, value: string) => updateModule(moduleId, (m) => withGapDraft(m, textId, items, index, value)),
    /** The learner's answer to one gap: checked at once, for good. */
    answer: (index: number, value: string) => updateModule(moduleId, (m) => withGapAnswer(m, textId, items, index, value)),
    check: () => save({ checked: true, ...(hasText(values) ? { best: Math.max(saved?.best ?? 0, correct), doneAt: new Date().toISOString() } : {}) }),
    reset: () => updateModule(moduleId, (m) => withGapsReset(m, textId)),
    reveal: () => updateModule(moduleId, (m) => withGapsRevealed(m, textId, items)),
  };
};

/**
 * The module test. `runTasks`: the tasks the run is made of; for a basic-level learner the P tasks, the R ones being
 * folded away as extra (Spec - Egzamin i luki §6.2), for the others all of them.
 */
export const useTestWork = (moduleId: string, runTasks: TestQuestion[]) => {
  const { getModule, updateModule } = useProgress();
  const module = getModule(moduleId);
  const work = module.testWork;
  const answers = work?.answers ?? NO_ANSWERS;
  const checkedIds: Record<string, boolean> = work?.checked ?? {};
  const isCorrect = (q: TestQuestion): boolean => isTestAnswerCorrect(q, answers[q.id]);

  // Two halves of a test, a guest's and the account's, joined into a whole one: nothing is left to answer, its score is.
  const unsettled = withRunSettled(module, runTasks) !== module;
  useEffect(() => {
    if (unsettled) updateModule(moduleId, (m) => withRunSettled(m, runTasks));
  }, [unsettled, moduleId, runTasks, updateModule]);

  return {
    answers,
    checkedIds,
    isCorrect,
    tallyOf: (questions: TestQuestion[]): Tally => {
      const checked = questions.filter((q) => checkedIds[q.id]);
      return { answered: checked.length, correct: checked.filter(isCorrect).length, total: questions.length };
    },
    /** Typed, not checked. */
    setAnswer: (q: TestQuestion, value: string) => updateModule(moduleId, (m) => withTestDraft(m, q, value)),
    /** The learner's answer to one question: checked at once, for good. The run's score is saved with its last one. */
    answer: (q: TestQuestion, value: string) => updateModule(moduleId, (m) => withTestAnswer(m, q, value, runTasks)),
    /** These tasks again, the rest of the test as it was. */
    tryAgain: (ids: string[]) => updateModule(moduleId, (m) => withTestReset(m, ids, runTasks)),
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
