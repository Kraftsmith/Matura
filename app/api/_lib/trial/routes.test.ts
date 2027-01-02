import { createHash } from 'node:crypto';
import { PGlite } from '@electric-sql/pglite';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import type { PublicTrial, TrialView } from '../../../src/trial/types.js';
import { trial } from './content.js';

// The real migration and the real queries on a Postgres in memory; the live database is not touched.
const { pg } = vi.hoisted(() => ({ pg: { db: undefined as unknown as PGlite } }));
vi.mock('@neondatabase/serverless', () => ({
  neon: () => {
    const run = (parts: TemplateStringsArray, ...values: unknown[]) => pg.db.query(parts.reduce((q, p, i) => `${q}$${i}${p}`), values).then((r) => r.rows);
    return Object.assign(run, { query: (q: string, values?: unknown[]) => pg.db.query(q, values).then((r) => r.rows) });
  },
}));

// What runs after the response, caught so that a test can wait for it; Resend is a stand-in too.
const { pending } = vi.hoisted(() => ({ pending: [] as Promise<unknown>[] }));
vi.mock('@vercel/functions', () => ({ waitUntil: (p: Promise<unknown>) => void pending.push(p) }));
const resend = vi.fn<typeof fetch>(async () => new Response('{}', { status: 200 }));
vi.stubGlobal('fetch', resend);
vi.stubEnv('RESEND_API_KEY', 'test');
vi.stubEnv('APP_URL', 'https://matura.test');

const { GET, POST, DELETE } = await import('../../account.js');
const { POST: AUTH } = await import('../../auth.js');
const { issueToken } = await import('../account.js');
const { hashPassword } = await import('../password.js');
const { newLink } = await import('./store.js');
const { papers } = await import('../exam/papers.js');

const hash = (t: string) => createHash('sha256').update(t).digest('hex');
const secret = (c: string) => c.repeat(43);
const RUN = '11111111-1111-4111-8111-111111111111';
const right = Object.fromEntries(Object.entries(trial.keys).map(([id, k]) => [id, k.answer as string]));

const ask = async <T = Record<string, unknown>>(handler: (r: Request) => Promise<Response>, method: string, query: string, body?: unknown, who?: string) => {
  const res = await handler(new Request(`http://localhost/api/account?${query}`, { method, headers: who ? { cookie: `matura_session=${who}` } : {}, body: body === undefined ? undefined : JSON.stringify(body) }));
  const raw = await res.text();
  return { status: res.status, body: JSON.parse(raw) as T, raw };
};
const act = <T = TrialView>(action: string, body: unknown, who?: string) => ask<T>(POST, 'POST', `action=${action}`, body, who);
const submit = (over: Record<string, unknown> = {}, who?: string) => act('trial-submit', { secret: secret('a'), run: RUN, answers: right, email: 'Nowa@x.pl', ...over }, who);
const rows = async (q: string) => (await pg.db.query(q)).rows as Record<string, unknown>[];
const steps = async () => (await rows('select step from trial_steps order by step')).map((r) => r.step);

beforeAll(async () => {
  pg.db = new PGlite();
  vi.spyOn(console, 'log').mockImplementation(() => {});
  const migration = '../../../scripts/db-migrate.mjs';
  await import(migration);
  // Safe to run again.
  vi.resetModules();
  await import(migration);
  await pg.db.query(`insert into users (id, role, email, password_hash, email_verified_at) values ('ola', 'student', 'ola@x.pl', $1, now()), ('jan', 'student', 'jan@x.pl', $1, null), ('ewa', 'student', 'ewa@x.pl', $1, now())`, [await hashPassword('dobre-haslo-1')]);
  for (const id of ['ola', 'jan', 'ewa']) await pg.db.query(`insert into sessions (token_hash, user_id, expires_at) values ($1, $2, now() + interval '1 day')`, [hash(id), id]);
  await pg.db.query(`insert into sessions (token_hash, user_id, expires_at) values ($1, 'ola', now() - interval '1 hour')`, [hash('stara')]);
}, 60_000);
afterAll(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});
beforeEach(async () => {
  await Promise.all(pending.splice(0));
  resend.mockClear();
  for (const table of ['trial_results', 'trial_steps', 'rate_limits']) await pg.db.query(`delete from ${table}`);
});

describe('the questions', () => {
  it('open without an account and carry no key', async () => {
    const { status, body, raw } = await ask<PublicTrial>(GET, 'GET', 'resource=trial');
    expect(status).toBe(200);
    expect(body.tasks.flatMap((t) => t.items)).toHaveLength(15);
    expect(raw).not.toMatch(/"(answer|evidence|explanationPl|review|lines|text)"/);
    expect(raw).not.toContain('practise talking to strangers');
  });
});

describe('handing in', () => {
  it('gives nothing away without a good address', async () => {
    for (const email of [undefined, '', 'ola', 'ola@', 5]) {
      const { status, body } = await submit({ email });
      expect([email, status, body]).toEqual([email, 400, { error: 'bad_email' }]);
    }
    expect(await rows('select 1 from trial_results')).toEqual([]);
    expect(await steps()).toEqual([]);
  });
  it('shows the result at once and keeps no secret in the open', async () => {
    const { status, body } = await submit();
    expect(status).toBe(200);
    expect(body).toMatchObject({ email: 'nowa@x.pl', result: { points: 15, percent: 100, band: 'likely' } });
    const [row] = await rows('select * from trial_results');
    expect(row).toMatchObject({ secret_hash: hash(secret('a')), user_id: null, consent_at: null, consent_version: null });
    expect(JSON.stringify(row)).not.toContain(secret('a'));
  });
  it('gives the same result with and without the tick, and stores when and to what', async () => {
    const without = await submit();
    const ticked = await submit({ secret: secret('b'), consent: true });
    expect(ticked.body).toEqual({ ...without.body, at: ticked.body.at });
    const [row] = await rows(`select consent_at, consent_version from trial_results where secret_hash = '${hash(secret('b'))}'`);
    expect(row.consent_at).toBeTruthy();
    expect(row.consent_version).toBe('2026-12');
    // Only a real yes is a yes.
    await submit({ secret: secret('c'), consent: 'true' });
    expect((await rows('select 1 from trial_results where consent_at is not null'))).toHaveLength(1);
  });
  it('leads to the full paper once learners may sit one', async () => {
    const [p1] = papers;
    const { released } = p1;
    try {
      p1.released = false;
      expect((await submit()).body.exam).toBeNull();
      p1.released = true;
      expect((await submit({ secret: secret('b') })).body.exam).toEqual({ paperId: 'p1', minutes: 120, points: 60 });
    } finally {
      p1.released = released;
    }
  });
  it('is safe to send again after a lost answer', async () => {
    await submit();
    const again = await submit({ email: 'inna@x.pl', answers: {} });
    expect(again.body).toMatchObject({ email: 'nowa@x.pl', result: { points: 15 } });
    expect(await rows('select 1 from trial_results')).toHaveLength(1);
    const both = await Promise.all([submit({ secret: secret('d') }), submit({ secret: secret('d') })]);
    expect(both.map((r) => r.status)).toEqual([200, 200]);
    expect(await rows('select 1 from trial_results')).toHaveLength(2);
  });
  it('asks a signed-in learner for no address', async () => {
    const { status, body } = await submit({ email: 'obcy@x.pl', consent: true }, 'ola');
    expect([status, body.email]).toEqual([200, null]);
    expect(await rows('select user_id, email, consent_at from trial_results')).toEqual([{ user_id: 'ola', email: null, consent_at: null }]);
    expect(await steps()).toEqual(['finished', 'started']);
  });
  it('takes a browser whose session is over for a guest', async () => {
    expect((await ask(GET, 'GET', 'resource=trial', undefined, 'stara')).status).toBe(200);
    expect((await submit({ email: undefined }, 'stara')).status).toBe(400);
    expect((await submit({}, 'stara')).body.email).toBe('nowa@x.pl');
    expect(await rows('select user_id from trial_results')).toEqual([{ user_id: null }]);
  });
  it('does not tell that an address has an account, and shows nothing of it', async () => {
    const known = await submit({ email: 'ola@x.pl', answers: {} });
    const unknown = await submit({ secret: secret('b'), email: 'nikt@x.pl', answers: {} });
    expect({ ...known.body, email: '', at: '' }).toEqual({ ...unknown.body, email: '', at: '' });
    expect(known.status).toBe(unknown.status);
  });
  it('refuses a secret that is not one, and answers that are not letters change nothing', async () => {
    for (const bad of [undefined, 'short', `${secret('a')}!`, 5]) expect((await submit({ secret: bad })).status).toBe(400);
    expect((await submit({ answers: { '1.1': 'x'.repeat(5000), __proto__: 'A', toString: 'A' } })).body.result.points).toBe(0);
    expect(await rows('select answers from trial_results')).toEqual([{ answers: {} }]);
  });
  it('lets a whole school in, and stops a flood', async () => {
    await pg.db.query(`insert into rate_limits (key) select 'trial:ip:unknown' from generate_series(1, 200)`);
    expect((await submit()).status).toBe(200);
    await pg.db.query(`insert into rate_limits (key) select 'trial:ip:unknown' from generate_series(1, 100)`);
    expect((await submit({ secret: secret('b') })).status).toBe(429);
    // Its own result still opens.
    expect((await submit()).status).toBe(200);
  });
});

describe('opening a result', () => {
  it('needs the secret of the browser or a link', async () => {
    await submit();
    expect((await act('trial-open', { secret: secret('a') })).body.result.points).toBe(15);
    expect(await rows('select email_confirmed_at from trial_results')).toEqual([{ email_confirmed_at: null }]);
    const [{ id }] = await rows('select id from trial_results');
    const token = await newLink(id as string, 'nowa@x.pl');
    expect((await act('trial-open', { token })).body.result.points).toBe(15);
    expect((await rows('select email_confirmed_at from trial_results'))[0].email_confirmed_at).toBeTruthy();
    // The one does not stand for the other.
    expect((await act('trial-open', { token: secret('a') })).status).toBe(404);
    expect((await act('trial-open', { secret: token })).status).toBe(404);
  });
  it('stops guessing after twenty tries', async () => {
    for (let i = 0; i < 20; i++) expect((await act('trial-open', { token: secret('z') })).status).toBe(404);
    expect((await act('trial-open', { token: secret('z') })).status).toBe(429);
    // The rest of the class still opens its own.
    await submit();
    expect((await act('trial-open', { secret: secret('a') })).status).toBe(200);
  });
  it('wants one or the other', async () => {
    for (const body of [{}, { token: 5 }, null, []]) expect((await act('trial-open', body)).status).toBe(400);
    // Copied only in part, or with the full stop of a sentence.
    for (const token of ['x', `${secret('a')}.`]) expect((await act('trial-open', { token })).status).toBe(404);
  });
});

describe('the steps', () => {
  const utm = { utm_campaign: 'matura-2027', utm_source: 'google' };
  it('count a browser once', async () => {
    for (const step of ['started', 'started', 'finished', 'finished']) expect((await act('trial-step', { run: RUN, step, utm })).status).toBe(202);
    await submit({ consent: true, utm });
    await submit({ secret: secret('b'), consent: true, utm });
    expect(await rows('select step, campaign from trial_steps order by step')).toEqual(['consent', 'email', 'finished', 'started'].map((step) => ({ step, campaign: 'matura-2027' })));
  });
  it('stay with the campaign the browser first came with', async () => {
    await act('trial-step', { run: RUN, step: 'started', utm });
    await act('trial-step', { run: RUN, step: 'finished', utm: { utm_campaign: 'inna' } });
    await submit({ consent: true });
    expect(await rows('select distinct campaign from trial_steps')).toEqual([{ campaign: 'matura-2027' }]);
    expect(await steps()).toHaveLength(4);
  });
  it('hold nothing that leads to a person', async () => {
    await submit({ utm });
    expect((await rows(`select column_name from information_schema.columns where table_name = 'trial_steps' order by 1`)).map((r) => r.column_name)).toEqual(['campaign', 'day', 'run_id', 'step']);
    expect(JSON.stringify(await rows('select * from trial_results'))).not.toContain(RUN);
  });
  it('take only what the page may say', async () => {
    for (const body of [{ run: 'x', step: 'started' }, { run: RUN, step: 'email' }, { run: RUN }, null]) expect((await act('trial-step', body)).status).toBe(400);
    expect(await steps()).toEqual([]);
  });
});

describe('the report', () => {
  const script = '../../../scripts/trial-report.mjs';
  const run = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
  it('splits the steps by campaign, for the chosen days only', async () => {
    const { trialReport, asTable } = await import(script);
    const { neon } = await import('@neondatabase/serverless');
    const add = (n: number, campaign: string | null, day: string, ...done: string[]) => Promise.all(done.map((step) => pg.db.query('insert into trial_steps (run_id, step, campaign, day) values ($1, $2, $3, $4)', [run(n), step, campaign, day])));
    await add(1, 'wiosna', '2027-01-01', 'started', 'finished', 'email', 'consent');
    await add(2, 'wiosna', '2027-01-31', 'started', 'finished', 'email');
    await add(3, 'wiosna', '2027-01-31', 'started');
    await add(4, 'zima\u001b[2J', '2027-01-15', 'started', 'finished');
    await add(5, null, '2027-01-15', 'started');
    await add(6, 'wiosna', '2026-12-31', 'started');
    await add(7, 'wiosna', '2027-02-01', 'started');
    const table = await trialReport(neon('x'), { from: '2027-01-01', to: '2027-01-31' });
    expect(table[0]).toEqual(['wiosna', 3, 2, 2, 1]);
    expect(table).toContainEqual(['(bez kampanii)', 1, 0, 0, 0]);
    expect(table.at(-1)).toEqual(['Razem', 5, 3, 2, 1]);
    expect(asTable(table)).not.toContain('\u001b');
    expect(await trialReport(neon('x'), { from: '2028-01-01', to: '2028-01-02' })).toEqual([['Razem', 0, 0, 0, 0]]);
  });
  it('reads the days', async () => {
    const { readDays } = await import(script);
    expect(readDays([], '2027-01-30')).toEqual({ from: '2027-01-01', to: '2027-01-30' });
    expect(readDays(['--from', '2027-01-05', '--to', '2027-01-05'])).toEqual({ from: '2027-01-05', to: '2027-01-05' });
    for (const bad of [['--from'], ['--from', '2027-02-31'], ['--from', '1.1.2027'], ['--day', '2027-01-01'], ['--from', '2027-01-02', '--to', '2027-01-01']]) expect(() => readDays(bad)).toThrow();
  });
});

describe('the mail with the link', () => {
  const sent = () => resend.mock.calls.map(([, init]) => JSON.parse((init as { body: string }).body) as { to: string; subject: string; text: string });
  const tokenOf = (text: string) => /#probna-matura\/wynik\/([\w-]{43})/.exec(text)?.[1] ?? '';
  const settled = () => Promise.all(pending.splice(0));
  const state = async () => (await act('trial-open', { secret: secret('a') })).body.mail;

  it('goes once, at once, and opens the same result elsewhere', async () => {
    expect((await submit()).body.mail).toBe('sending');
    await settled();
    expect(await state()).toBe('sent');
    expect(sent()).toHaveLength(1);
    expect(sent()[0]).toMatchObject({ to: 'nowa@x.pl', subject: 'Twój wynik próbnej matury' });
    expect(sent()[0].text).toMatch(/https:\/\/matura\.test\/app\/\?m=[\w-]{36}#probna-matura\/wynik\//);
    expect((await act('trial-open', { token: tokenOf(sent()[0].text) })).body.result.points).toBe(15);
    // The page asks again after a reload: no second mail.
    await submit();
    await settled();
    expect(sent()).toHaveLength(1);
  });
  it('does not go to a signed-in learner', async () => {
    expect((await submit({}, 'ola')).body.mail).toBeNull();
    await settled();
    expect(sent()).toEqual([]);
    expect((await act('trial-mail', { secret: secret('a'), email: 'x@x.pl' })).status).toBe(404);
  });
  it('tries a second time by itself', async () => {
    resend.mockResolvedValueOnce(new Response('', { status: 500 }));
    await submit();
    await settled();
    expect(sent()).toHaveLength(2);
    expect(await state()).toBe('sent');
  });
  it('says when both tries failed, and sends again on request', async () => {
    resend.mockRejectedValueOnce(new Error('net')).mockResolvedValueOnce(new Response('', { status: 500 }));
    const { status, body } = await submit();
    expect([status, body.result.points]).toEqual([200, 15]);
    await settled();
    expect(await state()).toBe('failed');
    expect((await act('trial-mail', { secret: secret('a') })).body.mail).toBe('sending');
    await settled();
    expect(await state()).toBe('sent');
    expect(sent()).toHaveLength(3);
  });
  it('never calls a mail sent that the limit held back', async () => {
    for (const c of 'bcd') await submit({ secret: secret(c) });
    await submit();
    await settled();
    expect(sent()).toHaveLength(3);
    expect(await state()).toBe('failed');
    // The mails of an account at this address still go out.
    expect(await rows(`select 1 from rate_limits where key = 'mail:nowa@x.pl'`)).toEqual([]);
  });
  it('changes the address and switches the old link off', async () => {
    await submit();
    await settled();
    expect((await act('trial-mail', { secret: secret('a'), email: 'zla' })).status).toBe(400);
    expect((await act('trial-mail', { secret: secret('a'), email: 'Dobra@x.pl' })).body).toMatchObject({ email: 'dobra@x.pl', mail: 'sending' });
    await settled();
    const [old, fresh] = sent();
    expect(fresh.to).toBe('dobra@x.pl');
    expect((await act('trial-open', { token: tokenOf(old.text) })).status).toBe(404);
    expect((await act('trial-open', { token: tokenOf(fresh.text) })).status).toBe(200);
  });
  it('keeps the first link when the mail is sent again', async () => {
    await submit();
    await settled();
    await act('trial-mail', { secret: secret('a') });
    await settled();
    for (const { text } of sent()) expect((await act('trial-open', { token: tokenOf(text) })).status).toBe(200);
  });
  it('does not tell by its state whether the address has an account', async () => {
    // Three mails of an account to this address in the last hour.
    await pg.db.query(`insert into rate_limits (key) select 'mail:nowa@x.pl' from generate_series(1, 3)`);
    await submit();
    await settled();
    expect(await state()).toBe('sent');
  });
  it('sends one mail for two clicks at the same moment', async () => {
    let end = () => {};
    resend.mockReturnValueOnce(new Promise<Response>((done) => (end = () => done(new Response('{}', { status: 200 })))));
    await submit();
    // Still on its way: the click asks for nothing new.
    await act('trial-mail', { secret: secret('a') });
    end();
    await settled();
    expect(sent()).toHaveLength(1);
    await Promise.all([1, 2].map(() => act('trial-mail', { secret: secret('a') })));
    await settled();
    expect(sent()).toHaveLength(2);
  });
  it('lets an older send say nothing about a newer one', async () => {
    let end = () => {};
    resend.mockReturnValueOnce(new Promise<Response>((done) => (end = () => done(new Response('{}', { status: 200 })))));
    resend.mockImplementation(async () => new Response('', { status: 500 }));
    await submit();
    await vi.waitFor(() => expect(resend).toHaveBeenCalled());
    await act('trial-mail', { secret: secret('a'), email: 'inna@x.pl' });
    await vi.waitFor(async () => expect(await state()).toBe('failed'));
    // The first one ends last, and well.
    end();
    await settled();
    resend.mockImplementation(async () => new Response('{}', { status: 200 }));
    expect(await state()).toBe('failed');
  });
  it('stops after ten requests an hour for one result', async () => {
    await submit();
    const answers = [];
    for (let i = 0; i < 11; i++) answers.push((await act('trial-mail', { secret: secret('a'), email: `a${i}@x.pl` })).status);
    await settled();
    expect(answers).toEqual([...Array<number>(10).fill(200), 429]);
  });
  it('listens only to the browser that made the result', async () => {
    await submit();
    await settled();
    expect((await act('trial-mail', { token: tokenOf(sent()[0].text), email: 'x@x.pl' })).status).toBe(400);
    expect((await act('trial-mail', { secret: secret('z'), email: 'x@x.pl' })).status).toBe(404);
  });
  it('does not wait for ever for a send that died', async () => {
    await submit();
    await settled();
    await pg.db.query(`update trial_results set mail_status = 'sending', mail_at = now() - interval '2 minutes'`);
    expect(await state()).toBe('failed');
    expect((await act('trial-open', { token: tokenOf(sent()[0].text) })).body.mail).toBe('failed');
    expect((await act('trial-mail', { secret: secret('a') })).body.mail).toBe('sending');
    await settled();
    expect(await state()).toBe('sent');
  });
});

describe('an account', () => {
  it('has no claim to an address it has not confirmed', async () => {
    await submit({ email: 'jan@x.pl' });
    expect((await ask<{ trials: unknown[] }>(GET, 'GET', '', undefined, 'jan')).body.trials).toEqual([]);
    expect((await ask(DELETE, 'DELETE', '', { password: 'dobre-haslo-1' }, 'jan')).status).toBe(200);
    expect(await rows('select email from trial_results')).toEqual([{ email: 'jan@x.pl' }]);
  });
  it('keeps the results of its old address when the address changes', async () => {
    await submit({ email: 'ewa@x.pl' });
    const token = await issueToken('ewa', 'change_email', 1, 'ewa2@x.pl');
    expect((await ask(AUTH, 'POST', 'action=verify', { token })).status).toBe(200);
    expect(await rows('select user_id, email from trial_results')).toEqual([{ user_id: 'ewa', email: null }]);
    expect((await act('trial-open', { secret: secret('a') })).status).toBe(200);
  });
  it('takes its results along when it goes, also those left under its address', async () => {
    await submit({}, 'ola');
    await submit({ secret: secret('b'), email: 'ola@x.pl' });
    await submit({ secret: secret('c'), email: 'inna@x.pl' });
    const file = await ask<{ trials: { answers: unknown }[] }>(GET, 'GET', '', undefined, 'ola');
    expect(file.body.trials).toHaveLength(2);
    expect(file.raw).not.toContain('secret_hash');
    expect((await ask(DELETE, 'DELETE', '', { password: 'dobre-haslo-1' }, 'ola')).status).toBe(200);
    expect(await rows('select email from trial_results')).toEqual([{ email: 'inna@x.pl' }]);
  });
});

describe('the card on the Egzamin page', () => {
  interface Last { last: { id: string; at: string; points: number; max: number; parts: unknown[] } | null }
  const last = (who?: string) => ask<Last>(GET, 'GET', 'resource=trial-last', undefined, who);
  beforeAll(async () => {
    await pg.db.query(`insert into users (id, role, email, email_verified_at) values ('iza', 'student', 'iza@x.pl', now()), ('kuba', 'student', 'kuba@x.pl', null)`);
    for (const id of ['iza', 'kuba']) await pg.db.query(`insert into sessions (token_hash, user_id, expires_at) values ($1, $2, now() + interval '1 day')`, [hash(id), id]);
  });
  it('shows the latest result of the account, and opens it', async () => {
    expect((await last('iza')).body.last).toBeNull();
    await submit({ answers: {} }, 'iza');
    await pg.db.query(`update trial_results set created_at = now() - interval '1 day'`);
    await submit({ secret: secret('b') }, 'iza');
    const { body } = await last('iza');
    expect(body.last).toMatchObject({ points: 15, max: 15 });
    expect(body.last!.parts).toHaveLength(3);
    const opened = await act('trial-open', { id: body.last!.id }, 'iza');
    expect([opened.status, opened.body.result.points]).toEqual([200, 15]);
  });
  it('takes in what was done without signing in, only under a confirmed address', async () => {
    await submit({ email: 'iza@x.pl' });
    await submit({ secret: secret('b'), email: 'kuba@x.pl' });
    const mine = (await last('iza')).body.last;
    expect(mine).toMatchObject({ points: 15 });
    expect((await act('trial-open', { id: mine!.id }, 'iza')).status).toBe(200);
    expect((await last('kuba')).body.last).toBeNull();
    const [{ id }] = await rows(`select id from trial_results where email = 'kuba@x.pl'`);
    expect((await act('trial-open', { id }, 'kuba')).status).toBe(404);
  });
  it('gives the browser without an account the time of handing in, not of opening', async () => {
    const made = await submit();
    expect(Math.abs(Date.now() - Date.parse(made.body.at))).toBeLessThan(60_000);
    await pg.db.query(`update trial_results set created_at = '2026-12-01T10:00:00Z'`);
    expect((await act('trial-open', { secret: secret('a') })).body.at).toBe('2026-12-01T10:00:00.000Z');
  });
  it('gives nobody the result of somebody else', async () => {
    await submit({}, 'iza');
    const { id } = (await last('iza')).body.last!;
    expect((await last('kuba')).body.last).toBeNull();
    expect((await act('trial-open', { id }, 'kuba')).status).toBe(404);
    expect((await act('trial-open', { id })).status).toBe(401);
    expect((await last()).status).toBe(401);
    expect((await act('trial-open', { id: 'x' }, 'iza')).status).toBe(404);
  });
});
