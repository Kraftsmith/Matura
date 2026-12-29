import React from 'react';
import { Clock, Headphones } from 'lucide-react';
import type { TrialPart } from '../../trial/types';
import { useSettings } from '../../useSettings';
import { Button } from '../ui';
import { Narrow, PAGE_TITLE, StateCard } from './TrialShell';

/** The owner's own estimate, 2026-12-29. */
const MINUTES: [TrialPart, number][] = [['listening', 4], ['reading', 5], ['language', 3]];

export const TrialStart: React.FC<{ signedIn: boolean | undefined; onStart: () => void }> = ({ signedIn, onStart }) => {
  const { t } = useSettings();
  return (
    <Narrow>
      <h1 className={PAGE_TITLE}>{t('trial.title')}</h1>
      <p className="mt-1 text-ink-2">{t('trial.about')}</p>
      <section className="card mt-6 p-6 sm:p-8">
        <ul className="divide-y divide-line-soft">
          {MINUTES.map(([part, n]) => (
            <li key={part} className="flex items-baseline justify-between gap-3 py-3.5">
              <span>
                <span className="block font-semibold">{t(`trial.${part}`)}</span>
                <span className="text-sm leading-5 text-ink-2">{t('trial.questions5')}</span>
              </span>
              <span className="whitespace-nowrap">{t('trial.minutes', { n })}</span>
            </li>
          ))}
        </ul>
        <div className="mt-2 mb-6 grid gap-3 border-t border-ink pt-5">
          <p className="flex gap-3">
            <Headphones aria-hidden className="h-6 w-6 shrink-0 text-ink-2" />
            {t('trial.headphones')}
          </p>
          <p className="flex gap-3">
            <Clock aria-hidden className="h-6 w-6 shrink-0 text-ink-2" />
            {t('trial.noLimit')}
          </p>
        </div>
        <Button full onClick={onStart}>
          {t('trial.start')}
        </Button>
        {signedIn === false && <p className="mt-3 text-center text-ink-2">{t('trial.resultByEmail')}</p>}
      </section>
    </Narrow>
  );
};

export const TrialResume: React.FC<{ answered: number; onContinue: () => void; onAgain: () => void }> = ({ answered, onContinue, onAgain }) => {
  const { t } = useSettings();
  return (
    <Narrow>
      <StateCard title={t('trial.begun')} text={t('trial.begunLeft', { n: answered, left: 15 - answered })}>
        <Button onClick={onContinue}>{t('trial.continue')}</Button>
        <Button variant="secondary" onClick={onAgain}>
          {t('trial.again')}
        </Button>
      </StateCard>
    </Narrow>
  );
};
