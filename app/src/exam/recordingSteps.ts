import type { ExamClip, ExamRecording } from './types.js';

/** Silence before a text is played again and after its second play, where the paper sets none. */
const AGAIN_SECONDS = 15;
const NEXT_SECONDS = 20;
const LINE_SECONDS = 0.45;

/** One line of the recording as it is heard: the whole listening part is one list, both plays included. */
export interface RecordingStep {
  clip: ExamClip;
  task: number;
  label?: string;
  play: 1 | 2;
  /** Silence before it. */
  before: number;
  /** The silence is there to read the questions of a new task. */
  reading: boolean;
  /** Place within this play of the text, for the bar. */
  line: number;
  lines: number;
}

export const recordingSteps = (recording: readonly ExamRecording[]): RecordingStep[] =>
  recording.flatMap(({ task, readingSeconds, againSeconds = AGAIN_SECONDS, nextSeconds = NEXT_SECONDS, texts }, r) =>
    texts.flatMap(({ label, gapSeconds = LINE_SECONDS, clips }, i) =>
      ([1, 2] as const).flatMap((play) =>
        clips.map((clip, line): RecordingStep => {
          const reading = play === 1 && line === 0 && i === 0;
          const before = reading ? readingSeconds + (r ? nextSeconds : 0) : line ? gapSeconds : play === 2 ? againSeconds : nextSeconds;
          return { clip, task, label: texts.length > 1 ? label : undefined, play, before, reading, line, lines: clips.length };
        }),
      ),
    ),
  );
