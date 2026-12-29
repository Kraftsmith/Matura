import React, { useEffect, useId, useRef } from 'react';
import { pluralForm } from '../i18n';
import { useSaveOffer } from '../guest/save-offer-context';
import { justFinished } from '../guest/savePrompt';
import { useSettings } from '../useSettings';
import { Button, buttonClass } from './ui';

/** The offer of an account: what is saved, why it matters, and two ways to answer. It covers nothing and stops nothing. */
const OfferCard: React.FC<{ text: string; onLater: () => void }> = ({ text, onLater }) => {
  const { t } = useSettings();
  return (
    <aside aria-label={t('account.save')} className="grid gap-3 rounded-lg bg-primary-tint px-5 py-4">
      <p className="text-base leading-6 font-semibold text-ink">{text}</p>
      <details>
        <summary className="cursor-pointer text-sm leading-5 font-semibold text-primary">{t('offer.why')}</summary>
        <p className="mt-1 max-w-[72ch] text-sm leading-5 text-ink">{t('offer.because')}</p>
      </details>
      <div className="flex flex-wrap items-center gap-2">
        <a href="#register" className={buttonClass()}>
          {t('account.save')}
        </a>
        <Button variant="ghost" onClick={onLater}>
          {t('offer.later')}
        </Button>
      </div>
    </aside>
  );
};

/** Stands under the result of an exercise. `done` turning true here, not found true on opening the page, is "finished"; `fresh`: this place itself appears only then. */
export const SaveOffer: React.FC<{ done: boolean; fresh?: boolean }> = ({ done, fresh = false }) => {
  const { t } = useSettings();
  const offer = useSaveOffer();
  const id = useId();
  const was = useRef<boolean>(undefined);
  const finished = offer?.finished;

  useEffect(() => {
    if (justFinished(was.current, done, fresh)) finished?.(id);
    was.current = done;
  }, [done, finished, fresh, id]);

  if (!offer || !done || offer.under !== id) return null;
  const { exercises, cards } = offer.work;
  const n = `${exercises} ${t(`plural.exercise${pluralForm(exercises)}`)}`;
  const m = `${cards} ${t(cards === 1 ? 'offer.oneCard' : `plural.card${pluralForm(cards)}`)}`;
  return <OfferCard text={cards > 0 ? t('offer.both', { n, m }) : t('offer.exercises', { n })} onLater={offer.later} />;
};

/** On the dashboard, when the guest has come back on another day. */
export const ReturnOffer: React.FC = () => {
  const { t } = useSettings();
  const offer = useSaveOffer();
  return offer?.onReturn ? <OfferCard text={t('offer.return')} onLater={offer.later} /> : null;
};
