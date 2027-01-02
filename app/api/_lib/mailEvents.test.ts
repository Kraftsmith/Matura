import { createHmac } from 'node:crypto';
import { PGlite } from '@electric-sql/pglite';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

// The real migration, the real queries and a real signature; only Resend itself is a stand-in.
const { pg } = vi.hoisted(() => ({ pg: { db: undefined as unknown as PGlite } }));
vi.mock('@neondatabase/serverless', () => ({
  neon: () => {
    const run = (parts: TemplateStringsArray, ...values: unknown[]) => pg.db.query(parts.reduce((q, p, i) => `${q}$${i}${p}`), values).then((r) => r.rows);
    return Object.assign(run, { query: (q: string, values?: unknown[]) => pg.db.query(q, values).then((r) => r.rows) });
  },
}));
const resend = vi.fn<typeof fetch>();
vi.stubGlobal('fetch', resend);

const { POST } = await import('../me.js');
const { deliver } = await import('./mail.js');
const { adminMails } = await import('./mailLog.js');
const { reasonOf, signed } = await import('./mailEvents.js');

const SECRET = `whsec_${Buffer.from('a secret of the test').toString('base64')}`;
const signature = (id: string, at: number, body: string, secret = SECRET) => `v1,${createHmac('sha256', Buffer.from(secret.slice(6), 'base64')).update(`${id}.${at}.${body}`).digest('base64')}`;
const headersOf = (body: string, { secret = SECRET, at = Math.floor(Date.now() / 1000) } = {}) => ({ 'svix-id': 'msg_1', 'svix-timestamp': String(at), 'svix-signature': signature('msg_1', at, body, secret) });
const call = async (event: unknown, headers?: Record<string, string>) => {
  const body = JSON.stringify(event);
  return (await POST(new Request('http://localhost/api/me?resource=mail-events', { method: 'POST', body, headers: headers ?? headersOf(body) }))).status;
};
/** Sends a mail and gives back what Resend would say about it. */
const send = async (to = 'ola@x.pl') => {
  await deliver('verify', to, 'pl', 'verify/t');
  const { tags } = JSON.parse((resend.mock.lastCall![1] as { body: string }).body) as { tags: { name: string; value: string }[] };
  const data = { email_id: 'r1', to: [to], tags: Object.fromEntries(tags.map((t) => [t.name, t.value])) };
  return {
    delivered: { type: 'email.delivered', data },
    full: { type: 'email.bounced', data: { ...data, bounce: { type: 'Transient', subType: 'MailboxFull', message: 'm' } } },
    missing: { type: 'email.bounced', data: { ...data, bounce: { type: 'Permanent', subType: 'General', message: 'm', diagnosticCode: ['smtp; 550 5.1.1 <ola@x.pl> User Unknown'] } } },
    of: (type: string) => ({ type, data }),
  };
};
const state = async () => (await adminMails()).map((m) => [m.status, m.reason].filter(Boolean).join(': ')).join(', ');

beforeAll(async () => {
  pg.db = new PGlite();
  vi.spyOn(console, 'log').mockImplementation(() => {});
  await import('../../scripts/db-migrate.mjs' as string);
}, 60_000);
beforeEach(async () => {
  vi.stubEnv('RESEND_API_KEY', 'test');
  vi.stubEnv('RESEND_WEBHOOK_SECRET', SECRET);
  resend.mockReset().mockImplementation(async () => new Response('{"id":"r1"}', { status: 200 }));
  await pg.db.query('delete from mail_log');
});
afterEach(() => vi.unstubAllEnvs());

describe('who may tell what became of a mail', () => {
  it('knows the signature of the Svix manual', () => {
    const headers = new Headers({ 'svix-id': 'msg_loFOjxBNrRLzqYUf', 'svix-timestamp': '1731705121', 'svix-signature': 'v1,rAvfW3dJ/X/qxhsaXPOyyCGmRKsaKWcsNccKXlIktD0=' });
    const body = '{"event_type":"ping","data":{"success":true}}';
    const at = 1731705121_000;
    expect(signed(headers, body, 'whsec_plJ3nmyCDGBKInavdOK15jsl', at)).toBe(true);
    expect(signed(headers, `${body} `, 'whsec_plJ3nmyCDGBKInavdOK15jsl', at)).toBe(false);
    expect(signed(headers, body, 'whsec_plJ3nmyCDGBKInavdOK15jsl', at + 10 * 60_000)).toBe(false);
  });
  it('takes one of several signatures, as while the secret changes', () => {
    const at = Math.floor(Date.now() / 1000);
    expect(signed(new Headers({ ...headersOf('{}'), 'svix-signature': `v1,AAAA v2,x ${signature('msg_1', at, '{}')}`, 'svix-timestamp': String(at) }), '{}', SECRET)).toBe(true);
  });
  it('turns away everybody else, and all without the secret', async () => {
    const { delivered } = await send();
    const body = JSON.stringify(delivered);
    const other = `whsec_${Buffer.from('another').toString('base64')}`;
    for (const headers of [{}, headersOf(body, { secret: other }), headersOf(body, { at: 1 }), { ...headersOf(body), 'svix-timestamp': 'x' }, { ...headersOf(body), 'svix-signature': '' }]) expect(await call(delivered, headers as Record<string, string>)).toBe(404);
    for (const secret of ['', 'whsec_']) {
      vi.stubEnv('RESEND_WEBHOOK_SECRET', secret);
      expect(await call(delivered, headersOf(body, { secret: 'whsec_' }))).toBe(404);
    }
    expect(await state()).toBe('sent');
  });
});

describe('what became of a mail', () => {
  it('is delivered, or not and why', async () => {
    expect(await call((await send()).delivered)).toBe(200);
    expect(await state()).toBe('delivered');
    await pg.db.query('delete from mail_log');
    await call((await send()).missing);
    expect(await state()).toBe('failed: Mailbox does not exist');
  });
  it('changes only the mail it is about', async () => {
    await send('a@x.pl');
    await call((await send('b@x.pl')).full);
    expect((await adminMails()).map((m) => `${m.email} ${m.status}`).sort()).toEqual(['a@x.pl sent', 'b@x.pl failed']);
  });
  it('never goes back, whatever comes twice or late', async () => {
    const { delivered, full } = await send();
    await call(delivered);
    expect(await state()).toBe('delivered');
    for (const event of [full, delivered, full, delivered]) await call(event);
    expect(await state()).toBe('failed: Mailbox is full');
    await pg.db.query(`update mail_log set status = 'clicked', reason = null`);
    for (const event of [delivered, full]) await call(event);
    expect(await state()).toBe('clicked');
  });
  it('keeps the first reason', async () => {
    const { missing, full, of } = await send();
    for (const event of [missing, full, of('email.failed')]) await call(event);
    expect(await state()).toBe('failed: Mailbox does not exist');
  });
  it('can be delivered although our request broke off', async () => {
    resend.mockRejectedValueOnce(new Error('net'));
    await send().catch(() => undefined);
    expect(await state()).toBe('failed: Could not be sent');
    const [{ id }] = await adminMails();
    await call({ type: 'email.delivered', data: { tags: { mail: id } } });
    expect(await state()).toBe('delivered');
  });
  it('is not delivered when Resend itself stops it; a delay or a complaint changes nothing', async () => {
    for (const [type, expected] of [['email.suppressed', 'failed: Address blocked after earlier problems'], ['email.failed', 'failed: Could not be sent'], ['email.delivery_delayed', 'sent'], ['email.complained', 'sent'], ['email.sent', 'sent']]) {
      await pg.db.query('delete from mail_log');
      await call((await send()).of(type));
      expect([type, await state()]).toEqual([type, expected]);
      if (expected.startsWith('failed')) {
        const [{ id }] = await adminMails();
        await call({ type: 'email.delivered', data: { tags: { mail: id } } });
        expect(await state()).toBe(expected);
      }
    }
  });
  it('says yes to what it cannot place, so that it does not come again', async () => {
    await send();
    for (const event of [null, 5, {}, { type: 'email.delivered' }, { type: 'email.delivered', data: { tags: { mail: 'x' } } }, { type: 'email.delivered', data: { tags: { mail: '00000000-0000-4000-8000-000000000000' } } }]) expect(await call(event)).toBe(200);
    expect(await state()).toBe('sent');
  });
  it('comes again when it could not be written down', async () => {
    const { delivered } = await send();
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    await pg.db.query('alter table mail_log rename to away');
    try {
      expect(await call(delivered)).toBe(500);
    } finally {
      await pg.db.query('alter table away rename to mail_log');
      log.mockRestore();
    }
  });
});

describe('a link that was opened', () => {
  const open = async (id: unknown) => (await POST(new Request('http://localhost/api/me?resource=mail-open', { method: 'POST', body: JSON.stringify({ id }) }))).status;
  const linkOf = () => /href="([^"]+)"/.exec((JSON.parse((resend.mock.lastCall![1] as { body: string }).body) as { html: string }).html)?.[1];

  it('carries the id of its mail, in the app and on the site, and the tag has the same', async () => {
    vi.stubEnv('APP_URL', 'https://matura.test');
    const { delivered } = await send();
    expect(linkOf()).toBe(`https://matura.test/app/?m=${delivered.data.tags.mail}#verify/t`);
    await pg.db.query('delete from mail_log');
    await deliver('leadConfirm', 'ola@x.pl', 'pl', '/potwierdz?token=t');
    const [{ id }] = await adminMails();
    expect(linkOf()).toBe(`https://matura.test/potwierdz?token=t&m=${id}`);
  });
  it('makes the mail clicked for good, without signing in, and no other mail', async () => {
    const { full, delivered } = await send();
    await send('jan@x.pl');
    await call(full);
    expect(await open(delivered.data.tags.mail)).toBe(200);
    for (const event of [delivered, full]) await call(event);
    expect((await adminMails()).map((m) => [m.email, m.status, m.reason].join(' ')).sort()).toEqual(['jan@x.pl sent ', 'ola@x.pl clicked ']);
  });
  it('tells nothing about an id that is not there', async () => {
    expect([await open('00000000-0000-4000-8000-000000000000'), await open('x'), await open(undefined)]).toEqual([200, 400, 400]);
  });
});

it('reads the reason from the kind of the bounce, then from the words of the server', () => {
  const general = (words: string) => reasonOf({ type: 'Permanent', subType: 'General', message: words });
  expect(reasonOf({ type: 'Transient', subType: 'MessageTooLarge' })).toBe('too_large');
  expect(reasonOf({ type: 'Permanent', subType: 'Suppressed' })).toBe('blocked');
  expect(['550 5.1.1 User Unknown', '550 Recipient <ola@x.pl> does not exist', '552 Mailbox ola@x.pl is full', "550 The email account that you tried to reach does not exist", '552 5.2.2 over quota', '550 5.7.1 blocked by policy', '450 4.1.8 Sender address rejected: Domain not found', '550 5.7.606 Access denied, banned sending IP [40.5.1.10]', "The recipient's email provider sent a hard bounce message, but didn't specify the reason for the hard bounce. We recommend removing the recipient's email address from your mailing list."].map(general)).toEqual(['no_mailbox', 'no_mailbox', 'mailbox_full', 'no_mailbox', 'mailbox_full', 'rejected', 'rejected', 'rejected', 'rejected']);
  expect(reasonOf({ type: 'Permanent', subType: 'General', diagnosticCode: ['smtp; 550'], message: 'Unknown User' })).toBe('no_mailbox');
  expect(reasonOf({ type: 'Transient', subType: 'General' })).toBe('unknown');
  expect(reasonOf({})).toBe('unknown');
});
