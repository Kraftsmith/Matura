import type { Recording, TranscriptLine } from './types';
import manifest from './data/audioManifest.json';

/**
 * Plays a recording line by line (Spec - Egzamin i luki §9.2). A line with a file in the manifest plays the MP3 made
 * by app/scripts/build-audio.mjs; until then, or if the file fails, the browser's voice reads it with the accent
 * of the line's voice name ('gb-…' British, 'us-…' American).
 */

export interface AudioEntry {
  /** Path under the app's base, e.g. 'audio/czlowiek/czl-sl-1-r1-0.mp3'. */
  file: string;
  /** Hash of the voice and text the file was made from; the script remakes the file when it changes. */
  hash: string;
}

const files = manifest as Record<string, AudioEntry>;

export const lineKey = (recordingId: string, index: number) => `${recordingId}/${index}`;

export const fileOf = (key: string): string | undefined => files[key] && `${import.meta.env.BASE_URL}${files[key].file}`;
/** Any recording at all, to try the sound with. */
export const sampleFile = (): string | undefined => fileOf(Object.keys(files).find((k) => k.startsWith('czl')) ?? Object.keys(files)[0]);

/** True when every line of the recording has a file: the real recording, not the browser's voice. */
export const hasRecordedAudio = (recording: Recording) => recording.lines.every((_, i) => !!files[lineKey(recording.id, i)]);

export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

/** Every line has a file, or the browser can read it. */
export const canPlay = (recording: Recording) => hasRecordedAudio(recording) || canSpeak();

const FEMALE = /female|woman|libby|sonia|hazel|susan|maisie|aria|jenny|zira|samantha|kate|serena|emma|michelle|ava|allison|karen|moira|tessa|fiona|ana\b/i;
const MALE = /\bmale|ryan|george|thomas|oliver|guy|david|mark|daniel|christopher|eric|andrew|brian|arthur|alex|fred|tom\b|davis|roger/i;

/** The browser voice for a voice name such as 'gb-f-2': accent, then sex, then the number picks among the matches. */
export const browserVoice = (name: string): { voice?: SpeechSynthesisVoice; lang: string } => {
  const [accent, sex, n] = name.split('-');
  const lang = accent === 'us' ? 'en-US' : 'en-GB';
  const voices = window.speechSynthesis.getVoices();
  const sameLang = voices.filter((v) => v.lang.replace('_', '-').toLowerCase() === lang.toLowerCase());
  const pool = sameLang.length ? sameLang : voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  const bySex = pool.filter((v) => (sex === 'f' ? FEMALE.test(v.name) && !MALE.test(v.name.replace(/female/i, '')) : MALE.test(v.name.replace(/female/i, '')) && !FEMALE.test(v.name)));
  const choice = bySex.length ? bySex : pool;
  const index = Math.max(0, (Number(n) || 1) - 1) % Math.max(1, choice.length);
  return { voice: choice[index], lang };
};

/** Pause between two lines of a recording, as between turns of a conversation. */
const LINE_GAP_MS = 450;

export type PlayEnd = 'ended' | 'stopped';

/** One recording, played once from start to end; pause, resume and "5 s back" are for practice mode. */
export class RecordingPlayer {
  private readonly lines: TranscriptLine[];
  private readonly recordingId: string;
  private rate: number;
  private token = 0;
  private index = 0;
  private audio?: HTMLAudioElement;
  private paused = false;
  /** The line to start when resumed during the gap between lines. */
  private pendingNext?: number;
  private gapTimer?: ReturnType<typeof setTimeout>;
  private done?: (end: PlayEnd) => void;
  /** Called with the index of the line that starts, for highlighting it in the transcript. */
  onLine?: (index: number) => void;

  constructor(recording: Recording, rate = 1) {
    this.lines = recording.lines;
    this.recordingId = recording.id;
    this.rate = rate;
  }

  /** Plays from the given line to the end; resolves 'stopped' if stop() comes first. */
  play(fromLine = 0): Promise<PlayEnd> {
    this.stopSound();
    return new Promise((resolve) => {
      this.done = resolve;
      this.paused = false;
      this.run(fromLine);
    });
  }

  pause() {
    if (this.paused) return;
    this.paused = true;
    if (this.audio) this.audio.pause();
    else if (canSpeak()) window.speechSynthesis.pause();
  }

  resume() {
    if (!this.paused) return;
    this.paused = false;
    if (this.pendingNext !== undefined) {
      const next = this.pendingNext;
      this.pendingNext = undefined;
      this.run(next);
    } else if (this.audio) void this.audio.play();
    else if (canSpeak()) window.speechSynthesis.resume();
  }

  get isPaused() {
    return this.paused;
  }

  /** Five seconds back in a file; with the browser's voice, back to the start of the line (or the one before). */
  back() {
    if (this.audio && this.audio.currentTime > 1) {
      this.audio.currentTime = Math.max(0, this.audio.currentTime - 5);
      return;
    }
    // At the very start of a file: the line before. With the browser's voice, or between lines: this line again.
    const target = this.audio ? Math.max(0, this.index - 1) : this.index;
    const wasPaused = this.paused;
    this.paused = false;
    this.run(target);
    if (wasPaused) this.pause();
  }

  setRate(rate: number) {
    this.rate = rate;
    if (this.audio) this.audio.playbackRate = rate;
  }

  stop() {
    this.stopSound();
    this.finish('stopped');
  }

  private stopSound() {
    this.token += 1;
    clearTimeout(this.gapTimer);
    this.pendingNext = undefined;
    if (this.audio) {
      this.audio.onended = null;
      this.audio.onerror = null;
      this.audio.pause();
      this.audio = undefined;
    }
    if (canSpeak()) window.speechSynthesis.cancel();
  }

  private finish(end: PlayEnd) {
    const done = this.done;
    this.done = undefined;
    done?.(end);
  }

  private run(index: number) {
    this.stopSound();
    const my = this.token;
    this.index = index;
    if (index >= this.lines.length) {
      this.finish('ended');
      return;
    }
    this.onLine?.(index);
    const next = () => {
      if (my !== this.token) return;
      this.audio = undefined;
      this.gapTimer = setTimeout(() => {
        if (my !== this.token) return;
        if (this.paused) this.pendingNext = index + 1;
        else this.run(index + 1);
      }, LINE_GAP_MS);
    };
    const entry = files[lineKey(this.recordingId, index)];
    if (entry) this.playFile(entry, index, my, next);
    else this.speak(index, next);
  }

  private playFile(entry: AudioEntry, index: number, my: number, next: () => void) {
    const audio = new Audio(`${import.meta.env.BASE_URL}${entry.file}`);
    audio.playbackRate = this.rate;
    audio.onended = next;
    // A missing or broken file: the browser's voice reads the line instead.
    audio.onerror = () => {
      if (my !== this.token) return;
      this.audio = undefined;
      this.speak(index, next);
    };
    this.audio = audio;
    audio.play().catch(() => {
      if (my === this.token && this.audio === audio) audio.onerror?.(new Event('error'));
    });
  }

  private speak(index: number, next: () => void) {
    if (!canSpeak()) {
      next();
      return;
    }
    const line = this.lines[index];
    const u = new SpeechSynthesisUtterance(line.text);
    const { voice, lang } = browserVoice(line.voice);
    u.lang = lang;
    if (voice) u.voice = voice;
    u.rate = this.rate;
    u.onend = next;
    u.onerror = next;
    window.speechSynthesis.speak(u);
  }
}
