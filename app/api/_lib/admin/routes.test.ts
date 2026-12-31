import { createHash } from 'node:crypto';
import { PGlite } from '@electric-sql/pglite';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import type { AdminUsers } from '../../../src/admin/types.js';

// The real migration and the real queries on a Postgres in memory; the live database is not touched.
const { pg } = vi.hoisted(() => ({ pg: { db: undefined as unknown as PGlite } }));
vi.mock('@neondatabase/serverless', () => ({
  neon: () => {
    const run = (parts: TemplateStringsArray, ...values: unknown[]) => pg.db.query(parts.reduce((q, p, i) => `${q}$${i}${p}`), values).then((r) => r.rows);
    return Object.assign(run, { query: (q: string, values?: unknown[]) => pg.db.query(q, values).then((r) => r.rows) });
  },
}));

const { GET } = await import('../../me.js');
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
    for (const who of ['ola', 'ewa', 'fake', 'nobody', null]) expect(await get(who, '?resource=admin-users')).toEqual({ status: 404, body: { error: 'not_found' } });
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
