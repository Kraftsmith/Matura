import { beforeEach, describe, expect, it, vi } from 'vitest';
import { goesOnSignOut } from '../guest/browserAccount';
import { ATTEMPT_KEY, changeAttempt, dropAttempt, newSecret, parseAttempt, readAttempt, RUN_KEY, runId, startAttempt, withAnswer } from './attempt';

const data = new Map<string, string>();
const localStorage = { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v), removeItem: (k: string) => void data.delete(k) };

beforeEach(() => {
  data.clear();
  vi.stubGlobal('window', { localStorage });
});

describe('the trial in this browser', () => {
  it('comes back as it was left', () => {
    const { secret } = startAttempt();
    changeAttempt(secret, (a) => ({ answers: withAnswer(a.answers, '1.1', 'B'), part: 'reading', heard: true }));
    expect(readAttempt()).toEqual({ secret, answers: { '1.1': 'B' }, part: 'reading', heard: true, stage: 'running' });
  });
  it('starts again with nothing left of the old one', () => {
    const old = startAttempt();
    changeAttempt(old.secret, () => ({ answers: { '1.1': 'B' }, heard: true, stage: 'handedIn' }));
    const fresh = startAttempt();
    expect(fresh.secret).not.toBe(old.secret);
    expect(readAttempt()).toEqual({ secret: fresh.secret, answers: {}, part: 'listening', heard: false, stage: 'running' });
    // A screen still open on the old one changes nothing.
    expect(changeAttempt(old.secret, () => ({ stage: 'finished' }))).toBeUndefined();
    expect(readAttempt()?.stage).toBe('running');
  });
  it('keeps what another tab has answered meanwhile', () => {
    const { secret } = startAttempt();
    changeAttempt(secret, (a) => ({ answers: withAnswer(a.answers, '1.1', 'B') }));
    changeAttempt(secret, (a) => ({ answers: withAnswer(a.answers, '2.1', 'C') }));
    expect(readAttempt()?.answers).toEqual({ '1.1': 'B', '2.1': 'C' });
  });
  it('works while the page is open when the browser keeps nothing', () => {
    vi.stubGlobal('window', { get localStorage(): never { throw new Error('blocked'); } });
    const { secret } = startAttempt();
    changeAttempt(secret, () => ({ part: 'language' }));
    expect(readAttempt()?.part).toBe('language');
    expect(runId()).toBe(runId());
    dropAttempt();
    expect(readAttempt()).toBeUndefined();
  });
  it('goes on from memory when the storage is full', () => {
    const old = startAttempt();
    const full = { getItem: (k: string) => (k === ATTEMPT_KEY ? JSON.stringify(old) : null), setItem: () => { throw new Error('quota'); }, removeItem: () => {} };
    vi.stubGlobal('window', { localStorage: full });
    changeAttempt(old.secret, (a) => ({ answers: withAnswer(a.answers, '1.1', 'A') }));
    changeAttempt(old.secret, (a) => ({ answers: withAnswer(a.answers, '1.2', 'B') }));
    expect(readAttempt()?.answers).toEqual({ '1.1': 'A', '1.2': 'B' });
    const next = startAttempt();
    expect(changeAttempt(next.secret, () => ({ part: 'reading' }))?.part).toBe('reading');
    dropAttempt();
  });
  it('ignores what it cannot read', () => {
    for (const raw of [null, '', '{', '[]', '{"secret":"x","answers":{}}', `{"secret":"${newSecret()}"}`]) expect(parseAttempt(raw)).toBeUndefined();
    expect(parseAttempt(JSON.stringify({ secret: newSecret(), answers: { '1.1': 5, '1.2': 'A' }, part: 'x', stage: 'y' }))).toMatchObject({ answers: { '1.2': 'A' }, part: 'listening', heard: false, stage: 'running' });
  });
  it('makes secrets the server takes', () => {
    for (let i = 0; i < 50; i++) expect(newSecret()).toMatch(/^[\w-]{43}$/);
    expect(runId()).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/);
  });
  it('goes when the learner signs out; the count of this browser does not', () => {
    expect([ATTEMPT_KEY, RUN_KEY].map(goesOnSignOut)).toEqual([true, false]);
  });
});

describe('an answer', () => {
  it('is taken back by a second click', () => {
    expect(withAnswer({ '1.1': 'A' }, '1.1', 'A')).toEqual({});
    expect(withAnswer({ '1.1': 'A' }, '1.1', 'B')).toEqual({ '1.1': 'B' });
  });
});
