import React, { useCallback, useEffect, useState } from 'react';
import { Copy } from 'lucide-react';
import { fetchClassCode, inviteByEmail, replaceClassCode } from '../../accountApi';
import { useSettings } from '../../useSettings';
import { shareLink } from '../../userRoute';
import { Button, TextField } from '../ui';

/** The link that brings learners into the class, and a way to mail it to one of them. */
export const ClassInvite: React.FC = () => {
  const { t } = useSettings();
  const [code, setCode] = useState<string>();
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState<string>();
  const [sendError, setSendError] = useState<string>();
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    fetchClassCode().then(
      (c) => {
        setCode(c);
        setFailed(false);
      },
      () => setFailed(true),
    );
  }, []);
  useEffect(load, [load]);

  const url = code ? shareLink(`join/${code}`) : '';

  const copy = () => {
    navigator.clipboard.writeText(url).then(() => setCopied(true)).catch(() => undefined);
  };

  const replace = () => {
    if (!window.confirm(t('teacher.inviteNewConfirm'))) return;
    setCopied(false);
    replaceClassCode().then(setCode, () => setFailed(true));
  };

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setSent(undefined);
    setSendError(undefined);
    inviteByEmail(email).then(
      () => {
        setSent(email);
        setEmail('');
        setBusy(false);
      },
      () => {
        setSendError(t('auth.failed'));
        setBusy(false);
      },
    );
  };

  return (
    <div className="grid gap-6">
      <div className="grid justify-items-start gap-2">
        <div className="flex w-full flex-wrap items-end gap-3">
          <TextField className="min-w-48 flex-1" label={t('teacher.inviteTitle')} readOnly value={url} onFocus={(e) => e.target.select()} />
          <Button disabled={!code} onClick={copy}>
            <Copy className="h-5 w-5" />
            {copied ? t('teacher.inviteCopied') : t('teacher.inviteCopy')}
          </Button>
        </div>
        {code && (
          <button type="button" onClick={replace} className="cursor-pointer text-base leading-6 font-semibold text-primary hover:underline">
            {t('teacher.inviteNew')}
          </button>
        )}
        {failed && (
          <p role="alert" className="flex flex-wrap items-center gap-3 text-sm leading-5 text-error">
            {t('auth.failed')}
            <Button size="sm" variant="secondary" onClick={load}>
              {t('auth.retry')}
            </Button>
          </p>
        )}
      </div>
      <form onSubmit={send} className="flex flex-wrap items-end gap-3">
        <TextField className="min-w-48 flex-1" label={t('teacher.inviteEmail')} type="email" autoComplete="off" required value={email} onChange={(e) => setEmail(e.target.value)} error={sendError} />
        <Button type="submit" variant="secondary" disabled={busy}>
          {t('teacher.inviteSend')}
        </Button>
        {sent && (
          <p role="status" className="basis-full text-sm leading-5 text-success">
            {t('teacher.inviteSent', { email: sent })}
          </p>
        )}
      </form>
    </div>
  );
};
