/** Shapes of the short trial matura (Claude Doc "Пробный Экзамен") shared by the functions and the app. Types only: the questions and their keys live in api/_lib/trial. */
import type { ExamAnswers, ExamPart, ExamRecording, ExamTask } from '../exam/types.js';

export type TrialPart = Exclude<ExamPart, 'writing'>;
/** 11–15, 7–10 and 0–6 right answers of 15. */
export type TrialBand = 'likely' | 'close' | 'low';

/** What the exam screen gets: no key, no transcript. */
export interface PublicTrial {
  tasks: ExamTask[];
  recording: ExamRecording[];
}

/** One question with its answer, for the result only. */
export interface TrialItemReview {
  /** Item id, '<task>.<n>'. */
  id: string;
  /** Number on the screen, 1–15. */
  n: number;
  part: TrialPart;
  /** The question, or the sentence with `___` for the gap. */
  prompt: string;
  /** Text of the right option. */
  right: string;
  /** Text of the learner's option; null without an answer. */
  own: string | null;
  correct: boolean;
  explanationPl: string;
}

/** A section of a module worth revising after a mistake. */
export interface TrialAdvice {
  moduleId: string;
  /** Route inside the app. */
  target: string;
  part: TrialPart | 'grammar';
  titlePl: string;
  free: boolean;
  /** Numbers of the questions it helps with. */
  questions: number[];
}

export interface TrialResult {
  points: number;
  max: number;
  percent: number;
  band: TrialBand;
  parts: { part: TrialPart; points: number; max: number }[];
  /** null: nothing lost, or two parts lost equally much. */
  weakest: TrialPart | null;
  items: TrialItemReview[];
  advice: TrialAdvice[];
}

export type { ExamAnswers as TrialAnswers };

/** The latest trial of an account, for the card on the Egzamin page. */
export interface TrialStanding {
  id: string;
  /** When it was handed in. */
  at: string;
  points: number;
  max: number;
  parts: TrialResult['parts'];
}

/** A handed-in trial as its owner sees it. */
export interface TrialView {
  /** When it was handed in. */
  at: string;
  /** Where the link went; null for a signed-in learner, who gets none. */
  email: string | null;
  /** The mail with the link; null when there is none to send. */
  mail: 'sending' | 'sent' | 'failed' | null;
  /** The full paper open to every account; null until one is released. */
  exam: { paperId: string; minutes: number; points: number } | null;
  result: TrialResult;
}
