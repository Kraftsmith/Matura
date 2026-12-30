import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ExamPlayer as Player, RecordingStatus, Spot } from './recording';

vi.mock('../listeningAudio', () => ({ browserVoice: () => ({}), canSpeak: () => false, fileOf: (key: string) => (key === 'none' ? undefined : `/audio/${key}.mp3`) }));

/** An audio element whose network the test decides. */
class FakeAudio {
  static last: FakeAudio;
  static broken = false;
  static wantsClick = false;
  src = '';
  muted = false;
  preload = '';
  currentTime = 0;
  duration = 5;
  ended = false;
  paused = true;
  error: unknown = null;
  onended?: (() => void) | null;
  onerror?: (() => void) | null;
  onpause?: (() => void) | null;
  onloadedmetadata?: (() => void) | null;
  heard: string[] = [];
  constructor() {
    FakeAudio.last = this;
  }
  play() {
    if (FakeAudio.wantsClick) return Promise.reject(new DOMException('', 'NotAllowedError'));
    if (FakeAudio.broken) {
      this.error = {};
      return Promise.reject(new DOMException('', 'NotSupportedError'));
    }
    this.error = null;
    this.paused = false;
    if (!this.muted) this.heard.push(this.src);
    return Promise.resolve();
  }
  pause() {
    this.paused = true;
  }
  finish() {
    this.ended = true;
    this.onended?.();
    this.ended = false;
  }
}

const clip = (key: string) => ({ key });
let player: Player;
let log: [RecordingStatus, number][];
let heard: number[];
let spots: Spot[];
const make = async (at = 0, first = 'a', spot?: Spot) => {
  vi.resetModules();
  const { ExamPlayer } = await import('./recording');
  const { recordingSteps } = await import('./recordingSteps');
  const steps = recordingSteps([
    { task: 1, readingSeconds: 45, texts: [{ clips: [clip(first)] }] },
    { task: 2, readingSeconds: 60, texts: [{ clips: [clip('b')] }] },
  ]);
  log = [];
  heard = [];
  spots = [];
  player = new ExamPlayer(steps, at, { status: (s, i) => log.push([s, i]), heard: (n) => heard.push(n), spot: (s) => spots.push(s) });
  player.start(spot);
};
const wait = (s: number) => vi.advanceTimersByTimeAsync(s * 1000);

describe('the player of the exam recording', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal('Audio', FakeAudio);
    FakeAudio.broken = FakeAudio.wantsClick = false;
  });
  afterEach(() => {
    player.stop();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('gives time to read, then plays each text twice in one element', async () => {
    await make();
    await wait(44);
    expect(FakeAudio.last.heard).toEqual([]);
    const element = FakeAudio.last;
    for (const silence of [2, 15, 80, 15]) {
      await wait(silence);
      FakeAudio.last.finish();
    }
    expect(FakeAudio.last).toBe(element);
    expect(element.heard).toEqual(['/audio/a.mp3', '/audio/a.mp3', '/audio/b.mp3', '/audio/b.mp3']);
    expect(heard).toEqual([1, 2, 3, 4]);
    expect(log.at(-1)).toEqual(['done', 4]);
  });
  it('says that the sound is back only when it is', async () => {
    await make();
    await wait(10);
    FakeAudio.broken = true;
    FakeAudio.last.onerror?.();
    expect(log.at(-1)).toEqual(['failed', 0]);
    const said = log.length;
    player.retry();
    await wait(5);
    // Still broken: nobody was told that the clock may go.
    expect(log.slice(said).every(([s]) => s === 'failed')).toBe(true);
    FakeAudio.broken = false;
    player.retry();
    await wait(0);
    expect(log.at(-1)).toEqual(['reading', 0]);
    // The 35 seconds of reading that were left are still there.
    await wait(34);
    expect(FakeAudio.last.heard).toEqual([]);
    await wait(2);
    expect(FakeAudio.last.heard).toEqual(['/audio/a.mp3']);
  });
  it('notices a sound that has stopped moving', async () => {
    await make();
    await wait(45 + 12);
    expect(log.at(-1)).toEqual(['failed', 0]);
  });
  it('waits for a click where the browser wants one', async () => {
    FakeAudio.wantsClick = true;
    await make();
    await wait(46);
    expect(log.at(-1)).toEqual(['blocked', 0]);
    FakeAudio.wantsClick = false;
    player.retry();
    await wait(1);
    expect(FakeAudio.last.heard).toEqual(['/audio/a.mp3']);
  });
  it('keeps the time to read a new task after a reload', async () => {
    await make(2);
    expect(log.at(-1)).toEqual(['reading', 2]);
    await wait(79);
    expect(FakeAudio.last.heard).toEqual([]);
    await wait(2);
    expect(FakeAudio.last.heard).toEqual(['/audio/b.mp3']);
  });
  it('goes on from the second it was cut off, without the time to read again', async () => {
    await make();
    await wait(20);
    expect(spots.at(-1)).toEqual({ at: 0, rest: 25, from: 0 });
    await wait(26);
    FakeAudio.last.currentTime = 3;
    await wait(1);
    const cut = spots.at(-1);
    expect(cut).toEqual({ at: 0, rest: 0, from: 3 });
    player.stop();
    await make(0, 'a', cut);
    expect(log.at(-1)).toEqual(['playing', 0]);
    await wait(4);
    expect(FakeAudio.last.heard).toEqual(['/audio/a.mp3']);
    expect(FakeAudio.last.currentTime).toBe(3);
    // The next line starts from its beginning.
    FakeAudio.last.finish();
    expect(FakeAudio.last.currentTime).toBe(0);
  });
  it('finds the place again when the file comes late', async () => {
    await make(0, 'a', { at: 0, rest: 0, from: 3 });
    await wait(4);
    // A phone has dropped the place set before the file was there.
    FakeAudio.last.currentTime = 0;
    FakeAudio.last.onloadedmetadata?.();
    expect(FakeAudio.last.currentTime).toBe(3);
  });
  it('goes on from the second at which the sound was lost', async () => {
    await make();
    await wait(46);
    FakeAudio.last.currentTime = 2;
    await wait(1);
    FakeAudio.last.onerror?.();
    player.retry();
    await wait(1);
    expect(FakeAudio.last.heard).toEqual(['/audio/a.mp3', '/audio/a.mp3']);
    expect(FakeAudio.last.currentTime).toBe(2);
  });
  it('does not take the place of another line', async () => {
    await make(2, 'a', { at: 0, rest: 0, from: 3 });
    expect(log.at(-1)).toEqual(['reading', 2]);
    expect(FakeAudio.last.currentTime).toBe(0);
  });
  it('reports a recording that was never made', async () => {
    await make(0, 'none');
    expect(log.at(-1)).toEqual(['failed', 0]);
  });
});
