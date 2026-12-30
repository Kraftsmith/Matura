import { createContext } from 'react';
import type { UserFlashcard } from './types/index.ts';
import type { SelfCheckP, SelfCheckR } from './writing.ts';
import type { ExamMark } from './exam/types.ts';
import type { OralMockResult, OralWorkKey, SpeakingWork } from './speaking.ts';

/** The test as the learner left it: answers typed so far and the tasks already checked. */
export interface TestWork {
  answers: Record<string, string>;
  checked: Record<string, boolean>;
  /** How each task came out the first time in this run: trying one again does not change the score of the test. */
  first?: Record<string, boolean>;
  /** Every task of this run was checked and its score saved; what follows is practice until the test is started over. */
  finished?: boolean;
}

/** The last check of one task of the test. Survives starting the test over, so homework for one task stays done. */
export interface TaskResult {
  answer: string;
  correct: boolean;
  attempts: number;
  lastAt: string; // ISO date
}

/** One gap-fill exercise under a vocabulary text. */
export interface GapWork {
  values: string[];
  /** The whole exercise is checked: its last question has been answered, or the key was shown. */
  checked: boolean;
  /** The questions already answered, one by one: their answers are marked and stay. Unset in work from before that. Gap indexes. */
  answered?: string[];
  /** The answers were revealed, so the values are no longer the learner's own. */
  revealed?: boolean;
  /** Best number of correct gaps across checks; survives "try again". */
  best?: number;
  /** When the exercise was last finished; survives "try again". Work from before it has only `at`. */
  doneAt?: string;
  at: string; // ISO date
}

/** One "Środki językowe" exercise as the learner left it: their answers and whether they were checked. */
export interface LanguageWork {
  /** promptId → replyId (matching), gap index → word (bank), item id → option index (dialogues). */
  answers: Record<string, string>;
  /** The whole exercise is checked: its last question has been answered, or the key was shown. */
  checked: boolean;
  /** The questions already answered, one by one: their answers are marked and stay. Unset in work from before that. Keys of `answers`. */
  answered?: string[];
  /** The key was shown, so the answers are no longer the learner's own. */
  revealed?: boolean;
  at: string; // ISO date
}

/** One listening or reading set as the learner left it (Spec - Egzamin i luki §8.3, §9.2). */
export interface ListeningWork {
  /** Item id → a letter ('B') or the typed answer. */
  answers: Record<string, string>;
  /** The whole exercise is checked: its last question has been answered, or the key was shown. */
  checked: boolean;
  /** The questions already answered, one by one: their answers are marked and stay. Unset in work from before that. Keys of `answers`. */
  answered?: string[];
  /** The key was shown, so the answers are no longer the learner's own. */
  revealed?: boolean;
  /** Open items the learner counted as right although the key does not list their answer ("Uznaję swoją odpowiedź"). */
  selfAccepted?: string[];
  at: string; // ISO date
}

/** Result of one "Środki językowe" exercise. */
export interface ExerciseResult {
  best: number; // 0–100
  last: number;
  attempts: number;
  lastAt: string; // ISO date
}

/** Result of a listening or reading set (Spec - Egzamin i luki §8.3). */
export interface SetResult extends ExerciseResult {
  /** Items the learner counted as right themselves in the check that gave `best`, so the teacher sees them marked. */
  selfAccepted?: string[];
}

/** How well one module is known. Everything is derived from what the learner actually did. */
export interface ModuleProgress {
  /** Flashcard ids marked "Opanowane". */
  mastered: string[];
  /** Flashcard ids marked "Do powtórki". */
  review: string[];
  /** Grammar / language-means test results, saved every time the whole test is checked. */
  test?: {
    best: number;
    last: number;
    attempts: number;
    lastAt: string; // ISO date
  };
  testWork?: TestWork;
  /** Tasks of the test one by one, keyed by task id. */
  testTasks?: Record<string, TaskResult>;
  /** Gap-fill exercises, keyed by vocabulary text id. */
  gapWork?: Record<string, GapWork>;
  /** Results of the "Środki językowe" exercises, keyed by exercise id. Saved every time an exercise is checked. */
  exercises?: Record<string, ExerciseResult>;
  /** Answers to the "Środki językowe" exercises, keyed by exercise id. */
  exerciseWork?: Record<string, LanguageWork>;
  /** Results of the listening sets, keyed by set id: best and last in percent. */
  listening?: Record<string, SetResult>;
  /** Answers to the listening sets, keyed by set id. */
  listeningWork?: Record<string, ListeningWork>;
  /** Results of the reading sets, keyed by set id: best and last in percent. */
  reading?: Record<string, SetResult>;
  /** Answers to the reading sets, keyed by set id. */
  readingWork?: Record<string, ListeningWork>;
  /** Notes to the oral exam questions, keyed by `pictureNoteKey`: the question number for the module's own picture. */
  pictureNotes?: Record<string, string>;
  /** The learner's self-check of the oral tasks 1, 2 and 3 of this topic (Spec - Egzamin i luki §7); pictures of the lessons have keys of their own (`pictureWorkKey`). */
  speaking?: Partial<Record<OralWorkKey, SpeakingWork>>;
  /** The old single essay of a topic, before tasks per level. Read through `essaysOf`, folded into `essays` on write. */
  essay?: { text: string; at: string };
  /** Essays by writing task id (`<topic>-p`, `<topic>-r`). */
  essays?: Record<string, EssayWork>;
}

/** One writing task: the text, which R topic it answers, and the learner's own marking against the criteria. */
export interface EssayWork {
  text: string;
  at: string;
  topicIndex?: number;
  selfCheck?: SelfCheckP | SelfCheckR;
}

/** One learner's progress. */
export interface ProgressState {
  version: 1;
  modules: Record<string, ModuleProgress>;
  lastModuleId?: string;
  /** The learner's own flashcards, keyed by module id. Content, not status: "Wyczyść postęp" keeps them. */
  cards?: Record<string, UserFlashcard[]>;
  /** Deck opened last in the Fiszki module, for "Kontynuuj". */
  lastDeckId?: string;
  /** ISO date of the last change to any of the learner's work. */
  updatedAt?: string;
  /** Finished mock oral exams, oldest first (Spec - Egzamin i luki §7.5). */
  oralMocks?: OralMockResult[];
  /** Finished mock written exams, oldest first. The server's own record: read here, never sent back. */
  exams?: ExamMark[];
}

export type CardStatus = 'mastered' | 'review' | 'none';

export interface ProgressValue {
  /** Whose progress the write methods below change: the signed-in user. */
  userId: string;
  /** The signed-in user's progress. */
  state: ProgressState;
  /** Progress of every user, keyed by user id (teacher overview). */
  allStates: Record<string, ProgressState>;
  getModule: (moduleId: string) => ModuleProgress;
  getModuleFor: (userId: string, moduleId: string) => ModuleProgress;
  /** Saves the signed-in user's work in one module. */
  updateModule: (moduleId: string, fn: (m: ModuleProgress) => ModuleProgress) => void;
  setCardStatus: (moduleId: string, cardId: string, status: CardStatus) => void;
  saveTestResult: (moduleId: string, scorePercent: number) => void;
  saveExerciseResult: (moduleId: string, exerciseId: string, scorePercent: number) => void;
  /** A finished mock oral exam (Spec - Egzamin i luki §7.5). */
  saveOralMock: (result: OralMockResult) => void;
  touchModule: (moduleId: string) => void;
  touchDeck: (moduleId: string) => void;
  addCard: (moduleId: string, card: Omit<UserFlashcard, 'id' | 'createdAt'>) => UserFlashcard;
  updateCard: (moduleId: string, cardId: string, patch: Partial<UserFlashcard>) => void;
  /** Also drops the card's status. Returns what was removed, so "Cofnij" can put it back. */
  removeCard: (moduleId: string, cardId: string) => { card: UserFlashcard; status: CardStatus } | undefined;
  /** "Cofnij": puts a removed card back at the end of the deck, with its status. */
  restoreCard: (moduleId: string, card: UserFlashcard, status: CardStatus) => void;
  /** Moves a card to another module's deck, applying an edit if there is one; its status moves with it. */
  moveCard: (fromModuleId: string, toModuleId: string, cardId: string, patch?: Partial<UserFlashcard>) => void;
  resetUser: (userId: string) => void;
  /**
   * Sends what is waiting, including a change made in the same event handler; false when something did not reach the server.
   * The "Zapisz" buttons and signing out use it.
   */
  flush: () => Promise<boolean>;
  /** Reads the learner's progress from the server again, after something changed there. */
  refresh: () => Promise<void>;
  /** The last save to the server failed: the work is only in this browser for now. */
  saveFailed: boolean;
}

/** A module's grammar counts as studied once its test is passed at this score. */
export const GRAMMAR_PASS_SCORE = 80;
/** A "Środki językowe" exercise counts as passed from this best score. */
export const EXERCISE_PASS_SCORE = 80;

export const emptyModuleProgress = (): ModuleProgress => ({ mastered: [], review: [] });
export const emptyProgressState = (): ProgressState => ({ version: 1, modules: {} });

export const ProgressContext = createContext<ProgressValue | null>(null);
