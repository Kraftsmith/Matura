import type { ExamKey, ExamLevel, ExamPart, ExamTask, ExamWriting, PublicPaper } from '../../../src/exam/types.js';

export interface RecordingLine {
  speaker?: string;
  /** Voice name of scripts/audio-voices.json. */
  voice: string;
  text: string;
}

/** A listening task as it sounds: each text is played twice. */
export interface PaperRecording {
  /** Task number. */
  task: number;
  /** Seconds to read the items first. */
  readingSeconds: number;
  /** `gapSeconds`: between the lines, for separate statements; a conversation has none. */
  texts: { label?: string; gapSeconds?: number; lines: RecordingLine[] }[];
}

/** A whole paper with its key. Never send it as it is: publicPaper() is what the exam screen gets. */
export interface ExamPaper {
  id: string;
  level: ExamLevel;
  number: number;
  /** Open to every account; the others need a subscription. */
  free: boolean;
  /** False hides the paper from learners until the owner opens it; teachers see it already. */
  released: boolean;
  tasks: ExamTask[];
  keys: Record<string, ExamKey>;
  recordings: PaperRecording[];
  /** Seconds to check the answers before a text is played again and after its second play: they bring the recording to the length of the real one. */
  pauses?: { again: number; next: number };
  writing: ExamWriting;
  /** One model text, or one for each topic of the extended level. */
  models: string[];
  /** Modules (CKE topics) the tasks cover. */
  topics: string[];
}

export const EXAM_MINUTES: Record<ExamLevel, number> = { P: 120, R: 150 };
export const EXAM_POINTS = 60;
export const PART_POINTS: Record<ExamLevel, Record<ExamPart, number>> = {
  P: { listening: 15, reading: 20, language: 13, writing: 12 },
  R: { listening: 15, reading: 18, language: 14, writing: 13 },
};
/** 30% of the basic paper. The extended level has no threshold in 2027. */
export const THRESHOLD: Record<ExamLevel, number | null> = { P: 18, R: null };

/** The name of a line in audioManifest.json, for the player and for scripts/build-audio.mjs. */
export const clipKey = (paperId: string, task: number, text: number, line: number): string => `exam-${paperId}-${task}-${text + 1}/${line}`;

/** Field by field, so a new field of the data cannot slip out by itself. `say`: with the lines to be read by the browser's voice while there are no files, for a teacher only. */
export const publicPaper = (p: ExamPaper, say = false): PublicPaper => ({
  id: p.id,
  level: p.level,
  number: p.number,
  minutes: EXAM_MINUTES[p.level],
  tasks: p.tasks.map(({ n, part, title, instructionPl, options, texts, box, items }) => ({
    n,
    part,
    title,
    instructionPl,
    options,
    texts: texts?.map(({ label, title: name, body }) => ({ label, title: name, body })),
    box,
    items: items.map(({ id, prompt, options: own, open, source, keyword }) => ({ id, prompt, options: own, open: open && { maxWords: open.maxWords, lang: open.lang }, source, keyword })),
  })),
  recording: p.recordings.map(({ task, readingSeconds, texts }) => ({
    task,
    readingSeconds,
    againSeconds: p.pauses?.again,
    nextSeconds: p.pauses?.next,
    texts: texts.map(({ label, gapSeconds, lines }, i) => ({
      label,
      gapSeconds,
      clips: lines.map(({ voice, text }, j) => ({ key: clipKey(p.id, task, i, j), ...(say && !p.released ? { say: { voice, text } } : {}) })),
    })),
  })),
  writing:
    p.writing.level === 'P'
      ? { level: 'P', type: p.writing.type, promptPl: p.writing.promptPl, bullets: [...p.writing.bullets] }
      : { level: 'R', promptPl: p.writing.promptPl, topics: p.writing.topics.map(({ type, title }) => ({ type, title })) },
});
