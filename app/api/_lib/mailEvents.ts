import { createHmac, timingSafeEqual } from 'node:crypto';
import { json, notFound } from './http.js';
import { MAIL_TAG } from './mail.js';
import { markBounced, markDelivered, type MailReason } from './mailLog.js';
import { isUuid } from './schedule.js';

/**
 * What became of a mail, told by Resend. Anybody can call this address, so only a signed message counts: the scheme is
 * Svix's (https://docs.svix.com/receiving/verifying-payloads/how-manual), HMAC-SHA256 over "id.timestamp.body".
 */

/** An old message, signature and all, must not be played again. */
const TOLERANCE_SECONDS = 5 * 60;

export const signed = (headers: Headers, body: string, secret: string, now = Date.now()): boolean => {
  const [id, timestamp, signatures] = ['svix-id', 'svix-timestamp', 'svix-signature'].map((h) => headers.get(h));
  if (!id || !timestamp || !signatures || !(Math.abs(now / 1000 - Number(timestamp)) <= TOLERANCE_SECONDS)) return false;
  const key = Buffer.from(secret.replace(/^whsec_/, ''), 'base64');
  if (!key.length) return false;
  const expected = createHmac('sha256', key).update(`${id}.${timestamp}.${body}`).digest();
  // Several while the secret is being changed: "v1,<one> v1,<another>".
  return signatures.split(' ').some((s) => {
    const [version, value] = s.split(',');
    const given = Buffer.from(value ?? '', 'base64');
    return version === 'v1' && given.length === expected.length && timingSafeEqual(given, expected);
  });
};

interface Event {
  type?: unknown;
  data?: { tags?: Record<string, unknown>; bounce?: { type?: unknown; subType?: unknown; message?: unknown; diagnosticCode?: unknown } };
}

const SUBTYPES: Record<string, MailReason> = {
  MailboxFull: 'mailbox_full',
  MessageTooLarge: 'too_large',
  ContentRejected: 'content',
  AttachmentRejected: 'content',
  Suppressed: 'blocked',
  OnAccountSuppressionList: 'blocked',
};

/** Resend has no type for a missing mailbox: it is a general permanent bounce with the server's own code 5.1.1 (or its words). */
const NO_MAILBOX = /(?<![\d.])5\.1\.(?:1|10)(?![\d.])|(?<!sender )(?:user|mailbox|recipient|account|address)(?:[^.:]|\.(?=\S)){0,60}(?:unknown|not exist|not found)|(?:unknown|no such) (?:user|mailbox|recipient)/i;
const FULL = /(?<![\d.])[45]\.2\.2(?![\d.])|(?:mailbox|inbox|quota)(?:[^.]|\.(?=\S)){0,60}(?:full|exceeded)|over ?quota/i;

export const reasonOf = ({ type, subType, message, diagnosticCode }: NonNullable<NonNullable<Event['data']>['bounce']>): MailReason => {
  const known = typeof subType === 'string' && Object.hasOwn(SUBTYPES, subType) ? SUBTYPES[subType] : undefined;
  if (known) return known;
  const words = [diagnosticCode, message].flat().filter((w) => typeof w === 'string').join('. ');
  if (FULL.test(words)) return 'mailbox_full';
  if (NO_MAILBOX.test(words)) return 'no_mailbox';
  return type === 'Permanent' ? 'rejected' : 'unknown';
};

export const mailEvent = async (req: Request): Promise<Response> => {
  const secret = process.env.RESEND_WEBHOOK_SECRET;
  const body = await req.text();
  if (!secret || !signed(req.headers, body, secret)) return notFound();
  let event: Event | null = null;
  try {
    event = JSON.parse(body) as Event | null;
  } catch {
    // Signed and still no JSON: nothing to do with it, and asking for it again would not help.
  }
  const id = event?.data?.tags?.[MAIL_TAG];
  // A mail from before the log, or a row that is gone: Resend must not repeat it, so the answer is a yes as well.
  if (isUuid(id)) {
    if (event?.type === 'email.delivered') await markDelivered(id);
    if (event?.type === 'email.bounced') await markBounced(id, reasonOf(event.data?.bounce ?? {}));
    if (event?.type === 'email.suppressed') await markBounced(id, 'blocked');
    if (event?.type === 'email.failed') await markBounced(id, 'failed');
  }
  return json({ ok: true });
};
