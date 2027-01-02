import type { AdminMail } from '../../src/admin/types.js';
import { db } from './http.js';
import type { MailKind } from './mail.js';

/**
 * Which mail went to whom and whether it arrived, for the admin panel (Claude Doc "Панель администратора", AD-44.0…AD-50.0).
 * Never the text, the subject (it can hold a name) or a link: they can sign a person in.
 */

/** In the privacy policy too (site/src/pages/polityka-prywatnosci.astro). */
export const MAIL_LOG_DAYS = 90;

/** What the panel calls each mail, whatever language it went out in. */
const NAMES: Record<MailKind, string> = {
  verify: 'Confirm your e-mail',
  exists: 'Account already exists',
  reset: 'Password change',
  setPassword: 'Set your password',
  newEmail: 'Confirm your new e-mail',
  emailChanging: 'E-mail address is changing',
  passwordChanged: 'Password changed',
  accountDeleted: 'Account deleted',
  invite: 'Class invitation',
  leadConfirm: 'Confirm your subscription',
  contactCopy: 'Contact form message',
  teacherMessage: 'Message from your teacher',
  homeworkDone: 'Homework done',
  digest: 'Your daily summary',
  trialResult: 'Your trial exam result',
  aiReport: 'AI marks reported',
};

const REASONS = {
  no_mailbox: 'Mailbox does not exist',
  mailbox_full: 'Mailbox is full',
  too_large: 'The e-mail is too large',
  content: 'Refused because of its content',
  /** Resend does not write to an address that bounced or complained before. */
  /** Resend took the mail and then could not send it. Final, unlike `not_sent`, which is only what our request saw. */
  failed: 'Could not be sent',
  blocked: 'Address blocked after earlier problems',
  /** Turned down for good, for a reason that is none of the above. */
  rejected: 'Refused by the mail server',
  unknown: 'Reason unknown',
  /** Our request to Resend failed: what happened to the mail is not known for sure. */
  not_sent: 'Could not be sent',
};
export type MailReason = keyof typeof REASONS;

/** The log must never stop a mail. */
const quietly = async <T>(work: () => Promise<T>): Promise<T | undefined> => {
  try {
    return await work();
  } catch (e) {
    console.error('mail_log_error', (e as { code?: string }).code ?? 'unknown');
    return undefined;
  }
};

export const dropOldMails = async (): Promise<void> => {
  await quietly(() => db()`delete from mail_log where sent_at < now() - make_interval(days => ${MAIL_LOG_DAYS})`);
};

/**
 * A row for a mail that is about to go out; gives back its id. "Account deleted" has none: the address would stay
 * with us after the person asked to be forgotten.
 */
export const logMail = (kind: MailKind, to: string, userId?: string): Promise<string | undefined> =>
  quietly(async () => {
    if (kind === 'accountDeleted') return undefined;
    await dropOldMails();
    const [row] = await db()`insert into mail_log (kind, email, user_id) values (${kind}, ${to.toLowerCase()}, ${userId ?? null}) returning id`;
    return row.id as string;
  });

/**
 * What Resend tells later (./mailEvents.ts) comes more than once and in any order, so a row only moves forward:
 * sent, delivered, failed, clicked. A mail whose request broke off may still have gone out, so that one can turn out delivered.
 */
export const markDelivered = async (id: string): Promise<void> => {
  await db()`update mail_log set status = 'delivered', reason = null where id = ${id} and (status = 'sent' or reason = 'not_sent')`;
};

/** What was turned down after it had been taken in counts as not delivered. The first reason Resend gives stays. */
export const markBounced = async (id: string, reason: MailReason): Promise<void> => {
  await db()`update mail_log set status = 'failed', reason = ${reason} where id = ${id} and (status in ('sent', 'delivered') or reason = 'not_sent')`;
};

/** The link was opened, so the mail has arrived, whatever came before. */
export const markClicked = async (id: string): Promise<void> => {
  await db()`update mail_log set status = 'clicked', reason = null where id = ${id}`;
};

/** Our own request failed. Not over what Resend has said by then. */
export const markFailed = async (id: string, reason: MailReason): Promise<void> => {
  await quietly(() => db()`update mail_log set status = 'failed', reason = ${reason} where id = ${id} and status = 'sent'`);
};

/** After the account is gone: a mail on its way at that moment may have written its row since the others were deleted. */
export const forgetAddress = async (email: string): Promise<void> => {
  await quietly(() => db()`delete from mail_log where user_id is null and email = ${email.toLowerCase()}`);
};

export const adminMails = async (): Promise<AdminMail[]> => {
  const rows = await db()`
    select id, kind, email, sent_at, status, reason from mail_log
    where sent_at >= now() - make_interval(days => ${MAIL_LOG_DAYS}) order by sent_at desc, id`;
  return rows.map((r) => ({
    id: r.id as string,
    name: NAMES[r.kind as MailKind] ?? (r.kind as string),
    email: r.email as string,
    sentAt: new Date(r.sent_at as string).toISOString(),
    status: r.status as AdminMail['status'],
    ...(r.reason ? { reason: REASONS[r.reason as MailReason] ?? (r.reason as string) } : {}),
  }));
};
