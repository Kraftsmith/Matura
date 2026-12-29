import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Check, TriangleAlert } from 'lucide-react';
import { ApiError } from '../../accountApi';
import type { I18nKey } from '../../i18n';
import { failureOf, submitTrial, type Failure } from '../../trial/api';
import { runId, utmOfVisit, type Attempt } from '../../trial/attempt';
import type { TrialView } from '../../trial/types';
import { emailProblem } from '../../trial/words';
import { useSettings } from '../../useSettings';
import { Button } from '../ui';
import { EmailField } from './EmailField';
import { Narrow, PAGE_TITLE, StateCard } from './TrialShell';

/** Not lost: what the learner did waits here, and the page tries again by itself when the connection is back. */
export const NoResultYet: React.FC<{ why: Failure; busy: boolean; onRetry: () => void; link?: boolean }> = ({ why, busy, onRetry, link }) => {
  const { t } = useSettings();
  useEffect(() => {
    window.addEventListener('online', onRetry);
    return () => window.removeEventListener('online', onRetry);
  }, [onRetry]);
  return (
    <Narrow>
      <div role="alert">
        <StateCard icon={<TriangleAlert aria-hidden className="h-6 w-6 shrink-0 text-warning" />} title={t(why === 'offline' ? 'trial.offline' : 'trial.serverDown')} text={t(link ? 'trial.linkLater' : why === 'offline' ? 'trial.offlineText' : 'trial.serverDownText')}>
          <Button variant="secondary" disabled={busy} onClick={onRetry}>
            {t('trial.retry')}
          </Button>
        </StateCard>
      </div>
    </Narrow>
  );
};

interface EndProps {
  attempt: Attempt;
  /** Undefined while the server has not said yet. */
  signedIn: boolean | undefined;
  /** The exam has ended in this visit: the form at once. Otherwise the learner has come back to it. */
  fresh: boolean;
  onHandedIn: (view: TrialView) => void;
}

/** Between the last question and the result: the address, or nothing at all for a signed-in learner. */
export const TrialEnd: React.FC<EndProps> = ({ attempt, signedIn, fresh, onHandedIn }) => {
  const { t, uiLang } = useSettings();
  const [form, setForm] = useState(fresh);
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [problem, setProblem] = useState<I18nKey>();
  const [failure, setFailure] = useState<Failure>();
  const [busy, setBusy] = useState(false);
  /** The session was over after all: the address is needed. */
  const [askAnyway, setAskAnyway] = useState(false);
  const field = useRef<HTMLInputElement>(null);
  const sending = useRef(false);
  const guest = signedIn === false || askAnyway;

  const send = useCallback(() => {
    if (sending.current) return;
    sending.current = true;
    setBusy(true);
    submitTrial({ secret: attempt.secret, answers: attempt.answers, run: runId(), utm: utmOfVisit(), lang: uiLang, ...(guest ? { email: email.trim(), consent } : {}) })
      .then(onHandedIn, (e: unknown) => {
        if (e instanceof ApiError && e.code === 'bad_email') {
          setFailure(undefined);
          setForm(true);
          if (guest) setProblem('trial.email.bad');
          else setAskAnyway(true);
        } else setFailure(failureOf(e));
      })
      .finally(() => {
        sending.current = false;
        setBusy(false);
      });
  }, [attempt, uiLang, guest, email, consent, onHandedIn]);

  // Signed in: the result opens by itself.
  const asked = useRef(false);
  useEffect(() => {
    if (signedIn !== true || askAnyway || asked.current) return;
    asked.current = true;
    // oxlint-disable-next-line react/set-state-in-effect
    send();
  }, [signedIn, askAnyway, send]);

  if (failure) return <NoResultYet why={failure} busy={busy} onRetry={send} />;
  if (!guest) {
    return (
      <Narrow>
        <p role="status">{t('auth.loading')}</p>
      </Narrow>
    );
  }
  if (!form) {
    return (
      <Narrow>
        <StateCard title={t('trial.ready')} text={t('trial.readyText')}>
          <Button onClick={() => setForm(true)}>{t('trial.show')}</Button>
        </StateCard>
      </Narrow>
    );
  }
  return (
    <Narrow>
      <form
        noValidate
        className="card p-6 sm:p-10"
        onSubmit={(e) => {
          e.preventDefault();
          const wrong = emailProblem(email);
          setProblem(wrong);
          if (wrong) field.current?.focus();
          else send();
        }}
      >
        <p className="mb-4 flex items-center gap-2 font-semibold text-primary">
          <Check aria-hidden className="h-6 w-6" />
          {t('trial.over')}
        </p>
        <h1 className={PAGE_TITLE}>{t('trial.ready')}</h1>
        <p className="mt-2 mb-7 text-lg leading-7">{t('trial.emailWhy')}</p>
        <EmailField
          inputRef={field}
          value={email}
          problem={problem}
          onChange={(v) => {
            setEmail(v);
            setProblem(undefined);
          }}
        />
        <label className="mt-5 mb-6 flex cursor-pointer gap-3">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="h-6 w-6 shrink-0 accent-primary" />
          {t('trial.consent')}
        </label>
        <Button type="submit" full disabled={busy}>
          {t('trial.show')}
        </Button>
        <p className="mt-4 text-sm leading-5 text-ink-2">
          {t('trial.privacy')}{' '}
          <a href="/polityka-prywatnosci" target="_blank" rel="noopener" className="text-primary underline">
            {t('trial.privacyLink')}
          </a>
          .
        </p>
      </form>
    </Narrow>
  );
};
