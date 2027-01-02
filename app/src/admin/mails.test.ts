import { describe, expect, it } from 'vitest';
import { MAIL_FILTERS, mailRowsOf, textOfMail } from './mails';
import { searchRows, sortRows } from './table';
import type { AdminMail } from './types';

const mail = (id: string, m: Partial<AdminMail> = {}): AdminMail => ({ id, name: 'Confirm your e-mail', email: `${id}@x.pl`, sentAt: '2027-02-10T10:00:00.000Z', status: 'sent', ...m });
const rows = mailRowsOf([
  mail('ola', { status: 'clicked' }),
  mail('jan', { status: 'failed', reason: 'Mailbox is full', sentAt: '2027-02-11T10:00:00.000Z' }),
  mail('ewa', { name: 'Class invitation', status: 'failed' }),
  mail('iza', { status: 'delivered' }),
]);
const ids = (list: { id: string }[]) => list.map((r) => r.id).join(' ');

describe('the table of e-mails', () => {
  it('calls the statuses as the spec does', () => {
    expect(mailRowsOf([mail('a'), mail('b', { status: 'delivered' }), mail('c', { status: 'clicked' }), mail('d', { status: 'failed' })]).map((r) => r.status)).toEqual(['Sent', 'Delivered', 'Clicked', 'Not delivered']);
  });
  it('is searched by the address and by the name', () => {
    expect([ids(searchRows(rows, 'OLA@', textOfMail)), ids(searchRows(rows, 'invit', textOfMail)), ids(searchRows(rows, 'mailbox', textOfMail))]).toEqual(['ola', 'ewa', '']);
  });
  it('can show only what did not arrive, together with the search', () => {
    const bad = rows.filter(MAIL_FILTERS[1].keep);
    expect(ids(bad)).toBe('jan ewa');
    expect(ids(searchRows(bad, 'confirm', textOfMail))).toBe('jan');
    expect(rows.filter(MAIL_FILTERS[0].keep)).toHaveLength(4);
  });
  it('sorts by the status it shows, the newest first among equal ones', () => {
    expect(ids(sortRows(rows, { key: 'status', up: true }, 'sentAt'))).toBe('ola iza jan ewa');
  });
});
