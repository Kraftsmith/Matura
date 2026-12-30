import React, { useCallback, useEffect, useState } from 'react';
import { dayMonth } from '../../exam/facts';
import { isGuest } from '../../guest/guestUser';
import { ApiError } from '../../accountApi';
import { readAttempt } from '../../trial/attempt';
import { loadLast, type LastTrial } from '../../trial/last';
import { NEW_TRIAL, ownResultLink } from '../../trial/words';
import { useSettings } from '../../useSettings';
import { useUser } from '../../useUser';
import { Button, Chip } from '../ui';
import { ExamCard } from './ExamCard';
import { cardLink } from './cardLink';
import { ScoreBar } from './ExamShell';

const TRIAL = '#probna-matura';

/** The short trial matura on the learner's Egzamin page: start, go on, or the latest result. */
export const TrialItem: React.FC = () => {
  const { t, uiLang } = useSettings();
  const { user, markSignedOut } = useUser();
  const guest = isGuest(user);
  /** Undefined until the server has answered. */
  const [last, setLast] = useState<LastTrial | null>();
  const [failed, setFailed] = useState(false);
  const [attempt] = useState(readAttempt);
  const load = useCallback(() => {
    loadLast(guest).then(
      (next) => {
        setLast(next);
        setFailed(false);
      },
      (e: unknown) => {
        setFailed(true);
        if (e instanceof ApiError && e.status === 401) markSignedOut();
      },
    );
  }, [guest, markSignedOut]);
  useEffect(load, [load]);

  const card = { title: t('trial.title'), note: t('exam.trial.size') };
  const free = user.fullAccess === true ? undefined : <Chip tone="primary">{t('exam.free')}</Chip>;

  if (attempt && attempt.stage !== 'handedIn') {
    const answered = Object.keys(attempt.answers).length;
    return (
      <ExamCard {...card} chip={<Chip>{t('exam.running')}</Chip>} actions={
          <>
            <a href={TRIAL} className={cardLink('primary')}>
              {t('trial.continue')}
            </a>
            {/* The result from before this try: the account keeps it. */}
            {last?.id && (
              <a href={ownResultLink(last.id)} className={cardLink('ghost')}>
                {t('exam.seeResult')}
              </a>
            )}
          </>
        }
      >
        <p className="text-base leading-6">{attempt.stage === 'finished' ? t('trial.ready') : t('trial.begunLeft', { n: answered, left: 15 - answered })}</p>
      </ExamCard>
    );
  }
  if (last)
    return (
      <ExamCard
        {...card}
        chip={free}
        actions={
          <>
            <a href={last.id ? ownResultLink(last.id) : TRIAL} className={cardLink('secondary')}>
              {t('exam.seeResult')}
            </a>
            <a href={NEW_TRIAL} className={cardLink('ghost')}>
              {t('exam.repeat')}
            </a>
          </>
        }
      >
        <div className="grid gap-2">
          <p>
            <b className="text-4xl leading-10 font-semibold tabular-nums">{last.points}</b> <span className="text-ink-2">{t('exam.trial.ofAnswers', { n: last.max })}</span>
          </p>
          <ScoreBar value={last.points} max={last.max} />
          <p className="text-sm leading-5 text-ink-2">{dayMonth(last.at, uiLang)}</p>
        </div>
        <ul className="grid gap-1 text-base leading-6">
          {last.parts.map(({ part, points, max }) => (
            <li key={part} className="flex justify-between gap-3">
              {t(`trial.${part}`)}
              <b className="font-semibold whitespace-nowrap tabular-nums">{t('trial.points', { n: points, max })}</b>
            </li>
          ))}
        </ul>
      </ExamCard>
    );
  // A result may be there: the start alone would look as if it were lost.
  if (failed)
    return (
      <ExamCard {...card} chip={free} actions={<Button variant="secondary" size="sm" className="min-h-11" onClick={load}>{t('auth.retry')}</Button>}>
        <p role="alert" className="text-base leading-6">{t('trial.serverDown')}</p>
      </ExamCard>
    );
  return (
    <ExamCard {...card} chip={free} actions={last === null && <a href={NEW_TRIAL} className={cardLink('secondary')}>{t('exam.start')}</a>}>
      <p className="text-base leading-6">{t('exam.freeText')}</p>
    </ExamCard>
  );
};
