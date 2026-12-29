import React, { useCallback, useEffect, useState } from 'react';
import { TriangleAlert } from 'lucide-react';
import { fetchTrial, tellStep } from '../../trial/api';
import { changeAttempt, readAttempt, runId, startAttempt, utmOfVisit, withAnswer, type Attempt } from '../../trial/attempt';
import type { PublicTrial } from '../../trial/types';
import { useSettings } from '../../useSettings';
import { Button } from '../ui';
import { Narrow, StateCard, TrialPage } from './TrialShell';
import { TrialRun } from './TrialRun';
import { TrialResume, TrialStart } from './TrialStart';

interface TrialAppProps {
  hash: string;
  /** Undefined while the server has not said yet. */
  signedIn: boolean | undefined;
}

/** #probna-matura: the short trial matura, from the start to the result. No account and no menu. */
const TrialApp: React.FC<TrialAppProps> = ({ signedIn }) => {
  const { t } = useSettings();
  const [attempt, setAttempt] = useState(readAttempt);
  /** The exam is open: after "Zacznij" or "Kontynuuj" in this visit. */
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const before = document.title;
    document.title = t('trial.title');
    return () => {
      document.title = before;
    };
  }, [t]);

  const secret = attempt?.secret;
  const change = useCallback(
    (how: (now: Attempt) => Partial<Attempt>) => {
      if (!secret) return;
      // Another tab has started a new one: this one shows it.
      setAttempt(changeAttempt(secret, how) ?? readAttempt());
    },
    [secret],
  );

  const start = () => {
    setAttempt(startAttempt());
    setOpen(true);
    window.scrollTo(0, 0);
    tellStep(runId(), 'started', utmOfVisit());
  };
  const finish = () => {
    change(() => ({ stage: 'finished' }));
    window.scrollTo(0, 0);
    tellStep(runId(), 'finished', utmOfVisit());
  };

  if (!attempt) {
    return (
      <TrialPage>
        <TrialStart signedIn={signedIn === true} onStart={start} />
      </TrialPage>
    );
  }
  if (attempt.stage !== 'running') {
    return (
      <TrialPage>
        <Narrow>
          <StateCard title={t('trial.title')} />
        </Narrow>
      </TrialPage>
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
          onAnswer={(id, letter) => change((now) => ({ answers: withAnswer(now.answers, id, letter) }))}
          onPart={(part) => change(() => ({ part }))}
          onHeard={() => change(() => ({ heard: true }))}
          onFinish={finish}
        />
      )}
    </Questions>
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
