import { createHash } from 'node:crypto';
import { PGlite } from '@electric-sql/pglite';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ExamHome, ExamReview, ExamRun } from '../../../src/exam/types.js';
import type { ExamPaper } from './paper.js';
import { fixtureAnswers, fixturePaper } from './fixture.js';

// The real migration and the real queries on a Postgres in memory; the live database is not touched.
const { pg, shelf } = vi.hoisted(() => ({ pg: { db: undefined as unknown as PGlite }, shelf: { papers: [] as unknown[] } }));
vi.mock('@neondatabase/serverless', () => ({
  neon: () => {
    const run = (parts: TemplateStringsArray, ...values: unknown[]) => pg.db.query(parts.reduce((q, p, i) => `${q}$${i}${p}`), values).then((r) => r.rows);
    return Object.assign(run, { query: (q: string, values?: unknown[]) => pg.db.query(q, values).then((r) => r.rows) });
  },
}));
vi.mock('./papers.js', () => ({ papers: shelf.papers, paperById: (id: unknown) => (shelf.papers as ExamPaper[]).find((p) => p.id === id) }));

const { GET, POST } = await import('../../progress.js');

const hash = (t: string) => createHash('sha256').update(t).digest('hex');
const call = async <T = Record<string, unknown>>(who: string | null, query: string, body?: unknown): Promise<{ status: number; body: T; raw: string }> => {
  const req = new Request(`http://localhost/api/progress?${query}`, {
    method: body === undefined ? 'GET' : 'POST',
    headers: who ? { cookie: `matura_session=${who}` } : {},
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const res = await (body === undefined ? GET : POST)(req);
  const raw = await res.text();
  return { status: res.status, body: JSON.parse(raw) as T, raw };
};
const start = async (who = 'ola', paper = 'p1') => (await call<ExamRun>(who, 'resource=exam-start', { paper })).body;
const save = (attempt: string, patch: unknown, who = 'ola') => call(who, 'resource=exam-save', { attempt, patch });
const finish = (attempt: string, patch: unknown = {}, who = 'ola') => call(who, 'resource=exam-finish', { attempt, patch });
const review = (attempt: string, who = 'ola') => call<ExamReview>(who, `resource=exam-review&attempt=${attempt}`);
/** Moves the start of the attempt into the past. */
const age = (attempt: string, minutes: number) => pg.db.query(`update exam_attempts set started_at = started_at - make_interval(mins => $2) where id = $1`, [attempt, minutes]);

const p1 = fixturePaper('P', { free: true });
const p2 = fixturePaper('P', { id: 'p2', number: 2, free: false });
const hidden = fixturePaper('R', { id: 'r1', free: false, released: false });

beforeAll(async () => {
  pg.db = new PGlite();
  shelf.papers.push(p1, p2, hidden);
  vi.stubEnv('FULL_ACCESS_EMAILS', 'sub@x.pl');
  vi.spyOn(console, 'log').mockImplementation(() => {});
  const migration = '../../../scripts/db-migrate.mjs';
  await import(migration);
  // Safe to run again.
  vi.resetModules();
  await import(migration);
  for (const [id, role, email] of [['ola', 'student', 'ola@x.pl'], ['jan', 'student', 'jan@x.pl'], ['sub', 'student', 'sub@x.pl'], ['ewa', 'teacher', 'ewa@x.pl']]) {
    await pg.db.query('insert into users (id, role, email) values ($1, $2, $3)', [id, role, email]);
    await pg.db.query(`insert into sessions (token_hash, user_id, expires_at) values ($1, $2, now() + interval '1 day')`, [hash(id), id]);
  }
}, 60_000);
beforeEach(async () => {
  await pg.db.query('delete from exam_attempts');
  await pg.db.query('delete from rate_limits');
});

describe('who may open a paper', () => {
  it('lists the papers for a guest and opens none', async () => {
    const { body } = await call<ExamHome>(null, 'resource=exams');
    expect(body.papers.map((p) => [p.id, p.free, p.open])).toEqual([['p1', true, false], ['p2', false, false]]);
    expect(body.attempts).toEqual([]);
    expect((await call(null, 'resource=exam-start', { paper: 'p1' })).status).toBe(401);
  });
  it('opens the free paper to an account and the others to a subscription', async () => {
    expect((await call('ola', 'resource=exam-start', { paper: 'p1' })).status).toBe(200);
    expect(await call('ola', 'resource=exam-start', { paper: 'p2' })).toMatchObject({ status: 403, body: { error: 'closed' } });
    expect((await call('sub', 'resource=exam-start', { paper: 'p2' })).status).toBe(200);
    expect((await call<ExamHome>('sub', 'resource=exams')).body.papers.every((p) => p.open)).toBe(true);
  });
  it('keeps an unreleased paper from learners, not from a teacher', async () => {
    expect((await call('sub', 'resource=exam-start', { paper: 'r1' })).status).toBe(404);
    expect((await call<ExamHome>('ewa', 'resource=exams')).body.papers.map((p) => p.id)).toContain('r1');
    // A teacher without a subscription sees it, but only the free paper opens.
    expect((await call('ewa', 'resource=exam-start', { paper: 'r1' })).status).toBe(403);
  });
  it('hides the attempt of another learner', async () => {
    const { attempt } = await start();
    for (const res of [await call('jan', `resource=exam&attempt=${attempt.id}`), await review(attempt.id, 'jan'), await save(attempt.id, {}, 'jan'), await finish(attempt.id, {}, 'jan'), await call('jan', 'resource=exam&attempt=nonsense')]) expect(res.status).toBe(404);
  });
});

describe('before the end', () => {
  it('sends no key, transcript or model text in any answer', async () => {
    const run = await call<ExamRun>('ola', 'resource=exam-start', { paper: 'p1' });
    const id = run.body.attempt.id;
    const answers = [run, await call('ola', `resource=exam&attempt=${id}`), await save(id, { answers: { '1.1': 'B' } }), await call('ola', 'resource=exams'), await review(id), await call('ola', 'resource=exam-credit', { attempt: id, item: '2.1', on: true })];
    // The text of the fixture holds the evidence, as every reading text does; the rest of the secrets are nowhere.
    for (const a of answers) expect(a.raw.replaceAll('SECRETevidence', '')).not.toMatch(/SECRET|red car|"keys"|"answer":/);
    expect(answers.slice(4).map((a) => a.status)).toEqual([409, 409]);
  });
  it('gives the running attempt back instead of a second one', async () => {
    const [a, b] = await Promise.all([start(), start()]);
    expect(a.attempt.id).toBe(b.attempt.id);
    expect(new Date(a.attempt.endsAt).getTime() - new Date(a.attempt.startedAt).getTime()).toBe(120 * 60_000);
  });
  it('merges what two pages save and keeps the place', async () => {
    const { attempt } = await start();
    await save(attempt.id, { answers: { '1.1': 'A', '1.2': 'B' }, text: 'Hi', heard: 7, place: 3 });
    await save(attempt.id, { answers: { '1.1': 'C' }, heard: 4 });
    const { body } = await call<ExamRun>('ola', `resource=exam&attempt=${attempt.id}`);
    expect(body).toMatchObject({ answers: { '1.1': 'C', '1.2': 'B' }, text: 'Hi', heard: 7, place: 3 });
  });
  it('refuses what is not an answer to this paper', async () => {
    const { attempt } = await start();
    for (const patch of [null, [], { answers: { '99.1': 'A' } }, { answers: { '1.1': 5 } }, { answers: { '1.1': 'x'.repeat(201) } }, { text: 'x'.repeat(10_001) }, { heard: -1 }, { place: 4 }, { topicIndex: 2 }, { paused: 1.5 }])
      expect((await save(attempt.id, patch)).status).toBe(400);
  });
  it('lets the clock stand while the recording does not play, up to two hours', async () => {
    const { attempt } = await start();
    await save(attempt.id, { paused: 600 });
    await age(attempt.id, 125);
    expect((await call('ola', `resource=exam&attempt=${attempt.id}`)).status).toBe(200);
    await save(attempt.id, { paused: 80_000 });
    // 239 of the 240 minutes: the two hours are given in full, and not a minute more.
    await age(attempt.id, 114);
    expect((await call('ola', `resource=exam&attempt=${attempt.id}`)).status).toBe(200);
    await age(attempt.id, 2);
    expect((await call('ola', `resource=exam&attempt=${attempt.id}`)).status).toBe(409);
  });
});

describe('the end', () => {
  it('hands the work in, scores it and changes nothing afterwards', async () => {
    const { attempt } = await start();
    expect((await finish(attempt.id, { answers: fixtureAnswers(p1, 18), text: 'word '.repeat(110) })).status).toBe(200);
    const { body } = await review(attempt.id);
    expect(body).toMatchObject({ words: 110, result: { points: 18, max: 48, passed: true }, attempt: { state: 'done', repeat: false } });
    expect(body.keys['1.1'].answer).toBe('B');
    expect((await save(attempt.id, { answers: { '6.1': 'B' } })).status).toBe(409);
    expect((await finish(attempt.id)).status).toBe(409);
    expect((await review(attempt.id)).body.result.points).toBe(18);
  });
  it('is handed in with the saved answers when the time runs out on a closed page', async () => {
    const { attempt } = await start();
    await save(attempt.id, { answers: { '1.1': 'B' } });
    await age(attempt.id, 121);
    const home = (await call<ExamHome>('ola', 'resource=exams')).body.attempts[0];
    expect(home).toMatchObject({ state: 'done', points: null });
    const { body } = await review(attempt.id);
    expect(body.result.points).toBe(1);
    expect(body.attempt.submittedAt).toBe(body.attempt.endsAt);
  });
  it('takes answers typed offline for a day after the end, but not once the key was shown', async () => {
    const { attempt } = await start();
    await age(attempt.id, 180);
    expect((await save(attempt.id, { answers: { '1.1': 'B' } })).status).toBe(200);
    expect((await finish(attempt.id, { answers: { '1.2': 'B' } })).status).toBe(200);
    expect((await review(attempt.id)).body.result.points).toBe(2);
    const second = await start('jan');
    await age(second.attempt.id, 180);
    await review(second.attempt.id, 'jan');
    expect((await save(second.attempt.id, { answers: { '1.1': 'B' } }, 'jan')).status).toBe(409);
    const third = await start('sub');
    await age(third.attempt.id, 120 + 24 * 60 + 1);
    expect((await save(third.attempt.id, { answers: { '1.1': 'B' } }, 'sub')).status).toBe(409);
  });
  it('takes them even when a new attempt has begun meanwhile', async () => {
    const first = await start();
    await age(first.attempt.id, 180);
    const second = await start();
    expect(second.attempt.id).not.toBe(first.attempt.id);
    expect((await call<ExamHome>('ola', 'resource=exams')).body.attempts[0]).toMatchObject({ id: first.attempt.id, state: 'done', points: null });
    expect((await save(first.attempt.id, { answers: { '1.1': 'B' } })).status).toBe(200);
    expect((await review(first.attempt.id)).body).toMatchObject({ result: { points: 1 }, attempt: { repeat: false } });
    expect((await save(first.attempt.id, { answers: { '1.2': 'B' } })).status).toBe(409);
    // The new one still runs.
    expect((await call('ola', `resource=exam&attempt=${second.attempt.id}`)).status).toBe(200);
  });
  it('locks the first attempt once the key was seen on the second, whatever pause arrives late', async () => {
    const first = await start();
    await age(first.attempt.id, 130);
    const second = await start();
    await save(first.attempt.id, { answers: { '1.1': 'A' }, paused: 7200 });
    await finish(second.attempt.id);
    expect((await review(second.attempt.id)).status).toBe(200);
    expect((await finish(first.attempt.id, { answers: { '1.1': 'B' } })).status).toBe(409);
    expect((await review(first.attempt.id)).body.result.points).toBe(0);
  });
  it('does not let the learner break off what the clock has ended', async () => {
    const { attempt } = await start();
    await age(attempt.id, 121);
    expect((await call('ola', 'resource=exam-abort', { attempt: attempt.id })).body).toEqual({ error: 'wrong_state', state: 'done' });
    expect((await call<ExamHome>('ola', 'resource=exams')).body.attempts).toHaveLength(1);
  });
  it('is in the file with the learner’s own data, without the key', async () => {
    const { attempt } = await start();
    await finish(attempt.id, { answers: { '1.1': 'A' }, text: 'My e-mail' });
    const { GET: exportData } = await import('../../account.js');
    const raw = await (await exportData(new Request('http://localhost/api/account', { headers: { cookie: 'matura_session=ola' } }))).text();
    expect(JSON.parse(raw).exams).toMatchObject([{ paper_id: 'p1', answers: { '1.1': 'A' }, text: 'My e-mail' }]);
    expect(raw).not.toMatch(/SECRET|red car/);
  });
  it('closes a broken-off attempt without a result', async () => {
    const { attempt } = await start();
    expect((await call('ola', 'resource=exam-abort', { attempt: attempt.id })).status).toBe(200);
    expect((await review(attempt.id)).status).toBe(409);
    expect((await call<ExamHome>('ola', 'resource=exams')).body.attempts).toEqual([]);
    const next = await start();
    expect(next.attempt.id).not.toBe(attempt.id);
    // What was broken off is not the first result.
    await finish(next.attempt.id);
    expect((await review(next.attempt.id)).body.attempt.repeat).toBe(false);
    expect((await call('ola', 'resource=exam-abort', { attempt: next.attempt.id })).body).toEqual({ error: 'wrong_state', state: 'done' });
  });
  it('keeps the first result as the main one', async () => {
    const first = await start();
    await finish(first.attempt.id, { answers: fixtureAnswers(p1, 10) });
    const second = await start();
    await finish(second.attempt.id, { answers: fixtureAnswers(p1, 40) });
    const { attempts } = (await call<ExamHome>('ola', 'resource=exams')).body;
    expect(attempts.map((a) => [a.points, a.repeat])).toEqual([[10, false], [40, true]]);
    expect((await review(second.attempt.id)).body.attempt.repeat).toBe(true);
  });
});

describe('after the end', () => {
  it('counts an open answer the learner accepts, once, and takes it back', async () => {
    const { attempt } = await start();
    await finish(attempt.id, { answers: fixtureAnswers(p1, 0) });
    const credit = (item: string, on: boolean) => call<{ result: { points: number; credited: string[] } }>('ola', 'resource=exam-credit', { attempt: attempt.id, item, on });
    expect((await credit('2.1', true)).body.result).toMatchObject({ points: 1, credited: ['2.1'] });
    expect((await credit('2.1', true)).body.result.points).toBe(1);
    expect((await credit('6.1', true)).status).toBe(400);
    expect((await credit('2.1', false)).body.result).toMatchObject({ points: 0, credited: [] });
  });
  it('adds the learner’s own marks of the text', async () => {
    const { attempt } = await start();
    await finish(attempt.id, { answers: {}, text: 'word '.repeat(110) });
    const check = { level: 'P', bullets: [2, 2, 2, 2], spojnosc: 2, zakres: 3, poprawnosc: 1 };
    const res = await call<{ result: { points: number; max: number } }>('ola', 'resource=exam-check', { attempt: attempt.id, check });
    expect(res.body.result).toMatchObject({ points: 11, max: 60 });
    expect((await review(attempt.id)).body.check).toEqual(check);
    expect((await call('ola', 'resource=exam-check', { attempt: attempt.id, check: { ...check, zakres: 9 } })).status).toBe(400);
  });
});
