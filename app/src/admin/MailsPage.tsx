import React, { useMemo } from 'react';
import { Card, Chip, type ChipTone } from '../components/ui';
import { AdminState } from './AdminState';
import { AdminTable, type Column } from './AdminTable';
import { fetchAdminMails } from './api';
import { MAIL_FILTERS, mailRowsOf, textOfMail, type MailRow } from './mails';
import { momentText } from './people';
import { useAdminData } from './useAdminData';

const LOOK: Record<MailRow['status'], { tone: ChipTone; sign: string }> = {
  Sent: { tone: 'neutral', sign: '' },
  Delivered: { tone: 'primary', sign: '✓' },
  Clicked: { tone: 'primary', sign: '✓' },
  'Not delivered': { tone: 'warning', sign: '✕' },
};

const Status: React.FC<{ mail: MailRow }> = ({ mail }) => {
  const { tone, sign } = LOOK[mail.status];
  return (
    <Chip tone={tone} className="py-0.5! font-normal!">
      {sign && <span aria-hidden>{sign}</span>}
      {mail.status}
    </Chip>
  );
};
const Reason: React.FC<{ mail: MailRow }> = ({ mail }) => (mail.reason ? <span className="mt-1 block text-sm leading-5 text-ink-2">{mail.reason}</span> : null);

const COLUMNS: Column<MailRow, 'sentAt' | 'name' | 'email' | 'status'>[] = [
  { key: 'sentAt', title: 'Sent', width: 'w-[18%]', show: (m) => momentText(m.sentAt) },
  { key: 'name', title: 'E-mail', width: 'w-[32%]', words: true, show: (m) => <span className="font-semibold">{m.name}</span> },
  { key: 'email', title: 'To', width: 'w-[28%]', words: true, show: (m) => <span className="wrap-anywhere">{m.email}</span> },
  {
    key: 'status',
    title: 'Status',
    width: 'w-[22%]',
    words: true,
    show: (m) => (
      <>
        <Status mail={m} />
        <Reason mail={m} />
      </>
    ),
  },
];

/** Which mail went to whom and whether it arrived. The text is not here on purpose: it can hold a link that signs a person in. */
export const MailsPage: React.FC = () => {
  const { data, failed, retry } = useAdminData(fetchAdminMails);
  const rows = useMemo(() => mailRowsOf(data ?? []), [data]);
  if (!data) return <AdminState failed={failed} onRetry={retry} />;
  if (rows.length === 0) return <Card>No e-mails yet.</Card>;
  return (
    <AdminTable
      label="E-mails"
      searchLabel="Address or e-mail name"
      empty="No such e-mails."
      columns={COLUMNS}
      rows={rows}
      newest="sentAt"
      textOf={textOfMail}
      filters={MAIL_FILTERS}
      card={(m) => (
        <>
          <p className="font-semibold">{m.name}</p>
          <p className="text-sm leading-5 wrap-anywhere text-ink-2">{m.email}</p>
          <p className="mt-2 flex items-center justify-between gap-3 text-sm leading-5">
            {momentText(m.sentAt)}
            <Status mail={m} />
          </p>
          <Reason mail={m} />
        </>
      )}
    />
  );
};
