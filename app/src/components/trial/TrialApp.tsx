import React, { useCallback, useEffect, useRef, useState } from 'react';
import { TriangleAlert } from 'lucide-react';
import { ApiError } from '../../accountApi';
import { failureOf, fetchTrial, openTrial, tellStep, type Failure } from '../../trial/api';
import { changeAttempt, dropAttempt, readAttempt, runId, startAttempt, utmOfVisit, withAnswer, type Attempt } from '../../trial/attempt';
import { takeLink } from '../../trial/link';
import type { PublicTrial, TrialView } from '../../trial/types';
import { isNewTrial, NEW_TRIAL, ownResult, resultLink } from '../../trial/words';
import { useSettings } from '../../useSettings';
import { Button } from '../ui';
import { NoResultYet, TrialEnd } from './TrialEnd';
import { TrialResultPage } from './TrialResult';
import { Narrow, StateCard, ToExams, TrialHeader, TrialPage } from './TrialShell';
import { TrialRun } from './TrialRun';
import { TrialResume, TrialStart } from './TrialStart';

interface TrialAppProps {
  hash: string;
  /** Undefined while the server has not said yet. */
  signedIn: boolean | undefined;
  fullAccess: boolean;
  /** Before a section of the service opens: it needs no account. */
  /** `byEmail`: the result was handed in without an account. */
  onLeave: (byEmail: boolean) => void;
  /** The server no longer knows the session. */
  onSignedOut: () => void;
}

/** #probna-matura: the short trial matura, from the start to the result, and the page the link of the mail opens. */
const TrialApp: React.FC<TrialAppProps> = ({ hash, ...props }) => {
  const { t } = useSettings();
  useEffect(() => {
    const before = document.title;
    document.title = t('trial.title');
    return () => {
      document.title = before;
    };
  }, [t]);
  const link = resultLink(hash);
  const own = ownResult(hash);
  if (own) return <AccountResult key={own} {...props} id={own} />;
  return link ? <LinkedResult {...props} given={link.token} /> : <OwnTrial {...props} anew={isNewTrial(hash)} />;
};

type PageProps = Omit<TrialAppProps, 'hash'>;

/** No account and no menu. */
const OwnTrial: React.FC<PageProps & { anew: boolean }> = ({ signedIn, fullAccess, onLeave, anew }) => {
  const [attempt, setAttempt] = useState(() => {
    const known = readAttempt();
    return anew && known?.stage === 'handedIn' ? undefined : known;
  });
  /** The exam is open: after "Zacznij" or "Kontynuuj" in this visit. */
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<TrialView>();

  const secret = attempt?.secret;
  const change = useCallback(
    (how: (now: Attempt) => Partial<Attempt>) => {
      if (!secret) return;
      // Another tab has started a new one: this one shows it.
      setAttempt(changeAttempt(secret, how) ?? readAttempt());
    },
    [secret],
  );

  // An exam that has begun, now or before: a reload must open it, and later its result.
  const begun = anew && attempt !== undefined;
  useEffect(() => {
    if (begun) window.history.replaceState(window.history.state, '', '#probna-matura');
  }, [begun]);

  const start = () => {
    setView(undefined);
    setAttempt(startAttempt());
    setOpen(true);
    window.scrollTo(0, 0);
    tellStep(runId(), 'started', utmOfVisit());
  };
  /** "Rozwiąż jeszcze raz": the start again, not the first question at once. */
  const restart = () => {
    dropAttempt();
    setView(undefined);
    setAttempt(undefined);
    window.scrollTo(0, 0);
  };
  const finish = () => {
    change(() => ({ stage: 'finished' }));
    window.scrollTo(0, 0);
    tellStep(runId(), 'finished', utmOfVisit());
  };

  if (!attempt) {
    return (
      <TrialPage header={signedIn && <TrialHeader><ToExams /></TrialHeader>}>
        <TrialStart signedIn={signedIn} onStart={start} />
      </TrialPage>
    );
  }
  if (attempt.stage === 'finished') {
    return (
      <TrialPage>
        <TrialEnd
          key={attempt.secret}
          attempt={attempt}
          signedIn={signedIn}
          fresh={open}
          onHandedIn={(result) => {
            setView(result);
            change(() => ({ stage: 'handedIn' }));
            window.scrollTo(0, 0);
          }}
        />
      </TrialPage>
    );
  }
  if (attempt.stage === 'handedIn') {
    return (
      <Opened
        key={attempt.secret}
        by={attempt.secret}
        view={view}
        onView={setView}
        onGone={() => {
          dropAttempt();
          setAttempt(undefined);
        }}
      >
        {(result) => <TrialResultPage view={result} secret={attempt.secret} signedIn={signedIn} fullAccess={fullAccess} onView={setView} onLeave={onLeave} onAgain={restart} />}
      </Opened>
    );
  }
  if (!open) {
    return (
      <TrialPage>
        <TrialResume answered={Object.keys(attempt.answers).length} onContinue={() => setOpen(true)} onAgain={start} />
      </TrialPage>
    );
  }
  return (
    <Questions>
      {(trial) => (
        <TrialRun
          // A new attempt has its own recording.
          key={attempt.secret}
          trial={trial}
          attempt={attempt}
          // Another tab may show another part: this one stays where it is.
          onAnswer={(id, letter) => change((now) => ({ answers: withAnswer(now.answers, id, letter), part: attempt.part }))}
          onPart={(part) => change(() => ({ part }))}
          onHeard={() => change(() => ({ heard: true, part: attempt.part }))}
          onFinish={finish}
        />
      )}
    </Questions>
  );
};

/** A result of the signed-in learner, from the card on the Egzamin page. */
const AccountResult: React.FC<PageProps & { id: string }> = ({ id, signedIn, fullAccess, onLeave, onSignedOut }) => {
  const [view, setView] = useState<TrialView>();
  const { t } = useSettings();
  const [gone, setGone] = useState(false);
  // Signed out, or not theirs: the Egzamin page asks to sign in or shows what there is.
  const away = gone || signedIn === false;
  useEffect(() => {
    if (away) window.location.replace('#egzamin');
  }, [away]);
  if (away) return null;
  // Asked too early, the server would refuse somebody who is not signed in.
  if (signedIn === undefined) {
    return (
      <TrialPage>
        <Narrow>
          <p role="status">{t('auth.loading')}</p>
        </Narrow>
      </TrialPage>
    );
  }
  return (
    <Opened
      by={id}
      kind="id"
      view={view}
      onView={setView}
      onGone={(status) => {
        if (status === 401) onSignedOut();
        setGone(true);
      }}
    >
      {(result) => (
        <TrialResultPage
          view={result}
          signedIn
          fullAccess={fullAccess}
          onView={setView}
          onLeave={onLeave}
          onAgain={() => {
            window.location.hash = NEW_TRIAL;
            window.scrollTo(0, 0);
          }}
        />
      )}
    </Opened>
  );
};

/** The page behind the link of the mail, on any device. It shows the result and changes nothing about it. */
const LinkedResult: React.FC<PageProps & { given?: string }> = ({ given, signedIn, fullAccess, onLeave }) => {
  const { t } = useSettings();
  const [kept, setKept] = useState(() => takeLink(given));
  const [view, setView] = useState<TrialView>();
  const [gone, setGone] = useState(false);
  const token = given ?? kept;
  // Another link may be opened in the same tab.
  useEffect(() => {
    if (!given) return;
    // oxlint-disable-next-line react/set-state-in-effect
    setKept(takeLink(given));
    setView(undefined);
    setGone(false);
  }, [given]);
  const toTrial = () => {
    window.location.hash = 'probna-matura';
    window.scrollTo(0, 0);
  };
  const again = () => {
    // A result of this browser's own would open instead of the start. An exam in progress stays.
    if (readAttempt()?.stage === 'handedIn') dropAttempt();
    toTrial();
  };
  if (!token || gone) {
    return (
      <TrialPage>
        <Narrow>
          <StateCard title={t('trial.linkDead')} text={t('trial.linkDeadText')}>
            {/* A result of this browser's own, if there is one, opens: it may have no other link. */}
            <Button onClick={toTrial}>{t('trial.linkDeadButton')}</Button>
          </StateCard>
        </Narrow>
      </TrialPage>
    );
  }
  return (
    <Opened key={token} by={token} kind="token" view={view} onView={setView} onGone={() => setGone(true)}>
      {(result) => <TrialResultPage view={result} signedIn={signedIn} fullAccess={fullAccess} onView={setView} onLeave={onLeave} onAgain={again} />}
    </Opened>
  );
};

interface OpenedProps {
  /** The secret of this browser's attempt, the token of the mail or the number of the account's result. */
  by: string;
  kind?: 'secret' | 'token' | 'id';
  view: TrialView | undefined;
  onView: (view: TrialView) => void;
  /** 404, or 401 for a result of the account. */
  onGone: (status: number) => void;
  children: (view: TrialView) => React.ReactNode;
}

/** A result that is on the server already. */
const Opened: React.FC<OpenedProps> = ({ by, kind = 'secret', view, onView, onGone, children }) => {
  const { t } = useSettings();
  const [failure, setFailure] = useState<Failure>();
  const [busy, setBusy] = useState(false);
  const missing = !view;
  const tell = useRef({ onView, onGone });
  useEffect(() => {
    tell.current = { onView, onGone };
  });
  // Another link opened in this tab: the answer about the first one no longer matters.
  const here = useRef(true);
  useEffect(() => {
    here.current = true;
    return () => {
      here.current = false;
    };
  }, []);
  const load = useCallback(() => {
    setBusy(true);
    openTrial(kind === 'token' ? { token: by } : kind === 'id' ? { id: by } : { secret: by })
      .then(
        (v) => {
          if (!here.current) return;
          setFailure(undefined);
          tell.current.onView(v);
        },
        (e: unknown) => {
          if (!here.current) return;
          if (e instanceof ApiError && (e.status === 404 || (kind === 'id' && e.status === 401))) tell.current.onGone(e.status);
          else setFailure(failureOf(e));
        },
      )
      .finally(() => setBusy(false));
  }, [by, kind]);
  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect
    if (missing) load();
  }, [missing, load]);
  if (view) return children(view);
  return (
    <TrialPage>
      {failure ? (
        <NoResultYet why={failure} busy={busy} onRetry={load} link={kind !== 'secret'} />
      ) : (
        <Narrow>
          <p role="status">{t('auth.loading')}</p>
        </Narrow>
      )}
    </TrialPage>
  );
};

/** Loads the questions once per visit. */
const Questions: React.FC<{ children: (trial: PublicTrial) => React.ReactNode }> = ({ children }) => {
  const { t } = useSettings();
  const [trial, setTrial] = useState<PublicTrial>();
  const [failed, setFailed] = useState(false);
  const load = useCallback(() => {
    // oxlint-disable-next-line react/set-state-in-effect
    setFailed(false);
    fetchTrial().then(setTrial, () => setFailed(true));
  }, []);
  useEffect(load, [load]);
  useEffect(() => {
    if (!failed) return;
    window.addEventListener('online', load);
    return () => window.removeEventListener('online', load);
  }, [failed, load]);

  if (trial) return children(trial);
  return (
    <TrialPage>
      <Narrow>
        {failed ? (
          <StateCard icon={<TriangleAlert aria-hidden className="h-6 w-6 shrink-0 text-warning" />} title={t('trial.title')} text={t('trial.loadFailed')}>
            <Button variant="secondary" onClick={load}>
              {t('trial.retry')}
            </Button>
          </StateCard>
        ) : (
          <p role="status">{t('auth.loading')}</p>
        )}
      </Narrow>
    </TrialPage>
  );
};

export default TrialApp;
