import type { Flashcard, LanguageUseExerciseType, MaturaModule, TestQuestion } from './types';
import { ORAL_TASKS, communicationScore, oralWorkAnswers, type OralMockResult, type OralTask } from './speaking';
import { pictureNoteKey, pictureWorkKey } from './pictureAnchors';
import { normalise } from './text';
import { TIME_ZONE, dayOf, daysBetween } from './time';
import type { I18nKey } from './i18n';
import { vocabularyTextsByModule } from './data/vocabularyTexts';
import { vocabularyExercisesByText } from './data/vocabularyExercises';
import { languageUseExercisesByModule } from './data/languageUseExercises';
import { EXERCISE_PASS_SCORE, GRAMMAR_PASS_SCORE, emptyModuleProgress, type LanguageWork, type ModuleProgress, type ProgressState } from './progress-context';
import { deckOf, type TeacherCards } from './decks';
import { isGapCorrect, isItemCorrect, itemKeys, solvedAnswers } from './languageUse';
import { isAnswered, isOwnAnswer } from './answered';
import type { LanguageUseExercise } from './types';
import { writingPromptsByModule } from './data/writingPrompts';
import { countWords, essaysOf } from './writing';

export type GrammarStatus = 'none' | 'inProgress' | 'passed';

export const grammarStatusOf = (best: number | undefined): GrammarStatus => {
  if (best === undefined) return 'none';
  return best >= GRAMMAR_PASS_SCORE ? 'passed' : 'inProgress';
};

/** The answers to show beside a task: a grammar gap gives the full form, and a form that starts with a contraction („'s getting”) is accepted but not listed. */
export const answersToShow = (q: TestQuestion): string => (q.type === 'gap' ? q.correctAnswers.slice(0, 1) : q.correctAnswers.filter((a) => !a.startsWith("'"))).join(' / ');

/**
 * Open answers need full spelling and grammar, as in the exam; case, curly apostrophes and spaces do not count
 * (Zasady oceniania PP 2026, s. 2). The whole string is compared, so an extra word makes it wrong (Sprawozdanie 2026,
 * s. 47: „rather you sent me”). Over the word limit is wrong too; words are counted as the CKE counts them, before
 * `normalise` turns hyphens into spaces, so „well-known” is one word (Zasady oceniania PP 2026, s. 36).
 */
export const isTestAnswerCorrect = (q: TestQuestion, answer = ''): boolean => {
  const a = normalise(answer);
  if (!a) return false;
  if (q.maxWords && countWords(answer.trim()) > q.maxWords) return false;
  return q.correctAnswers.some((c) => normalise(c) === a);
};

/**
 * A topic-test task as a summary of answers names it: the numbered sentences of a one-word task, else the sentence with
 * its gap, or with the highlighted fragment of a closest-meaning task in quotes; the instruction if it has no sentence.
 */
export const testTaskLabel = (q: TestQuestion): string => {
  if (q.sentences?.length) return q.sentences.map((sentence, i) => `${i + 1}. ${sentence}`).join('\n');
  const middle = q.type === 'closest-meaning' && q.highlight ? `„${q.highlight}”` : '___';
  return q.sentencePrefix || q.sentenceSuffix ? [q.sentencePrefix, middle, q.sentenceSuffix].filter(Boolean).join(' ') : q.prompt;
};

export { countWords };

/** One answer as the learner gave it. `correct` is unset until the answer has been checked. */
export interface WorkAnswer {
  label: string;
  answer: string;
  correct?: boolean;
  /** The key, beside an answer that is wrong or missing; only in the teacher's view of a homework. */
  expected?: string;
  /** Right only because the learner counted it themselves ("Uznaję swoją odpowiedź"); the teacher sees it marked. */
  selfAccepted?: boolean;
}

export interface ExerciseWork {
  id: string;
  title: string;
  total: number;
  best?: number;
  revealed: boolean;
  answers: WorkAnswer[];
}

/** One tried "Środki językowe" exercise, as the dashboards list it. */
export interface LanguageUseWork {
  id: string;
  functionLabel: string;
  type: LanguageUseExerciseType;
  /** Unset until the exercise has been checked with at least one answer. */
  best?: number;
  attempts: number;
  lastAt?: string;
  checked: boolean;
  revealed: boolean;
  answers: WorkAnswer[];
}

const letterOf = (index: number) => String.fromCharCode(65 + index);

/** The answer with its mark; `key` adds the right answer to a wrong one and keeps the lines left empty in checked work. */
export const markedAnswer = (label: string, answer: string, correct: boolean | undefined, key?: string): WorkAnswer[] => {
  if (!answer && (key === undefined || correct === undefined)) return [];
  return [{ label, answer, correct, ...(key !== undefined && correct === false ? { expected: key } : {}) }];
};

/** Right answers of those already checked, for an exercise begun and not finished; nothing when none is checked. */
export const startedTally = (answers: WorkAnswer[]): { n: number; max: number } | undefined => {
  const marked = answers.filter((a) => a.correct !== undefined);
  return marked.length ? { n: marked.filter((a) => a.correct).length, max: marked.length } : undefined;
};

/** The learner's answers to one exercise, each with the sentence or dialogue it belongs to. `withKey`: see markedAnswer. */
export const languageAnswers = (e: LanguageUseExercise, saved: LanguageWork, withKey = false): WorkAnswer[] => {
  // The key is not the learner's answer: of a revealed exercise only what was answered before is left.
  const own = itemKeys(e).filter((key) => isOwnAnswer(saved, key));
  const work = { ...saved, checked: saved.checked && !saved.revealed, answers: Object.fromEntries(own.flatMap((key) => (saved.answers[key] ? [[key, saved.answers[key]]] : []))) as Record<string, string> };
  const mark = (key: string, value: string) => (isAnswered(work, key) ? isItemCorrect(e, key, value) : undefined);
  const solved = solvedAnswers(e);
  if (e.type === 'matching') {
    const reply = (id: string | undefined) => {
      const i = e.replies.findIndex((r) => r.id === id);
      return i < 0 ? '' : `${letterOf(i)}. ${e.replies[i].text}`;
    };
    return e.prompts.flatMap((prompt) => markedAnswer(prompt.text, reply(work.answers[prompt.id]), mark(prompt.id, work.answers[prompt.id]), withKey ? reply(solved[prompt.id]) : undefined));
  }
  if (e.type === 'word-bank') {
    return e.items.flatMap((item, i) => {
      const answer = work.answers[String(i)]?.trim() ?? '';
      return markedAnswer(item.sentence, answer, mark(String(i), answer), withKey ? item.answer : undefined);
    });
  }
  return e.items.flatMap((item) => {
    const option = (key: string | undefined) => (key && item.options[Number(key)] !== undefined ? `${String.fromCharCode(65 + Number(key))}. ${item.options[Number(key)]}` : '');
    const label = item.lines.map((l) => `${l.speaker}: ${l.text ?? ['______', l.after].filter(Boolean).join(' ')}`).join('\n');
    return markedAnswer(label, option(work.answers[item.id]), mark(item.id, work.answers[item.id]), withKey ? option(solved[item.id]) : undefined);
  });
};

/** Everything the learner typed in one module, in a form the dashboards can show. */
export interface ModuleWork {
  test?: { answered: number; checked: number; correct: number; total: number; answers: WorkAnswer[] };
  exercises: ExerciseWork[];
  languageUse: LanguageUseWork[];
  notes: { question: string; text: string }[];
  essays: { title: string; level: 'P' | 'R'; text: string; words: number; at: string }[];
  /** Self-checks of the oral tasks (Spec - Egzamin i luki §15): the marks and the points by TABELA A. */
  /** `picture`: the title of a lesson's picture; the module's own has none. */
  speaking: { task: OralTask; picture?: string; score: number; at: string; answers: WorkAnswer[] }[];
  /** Tasks with saved work: the test, each exercise of either kind, the notes and the essay count once each. */
  count: number;
}

const summarizeWork = (module: MaturaModule, p: ModuleProgress): ModuleWork => {
  const testAnswers = module.testQuestions.flatMap((q): WorkAnswer[] => {
    const answer = p.testWork?.answers[q.id]?.trim();
    if (!answer) return [];
    return [{ label: testTaskLabel(q), answer, correct: p.testWork?.checked[q.id] ? isTestAnswerCorrect(q, answer) : undefined }];
  });
  const test = testAnswers.length
    ? {
        answered: testAnswers.length,
        checked: testAnswers.filter((a) => a.correct !== undefined).length,
        correct: testAnswers.filter((a) => a.correct).length,
        total: module.testQuestions.length,
        answers: testAnswers,
      }
    : undefined;

  const exercises = (vocabularyTextsByModule[module.id] ?? []).flatMap((text): ExerciseWork[] => {
    const saved = p.gapWork?.[text.id];
    const items = vocabularyExercisesByText[text.id]?.items;
    if (!saved || !items) return [];
    if (saved.best === undefined && !saved.values.some((v) => v.trim())) return [];
    const revealed = !!saved.revealed;
    const answers = items.flatMap((item, i): WorkAnswer[] => {
      const answer = isOwnAnswer(saved, String(i)) && saved.values[i]?.trim();
      return answer ? [{ label: item.sentence, answer, correct: isAnswered(saved, String(i)) ? isGapCorrect(item, answer) : undefined }] : [];
    });
    return [{ id: text.id, title: text.title, total: items.length, best: saved.best, revealed, answers }];
  });

  const languageUse = (languageUseExercisesByModule[module.id] ?? []).flatMap((e): LanguageUseWork[] => {
    const result = p.exercises?.[e.id];
    const work = p.exerciseWork?.[e.id];
    const answers = work ? languageAnswers(e, work) : [];
    if (!result && answers.length === 0 && !work?.revealed) return [];
    return [
      {
        id: e.id,
        functionLabel: e.functionLabel,
        type: e.type,
        best: result?.best,
        attempts: result?.attempts ?? 0,
        lastAt: [work?.at, result?.lastAt].filter((d): d is string => !!d).sort().at(-1),
        checked: !!work?.checked,
        revealed: !!work?.revealed,
        answers,
      },
    ];
  });

  const notes = module.pictureDescriptions.flatMap((picture) =>
    picture.examQuestions.flatMap((q) => {
      const text = p.pictureNotes?.[pictureNoteKey(picture, q.questionNumber)]?.trim();
      return text ? [{ question: q.questionText, text }] : [];
    }),
  );

  const written = essaysOf(p, module.id);
  const essays = (writingPromptsByModule[module.id] ?? []).flatMap((prompt) => {
    const e = written[prompt.id];
    return e?.text.trim() ? [{ title: prompt.title, level: prompt.level, text: e.text, words: countWords(e.text), at: e.at }] : [];
  });

  const speaking = ORAL_TASKS.flatMap((task) =>
    (task === 'opis' ? module.pictureDescriptions : [undefined]).flatMap((picture) => {
      const w = p.speaking?.[picture ? pictureWorkKey(picture) : task];
      const answers = oralWorkAnswers(module.id, task, w, picture?.id);
      return w && answers.length ? [{ task, ...(picture?.id ? { picture: picture.title } : {}), score: communicationScore(w.marks), at: w.at, answers }] : [];
    }),
  );

  return { test, exercises, languageUse, notes, essays, speaking, count: (test ? 1 : 0) + exercises.length + languageUse.length + (notes.length ? 1 : 0) + essays.length + speaking.length };
};

export interface ModuleSummary {
  module: MaturaModule;
  total: number;
  /** The learner's own cards in the deck. */
  own: number;
  mastered: number;
  review: number;
  wordsPct: number;
  best?: number;
  attempts: number;
  grammar: GrammarStatus;
  exercisesTotal: number;
  exercisesPassed: number;
  work: ModuleWork;
}

/** Counts only ids that still exist in the deck, in case data changed between sessions. */
export const summarizeModule = (module: MaturaModule, p: ModuleProgress = emptyModuleProgress(), deck: Flashcard[] = module.flashcards, own = 0): ModuleSummary => {
  const total = deck.length;
  const ids = new Set(deck.map((c) => c.id));
  const mastered = p.mastered.filter((id) => ids.has(id)).length;
  const review = p.review.filter((id) => ids.has(id)).length;
  const best = p.test?.best;
  const work = summarizeWork(module, p);
  return {
    module,
    total,
    own,
    mastered,
    review,
    wordsPct: total ? (mastered / total) * 100 : 0,
    best,
    attempts: p.test?.attempts ?? 0,
    grammar: grammarStatusOf(best),
    exercisesTotal: languageUseExercisesByModule[module.id]?.length ?? 0,
    exercisesPassed: work.languageUse.filter((e) => (e.best ?? 0) >= EXERCISE_PASS_SCORE).length,
    work,
  };
};

export interface UserSummary {
  rows: ModuleSummary[];
  totalWords: number;
  masteredWords: number;
  reviewWords: number;
  wordsPct: number;
  grammarPassed: number;
  grammarStarted: number;
  exercisesTotal: number;
  exercisesPassed: number;
  startedModules: number;
  /** Tasks with saved work across all modules. */
  workCount: number;
  lastActiveAt?: string;
  lastModule?: MaturaModule;
  /** Finished mock oral exams, newest first (§7.5). */
  oralMocks: OralMockResult[];
}

export const summarizeUser = (modules: MaturaModule[], state: ProgressState | undefined, teacherCards?: TeacherCards): UserSummary => {
  const rows = modules.map((m) => summarizeModule(m, state?.modules[m.id], deckOf(m, state, teacherCards), state?.cards?.[m.id]?.length ?? 0));
  const totalWords = rows.reduce((a, r) => a + r.total, 0);
  const masteredWords = rows.reduce((a, r) => a + r.mastered, 0);
  const reviewWords = rows.reduce((a, r) => a + r.review, 0);
  const grammarPassed = rows.filter((r) => r.grammar === 'passed').length;
  const grammarStarted = rows.filter((r) => r.grammar !== 'none').length;
  const startedModules = rows.filter((r) => r.mastered > 0 || r.review > 0 || r.best !== undefined || r.work.count > 0).length;
  const lastTestAt = rows
    .map((r) => state?.modules[r.module.id]?.test?.lastAt)
    .filter((d): d is string => !!d)
    .sort()
    .at(-1);
  const lastActiveAt = [state?.updatedAt, lastTestAt].filter((d): d is string => !!d).sort().at(-1);
  return {
    rows,
    totalWords,
    masteredWords,
    reviewWords,
    wordsPct: totalWords ? Math.round((masteredWords / totalWords) * 100) : 0,
    grammarPassed,
    grammarStarted,
    exercisesTotal: rows.reduce((a, r) => a + r.exercisesTotal, 0),
    exercisesPassed: rows.reduce((a, r) => a + r.exercisesPassed, 0),
    startedModules,
    workCount: rows.reduce((a, r) => a + r.work.count, 0),
    lastActiveAt,
    lastModule: state?.lastModuleId ? modules.find((m) => m.id === state.lastModuleId) : undefined,
    oralMocks: [...(state?.oralMocks ?? [])].reverse(),
  };
};

/** Calendar days in Warsaw since a moment: last night is one day ago this morning. Undefined without a valid moment. */
export const daysSince = (iso: string | undefined, now = Date.now()): number | undefined =>
  iso && !Number.isNaN(Date.parse(iso)) ? daysBetween(dayOf(iso), dayOf(new Date(now))) : undefined;

/** Relative day label through the UI dictionary: today, yesterday, N days ago, or a date when older than a month. */
export const formatRelative = (iso: string | undefined, t: (key: I18nKey, vars?: Record<string, string | number>) => string, locale = 'pl-PL', now = Date.now()): string => {
  const days = daysSince(iso, now);
  if (!iso || days === undefined) return t('dash.never');
  if (days <= 0) return t('dash.today');
  if (days === 1) return t('dash.yesterday');
  if (days < 31) return t('dash.daysAgo', { n: days });
  return new Date(iso).toLocaleDateString(locale, { timeZone: TIME_ZONE });
};
