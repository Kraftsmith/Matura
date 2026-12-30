import React from 'react';
import type { Flashcard, MaturaModule } from '../../types';
import { unitsOf } from '../../units';
import { useSettings } from '../../useSettings';
import { buttonClass, ContentPicture } from '../ui';
import { WordList } from './WordList';

/** The "Lekcje" tab of a module: a card for each lesson (§5.1). */
export const UnitsTab: React.FC<{ module: MaturaModule }> = ({ module }) => {
  const { t } = useSettings();
  return (
    <div className="grid gap-6">
      <div className="grid gap-1">
        <h2 className="text-2xl leading-8 font-semibold text-ink">{t('tab.units')}</h2>
        <p className="text-base leading-6 text-ink-2 max-sm:hidden">{t('unit.desc')}</p>
      </div>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(270px,1fr))] gap-5">
        {unitsOf(module.id).map((unit, i) => (
          <li key={unit.id} className="card flex flex-col overflow-hidden">
            <ContentPicture src={unit.image.src} alt={unit.image.altPl} className="aspect-[2/1] w-full object-cover" />
            <div className="flex flex-1 flex-col gap-2 p-5">
              <p className="text-sm leading-5 text-ink-2">{t('unit.number', { n: i + 1 })}</p>
              <h3 className="text-xl leading-7 font-semibold text-ink">{unit.titlePl}</h3>
              <p className="flex-1 text-base leading-6 text-ink-2">{unit.goalPl}</p>
              <a href={`#${module.id}/lekcja/${unit.id}`} aria-label={`${t('unit.open')}: ${unit.titlePl}`} className={`${buttonClass('secondary')} mt-2 w-full`}>
                {t('unit.open')}
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

/** The "Słownictwo" tab of a module with lessons: every word in one list, own and teacher's cards last (§5.2). */
export const ModuleWords: React.FC<{ module: MaturaModule; deck: Flashcard[] }> = ({ module, deck }) => {
  const { t } = useSettings();
  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="grid gap-1">
          <h2 className="text-2xl leading-8 font-semibold text-ink">{t('tab.words')}</h2>
          <p className="text-base leading-6 text-ink-2">{t('words.desc')}</p>
        </div>
        <a href={`#fiszki/${module.id}`} className={buttonClass('primary')}>
          {t('words.open')}
        </a>
      </div>
      <WordList cards={deck} shown={24} />
    </div>
  );
};
