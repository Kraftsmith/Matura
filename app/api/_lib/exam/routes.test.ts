import { createHash } from 'node:crypto';
import { PGlite } from '@electric-sql/pglite';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ExamHome, ExamMark, ExamReview, ExamRun } from '../../../src/exam/types.js';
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

const { GET, POST, PUT } = await import('../../progress.js');
const { GET: classGET } = await import('../../class.js');
const { roughStanding } = await import('../notify.js');

interface ProgressState {
  exams?: ExamMark[];
  oralMocks?: unknown[];
}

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
  for (const [id, role, email] of [['ola', 'student', 'ola@x.pl'], ['jan', 'student', 'jan@x.pl'], ['sub', 'student', 'sub@x.pl'], ['ewa', 'teacher', 'ewa@x.pl'], ['adam', 'teacher', 'adam@x.pl']]) {
    await pg.db.query('insert into users (id, role, email) values ($1, $2, $3)', [id, role, email]);
    await pg.db.query(`insert into sessions (token_hash, user_id, expires_at) values ($1, $2, now() + interval '1 day')`, [hash(id), id]);
  }
  await pg.db.query(`insert into teacher_students (teacher_id, student_id) values ('ewa', 'ola'), ('adam', 'jan')`);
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
  it('keeps the transcript from a learner even when the paper is taken back in the middle', async () => {
    const { attempt } = await start();
    const teachers = await start('ewa');
    p1.released = false;
    try {
      expect((await call('ola', `resource=exam&attempt=${attempt.id}`)).raw).not.toContain('"say"');
      expect((await call('ewa', `resource=exam&attempt=${teachers.attempt.id}`)).raw).toContain('"say"');
    } finally {
      p1.released = true;
    }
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
  it('lets the clock stand while the recording does not play, however long that takes', async () => {
    const { attempt } = await start();
    await save(attempt.id, { paused: 600 });
    await age(attempt.id, 125);
    expect((await call('ola', `resource=exam&attempt=${attempt.id}`)).status).toBe(200);
    // Five hours without sound: the 120 minutes are still all there.
    await save(attempt.id, { paused: 5 * 3600 });
    await age(attempt.id, 5 * 60 - 6);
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

describe('the teacher', () => {
  const handedIn = async (text = 'word '.repeat(110)) => {
    const { attempt } = await start();
    await finish(attempt.id, { answers: fixtureAnswers(p1, 10), text });
    return attempt.id;
  };
  type Changed = Pick<ExamReview, 'result' | 'teacherCredits'>;
  const credit = (who: string, attempt: string, item: string, on: boolean) => call<Changed>(who, 'resource=exam-credit', { attempt, item, on });
  const mark = (who: string, attempt: string, points: unknown, comment: unknown = '') => call<Changed>(who, 'resource=exam-mark', { attempt, points, comment });
  const points = { tresc: 5, spojnosc: 2, zakres: 2, poprawnosc: 1 };

  it('reads the finished work of the class, and nobody else’s', async () => {
    const id = await handedIn();
    const seen = await review(id, 'ewa');
    expect(seen.body).toMatchObject({ learner: { id: 'ola' }, words: 110, teacherPoints: null, result: { points: 10 } });
    expect((await review(id)).body.learner).toBeUndefined();
    expect((await review(id, 'adam')).status).toBe(404);
    // Reading is all: the exam itself stays the learner's.
    for (const res of [await save(id, {}, 'ewa'), await finish(id, {}, 'ewa'), await call('ewa', 'resource=exam-abort', { attempt: id }), await call('ewa', `resource=exam&attempt=${id}`)]) expect(res.status).toBe(404);
  });
  it('does not see a running exam, and does not cut off answers still on their way', async () => {
    const { attempt } = await start();
    expect((await review(attempt.id, 'ewa')).status).toBe(409);
    await age(attempt.id, 125);
    expect((await review(attempt.id, 'ewa')).status).toBe(409);
    expect((await save(attempt.id, { answers: fixtureAnswers(p1, 3) })).status).toBe(200);
    await age(attempt.id, 24 * 60);
    expect((await review(attempt.id, 'ewa')).body.result.points).toBe(3);
  });
  it('closes an old attempt without touching the newer one whose answers may still come', async () => {
    const first = await start();
    await age(first.attempt.id, 60 * 24 * 3);
    const second = await start();
    await age(second.attempt.id, 180);
    expect((await review(first.attempt.id, 'ewa')).status).toBe(200);
    expect((await review(second.attempt.id, 'ewa')).body).toEqual({ error: 'wrong_state', state: 'waiting' });
    expect((await save(second.attempt.id, { answers: { '1.1': 'B' } })).status).toBe(200);
  });
  it('is told what became of an attempt without a result', async () => {
    const { attempt } = await start();
    expect((await review(attempt.id, 'ewa')).body).toEqual({ error: 'wrong_state', state: 'waiting' });
    await call('ola', 'resource=exam-abort', { attempt: attempt.id });
    expect((await review(attempt.id, 'ewa')).body).toEqual({ error: 'wrong_state', state: 'aborted' });
    // The teacher's own running exam: the page goes back to it.
    const own = await start('ewa');
    expect((await review(own.attempt.id, 'ewa')).body).toEqual({ error: 'wrong_state', state: 'open' });
  });
  it('gives points for the text that stand instead of the learner’s own', async () => {
    const id = await handedIn();
    const check = { level: 'P', bullets: [2, 2, 2, 2], spojnosc: 2, zakres: 3, poprawnosc: 2 };
    expect((await call<Changed>('ola', 'resource=exam-check', { attempt: id, check })).body.result.points).toBe(22);
    expect((await mark('ewa', id, points, ' Dobrze! ')).body.result.points).toBe(20);
    expect((await review(id)).body).toMatchObject({ teacherPoints: points, teacherComment: 'Dobrze!', check, result: { points: 20 } });
    // The learner's later marks change nothing in the result.
    expect((await call<Changed>('ola', 'resource=exam-check', { attempt: id, check: { ...check, spojnosc: 0 } })).body.result.points).toBe(20);
  });
  it('takes no marks from others, none out of the scale, none for an empty text', async () => {
    const id = await handedIn();
    expect((await mark('adam', id, points)).status).toBe(404);
    expect((await mark('ola', id, points)).status).toBe(404);
    for (const [p, c] of [[{ ...points, tresc: 6 }, ''], [{ ...points, poprawnosc: 3 }, ''], [{ tresc: 5 }, ''], [null, ''], [points, 5], [points, 'x'.repeat(2001)]]) expect((await mark('ewa', id, p, c)).status).toBe(400);
    expect((await mark('ewa', await handedIn(''), points)).status).toBe(400);
  });
  it('has the last word on an open answer', async () => {
    const { attempt } = await start();
    await finish(attempt.id, { answers: fixtureAnswers(p1, 0) });
    expect((await credit('ola', attempt.id, '2.1', true)).body.result.points).toBe(1);
    expect((await credit('ewa', attempt.id, '2.1', false)).body).toMatchObject({ result: { points: 0, credited: [] }, teacherCredits: { '2.1': false } });
    expect(await credit('ola', attempt.id, '2.1', true)).toMatchObject({ status: 409, body: { state: 'teacher' } });
    expect((await credit('ewa', attempt.id, '2.1', true)).body.result.points).toBe(1);
    expect((await credit('ola', attempt.id, '2.2', true)).body.result.points).toBe(2);
    expect((await credit('adam', attempt.id, '2.2', false)).status).toBe(404);
  });
  it('opens the free paper with its answers, the others with a subscription', async () => {
    const key = (who: string | null, paper: string) => call<ExamReview>(who, `resource=exam-key&paper=${paper}`);
    expect((await key('ewa', 'p1')).body.keys['1.1'].answer).toBe('B');
    expect((await key('ewa', 'p2')).status).toBe(403);
    vi.stubEnv('FULL_ACCESS_EMAILS', 'sub@x.pl,ewa@x.pl');
    expect((await key('ewa', 'p2')).status).toBe(200);
    vi.stubEnv('FULL_ACCESS_EMAILS', 'sub@x.pl');
    expect((await key('ewa', 'p9')).status).toBe(404);
    expect((await key(null, 'p1')).status).toBe(401);
    for (const learner of ['ola', 'sub']) {
      const res = await key(learner, 'p1');
      expect(res.status).toBe(404);
      expect(res.raw).not.toMatch(/SECRET/);
    }
  });
  it('sees the results in the class, the learner in their own progress', async () => {
    const id = await handedIn();
    const again = await handedIn();
    const exams = [{ id, paperId: 'p1', points: 10, repeat: false }, { id: again, paperId: 'p1', points: 10, repeat: true }];
    expect((await call<{ state: ProgressState }>('ola', '')).body.state.exams).toMatchObject(exams);
    const { students } = (await (await classGET(new Request('http://localhost/api/class', { headers: { cookie: 'matura_session=ewa' } }))).json()) as { students: { id: string; progress: ProgressState }[] };
    expect(students.map((s) => s.id)).toEqual(['ola']);
    expect(students[0].progress.exams).toMatchObject(exams);
  });
  it('marks an oral exam anew, and the learner’s browser cannot', async () => {
    const at = '2026-12-20T10:00:00.000Z';
    const own = { tasks: [3, 3, 3], range: 2, accuracy: 2, pronunciation: 1, fluency: 1 };
    const tasks = ['rola', 'opis', 'material'].map((task) => ({ task, moduleId: 'czlowiek' }));
    await pg.db.query(`update users set progress_meta = $1 where id = 'ola'`, [JSON.stringify({ oralMocks: [{ at, tasks, points: own }] })]);
    const oral = (who: string, body: unknown) => call(who, 'resource=oral-mark', body);
    const higher = { ...own, range: 4 };
    expect((await oral('ewa', { student: 'ola', at, points: higher })).status).toBe(200);
    expect((await call<{ state: ProgressState }>('ola', '')).body.state.oralMocks).toEqual([{ at, tasks, points: own, teacher: higher }]);
    // The learner's own save neither forges the teacher's points nor wipes them out.
    for (const extra of [{ teacher: { ...own, range: 0 } }, {}]) {
      const body = JSON.stringify({ oralMocks: [{ at, tasks, points: own, ...extra }] });
      expect((await PUT(new Request('http://localhost/api/progress', { method: 'PUT', headers: { cookie: 'matura_session=ola' }, body }))).status).toBe(200);
      expect((await call<{ state: ProgressState }>('ola', '')).body.state.oralMocks).toEqual([{ at, tasks, points: own, teacher: higher }]);
    }
    expect((await oral('adam', { student: 'ola', at, points: own })).status).toBe(404);
    expect((await oral('ola', { student: 'ola', at, points: own })).status).toBe(404);
    expect((await oral('ewa', { student: 'ola', at: 'other', points: own })).status).toBe(404);
    expect((await oral('ewa', { student: 'ola', at, points: { ...own, fluency: 3 } })).status).toBe(400);
  });
  it('gets a finished exam counted in the homework', async () => {
    await handedIn();
    const [hw] = (await pg.db.query<{ id: string }>(`insert into homework (teacher_id, due_at) values ('ewa', now() + interval '7 days') returning id`)).rows;
    await pg.db.query(`insert into homework_items (homework_id, position, kind, target, created_at) values ($1, 0, 'link', 'egzamin/p1', now() - interval '1 day'), ($1, 1, 'link', 'egzamin/p2', now() - interval '1 day')`, [hw.id]);
    await pg.db.query(`insert into homework_students (homework_id, student_id, assigned_at) values ($1, 'ola', now() - interval '1 day')`, [hw.id]);
    expect(await roughStanding(hw.id, 'ola')).toMatchObject({ done: 1, seen: 1 });
  });
});
