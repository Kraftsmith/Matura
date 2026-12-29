import { randomBytes } from 'node:crypto';
import { waitUntil } from '@vercel/functions';
import type { TrialView } from '../../../src/trial/types.js';
import { normalizeEmail } from '../account.js';
import { badRequest, db, json, requireUser, tokenHash } from '../http.js';
import { deliver, MAX_PER_HOUR } from '../mail.js';
import { addHit, clientIp, hitCount } from '../rateLimit.js';
import { cleanAnswers, scoreTrial } from './score.js';

// The short trial matura without an account. A result belongs to whoever holds its secret (the browser it was made in)
// or a link from the mail; only hashes of both are stored. An address alone never opens anything.

/** Raised when the words by the box "Chcę dostawać plan powtórek i informacje o ofercie" change. */
export const CONSENT_VERSION = '2026-12';
/** How long a result and its link live without an account. null: no limit until the lawyer names one (Spec/TASKS.md, 10c.3). */
export const RESULT_DAYS: number | null = null;

const SECRET = /^[\w-]{43}$/;
const RUN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
/** A whole school may sit behind one address: these stop only a flood. */
const SUBMITS_PER_HOUR = 300;
const STEPS_PER_HOUR = 1500;
const TOKEN_WINDOW_MINUTES = 15;
const MAX_TOKEN_FAILURES = 20;
/** Sending again and changing the address, for one result. */
const MAILS_PER_RESULT = 10;
/** A send that has said nothing for so long has died with its function. */
const SENDING_SECONDS = 60;

export const readBody = async (req: Request) => {
  const body: unknown = await req.json().catch(() => null);
  return (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
};
export const isSecret = (v: unknown): v is string => typeof v === 'string' && SECRET.test(v);
const tooMany = () => json({ error: 'too_many_attempts' }, 429);
const notThere = () => json({ error: 'invalid_token' }, 404);

/* ---------- Steps: anonymous counts, with nothing that leads to a result ---------- */

const STEPS = ['started', 'finished', 'email', 'consent'] as const;
export type TrialStep = (typeof STEPS)[number];

const campaignOf = (utm: unknown): string | null => {
  const v = utm && typeof utm === 'object' ? (utm as Record<string, unknown>).utm_campaign : undefined;
  return typeof v === 'string' && v ? v.slice(0, 100) : null;
};

/** `run` is a random number of the browser: one browser counts once in each step, whatever it repeats, under the campaign it first came with. */
const count = async (run: unknown, utm: unknown, steps: readonly TrialStep[]) => {
  if (typeof run !== 'string' || !RUN.test(run)) return;
  const sql = db();
  const [first] = await sql`select campaign from trial_steps where run_id = ${run} limit 1`;
  const campaign = first ? (first.campaign as string | null) : campaignOf(utm);
  for (const step of steps) await sql`insert into trial_steps (run_id, step, campaign) values (${run}, ${step}, ${campaign}) on conflict do nothing`;
};

const step = async (req: Request) => {
  const { run, step: name, utm } = await readBody(req);
  if (typeof run !== 'string' || !RUN.test(run) || (name !== 'started' && name !== 'finished')) return badRequest();
  const ipKey = `trial-step:${clientIp(req)}`;
  if ((await hitCount(ipKey, 60)) >= STEPS_PER_HOUR) return json({ ok: true }, 202);
  await addHit(ipKey);
  // Whoever finished has started, even if that message was lost.
  await count(run, utm, name === 'finished' ? ['started', 'finished'] : ['started']);
  return json({ ok: true }, 202);
};

/* ---------- Results ---------- */

export interface ResultRow {
  id: string;
  email: string | null;
  answers: Record<string, string>;
  lang: string;
  mail: TrialView['mail'];
}

const viewOf = (row: ResultRow): TrialView => ({ email: row.email, mail: row.email ? row.mail : null, result: scoreTrial(cleanAnswers(row.answers)) });
const alive = () => RESULT_DAYS ?? 36500;
const SHOWN = `id, email, answers, lang, case when mail_status = 'sending' and mail_at < now() - interval '${SENDING_SECONDS} seconds' then 'failed' else mail_status end as mail`;

export const rowBySecret = async (secret: string): Promise<ResultRow | undefined> => {
  const [row] = await db().query(`select ${SHOWN} from trial_results where secret_hash = $1 and (user_id is not null or created_at > now() - make_interval(days => $2))`, [tokenHash(secret), alive()]);
  return row as ResultRow | undefined;
};

/** Null when the address has changed meanwhile: a link must not go to the old one. */
export const newLink = async (resultId: string, email: string): Promise<string | null> => {
  const token = randomBytes(32).toString('base64url');
  const made = await db()`insert into trial_links (token_hash, result_id) select ${tokenHash(token)}, id from trial_results where id = ${resultId} and email = ${email} returning result_id`;
  return made.length ? token : null;
};

/**
 * Sends the link after the response, a second time if the first fails, and writes down how it went: the page asks.
 * Over the limit for the address counts as not sent, because nothing went out.
 */
const mailLink = (row: { id: string; email: string; lang: string }) => {
  const run = async () => {
    const limitKey = `mail:${row.email}`;
    if ((await hitCount(limitKey, 60)) >= MAX_PER_HOUR) return false;
    await addHit(limitKey);
    const token = await newLink(row.id, row.email);
    if (!token) return false;
    const send = () => deliver('trialResult', row.email, row.lang, `probna-matura/wynik/${token}`);
    await send().catch(send);
    return true;
  };
  waitUntil(
    run()
      .catch((e: { code?: string }) => {
        console.error('mail_error', e.code ?? 'unknown');
        return false;
      })
      // Of an address that has been changed meanwhile nothing is written: the new one has its own send.
      .then((ok) => db()`update trial_results set mail_status = ${ok ? 'sent' : 'failed'} where id = ${row.id} and email = ${row.email}`)
      .catch(() => console.error('trial_mail_status')),
  );
};

const submit = async (req: Request) => {
  const body = await readBody(req);
  const { secret, run, utm } = body;
  if (!isSecret(secret)) return badRequest();
  // Sent again after a lost answer: the same result, and no second mail.
  const before = await rowBySecret(secret);
  if (before) return json(viewOf(before));

  const user = await requireUser(req);
  const email = user ? null : normalizeEmail(body.email);
  if (!user && !email) return json({ error: 'bad_email' }, 400);
  const ipKey = `trial:ip:${clientIp(req)}`;
  if ((await hitCount(ipKey, 60)) >= SUBMITS_PER_HOUR) return tooMany();
  await addHit(ipKey);

  const sql = db();
  if (RESULT_DAYS !== null) await sql`delete from trial_results where user_id is null and created_at < now() - make_interval(days => ${RESULT_DAYS})`;
  const consent = !user && body.consent === true;
  const answers = cleanAnswers(body.answers);
  const [made] = await sql`
    insert into trial_results (secret_hash, user_id, email, answers, consent_at, consent_version, lang, mail_status, mail_at)
    values (${tokenHash(secret)}, ${user?.id ?? null}, ${email ?? null}, ${JSON.stringify(answers)}::jsonb, case when ${consent}::boolean then now() end, ${consent ? CONSENT_VERSION : null}, ${body.lang === 'en' ? 'en' : 'pl'}, ${email ? 'sending' : null}, now())
    on conflict (secret_hash) do nothing returning id, email, answers, lang, mail_status as mail`;
  // Two requests at the same moment: the other one was first.
  if (!made) {
    const other = await rowBySecret(secret);
    return other ? json(viewOf(other)) : badRequest();
  }
  if (email) mailLink({ ...(made as ResultRow), email });
  await count(run, utm, ['started', 'finished', ...(email ? (['email'] as const) : []), ...(consent ? (['consent'] as const) : [])]);
  return json(viewOf(made as ResultRow));
};

/** By the browser's secret, or by the token of the link in the mail; the link also proves the address. */
const open = async (req: Request) => {
  const { secret, token } = await readBody(req);
  // Not limited: a class behind one IP must not lose its results because one of them tried made-up links.
  if (isSecret(secret)) {
    const own = await rowBySecret(secret);
    return own ? json(viewOf(own)) : notThere();
  }
  if (!isSecret(token)) return badRequest();
  const ipKey = `trial-open:${clientIp(req)}`;
  if ((await hitCount(ipKey, TOKEN_WINDOW_MINUTES)) >= MAX_TOKEN_FAILURES) return tooMany();
  const [row] = (await db()`
    update trial_results r set email_confirmed_at = coalesce(r.email_confirmed_at, now())
    from trial_links l where l.token_hash = ${tokenHash(token)} and r.id = l.result_id and (r.user_id is not null or r.created_at > now() - make_interval(days => ${alive()}))
    returning r.id, r.email, r.answers, r.lang, r.mail_status as mail`) as ResultRow[];
  if (!row) {
    await addHit(ipKey);
    return notThere();
  }
  return json(viewOf(row));
};

/** "Wyślij ponownie", or "Zmień adres" when another address comes along. Only the browser that made the result may ask. */
const mail = async (req: Request) => {
  const { secret, email: typed } = await readBody(req);
  if (!isSecret(secret)) return badRequest();
  const row = await rowBySecret(secret);
  if (!row?.email) return notThere();
  const email = typed === undefined ? row.email : normalizeEmail(typed);
  if (!email) return json({ error: 'bad_email' }, 400);
  // A second click while the first is on its way.
  if (email === row.email && row.mail === 'sending') return json(viewOf(row));
  const key = `trial-mail:${row.id}`;
  if ((await hitCount(key, 60)) >= MAILS_PER_RESULT) return tooMany();
  await addHit(key);
  const sql = db();
  if (email === row.email) await sql`update trial_results set mail_status = 'sending', mail_at = now() where id = ${row.id}`;
  else {
    // The old address may be a stranger's: its link stops working.
    await sql`
      with gone as (delete from trial_links where result_id = ${row.id})
      update trial_results set email = ${email}, email_confirmed_at = null, mail_status = 'sending', mail_at = now() where id = ${row.id}`;
  }
  mailLink({ id: row.id, email, lang: row.lang });
  return json(viewOf({ ...row, email, mail: 'sending' }));
};

export const trialActions: Record<string, (req: Request) => Promise<Response>> = {
  'trial-step': step,
  'trial-submit': submit,
  'trial-open': open,
  'trial-mail': mail,
};
