import { createHash } from 'node:crypto';
import { PGlite } from '@electric-sql/pglite';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import type { AdminPayments, AdminPerson, AdminUsers } from '../../../src/admin/types.js';

// The real migration and the real queries on a Postgres in memory; the live database is not touched.
const { pg } = vi.hoisted(() => ({ pg: { db: undefined as unknown as PGlite } }));
vi.mock('@neondatabase/serverless', () => ({
  neon: () => {
    const run = (parts: TemplateStringsArray, ...values: unknown[]) => pg.db.query(parts.reduce((q, p, i) => `${q}$${i}${p}`), values).then((r) => r.rows);
    return Object.assign(run, { query: (q: string, values?: unknown[]) => pg.db.query(q, values).then((r) => r.rows) });
  },
}));

const { GET, POST } = await import('../../me.js');
const { PUT, POST: examPOST } = await import('../../progress.js');
const { POST: authPOST } = await import('../../auth.js');
const { GET: exportData } = await import('../../account.js');
const { trialActions } = await import('../trial/store.js');
const { hashPassword } = await import('../password.js');
const { addDays, todayInWarsaw } = await import('../schedule.js');

const hash = (t: string) => createHash('sha256').update(t).digest('hex');
const get = async <T = Record<string, unknown>>(who: string | null, query: string): Promise<{ status: number; body: T }> => {
  const res = await GET(new Request(`http://localhost/api/me${query}`, { headers: who ? { cookie: `matura_session=${who}` } : {} }));
  return { status: res.status, body: (await res.json()) as T };
};
const addUser = async (id: string, { role = 'student', verified = true, created = 'now()' } = {}) => {
  await pg.db.query(`insert into users (id, role, email, name, email_verified_at, created_at) values ($1, $2, $3, $1, ${verified ? 'now()' : 'null'}, ${created})`, [id, role, `${id}@x.pl`]);
  await pg.db.query(`insert into sessions (token_hash, user_id, expires_at) values ($1, $2, now() + interval '1 day')`, [hash(id), id]);
};
/** A moment in Warsaw, `ago` days before today, as SQL. */
const warsaw = (ago: number, clock: string) => `('${addDays(todayInWarsaw(), -ago)} ${clock}'::timestamp at time zone 'Europe/Warsaw')`;

beforeAll(async () => {
  pg.db = new PGlite();
  vi.spyOn(console, 'log').mockImplementation(() => {});
  const migration = '../../../scripts/db-migrate.mjs';
  await import(migration);
  // Safe to run again.
  vi.resetModules();
  await import(migration);
}, 60_000);
beforeEach(async () => {
  vi.stubEnv('ADMIN_EMAILS', 'boss@x.pl, Fake@x.pl');
  await pg.db.query(`delete from users where id <> 'teacher'`);
  await addUser('boss', { role: 'teacher', created: warsaw(200, '12:00') });
});
afterEach(() => vi.unstubAllEnvs());

describe('who gets the data', () => {
  it('gives it to the administrator, whatever their role', async () => {
    expect((await get('boss', '?resource=admin-users')).status).toBe(200);
    await addUser('fake');
    expect((await get('fake', '?resource=admin-users')).status).toBe(200);
  });
  it('answers everybody else as if it did not exist', async () => {
    await addUser('ola');
    await addUser('ewa', { role: 'teacher' });
    // Registered with an address of the list and never confirmed it.
    await addUser('fake', { verified: false });
    for (const page of ['users', 'payments', 'people', 'mails'])
      for (const who of ['ola', 'ewa', 'fake', 'nobody', null]) expect(await get(who, `?resource=admin-${page}`)).toEqual({ status: 404, body: { error: 'not_found' } });
  });
  it('has no administrator without the variable', async () => {
    vi.stubEnv('ADMIN_EMAILS', '');
    expect((await get('boss', '?resource=admin-users')).status).toBe(404);
  });
  it('knows no other resource of the panel', async () => {
    expect((await get('boss', '?resource=admin-other')).status).toBe(404);
  });
  it('tells only the administrator about the panel', async () => {
    await addUser('ola');
    expect((await get<{ user: object }>('boss', '')).body.user).toMatchObject({ admin: true, role: 'teacher' });
    const { user } = (await get<{ user: object }>('ola', '')).body;
    expect(user).toMatchObject({ id: 'ola' });
    expect(user).not.toHaveProperty('admin');
  });
});

const as = (who: string, url: string, method = 'GET', body?: unknown) =>
  new Request(`http://localhost/api/${url}`, { method, headers: { cookie: `matura_session=${who}` }, body: body === undefined ? undefined : JSON.stringify(body) });
const daysOf = async (id: string) => (await pg.db.query<{ day: string }>(`select to_char(day, 'YYYY-MM-DD') as day from activity_days where user_id = $1 order by day`, [id])).rows.map((r) => r.day);
const wasHere = (id: string, ago: number) => pg.db.query(`insert into activity_days (user_id, day) values ($1, $2)`, [id, addDays(todayInWarsaw(), -ago)]);

describe('active people', () => {
  const load = async () => (await get<AdminUsers>('boss', '?resource=admin-users')).body;

  it('records a day once, however many times the person comes', async () => {
    await addUser('ola');
    for (let i = 0; i < 5; i++) await get('ola', '');
    expect(await daysOf('ola')).toEqual([todayInWarsaw()]);
    expect((await load()).active[29].n).toBe(1);
  });
  it('takes the day in Warsaw, in winter and in summer', async () => {
    await addUser('ola');
    // The database in memory takes its clock from Date too.
    await pg.db.query(`update sessions set expires_at = '2030-01-01' where user_id = 'ola'`);
    try {
      for (const moment of ['2027-01-14T22:59:00Z', '2027-01-14T23:30:00Z', '2027-07-14T21:59:00Z', '2027-07-14T22:30:00Z']) {
        vi.useFakeTimers({ toFake: ['Date'], now: new Date(moment) });
        await get('ola', '');
      }
    } finally {
      vi.useRealTimers();
    }
    expect(await daysOf('ola')).toEqual(['2027-01-14', '2027-01-15', '2027-07-14', '2027-07-15']);
  });
  it('writes the last moment at most once a minute', async () => {
    await addUser('ola');
    await get('ola', '');
    await pg.db.query(`update activity_days set last_at = now() - interval '30 seconds'`);
    await get('ola', '');
    const [row] = (await pg.db.query<{ kept: boolean }>(`select last_at < now() - interval '20 seconds' as kept from activity_days`)).rows;
    expect(row.kept).toBe(true);
  });
  it('leaves out an address nobody confirmed and a day the chart does not show', async () => {
    await addUser('ghost', { verified: false });
    await addUser('ahead');
    await wasHere('ghost', 0);
    await wasHere('ahead', -1);
    const { active, activePeople } = await load();
    expect([active[29].n, activePeople]).toEqual([0, 0]);
  });
  it('keeps the last moment of the day', async () => {
    await addUser('ola');
    await get('ola', '');
    await pg.db.query(`update activity_days set last_at = now() - interval '2 hours'`);
    await get('ola', '');
    const [row] = (await pg.db.query<{ fresh: boolean }>(`select last_at > now() - interval '1 minute' as fresh from activity_days`)).rows;
    expect(row.fresh).toBe(true);
  });
  it('counts saved work, exam work and signing in, not the bell and not the panel', async () => {
    for (const id of ['work', 'exam', 'trial', 'bell']) await addUser(id);
    await PUT(as('work', 'progress', 'PUT', { lastModuleId: 'czlowiek' }));
    await examPOST(as('exam', 'progress?resource=exam-save', 'POST', {}));
    expect((await trialActions['trial-submit'](as('trial', 'account?action=trial-submit', 'POST', { secret: 'a'.repeat(43), answers: {} }))).status).toBe(200);
    await get('bell', '?resource=notifications');
    await get('boss', '?resource=admin-users');
    await addUser('login');
    await pg.db.query(`update users set password_hash = $1 where id = 'login'`, [await hashPassword('dobre-haslo-77')]);
    expect((await authPOST(new Request('http://localhost/api/auth?action=login', { method: 'POST', body: JSON.stringify({ email: 'login@x.pl', password: 'dobre-haslo-77' }) }))).status).toBe(200);
    expect(await Promise.all(['work', 'exam', 'trial', 'login', 'bell', 'boss'].map(async (id) => (await daysOf(id)).length))).toEqual([1, 1, 1, 1, 0, 0]);
  });
  it('does not count a guest', async () => {
    expect((await get(null, '')).status).toBe(401);
    expect((await load()).activePeople).toBe(0);
  });
  it('puts a person into every bar of theirs and once into the number of people', async () => {
    await addUser('ola');
    await addUser('jan');
    await wasHere('ola', 0);
    await wasHere('ola', 1);
    await wasHere('jan', 1);
    await wasHere('jan', 29);
    // Before the chart begins.
    await addUser('old');
    await wasHere('old', 30);
    const { active, activePeople } = await load();
    expect(active).toHaveLength(30);
    expect([active[0].n, active[27].n, active[28].n, active[29].n]).toEqual([1, 0, 2, 1]);
    expect(activePeople).toBe(2);
  });
  it('does not stop a request when the day cannot be written', async () => {
    await addUser('ola');
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    await pg.db.query('alter table activity_days rename to away');
    try {
      expect((await get('ola', '')).status).toBe(200);
      expect(log).toHaveBeenCalled();
    } finally {
      await pg.db.query('alter table away rename to activity_days');
      log.mockRestore();
    }
  });
  it('is in the file with the own data and goes with the account', async () => {
    await addUser('ola');
    await wasHere('ola', 1);
    expect(((await (await exportData(as('ola', 'account'))).json()) as { activeDays: unknown[] }).activeDays).toMatchObject([{ day: addDays(todayInWarsaw(), -1) }]);
    await pg.db.query(`delete from users where id = 'ola'`);
    expect(await daysOf('ola')).toEqual([]);
  });
});

describe('new sign-ups', () => {
  const days = async () => (await get<AdminUsers>('boss', '?resource=admin-users')).body.signUps;

  it('gives 30 days up to today, the empty ones as 0', async () => {
    const list = await days();
    expect(list).toHaveLength(30);
    expect(list[0].day).toBe(addDays(todayInWarsaw(), -29));
    expect(list[29].day).toBe(todayInWarsaw());
    expect(list.every((d) => d.n === 0)).toBe(true);
  });
  it('takes the day in Warsaw', async () => {
    await addUser('a', { created: warsaw(3, '00:30') });
    await addUser('b', { created: warsaw(4, '23:30') });
    await addUser('c', { created: warsaw(3, '23:59') });
    const list = await days();
    expect(list[26].n).toBe(2);
    expect(list[25].n).toBe(1);
  });
  it('starts with the first of the 30 days', async () => {
    await addUser('in', { created: warsaw(29, '00:10') });
    await addUser('out', { created: warsaw(30, '23:50') });
    const list = await days();
    expect(list[0].n).toBe(1);
    expect(list.reduce((sum, d) => sum + d.n, 0)).toBe(1);
  });
  it('counts an account once its address is confirmed', async () => {
    await addUser('ola', { verified: false });
    expect((await days())[29].n).toBe(0);
    await pg.db.query(`update users set email_verified_at = now() where id = 'ola'`);
    expect((await days())[29].n).toBe(1);
  });
});

describe('people who hit the paywall', () => {
  const hit = async (who: string) => (await POST(as(who, 'me?resource=paywall-hit', 'POST'))).status;
  const load = async () => (await get<AdminPayments>('boss', '?resource=admin-payments')).body.paywall;
  const hitAt = (id: string, moment: string) => pg.db.query(`insert into paywall_hits (user_id, hit_at) values ($1, ${moment})`, [id]);

  it('counts a person once, on their first day', async () => {
    await addUser('ola');
    expect(await hit('ola')).toBe(200);
    expect((await load())[29].n).toBe(1);
    await pg.db.query(`update paywall_hits set hit_at = ${warsaw(4, '12:00')}`);
    expect(await hit('ola')).toBe(200);
    const list = await load();
    expect(list).toHaveLength(30);
    expect([list[25].n, list[29].n, list.reduce((sum, d) => sum + d.n, 0)]).toEqual([1, 0, 1]);
  });
  it('does not count whoever has full access, whatever the browser says', async () => {
    vi.stubEnv('FULL_ACCESS_EMAILS', 'iza@x.pl');
    await addUser('iza');
    expect(await hit('iza')).toBe(200);
    expect((await pg.db.query('select 1 from paywall_hits')).rows).toEqual([]);
  });
  it('does not count a guest', async () => {
    expect(await hit('nobody')).toBe(401);
  });
  it('takes the day in Warsaw and leaves out what is older or not confirmed', async () => {
    for (const id of ['late', 'early', 'first', 'old']) await addUser(id);
    await addUser('ghost', { verified: false });
    await hitAt('late', warsaw(3, '23:30'));
    await hitAt('early', warsaw(2, '00:30'));
    await hitAt('first', warsaw(29, '00:10'));
    await hitAt('old', warsaw(30, '23:50'));
    await hitAt('ghost', 'now()');
    const list = await load();
    expect([list[0].n, list[26].n, list[27].n, list[29].n]).toEqual([1, 1, 1, 0]);
    expect(list.reduce((sum, d) => sum + d.n, 0)).toBe(3);
  });
  it('is in the file with the own data and goes with the account', async () => {
    await addUser('ola');
    const own = async () => ((await (await exportData(as('ola', 'account'))).json()) as { firstPaywallHitAt: string | null }).firstPaywallHitAt;
    expect(await own()).toBeNull();
    await hit('ola');
    expect(await own()).not.toBeNull();
    await pg.db.query(`delete from users where id = 'ola'`);
    expect((await pg.db.query('select 1 from paywall_hits')).rows).toEqual([]);
  });
});

describe('the table of users', () => {
  const load = async () => (await get<{ people: AdminPerson[] }>('boss', '?resource=admin-people')).body.people;
  const person = async (id: string) => (await load()).find((p) => p.id === id)!;
  const save = (id: string, module: unknown, updated = 'now()') => pg.db.query(`insert into progress (user_id, module_id, data, updated_at) values ($1, 'czlowiek', $2, ${updated})`, [id, JSON.stringify({ module })]);
  const exam = (id: string, columns = '', values = '', started = 'now()') => pg.db.query(`insert into exam_attempts (user_id, paper_id, minutes, started_at${columns}) values ($1, 'p1', 120, ${started}${values})`, [id]);

  it('gives everybody with a confirmed address, the newest first', async () => {
    await addUser('ola');
    await addUser('ewa', { role: 'teacher', created: warsaw(3, '12:00') });
    await addUser('ghost', { verified: false });
    await save('ewa', { test: { best: 90 } });
    await pg.db.query(`update users set level = 'rozszerzona' where id = 'ola'`);
    const list = await load();
    expect(list.map((p) => p.id)).toEqual(['ola', 'ewa', 'boss']);
    expect(list[0].level).toBe('rozszerzona');
    expect(list[1]).toMatchObject({ name: 'ewa', email: 'ewa@x.pl', role: 'teacher', exams: 0, modules: {} });
  });
  it('has the last moment here, from the saved work for whoever was here before the days were recorded', async () => {
    for (const id of ['never', 'before', 'exam', 'now']) await addUser(id);
    await save('before', {}, `'2026-12-01T10:00:00Z'`);
    await exam('exam', ', submitted_at', `, '2026-12-02T12:00:00Z'`, `'2026-12-02T10:00:00Z'`);
    await save('now', {}, `'2026-12-01T10:00:00Z'`);
    await pg.db.query(`insert into activity_days (user_id, day, last_at) values ('now', '2026-12-05', '2026-12-05T13:20:00Z'), ('now', '2026-12-04', '2026-12-04T13:20:00Z')`);
    expect((await Promise.all(['never', 'before', 'exam', 'now'].map(person))).map((p) => p.lastActive)).toEqual([null, '2026-12-01T10:00:00.000Z', '2026-12-02T12:00:00.000Z', '2026-12-05T13:20:00.000Z']);
  });
  it('takes an oral exam and one broken off for saved work too, but not a moment that is no date or has not come', async () => {
    await addUser('ola');
    await save('ola', {}, `'2026-12-01T10:00:00Z'`);
    await pg.db.query(`update users set progress_meta = $1 where id = 'ola'`, [JSON.stringify({ oralMocks: [{ at: '2026-12-03T10:00:00.000Z', tasks: [] }, { at: 'x', tasks: [] }, { at: '2099-01-01T00:00:00.000Z', tasks: [] }] })]);
    expect((await person('ola')).lastActive).toBe('2026-12-03T10:00:00.000Z');
    await exam('ola', ', aborted_at', `, '2026-12-04T10:20:00Z'`, `'2026-12-04T10:00:00Z'`);
    expect((await person('ola')).lastActive).toBe('2026-12-04T10:20:00.000Z');
  });
  it('counts finished exams, written and oral, the repeated ones too', async () => {
    await addUser('ola');
    await exam('ola', ', submitted_at', ', now()');
    await exam('ola', ', submitted_at', ', now()');
    await exam('ola', '', '', `now() - interval '3 hours'`);
    await exam('ola', ', aborted_at', ', now()');
    await pg.db.query(`update exam_attempts set submitted_at = started_at + interval '2 hours' where submitted_at is null and aborted_at is null`);
    await exam('ola');
    expect((await person('ola')).exams).toBe(3);
    await pg.db.query(`update exam_attempts set started_at = now() - interval '121 minutes' where submitted_at is null and aborted_at is null`);
    expect((await person('ola')).exams).toBe(4);
    await pg.db.query(`update users set progress_meta = '{"oralMocks":[{"at":"a","tasks":[]},{"at":"b","tasks":[]}]}' where id = 'ola'`);
    expect((await person('ola')).exams).toBe(6);
  });
  it('sends numbers and no word the learner wrote', async () => {
    await addUser('ola');
    await save('ola', {
      mastered: ['card'],
      review: [],
      test: { best: 85 },
      testTasks: { t1: { answer: 'sekret', correct: true }, t2: { answer: 'sekret', correct: false } },
      listening: { l1: { best: 100, selfAccepted: ['sekret'] } },
      listeningWork: { l1: { answers: ['sekret'] } },
      speaking: { rola: { marks: ['none', 'developed', null, 'addressed'] } },
      pictureNotes: { 1: 'sekret' },
      essays: { 'czlowiek-p': { text: 'to jest sekret', at: 'x', selfCheck: {} } },
      essay: { text: 'dawny sekret' },
      gapWork: 'sekret',
    });
    const { modules } = await person('ola');
    expect(modules).toEqual({ czlowiek: { test: 85, right: ['t1'], listening: { l1: 100 }, reading: {}, exercises: {}, speaking: { rola: 3 }, essays: { 'czlowiek-p': 3 }, essay: 2 } });
    expect(JSON.stringify(await load())).not.toContain('sekret');
  });
  it('survives saved work of another shape', async () => {
    await addUser('ola');
    await save('ola', { test: 5, testTasks: [1], listening: 'x', reading: { a: null, b: { best: '7' } }, speaking: { rola: { marks: 'x' } }, essays: { a: { text: 5 } }, essay: 'x' });
    await addUser('jan');
    await save('jan', 'x');
    expect((await person('ola')).modules.czlowiek).toEqual({ right: [], listening: {}, reading: {}, exercises: {}, speaking: {}, essays: { a: 0 } });
    expect((await person('jan')).modules).toEqual({});
  });
});
