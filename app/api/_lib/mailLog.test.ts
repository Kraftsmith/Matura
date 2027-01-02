import { createHash } from 'node:crypto';
import { PGlite } from '@electric-sql/pglite';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import type { AdminMail } from '../../src/admin/types.js';

// The real migration and the real queries on a Postgres in memory; Resend is a stand-in.
const { pg, pending } = vi.hoisted(() => ({ pg: { db: undefined as unknown as PGlite }, pending: [] as Promise<unknown>[] }));
vi.mock('@neondatabase/serverless', () => ({
  neon: () => {
    const run = (parts: TemplateStringsArray, ...values: unknown[]) => pg.db.query(parts.reduce((q, p, i) => `${q}$${i}${p}`), values).then((r) => r.rows);
    return Object.assign(run, { query: (q: string, values?: unknown[]) => pg.db.query(q, values).then((r) => r.rows) });
  },
}));
vi.mock('@vercel/functions', () => ({ waitUntil: (p: Promise<unknown>) => void pending.push(p) }));
const resend = vi.fn<typeof fetch>();
vi.stubGlobal('fetch', resend);

const { GET } = await import('../me.js');
const auth = await import('../auth.js');
const account = await import('../account.js');
const { MAX_PER_HOUR, deliver, sendMail } = await import('./mail.js');
const { hashPassword } = await import('./password.js');
const { runDigest } = await import('./digest.js');

const hash = (t: string) => createHash('sha256').update(t).digest('hex');
const as = (who: string, url: string, init: RequestInit = {}) => new Request(`http://localhost/api/${url}`, { ...init, headers: { cookie: `matura_session=${who}` } });
const mails = async () => ((await (await GET(as('boss', 'me?resource=admin-mails'))).json()) as { mails: AdminMail[] }).mails;
const settled = () => Promise.all(pending.splice(0));
const addUser = async (id: string, verified = true) => {
  await pg.db.query(`insert into users (id, role, email, name, password_hash, email_verified_at) values ($1, 'student', $2, $1, $3, ${verified ? 'now()' : 'null'})`, [id, `${id}@x.pl`, await hashPassword('dobre-haslo-77')]);
  await pg.db.query(`insert into sessions (token_hash, user_id, expires_at) values ($1, $2, now() + interval '1 day')`, [hash(id), id]);
};

beforeAll(async () => {
  pg.db = new PGlite();
  vi.spyOn(console, 'log').mockImplementation(() => {});
  await import('../../scripts/db-migrate.mjs' as string);
}, 60_000);
beforeEach(async () => {
  vi.stubEnv('ADMIN_EMAILS', 'boss@x.pl');
  vi.stubEnv('RESEND_API_KEY', 'test');
  vi.stubEnv('APP_URL', 'https://matura.test');
  resend.mockReset().mockImplementation(async () => new Response('{"id":"r1"}', { status: 200 }));
  for (const table of ['mail_log', 'rate_limits']) await pg.db.query(`delete from ${table}`);
  await pg.db.query(`delete from users where id <> 'teacher'`);
  await addUser('boss');
});
afterEach(async () => {
  await settled();
  vi.unstubAllEnvs();
});

describe('the log of mails', () => {
  it('has a row for a mail that went out, in English, the newest first', async () => {
    await deliver('verify', 'Ola@x.pl', 'pl', 'verify/SECRET');
    await pg.db.query(`update mail_log set sent_at = now() - interval '1 hour'`);
    await deliver('digest', 'jan@x.pl', 'pl', 'zajecia', { date: 'd', body: 'b' });
    expect(await mails()).toMatchObject([
      { name: 'Your daily summary', email: 'jan@x.pl', status: 'sent' },
      { name: 'Confirm your e-mail', email: 'ola@x.pl', status: 'sent' },
    ]);
  });
  it('keeps no text, no name and no link', async () => {
    await deliver('teacherMessage', 'ola@x.pl', 'en', 'powiadomienia/TOKEN', { teacher: 'Pani Ewa', text: 'Tajne' });
    await deliver('homeworkDone', 'ola@x.pl', 'en', 'zadania/TOKEN', { name: 'Jan Nowak', date: 'd' });
    const all = JSON.stringify([(await pg.db.query('select * from mail_log')).rows, await mails()]);
    for (const secret of ['TOKEN', 'Ewa', 'Tajne', 'Nowak']) expect(all).not.toContain(secret);
  });
  it('has a row for a mail that Resend refused or that never reached it, and the caller still learns', async () => {
    resend.mockResolvedValueOnce(new Response('', { status: 422 })).mockRejectedValueOnce(new Error('net'));
    await expect(deliver('reset', 'a@x.pl', 'pl', 'reset/t')).rejects.toMatchObject({ code: 'mail_422' });
    await expect(deliver('reset', 'b@x.pl', 'pl', 'reset/t')).rejects.toThrow('net');
    expect((await mails()).map((m) => [m.status, m.reason])).toEqual([['failed', 'Could not be sent'], ['failed', 'Could not be sent']]);
  });
  it('has one row for a mail that went at the second try', async () => {
    resend.mockResolvedValueOnce(new Response('', { status: 500 }));
    await deliver('trialResult', 'ola@x.pl', 'pl', 'probna-matura/wynik/t', {}, { again: true });
    expect(resend).toHaveBeenCalledTimes(2);
    expect(await mails()).toMatchObject([{ status: 'sent' }]);
  });
  it('has no row for a mail over the limit, which never goes out', async () => {
    for (let i = 0; i <= MAX_PER_HOUR; i++) {
      sendMail('reset', 'ola@x.pl', 'pl', 'reset/t');
      await settled();
    }
    expect(resend).toHaveBeenCalledTimes(MAX_PER_HOUR);
    expect(await mails()).toHaveLength(MAX_PER_HOUR);
  });
  it('does not stop a mail when it cannot be written', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    await pg.db.query('alter table mail_log rename to away');
    try {
      await deliver('verify', 'ola@x.pl', 'pl', 'verify/t');
      expect(resend).toHaveBeenCalledOnce();
      expect(log).toHaveBeenCalledWith('mail_log_error', expect.anything());
    } finally {
      await pg.db.query('alter table away rename to mail_log');
      log.mockRestore();
    }
  });
});

describe('how long the log is kept', () => {
  const old = (days: number) => pg.db.query(`insert into mail_log (kind, email, sent_at) values ('verify', $1, now() - make_interval(days => $2))`, [`d${days}@x.pl`, days]);
  const left = async () => (await pg.db.query<{ email: string }>('select email from mail_log order by email')).rows.map((r) => r.email);

  it('drops what is older than 90 days with the next mail', async () => {
    await old(91);
    await old(89);
    expect((await mails()).map((m) => m.email)).toEqual(['d89@x.pl']);
    await deliver('verify', 'nowa@x.pl', 'pl', 'verify/t');
    expect(await left()).toEqual(['d89@x.pl', 'nowa@x.pl']);
  });
  it('and every day without one', async () => {
    await old(91);
    await runDigest();
    expect(await left()).toEqual([]);
  });
});

describe('the log and the account', () => {
  it('is in the file with the own data, and the mails of others are not', async () => {
    await addUser('ola');
    await deliver('reset', 'ola@x.pl', 'pl', 'reset/t');
    await deliver('reset', 'jan@x.pl', 'pl', 'reset/t');
    const own = (await (await account.GET(as('ola', 'account'))).json()) as { mails: object[] };
    expect(own.mails).toMatchObject([{ kind: 'reset', email: 'ola@x.pl', status: 'sent' }]);
  });
  it('loses the address with the account; the mail that says so leaves no row', async () => {
    await addUser('ola');
    await deliver('reset', 'ola@x.pl', 'pl', 'reset/t');
    await deliver('reset', 'jan@x.pl', 'pl', 'reset/t');
    resend.mockClear();
    expect((await account.DELETE(as('ola', 'account', { method: 'DELETE', body: JSON.stringify({ password: 'dobre-haslo-77' }) }))).status).toBe(200);
    await settled();
    expect(resend).toHaveBeenCalledOnce();
    expect((await mails()).map((m) => m.email)).toEqual(['jan@x.pl']);
  });
  it('follows the account to another address', async () => {
    await addUser('ola');
    await deliver('reset', 'ola@x.pl', 'pl', 'reset/t');
    await account.POST(as('ola', 'account?action=change-email', { method: 'POST', body: JSON.stringify({ currentPassword: 'dobre-haslo-77', newEmail: 'nowa@x.pl' }) }));
    await settled();
    const bodies = resend.mock.calls.map(([, init]) => String((init as { body: string }).body));
    const token = /verify\/([\w-]+)/.exec(bodies.find((b) => b.includes('nowa@x.pl')) ?? '')?.[1];
    const changed = await auth.POST(new Request('http://localhost/api/auth?action=verify', { method: 'POST', body: JSON.stringify({ token }) }));
    const session = /matura_session=([^;]+)/.exec(changed.headers.get('set-cookie') ?? '')?.[1] ?? '';
    // Somebody else takes the old address: the mails of its former owner are not theirs.
    await addUser('inna');
    await pg.db.query(`update users set email = 'ola@x.pl' where id = 'inna'`);
    expect((((await (await account.GET(as('inna', 'account'))).json()) as { mails: object[] }).mails)).toEqual([]);

    const own = ((await (await account.GET(as(session, 'account'))).json()) as { mails: { kind: string; email: string }[] }).mails;
    expect(own.map((m) => `${m.kind} ${m.email}`).sort()).toEqual(['emailChanging ola@x.pl', 'newEmail nowa@x.pl', 'reset ola@x.pl']);
    const leave = (who: string) => account.DELETE(as(who, 'account', { method: 'DELETE', body: JSON.stringify({ password: 'dobre-haslo-77' }) }));
    expect((await leave('inna')).status).toBe(200);
    expect(await mails()).toHaveLength(3);
    expect((await leave(session)).status).toBe(200);
    expect(await mails()).toEqual([]);
  });
  it('takes along the mail to a new address that was never confirmed', async () => {
    await addUser('ola');
    for (const newEmail of ['pomylka@x.pl', 'nowa@x.pl']) {
      await account.POST(as('ola', 'account?action=change-email', { method: 'POST', body: JSON.stringify({ currentPassword: 'dobre-haslo-77', newEmail }) }));
      await settled();
    }
    expect(await mails()).toHaveLength(4);
    expect((await account.DELETE(as('ola', 'account', { method: 'DELETE', body: JSON.stringify({ password: 'dobre-haslo-77' }) }))).status).toBe(200);
    expect(await mails()).toEqual([]);
  });
  it('loses a row written while the account was going', async () => {
    await addUser('ola');
    await pg.db.exec(`create function late() returns trigger language plpgsql as $$ begin insert into mail_log (kind, email) values ('reset', old.email); return old; end $$;
      create trigger late before delete on users for each row execute function late()`);
    try {
      expect((await account.DELETE(as('ola', 'account', { method: 'DELETE', body: JSON.stringify({ password: 'dobre-haslo-77' }) }))).status).toBe(200);
      expect(await mails()).toEqual([]);
    } finally {
      await pg.db.exec('drop trigger late on users; drop function late()');
    }
  });
});
