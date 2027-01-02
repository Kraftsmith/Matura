import React, { useEffect } from 'react';
import type { MaturaModule } from '../types';
import { SEASON_END, formatPrice, freeAccountModules, planById } from '../data/access';
import { allModules } from '../data/modulesData';
import { isGuest } from '../guest/guestUser';
import { hasGuestWork } from '../guest/guestWork';
import { pluralForm, type I18nKey } from '../i18n';
import { moduleContents } from '../moduleContents';
import { emptyProgressState } from '../progress-context';
import { defaultSectionOf, toHash } from '../routing';
import { usePaywallHit } from '../paywallHit';
import { useProgress } from '../useProgress';
import { useSettings } from '../useSettings';
import { useUser } from '../useUser';
import { Card, buttonClass } from './ui';

const seasonEndEn = new Date(2027, SEASON_END.month - 1, SEASON_END.day).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });

/** A module that takes a subscription, for whoever has none: what is in it and what it costs. No task opens from here. */
export const ClosedModule: React.FC<{ module: MaturaModule }> = ({ module }) => {
  const { t, uiLang } = useSettings();
  const { user } = useUser();
  const { state } = useProgress();
  usePaywallHit(module.id);
  // Opened from the middle of a list, the page would keep the scroll of the list.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [module.id]);
  const { units, rows } = moduleContents(module);
  const plan = planById(user.role === 'teacher' ? 'teacher' : 'student')!;
  const free = allModules.find((m) => m.id === freeAccountModules[0]);
  const work = state.modules[module.id];
  const kept = hasGuestWork({ ...emptyProgressState(), modules: work ? { [module.id]: work } : {}, cards: { [module.id]: state.cards?.[module.id] ?? [] } });

  return (
    <div className="grid gap-8">
      <div className="-mx-4 -mt-4 bg-hero px-4 pt-6 pb-5 sm:-mx-6 sm:-mt-6 sm:px-6 lg:-mx-8 lg:-mt-8 lg:px-8">
        <h1 className="text-3xl leading-10 font-medium sm:text-4xl sm:leading-12">{module.titlePl}</h1>
        <p className="mt-2 text-sm leading-5 text-ink-2">{t(module.level === 'P' ? 'hdr.levelBasic' : 'hdr.levelExtended')}</p>
      </div>

      <Card as="section" className="grid max-w-[72ch] gap-3">
        <h2 className="text-2xl leading-8 font-semibold text-ink">{t('closed.title')}</h2>
        <p className="text-base leading-6 text-ink-2">
          {t('closed.price', { n: allModules.length, monthly: formatPrice(plan.monthly) })}
          {plan.season !== null && ` ${t('closed.season', { season: formatPrice(plan.season), end: uiLang === 'en' ? seasonEndEn : SEASON_END.label })}`}
        </p>
        {kept && <p className="text-base leading-6 font-semibold text-ink">{t('closed.kept')}</p>}
        <div className="mt-1 flex flex-wrap gap-3">
          <a href="/cennik" className={buttonClass()}>
            {t('closed.pricing')}
          </a>
          {isGuest(user) && (
            <a href="#login" className={buttonClass('secondary')}>
              {t('closed.signIn')}
            </a>
          )}
        </div>
        {free && (
          <p className="text-sm leading-5 text-ink-2">
            {t('closed.free', { title: free.titlePl })}{' '}
            <a href={`#${toHash({ moduleId: free.id, section: defaultSectionOf(free.id) })}`} className="font-semibold text-primary hover:underline">
              {t('closed.openFree', { title: free.titlePl })}
            </a>
          </p>
        )}
      </Card>

      <section className="grid gap-4">
        <h2 className="text-2xl leading-8 font-semibold text-ink">{t('closed.contents')}</h2>
        {units.length > 0 && (
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(270px,1fr))] gap-4">
            {units.map((u, i) => (
              <li key={u.id} className="card grid content-start gap-1 p-5">
                <p className="text-sm leading-5 text-ink-2">{t('unit.number', { n: i + 1 })}</p>
                <h3 className="text-lg leading-6 font-semibold text-ink">{u.title}</h3>
                <p className="text-base leading-6 text-ink-2">{u.goal}</p>
              </li>
            ))}
          </ul>
        )}
        <ul className="card max-w-[72ch] divide-y divide-line-soft px-5">
          {rows.map((r) => (
            <li key={r.label} className="flex justify-between gap-4 py-3 text-base leading-6">
              <span className="text-ink">{t(r.label)}</span>
              <span className="text-ink-2 tabular-nums">
                {r.count} {t(`plural.${r.noun}${pluralForm(r.count)}` as I18nKey)}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};
