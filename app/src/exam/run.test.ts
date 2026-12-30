import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ApiError } from '../accountApi';
import * as api from './api';
import { clock } from './facts';
import { addUnsent, send, sendAll, unsent, without } from './outbox';
import { recordingSteps } from './recordingSteps';
import { goesOnSignOut } from '../guest/browserAccount';
import type { ExamRun } from './types';
import { secondsLeft, withUnsent } from './useExamRun';

vi.mock('./api');
const save = vi.mocked(api.saveExam);
const finish = vi.mocked(api.finishExam);

describe('answers waiting for the server', () => {
  let store: Map<string, string>;
  beforeEach(() => {
    store = new Map();
    // Object.keys(localStorage) lists the entries, as in a browser.
    vi.stubGlobal('localStorage', new Proxy({}, {
      get: (_, k) =>
        ({ getItem: (x: string) => store.get(x) ?? null, setItem: (x: string, v: string) => void store.set(x, v), removeItem: (x: string) => void store.delete(x) })[k as 'getItem'],
      ownKeys: () => [...store.keys()],
      getOwnPropertyDescriptor: () => ({ enumerable: true, configurable: true }),
    }));
    save.mockReset().mockResolvedValue({ ok: true });
    finish.mockReset().mockResolvedValue({ ok: true });
  });

  it('go out merged and leave nothing behind', async () => {
    addUnsent('ola', 'a1', { answers: { '1.1': 'A' }, heard: 2 });
    addUnsent('ola', 'a1', { answers: { '1.1': 'B', '1.2': 'C' } });
    expect(await send('ola', 'a1')).toBe('sent');
    expect(save).toHaveBeenCalledExactlyOnceWith('a1', { answers: { '1.1': 'B', '1.2': 'C' }, heard: 2 });
    expect(unsent('ola', 'a1')).toBeUndefined();
    expect(store.size).toBe(0);
  });
  it('stay without a connection and when the session has ended', async () => {
    addUnsent('ola', 'a2', { text: 'Hi' });
    save.mockRejectedValueOnce(new TypeError('Failed to fetch'));
    expect(await send('ola', 'a2')).toBe('offline');
    save.mockRejectedValueOnce(new ApiError(503));
    expect(await send('ola', 'a2')).toBe('server');
    // Another learner has signed in in the next tab.
    save.mockRejectedValueOnce(new ApiError(404));
    expect(await send('ola', 'a2')).toBe('signedOut');
    save.mockRejectedValueOnce(new ApiError(401));
    expect(await send('ola', 'a2')).toBe('signedOut');
    expect(unsent('ola', 'a2')).toEqual({ text: 'Hi' });
  });
  it('typed while a request travels are sent after it, one request at a time', async () => {
    let arrive: (x: { ok: true }) => void = () => {};
    save.mockImplementationOnce(() => new Promise((r) => (arrive = r)));
    addUnsent('ola', 'a3', { answers: { '1.1': 'A' }, text: 'Hi' });
    const first = send('ola', 'a3');
    addUnsent('ola', 'a3', { answers: { '1.1': 'B' } });
    const second = send('ola', 'a3');
    expect(save).toHaveBeenCalledTimes(1);
    arrive({ ok: true });
    expect(await Promise.all([first, second])).toEqual(['sent', 'sent']);
    expect(save.mock.calls[1]).toEqual(['a3', { answers: { '1.1': 'B' } }]);
  });
  it('wait for a request another tab has under way', async () => {
    let release = () => {};
    const other = new Promise<void>((r) => (release = r));
    vi.stubGlobal('navigator', { locks: { request: async (_: string, work: () => Promise<unknown>) => (await other, work()) } });
    addUnsent('ola', 'a9', { answers: { '1.1': 'A' } });
    const going = send('ola', 'a9');
    addUnsent('ola', 'a9', { answers: { '1.1': 'B' } });
    expect(save).not.toHaveBeenCalled();
    release();
    expect(await going).toBe('sent');
    vi.stubGlobal('navigator', undefined);
    expect(save).toHaveBeenCalledExactlyOnceWith('a9', { answers: { '1.1': 'B' } });
  });
  it('added while the lock is being given back get a request of their own', async () => {
    let release = () => {};
    const slow = new Promise<void>((r) => (release = r));
    vi.stubGlobal('navigator', { locks: { request: async (_: string, work: () => Promise<unknown>) => { const r = await work(); await slow; return r; } } });
    addUnsent('ola', 'b1', { answers: { '1.1': 'A' } });
    const first = send('ola', 'b1');
    await vi.waitFor(() => expect(unsent('ola', 'b1')).toBeUndefined());
    await Promise.resolve();
    addUnsent('ola', 'b1', { finish: true });
    const second = send('ola', 'b1');
    release();
    expect(await Promise.all([first, second])).toEqual(['sent', 'closed']);
    vi.stubGlobal('navigator', undefined);
    expect(finish).toHaveBeenCalledOnce();
  });
  it('go out without a lock where the browser refuses it', async () => {
    vi.stubGlobal('navigator', { locks: { request: () => Promise.reject(new DOMException('', 'SecurityError')) } });
    addUnsent('ola', 'b2', { text: 'Hi' });
    expect(await send('ola', 'b2')).toBe('sent');
    addUnsent('ola', 'b2', { text: 'Hello' });
    expect(await send('ola', 'b2')).toBe('sent');
    vi.stubGlobal('navigator', undefined);
    expect(save).toHaveBeenLastCalledWith('b2', { text: 'Hello' });
  });
  it('hand the work in once the connection is back', async () => {
    addUnsent('ola', 'a4', { text: 'Hi' });
    addUnsent('ola', 'a4', { finish: true });
    finish.mockRejectedValueOnce(new TypeError('Failed to fetch'));
    expect(await send('ola', 'a4')).toBe('offline');
    expect(await send('ola', 'a4')).toBe('closed');
    expect(finish).toHaveBeenLastCalledWith('a4', { text: 'Hi' });
    expect(save).not.toHaveBeenCalled();
  });
  it('are dropped when the attempt takes no more answers', async () => {
    addUnsent('ola', 'a5', { text: 'Hi' });
    save.mockRejectedValueOnce(new ApiError(409, 'wrong_state'));
    expect(await send('ola', 'a5')).toBe('closed');
    expect(unsent('ola', 'a5')).toBeUndefined();
  });
  it('of another account in this browser are left alone', async () => {
    addUnsent('ola', 'a6', { text: 'Hi' });
    addUnsent('jan', 'a7', { text: 'Hello' });
    await sendAll('jan');
    expect(save).toHaveBeenCalledExactlyOnceWith('a7', { text: 'Hello' });
    expect(unsent('ola', 'a6')).toEqual({ text: 'Hi' });
  });
  it('sent by another tab do not come back from this one', () => {
    addUnsent('u', 'a', { answers: { '1.1': 'A' } });
    store.clear();
    expect(unsent('u', 'a')).toBeUndefined();
  });
  it('go from the browser with everything else of the learner when they sign out', () => {
    addUnsent('ola', 'a8', { text: 'Hi' });
    expect([...store.keys()].every(goesOnSignOut)).toBe(true);
  });
  it('keep what changed after the request left', () => {
    expect(without({ answers: { a: '1', b: '2' }, text: 'x', heard: 3 }, { answers: { a: '1', b: '1' }, text: 'x', heard: 2 })).toEqual({ answers: { b: '2' }, heard: 3 });
  });
});

describe('the recording', () => {
  const clips = (n: number) => Array.from({ length: n }, (_, i) => ({ key: `k/${i}` }));
  const steps = recordingSteps([
    { task: 1, readingSeconds: 45, texts: [{ label: 'Wypowiedzi', gapSeconds: 4, clips: clips(2) }] },
    { task: 2, readingSeconds: 60, texts: [{ label: 'Tekst 1', clips: clips(1) }, { label: 'Tekst 2', clips: clips(3) }] },
  ]);
  it('plays every text exactly twice, whole, one after another', () => {
    expect(steps.map((s) => `${s.task}${s.label ?? ''}:${s.play}.${s.line}`)).toEqual(['1:1.0', '1:1.1', '1:2.0', '1:2.1', '2Tekst 1:1.0', '2Tekst 1:2.0', '2Tekst 2:1.0', '2Tekst 2:1.1', '2Tekst 2:1.2', '2Tekst 2:2.0', '2Tekst 2:2.1', '2Tekst 2:2.2']);
  });
  it('takes the silences of the paper where it sets them', () => {
    const own = recordingSteps([
      { task: 1, readingSeconds: 75, againSeconds: 30, nextSeconds: 35, texts: [{ clips: clips(1) }] },
      { task: 2, readingSeconds: 90, againSeconds: 30, nextSeconds: 35, texts: [{ clips: clips(1) }, { clips: clips(2) }] },
    ]);
    expect(own.map((s) => s.before)).toEqual([75, 30, 125, 30, 35, 0.45, 30, 0.45]);
  });
  it('gives time to read before a task and a silence before each play', () => {
    expect(steps.map((s) => s.before)).toEqual([45, 4, 15, 4, 80, 15, 20, 0.45, 0.45, 15, 0.45, 0.45]);
    expect(steps.filter((s) => s.reading)).toHaveLength(2);
  });
});

describe('the clock', () => {
  it('follows the server, not the browser, and adds the time the clock stood', () => {
    const now = Date.parse('2026-12-29T12:10:00Z');
    expect(secondsLeft('2026-12-29T14:00:00Z', now, 0, 0)).toBe(6600);
    // The browser is ten minutes ahead.
    expect(secondsLeft('2026-12-29T14:00:00Z', now, 600_000, 0)).toBe(7200);
    expect(secondsLeft('2026-12-29T14:00:00Z', now, 0, 90)).toBe(6690);
  });
  it('is written with hours', () => {
    expect([clock(5285.9), clock(9), clock(-3)]).toEqual(['1:28:05', '0:00:09', '0:00:00']);
  });
  it('comes back to the place and the answers the server does not have yet', () => {
    const run = { answers: { a: '1', b: '1' }, text: 'old', heard: 5, place: 0, paused: 30 } as unknown as ExamRun;
    expect(withUnsent(run, { answers: { b: '2' }, heard: 4, place: 2, text: '' })).toMatchObject({ answers: { a: '1', b: '2' }, text: '', heard: 5, place: 2, paused: 30 });
    expect(withUnsent(run, undefined)).toBe(run);
  });
});
