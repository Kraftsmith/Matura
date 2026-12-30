/**
 * Shapes of the mock written exam shared by the functions and the app (Claude Doc "Экзамен"). Types only: the papers
 * and their keys live in api/_lib/exam and reach the browser in parts, so the key cannot be read before the end.
 */

export type ExamLevel = 'P' | 'R';
export type ExamPart = 'listening' | 'reading' | 'language' | 'writing';

/** One numbered item, 1 point. With `options` a choice, with `open` a gap, otherwise a letter of the task's options. */
export interface ExamItem {
  /** '<task>.<n>', e.g. '4.2'. */
  id: string;
  /** The question or the sentence; `___` marks the gap of an open item. */
  prompt?: string;
  options?: string[];
  open?: { maxWords?: number; lang: 'en' | 'pl' };
  /** Key word transformation: the first sentence and the word to use unchanged. */
  source?: string;
  keyword?: string;
}

export interface ExamText {
  /** 'A', 'B' for a set of short texts. */
  label?: string;
  title?: string;
  /** Paragraphs parted by an empty line; `[[7.1]]` stands where a sentence was removed. */
  body: string;
}

export interface ExamTask {
  n: number;
  part: Exclude<ExamPart, 'writing'>;
  title: string;
  instructionPl: string;
  /** Shared options, lettered A, B, C… in this order. */
  options?: string[];
  texts?: ExamText[];
  /** Words in the frame. */
  box?: string[];
  items: ExamItem[];
}

export type ExamWriting =
  | { level: 'P'; type: string; promptPl: string; bullets: string[] }
  | { level: 'R'; promptPl: string; topics: { type: string; title: string }[] };

/** A page of a module that helps with a mistake: the app's own address and its name. */
export interface ReviewLink {
  moduleId: string;
  /** Route inside the app, e.g. 'czlowiek/gramatyka/gram-2'. */
  target: string;
  titlePl: string;
}

export interface ExamKey {
  /** The letter of the right option, or the accepted answers of an open item, the model one first. */
  answer: string | string[];
  /** Open items of reading and listening that allow no other answer: numbers, dates, common words. */
  strict?: boolean;
  /** The words of the text or the recording with the answer, verbatim. */
  evidence?: string;
  explanationPl: string;
  review?: ReviewLink;
}

/** One line of the recording. The browser finds its file by the key in audioManifest.json; the words stay on the server. */
export interface ExamClip {
  key: string;
  /** Only in a paper teachers still try out, read by the browser's voice until the file is made. */
  say?: { voice: string; text: string };
}

export interface ExamRecording {
  task: number;
  /** Seconds to read the items first. */
  readingSeconds: number;
  /** Seconds before a text is played again and after its second play; without them the usual short ones. */
  againSeconds?: number;
  nextSeconds?: number;
  /** Each text is played twice. */
  texts: { label?: string; gapSeconds?: number; clips: ExamClip[] }[];
}

/** What the exam screen gets: no key, no transcript, no model answer. */
export interface PublicPaper {
  id: string;
  level: ExamLevel;
  number: number;
  minutes: number;
  tasks: ExamTask[];
  recording: ExamRecording[];
  writing: ExamWriting;
}

export type ExamAnswers = Record<string, string>;

export interface ExamWork {
  answers: ExamAnswers;
  text: string;
  /** Extended level: which of the two topics the text is about. */
  topicIndex?: 0 | 1;
}

export type ItemVerdict = 'right' | 'wrong' | 'empty' | 'tooLong' | 'wrongLanguage';

/** The learner's own marks by the CKE criteria, the same marks as in the module's writing tasks. */
export type WritingCheck =
  | { level: 'P'; bullets: number[]; spojnosc: number; zakres: number; poprawnosc: number }
  | { level: 'R'; content: number[]; form: number[]; spojnosc: number; zakres: number; poprawnosc: number };

/** Points given by the teacher, criterion by criterion. */
export interface WritingPoints {
  tresc: number;
  spojnosc: number;
  zakres: number;
  poprawnosc: number;
}

export type WritingCriterion = keyof WritingPoints;

/** What the AI says about a text of the basic level. Marks only: the points come from `check` by the CKE table. */
export interface AiMarks {
  /** Not 'ok': no points at all, and `why.tresc` says why. */
  subject: 'ok' | 'offTopic' | 'notEnglish';
  check: WritingCheck;
  /** For each of the four points of the task the words of the text that show it; empty for a missing one. */
  quotes: string[];
  why: Record<WritingCriterion, string>;
  errors: { place: string; right: string; whyPl: string }[];
  /** The one thing to improve first. */
  advice: string;
}

export interface AiReview {
  id: string;
  state: 'working' | 'failed' | 'done';
  marks?: AiMarks;
  /** From the marks by the CKE table and caps. */
  points?: WritingPoints;
  /** The learner has sent the marks to us as wrong. */
  reported?: boolean;
}

/** A text of a module sent to the AI, as it was then. */
export interface TextCheck extends AiReview {
  at: string;
  text: string;
}

export interface TextChecks {
  /** The person may use the AI at all. */
  on: boolean;
  /** 'used': the one free check has gone; 'today': all of today's have; 'busy': a text is being marked, maybe of another task. */
  left: 'ok' | 'used' | 'today' | 'busy';
  /** The newest first, two with marks at most. */
  checks: TextCheck[];
}

export interface PartResult {
  part: ExamPart;
  /** null: the text is not marked yet. */
  points: number | null;
  max: number;
}

export interface ReviewAdvice extends ReviewLink {
  lost: number;
  /** The items it helps with. */
  items: string[];
}

export interface ExamResult {
  points: number;
  /** 60, or the maximum without the text while it is not marked. */
  max: number;
  /** null while the text is not marked. */
  percent: number | null;
  /** 18 at P; the extended level has no threshold in 2027. */
  threshold: number | null;
  /** null without a threshold, and while the missing marks of the text can still decide. */
  passed: boolean | null;
  parts: PartResult[];
  /** The text criterion by criterion, with the CKE caps; null while nobody has marked it, or without a text. */
  writing: WritingPoints | null;
  /** The part with the most points lost. */
  weakest: ExamPart | null;
  verdicts: Record<string, ItemVerdict>;
  /** Items the learner counted as right themselves. */
  credited: string[];
  /** Items the learner may still count as right. */
  creditable: string[];
  review: ReviewAdvice[];
}

/* ---------- What travels between the exam screens and the functions ---------- */

export type AttemptState = 'open' | 'done' | 'aborted';

/** Only what changed since the last save. */
export interface AttemptPatch {
  answers?: ExamAnswers;
  text?: string;
  topicIndex?: 0 | 1;
  /** How many lines of the recording have been played to the end, both plays counted. */
  heard?: number;
  /** The part on the screen, 0–3, to come back to. */
  place?: number;
  /** Seconds the clock has stood because the recording did not play, in all. */
  paused?: number;
}

export interface AttemptMeta {
  id: string;
  paperId: string;
  state: AttemptState;
  startedAt: string;
  endsAt: string;
  submittedAt: string | null;
  /** A later attempt at the same paper; the first result stays the main one. */
  repeat: boolean;
}

export interface ExamStanding extends AttemptMeta {
  /** null until the result has been opened. */
  points: number | null;
  max: number | null;
  percent: number | null;
  passed: boolean | null;
}

export interface PaperCard {
  id: string;
  level: ExamLevel;
  number: number;
  minutes: number;
  /** Open to every account. */
  free: boolean;
  /** Open to this account now. */
  open: boolean;
  /** False: seen by teachers only. */
  released: boolean;
  /** The AI will mark the text. */
  ai: boolean;
  parts: { part: ExamPart; tasks: number; items: number }[];
  /** 'E-mail'; at the extended level the kinds of the two topics. */
  writingTypes: string[];
}

export interface ExamHome {
  now: string;
  papers: PaperCard[];
  attempts: ExamStanding[];
}

export interface ExamRun {
  attempt: AttemptMeta;
  /** The server's clock: the browser's may be off. */
  now: string;
  paper: PublicPaper;
  answers: ExamAnswers;
  text: string;
  topicIndex?: 0 | 1;
  heard: number;
  place: number;
  paused: number;
  /** The AI will mark the text: said beside the field, before anything is sent. */
  ai: boolean;
}

/** A finished exam in the learner's progress. */
export interface ExamMark {
  /** The attempt. */
  id: string;
  paperId: string;
  at: string;
  /** null until the learner has opened the result. */
  points: number | null;
  max: number | null;
  repeat: boolean;
}

/** The paper with its answers, as the teacher opens it without sitting it. */
export interface ExamKeyView {
  paper: PublicPaper;
  keys: Record<string, ExamKey>;
  transcripts: { task: number; texts: { label?: string; lines: { speaker?: string; text: string }[] }[] }[];
  models: string[];
}

export interface ExamReview extends ExamKeyView {
  attempt: AttemptMeta;
  /** Set when the teacher reads the work: whose it is. */
  learner?: { id: string; name: string };
  answers: ExamAnswers;
  text: string;
  topicIndex?: 0 | 1;
  words: number;
  check: WritingCheck | null;
  /** null: the AI has not been asked. */
  ai: AiReview | null;
  /** The reader may ask the AI for marks, or ask again after a failure. */
  aiOpen: boolean;
  teacherPoints: WritingPoints | null;
  teacherComment: string;
  /** Open answers the teacher has ruled on: counted or not. */
  teacherCredits: Record<string, boolean>;
  result: ExamResult;
}
