import type { AdminMail } from './types';

export interface MailRow extends Omit<AdminMail, 'status'> {
  /** As it is read on the page, so the column sorts by what it shows. */
  status: 'Sent' | 'Delivered' | 'Clicked' | 'Not delivered';
}

const STATUS: Record<AdminMail['status'], MailRow['status']> = { sent: 'Sent', delivered: 'Delivered', clicked: 'Clicked', failed: 'Not delivered' };

export const mailRowsOf = (mails: AdminMail[]): MailRow[] => mails.map((m) => ({ ...m, status: STATUS[m.status] }));

export const textOfMail = (m: MailRow) => `${m.name} ${m.email}`;

export const MAIL_FILTERS = [
  { title: 'All', keep: () => true },
  { title: 'Not delivered', keep: (m: MailRow) => m.status === 'Not delivered' },
];
