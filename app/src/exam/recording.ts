import { browserVoice, canSpeak, fileOf } from '../listeningAudio';
import type { RecordingStep } from './recordingSteps';

/** Silence when the exam is opened again in the middle. */
export const RESUME_SECONDS = 3;
/** No sound moves for this long: the recording counts as not loaded. */
const STALL_SECONDS = 10;

// 1 ms of silence.
const SILENCE = 'data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQgAAACAgICAgICAgA==';
let element: HTMLAudioElement | undefined;
/** One element for the whole recording: a phone lets the page play sound in an element the learner has started with a tap, and in no other. */
const examAudio = (): HTMLAudioElement => (element ??= new Audio());
/** Called in the click that starts the exam. */
export const unlockSound = () => {
  const audio = examAudio();
  audio.src = SILENCE;
  audio.play().catch(() => {});
};

/** 'blocked': the browser waits for a click before it plays sound. 'failed': the file did not load. */
export type RecordingStatus = 'reading' | 'playing' | 'failed' | 'blocked' | 'done';

/** Where the recording is within one step: what is left of the silence before it, and how much of its sound has been heard. */
export interface Spot {
  at: number;
  rest: number;
  from: number;
}

/** Plays the steps in order. There is no pause, no way back and no third time. */
export class ExamPlayer {
  private audio?: HTMLAudioElement;
  private token = 0;
  private timer?: ReturnType<typeof setTimeout>;
  private watch?: ReturnType<typeof setInterval>;
  /** When the silence before the current line ends, and what was left of it when the file failed. */
  private due = 0;
  private rest = 0;
  /** Second of the current line the sound starts from: more than 0 after a line cut off in the middle. */
  private from = 0;
  private readonly steps: readonly RecordingStep[];
  private readonly on: { status: (s: RecordingStatus, at: number) => void; heard: (count: number) => void; spot?: (s: Spot) => void };
  at: number;

  constructor(steps: readonly RecordingStep[], heard: number, on: ExamPlayer['on']) {
    this.steps = steps;
    this.at = Math.min(heard, steps.length);
    this.on = on;
  }

  /** From `spot`, the second it was cut off at. Without one (another browser): from the first line not heard yet, with its silence. */
  start(spot?: Spot) {
    const step = this.steps[this.at];
    if (step && spot?.at === this.at) this.run(this.at, Math.max(RESUME_SECONDS, spot.rest), spot.from);
    else this.run(this.at, this.at && step ? Math.max(RESUME_SECONDS, step.before) : undefined);
  }

  /** After a click: a file that did not load, or a browser that wanted the click. Nothing is reported until the sound really plays, because the clock of the exam stands on it. */
  retry() {
    this.stop();
    const my = this.token;
    const step = this.steps[this.at];
    const url = step && fileOf(step.clip.key);
    if (!url) return this.run(this.at, this.rest, this.from);
    const audio = examAudio();
    this.audio = audio;
    audio.src = url;
    audio.muted = true;
    audio.play().then(
      () => {
        if (my !== this.token) return;
        audio.pause();
        audio.currentTime = 0;
        audio.muted = false;
        this.run(this.at, this.rest, this.from);
      },
      (e: unknown) => {
        if (my !== this.token) return;
        audio.muted = false;
        this.on.status(e instanceof DOMException && e.name === 'NotAllowedError' ? 'blocked' : 'failed', this.at);
      },
    );
  }

  stop() {
    this.token += 1;
    clearTimeout(this.timer);
    clearInterval(this.watch);
    if (this.audio) {
      this.audio.onended = this.audio.onerror = this.audio.onpause = this.audio.onloadedmetadata = null;
      this.audio.pause();
      this.audio = undefined;
    }
    if (canSpeak()) window.speechSynthesis.cancel();
  }

  /** How much of this play of the text has been heard, 0–1. */
  get progress(): number {
    const step = this.steps[this.at];
    if (!step) return 1;
    const part = this.audio?.duration ? this.audio.currentTime / this.audio.duration : 0;
    return (step.line + part) / step.lines;
  }

  private run(index: number, lead?: number, from = 0) {
    this.stop();
    const my = this.token;
    this.at = index;
    this.from = from;
    const step = this.steps[index];
    if (!step) {
      this.on.status('done', index);
      return;
    }
    const wait = lead ?? step.before;
    this.due = Date.now() + wait * 1000;
    const tell = () => this.on.spot?.({ at: index, rest: Math.max(0, (this.due - Date.now()) / 1000), from: this.from });
    this.watch = setInterval(tell, 1000);
    this.on.status(step.reading && wait > RESUME_SECONDS ? 'reading' : 'playing', index);
    const next = () => {
      if (my !== this.token) return;
      this.on.heard(index + 1);
      this.run(index + 1);
    };
    const fail = (status: 'failed' | 'blocked') => {
      if (my !== this.token) return;
      this.stop();
      this.rest = Math.max(0, (this.due - Date.now()) / 1000);
      this.on.status(status, index);
    };

    const url = fileOf(step.clip.key);
    if (!url) {
      if (!step.clip.say || !canSpeak()) return fail('failed');
      const { text, voice: name } = step.clip.say;
      this.timer = setTimeout(() => {
        this.on.status('playing', index);
        const u = new SpeechSynthesisUtterance(text);
        const { voice, lang } = browserVoice(name);
        u.lang = lang;
        if (voice) u.voice = voice;
        u.onend = next;
        u.onerror = (e) => fail(e.error === 'not-allowed' ? 'blocked' : 'failed');
        window.speechSynthesis.speak(u);
      }, wait * 1000);
      return;
    }
    // The file loads during the silence before it, so a problem shows at once.
    const audio = examAudio();
    audio.muted = false;
    audio.preload = 'auto';
    if (audio.error || !audio.src.endsWith(url)) audio.src = url;
    audio.currentTime = from;
    // Again: a phone forgets a place set before the file is there.
    audio.onloadedmetadata = () => {
      if (audio.currentTime < from) audio.currentTime = from;
    };
    audio.onerror = () => fail('failed');
    this.audio = audio;
    const play = () => audio.play().catch((e: unknown) => fail(e instanceof DOMException && e.name === 'NotAllowedError' ? 'blocked' : 'failed'));
    this.timer = setTimeout(() => {
      this.on.status('playing', index);
      clearInterval(this.watch);
      audio.onended = next;
      // Paused by a media key or a headset: the exam recording cannot be stopped.
      audio.onpause = () => {
        if (my === this.token && !audio.ended) void play();
      };
      void play();
      let last = -1;
      let still = 0;
      this.watch = setInterval(() => {
        still = audio.currentTime === last ? still + 1 : 0;
        last = audio.currentTime;
        if (last > this.from) this.from = last;
        tell();
        if (still >= STALL_SECONDS && !audio.ended) fail('failed');
      }, 1000);
    }, wait * 1000);
  }
}
