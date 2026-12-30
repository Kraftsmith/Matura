import { allModules } from './data/modulesData';
import { languageUseExercisesByModule } from './data/languageUseExercises';
import { listeningSetsByModule } from './data/listening';
import { isItemCorrect as isListeningItemCorrect, keyText, optionsOf } from './listeningCheck';
import { vocabularyExercisesByText } from './data/vocabularyExercises';
import { autoCounted, parseTarget, targetKind, type CourseTarget } from './courseTargets';
import { isGapCorrect, itemKeys } from './languageUse';
import { gapsDoneAt, isAnswered, isOwnAnswer } from './answered';
import { EXERCISE_PASS_SCORE, GRAMMAR_PASS_SCORE, type ModuleProgress, type ProgressState } from './progress-context';
import { answersToShow, countWords, isTestAnswerCorrect, languageAnswers, markedAnswer, testTaskLabel, type WorkAnswer } from './progressSummary';
import type { CheckMark, Homework, HomeworkItem, Lesson, MyHomework, Tick } from './schedule';
import { byStart } from './schedule';
import { questionsAt } from './testOrder';
import type { TestQuestion, WritingPrompt } from './types';
import { pictureNoteKey, pictureOf, pictureWorkKey, questionItem } from './pictureAnchors';
import { unitDeck, unitsOf } from './units';
import { ORAL_MOCK_ITEM, UNIT_DECK_PREFIX } from './routing';
import { oralScore, oralWorkAnswers } from './speaking';
import { addDays, dayOf, fromWarsaw } from './time';
import { writingPromptsByModule } from './data/writingPrompts';
import { readingSetsByModule } from './data/reading';
import { essayForTarget, promptLimits } from './writing';

export type ItemState = 'todo' | 'done';

/** What the site found for the item: the saved work, or nothing. */
export interface ItemEvidence {
  kind: 'gap' | 'exercise' | 'test' | 'task' | 'essay' | 'deck' | 'exam' | 'none';
  /** When the work was saved. */
  at?: string;
  /** "8/10", "72%", "240 słów", "45 z min. 200 słów" — built by the component from these parts. */
  score?: { value: number; of?: number; unit: 'count' | 'percent' | 'words' };
  /** Below the pass mark, or over the word limit. */
  warn?: boolean;
  /** The key was shown, so the answers are not the learner's own. */
  revealed?: boolean;
  /** Where the result is, when it has a page of its own. */
  href?: string;
}

export interface ItemStatus {
  state: ItemState;
  /** Done before it was given: it counts, with its date beside it. */
  earlier?: boolean;
  evidence: ItemEvidence;
  tick?: Tick;
}

const NONE: ItemEvidence = { kind: 'none' };

/** The questions of the test an item asks for: an exercise, or the one question of older homework. */
const questionsOf = (target: CourseTarget): TestQuestion[] => {
  const module = allModules.find((m) => m.id === target.moduleId);
  return module && target.task ? questionsAt(module, target.task) : [];
};

const evidenceFor = (target: CourseTarget, state: ProgressState | undefined): ItemEvidence => {
  const p = state?.modules[target.moduleId];
  switch (targetKind(target)) {
    case 'gap': {
      const work = p?.gapWork?.[target.item as string];
      const total = vocabularyExercisesByText[target.item as string]?.items.length ?? 0;
      // Done once and tried again: the best result stands. The key shown before the last answer is no result.
      const at = gapsDoneAt(work);
      if (!work || !at) return { kind: 'gap', ...(work?.revealed ? { revealed: true } : {}) };
      return { kind: 'gap', at, score: { value: work.best ?? 0, of: total, unit: 'count' }, revealed: !!work.revealed };
    }
    case 'exercise': {
      if (target.section === 'sluchanie' || target.section === 'czytanie') {
        const part = target.section === 'sluchanie' ? 'listening' : 'reading';
        const result = p?.[part]?.[target.item as string];
        const work = (part === 'listening' ? p?.listeningWork : p?.readingWork)?.[target.item as string];
        if (!result) return { kind: 'exercise', ...(work?.revealed ? { revealed: true } : {}) };
        return { kind: 'exercise', at: result.lastAt, score: { value: result.best, unit: 'percent' }, warn: result.best < EXERCISE_PASS_SCORE, revealed: !!work?.revealed };
      }
      const result = p?.exercises?.[target.item as string];
      if (!result) return { kind: 'exercise', ...(p?.exerciseWork?.[target.item as string]?.revealed ? { revealed: true } : {}) };
      return { kind: 'exercise', at: result.lastAt, score: { value: result.best, unit: 'percent' }, warn: result.best < EXERCISE_PASS_SCORE, revealed: !!p?.exerciseWork?.[target.item as string]?.revealed };
    }
    case 'test': {
      const test = p?.test;
      if (!test) return { kind: 'test' };
      return { kind: 'test', at: test.lastAt, score: { value: test.last, unit: 'percent' }, warn: test.last < GRAMMAR_PASS_SCORE };
    }
    case 'task': {
      const questions = questionsOf(target);
      // Checked before questions kept a time of their own: the finished test is the only date there is.
      const times = questions.map(({ id }) => p?.testTasks?.[id]?.lastAt ?? (p?.testWork?.checked[id] && p.testWork.answers[id]?.trim() ? p.test?.lastAt : undefined));
      // An exercise is done with its last question.
      const at = times.every((x) => x) ? times.sort().at(-1) : undefined;
      if (!at) return { kind: 'task' };
      const results = questions.flatMap(({ id }) => p?.testTasks?.[id] ?? []);
      if (results.length < questions.length) return { kind: 'task', at };
      const right = results.filter((r) => r.correct).length;
      return { kind: 'task', at, score: { value: right, of: questions.length, unit: 'count' }, warn: (100 * right) / questions.length < EXERCISE_PASS_SCORE };
    }
    case 'essay': {
      const found = essayForTarget(writingPromptsByModule[target.moduleId] ?? [], p, target.moduleId, target.item);
      const essay = found?.essay;
      const words = countWords(essay?.text ?? '');
      if (!found || !essay || words === 0) return { kind: 'essay' };
      const { min, max } = promptLimits(found.prompt);
      // It saves itself with every letter, so it counts only from the lower limit of the task; until then it is just started.
      if (words < min) return { kind: 'essay', score: { value: words, of: min, unit: 'words' } };
      return { kind: 'essay', at: essay.at, score: { value: words, unit: 'words' }, warn: words > max };
    }
    case 'deck': {
      const module = allModules.find((m) => m.id === target.moduleId);
      const unit = target.item && unitsOf(target.moduleId)[Number(target.item.slice(UNIT_DECK_PREFIX.length)) - 1];
      if (unit) {
        const cards = unitDeck(target.moduleId, unit, module?.flashcards ?? []);
        return { kind: 'deck', score: { value: cards.filter((c) => p?.mastered.includes(c.id)).length, of: cards.length, unit: 'count' } };
      }
      const size = (module?.flashcards.length ?? 0) + (state?.cards?.[target.moduleId]?.length ?? 0);
      return { kind: 'deck', score: { value: p?.mastered.length ?? 0, of: size, unit: 'count' } };
    }
    case 'exam': {
      if (target.item === ORAL_MOCK_ITEM) {
        const mock = state?.oralMocks?.at(-1);
        if (!mock) return { kind: 'exam' };
        const { points, max } = oralScore(mock);
        return { kind: 'exam', at: mock.at, score: { value: points, of: max, unit: 'count' } };
      }
      const mark = state?.exams?.filter((e) => e.paperId === target.item).at(-1);
      if (!mark) return { kind: 'exam' };
      return { kind: 'exam', at: mark.at, href: `#egzamin/wynik/${mark.id}`, ...(mark.points === null ? {} : { score: { value: mark.points, of: mark.max ?? undefined, unit: 'count' as const } }) };
    }
    default:
      return NONE;
  }
};

/** What the learner actually wrote for a homework item: the answers one by one, or a text. */
export interface ItemWork {
  answers?: WorkAnswer[];
  text?: string;
  /** The writing task the text is for. */
  prompt?: WritingPrompt;
  /** Right answers of all the questions, once some are checked: "4 z 5"; `partial` while others wait for an answer. */
  score?: { correct: number; total: number; partial?: boolean };
}

/** Answers with their score, or nothing when nothing was answered. */
const answered = (answers: WorkAnswer[], total: number): ItemWork | undefined => {
  if (!answers.some((a) => a.answer)) return undefined;
  const checked = answers.filter((a) => a.correct !== undefined).length;
  if (checked === 0) return { answers };
  return { answers, score: { correct: answers.filter((a) => a.correct).length, total, ...(checked < total ? { partial: true } : {}) } };
};

/** The answer to a question of the module test: what is in the test now, else the answer kept from the last check. */
const testAnswer = (p: ModuleProgress, q: TestQuestion): WorkAnswer[] => {
  const typed = p.testWork?.answers[q.id]?.trim();
  const answer = typed || p.testTasks?.[q.id]?.answer || '';
  const checked = typed || !answer ? p.testWork?.checked[q.id] : true;
  return markedAnswer(testTaskLabel(q), answer, checked ? isTestAnswerCorrect(q, answer) : undefined, answersToShow(q));
};

/**
 * The learner's own work behind a homework item, for the teacher to read without opening the page as the learner.
 * Undefined when there is nothing yet. Of work whose key was shown only the questions answered before that are the learner's.
 */
export const workForItem = (item: HomeworkItem, state: ProgressState | undefined): ItemWork | undefined => {
  const target = item.kind === 'link' && item.target ? parseTarget(item.target) : undefined;
  if (!target) return undefined;
  const p = state?.modules[target.moduleId];
  if (!p) return undefined;
  switch (targetKind(target)) {
    case 'gap': {
      const work = p.gapWork?.[target.item as string];
      const items = vocabularyExercisesByText[target.item as string]?.items;
      if (!work || !items) return undefined;
      const answers = items.flatMap((it, i) => {
        if (!isOwnAnswer(work, String(i))) return [];
        const answer = work.values[i]?.trim() ?? '';
        return markedAnswer(it.sentence, answer, isAnswered(work, String(i)) ? isGapCorrect(it, answer) : undefined, it.answer);
      });
      return answered(answers, items.length);
    }
    case 'exercise': {
      if (target.section === 'sluchanie' || target.section === 'czytanie') {
        const listening = target.section === 'sluchanie';
        const work = (listening ? p.listeningWork : p.readingWork)?.[target.item as string];
        const set = (listening ? listeningSetsByModule : readingSetsByModule)[target.moduleId]?.find((s) => s.id === target.item);
        if (!work || !set) return undefined;
        const answers = set.items.flatMap((item): WorkAnswer[] => {
          if (!isOwnAnswer(work, item.id)) return [];
          const value = work.answers[item.id]?.trim() ?? '';
          const option = optionsOf(set, item).find((o) => o.letter === value);
          const correct = isAnswered(work, item.id) ? isListeningItemCorrect(set, item, value, work.selfAccepted) : undefined;
          // Counted by the learner, not by the key: the teacher sees which (Spec - Egzamin i luki §8.3).
          const byLearner = !!correct && !isListeningItemCorrect(set, item, value);
          return markedAnswer(`${item.id}. ${item.prompt ?? ''}`.trim(), option ? `${option.letter}. ${option.text}` : value, correct, keyText(set, item)).map((a) => (byLearner ? { ...a, selfAccepted: true } : a));
        });
        return answered(answers, set.items.length);
      }
      const work = p.exerciseWork?.[target.item as string];
      const exercise = languageUseExercisesByModule[target.moduleId]?.find((e) => e.id === target.item);
      if (!work || !exercise) return undefined;
      return answered(languageAnswers(exercise, work, true), itemKeys(exercise).length);
    }
    case 'test': {
      const module = allModules.find((m) => m.id === target.moduleId);
      return module && answered(module.testQuestions.flatMap((q) => testAnswer(p, q)), module.testQuestions.length);
    }
    case 'task': {
      const questions = questionsOf(target);
      return answered(questions.flatMap((q) => testAnswer(p, q)), questions.length);
    }
    case 'manual': {
      // Tasks 1 and 3: the learner's self-check is the work the teacher sees (§15).
      if (target.section === 'rola' || target.section === 'material') {
        const answers = oralWorkAnswers(target.moduleId, target.section, p.speaking?.[target.section]);
        return answers.length ? { answers } : undefined;
      }
      // A rule brings its exercises along: the questions of the test that check it stand on its page.
      if (target.section === 'gramatyka') {
        const questions = allModules.find((m) => m.id === target.moduleId)?.testQuestions.filter((q) => !!target.item && q.grammarRef?.ruleId === target.item) ?? [];
        return answered(questions.flatMap((q) => testAnswer(p, q)), questions.length);
      }
      // The examiner's questions: the answer is spoken, the notes for it are written; the whole task also has its self-check.
      if (target.section !== 'opis-foto') return undefined;
      const module = allModules.find((m) => m.id === target.moduleId);
      if (!module) return undefined;
      const picture = pictureOf(module, target.item);
      const oneQuestion = !!target.item && target.item !== picture.id;
      const answers = picture.examQuestions.flatMap((q): WorkAnswer[] => {
        if (oneQuestion && questionItem(q.questionNumber) !== target.item) return [];
        const answer = p.pictureNotes?.[pictureNoteKey(picture, q.questionNumber)]?.trim();
        return answer ? [{ label: q.questionText, answer, correct: undefined }] : [];
      });
      if (!oneQuestion) answers.push(...oralWorkAnswers(target.moduleId, 'opis', p.speaking?.[pictureWorkKey(picture)], picture.id));
      return answers.length ? { answers } : undefined;
    }
    case 'essay': {
      const found = essayForTarget(writingPromptsByModule[target.moduleId] ?? [], p, target.moduleId, target.item);
      return found?.essay?.text.trim() ? { text: found.essay.text, prompt: found.prompt } : undefined;
    }
    default:
      return undefined;
  }
};

/**
 * One homework item for one learner. A tick by anyone settles it; otherwise the work the site saved, also the work
 * from before the item was given: it is marked as done earlier.
 */
export const homeworkItemStatus = (item: HomeworkItem, state: ProgressState | undefined, assignedAt: string, tick?: Tick): ItemStatus => {
  const target = item.kind === 'link' && item.target ? parseTarget(item.target) : undefined;
  const evidence = target ? evidenceFor(target, state) : NONE;
  if (tick) return { state: 'done', evidence, tick };
  if (!target || !autoCounted(target) || !evidence.at) return { state: 'todo', evidence };
  return { state: 'done', evidence, ...(evidence.at < assignedAt ? { earlier: true } : {}) };
};

/** Whether the learner may tick this item by hand: text tasks and pages the site cannot count. */
export const selfTickable = (item: HomeworkItem): boolean => {
  if (item.kind === 'text') return true;
  const target = item.target ? parseTarget(item.target) : undefined;
  return !target || !autoCounted(target);
};

/** The moment an item counts from for a learner: the later of the homework being given and the item being added. */
export const assignedAtOf = (hw: { students: { id: string; assignedAt: string }[] }, item: HomeworkItem, studentId: string): string => {
  const given = hw.students.find((s) => s.id === studentId)?.assignedAt ?? item.createdAt;
  return given > item.createdAt ? given : item.createdAt;
};

export interface HomeworkProgress {
  done: number;
  total: number;
  complete: boolean;
  /** The deadline is over, something is left and the teacher has not checked it off. */
  overdue: boolean;
  /** "Sprawdzone": the teacher's mark, until the learner does an item that was not done then. */
  checked: boolean;
  doneItems: string[];
}

const progressOf = (hw: { items: HomeworkItem[]; dueAt: string }, mark: CheckMark | undefined, statusOf: (item: HomeworkItem) => ItemStatus, now: number): HomeworkProgress => {
  const doneItems = hw.items.filter((item) => statusOf(item).state === 'done').map((item) => item.id);
  const complete = doneItems.length === hw.items.length;
  const checked = !!mark?.checkedAt && doneItems.every((id) => mark.checkedItems?.includes(id));
  return { done: doneItems.length, total: hw.items.length, complete, checked, overdue: !complete && !checked && new Date(hw.dueAt).getTime() < now, doneItems };
};

/** A learner's standing on a homework, as the teacher's views count it. */
export const homeworkProgress = (hw: Homework, studentId: string, state: ProgressState | undefined, now = Date.now()): HomeworkProgress =>
  progressOf(
    hw,
    hw.students.find((s) => s.id === studentId),
    (item) => homeworkItemStatus(item, state, assignedAtOf(hw, item, studentId), hw.ticks[item.id]?.[studentId]),
    now,
  );

/** One item of the learner's own copy. */
export const myItemStatus = (hw: MyHomework, item: MyHomework['items'][number], state: ProgressState | undefined): ItemStatus =>
  homeworkItemStatus(item, state, hw.assignedAt > item.createdAt ? hw.assignedAt : item.createdAt, item.tick);

/** The same for the learner's own copy. */
export const myHomeworkProgress = (hw: MyHomework, state: ProgressState | undefined, now = Date.now()): HomeworkProgress =>
  progressOf(hw, hw, (item) => myItemStatus(hw, hw.items.find((i) => i.id === item.id)!, state), now);

/**
 * The deadline a new homework gets: the next planned lesson with the same learners, else a week from the lesson
 * at 23:59 Warsaw time.
 */
export const defaultDueAt = (lesson: Lesson, lessons: Lesson[]): string => {
  const ids = new Set(lesson.participants.map((p) => p.id));
  const next = lessons
    .filter((l) => l.id !== lesson.id && l.status === 'planned' && l.startsAt > lesson.startsAt && lesson.participants.every((p) => l.participants.some((q) => q.id === p.id)))
    .sort(byStart)[0];
  if (next) return next.startsAt;
  const single = ids.size === 1 ? [...ids][0] : undefined;
  const own = single ? lessons.filter((l) => l.id !== lesson.id && l.status === 'planned' && l.startsAt > lesson.startsAt && l.participants.some((q) => q.id === single)).sort(byStart)[0] : undefined;
  return own?.startsAt ?? fromWarsaw(addDays(dayOf(lesson.startsAt), 7), '23:59');
};

/** A deadline for homework given outside a lesson, and the lesson it was taken from. */
export interface SuggestedDue {
  dueAt: string;
  lesson?: Lesson;
}

/**
 * The deadline for homework given to these learners now: the nearest planned lesson all of them come to, else a week
 * from today at 23:59 Warsaw time.
 */
export const suggestDue = (studentIds: string[], lessons: Lesson[], now = Date.now()): SuggestedDue => {
  const lesson = studentIds.length
    ? lessons.filter((l) => l.status === 'planned' && new Date(l.startsAt).getTime() > now && studentIds.every((id) => l.participants.some((p) => p.id === id))).sort(byStart)[0]
    : undefined;
  return lesson ? { dueAt: lesson.startsAt, lesson } : { dueAt: fromWarsaw(addDays(dayOf(new Date(now)), 7), '23:59') };
};
