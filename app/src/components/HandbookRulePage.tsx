import React, { useEffect } from 'react';
import type { HandbookEntry } from '../grammarHandbook';
import { toHash } from '../routing';
import { unitOfTarget } from '../units';
import { useSettings } from '../useSettings';
import { AssignButton } from './schedule/AssignButton';
import { RuleNotes } from './unit/RuleBlock';
import { TenseNotes } from './unit/TenseBlock';

/** One rule of the grammar handbook: the notes of its lesson on a page of their own. `withLessons`: this user sees the lessons of its module. */
export const HandbookRulePage: React.FC<{ entry: HandbookEntry; withLessons: boolean }> = ({ entry: { module, rule, title, level }, withLessons }) => {
  const { t } = useSettings();
  const target = toHash({ moduleId: module.id, section: 'gramatyka', item: rule.id });
  const unit = withLessons ? unitOfTarget(module.id, target)?.unit : undefined;

  // Opened from the middle of the list, the page would keep the scroll of the list.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="grid gap-6 sm:gap-8">
      <div className="-mx-4 -mt-4 bg-hero px-4 pt-6 pb-5 sm:-mx-6 sm:-mt-6 sm:px-6 lg:-mx-8 lg:-mt-8 lg:px-8">
        <nav aria-label={t('misc.path')} className="mb-1">
          <a href={`#${toHash({ moduleId: module.id, section: 'repetytorium' })}`} className="inline-flex min-h-8 items-center text-base leading-6 text-ink-2 hover:text-primary hover:underline">
            {t('nav.handbook')}
          </a>
        </nav>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="min-w-0 text-3xl leading-10 font-medium sm:text-4xl sm:leading-12">{title}</h1>
          <AssignButton target={target} />
        </div>
        <p className="mt-2 text-base leading-6 text-ink-2">
          {t(`hb.level.${level}`)}. {t(unit ? 'hb.lesson' : 'hb.module')}{' '}
          <a href={`#${target}`} className="text-primary hover:underline">
            {unit ? `${module.titlePl} › ${unit.titlePl}` : module.titlePl}
          </a>
        </p>
      </div>

      <section className="grid min-w-0 gap-6">
        <h2 className="sr-only">{t('hb.notes')}</h2>
        {rule.tense ? <TenseNotes tense={rule.tense} /> : <RuleNotes rule={rule} />}
      </section>
    </div>
  );
};
