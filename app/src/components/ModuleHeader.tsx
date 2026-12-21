import React from 'react';
import { ChevronRight } from 'lucide-react';
import type { MaturaModule, SectionType } from '../types';
import { Tabs } from './ui';
import { CopyLinkButton } from './CopyLinkButton';
import { useSettings } from '../useSettings';
import { isSpeakingSection } from '../routing';

interface ModuleHeaderProps {
  module: MaturaModule;
  activeSection: SectionType;
  onSectionChange: (section: SectionType) => void;
  /** Route of the open section without the profile, for "Copy link". */
  shareRest: string;
  /** Cards in this user's deck, their own included. */
  deckSize: number;
  masteredCardsCount: number;
  testScore: number | null;
  exercisesTotal: number;
  exercisesPassed: number;
  /** Listening sets of the topic; the tab shows only when there are some. */
  listeningTotal: number;
  readingTotal: number;
}

export const ModuleHeader: React.FC<ModuleHeaderProps> = ({ module, activeSection, onSectionChange, shareRest, deckSize, masteredCardsCount, testScore, exercisesTotal, exercisesPassed, listeningTotal, readingTotal }) => {
  const { t } = useSettings();

  const tabs: { id: SectionType; label: string; count?: number }[] = [
    { id: 'opis-foto', label: t('tab.speaking') },
    { id: 'gramatyka', label: t('tab.grammar'), count: module.testQuestions.length },
    { id: 'slownictwo', label: t('tab.vocabulary') },
    { id: 'srodki', label: t('tab.srodki'), count: exercisesTotal },
    ...(readingTotal > 0 ? [{ id: 'czytanie' as const, label: t('tab.reading'), count: readingTotal }] : []),
    ...(listeningTotal > 0 ? [{ id: 'sluchanie' as const, label: t('tab.listening'), count: listeningTotal }] : []),
    { id: 'pisanie', label: t('tab.writing') },
    { id: 'fiszki', label: t('tab.flashcards'), count: deckSize },
  ];

  const levelName = module.level === 'P' ? t('hdr.levelBasic') : t('hdr.levelExtended');

  const meta: React.ReactNode[] = [
    <span key="lvl">{levelName}</span>,
    <span key="cards">
      <b className="font-semibold text-ink">{deckSize}</b> {t('hdr.cards')}
    </span>,
  ];
  if (masteredCardsCount > 0)
    meta.push(
      <span key="m">
        <b className="font-semibold text-ink">{masteredCardsCount}</b> {t('hdr.mastered')}
      </span>,
    );
  if (testScore !== null)
    meta.push(
      <span key="t">
        {t('hdr.test')}: <b className="font-semibold text-ink">{testScore}%</b>
      </span>,
    );
  if (exercisesPassed > 0)
    meta.push(
      <span key="s">
        {t('hdr.srodki')}: <b className="font-semibold text-ink">{exercisesPassed}/{exercisesTotal}</b>
      </span>,
    );

  return (
    <div className="-mx-4 -mt-4 mb-6 sm:-mx-6 sm:-mt-6 lg:-mx-8 lg:-mt-8">
      <div className="bg-hero px-4 pt-6 pb-5 sm:px-6 lg:px-8">
        <nav className="mb-2 flex items-center gap-1.5 text-sm text-ink-2" aria-label={t('misc.path')}>
          <span>{t('hdr.modules')}</span>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-ink">
            {t('hdr.module')} {module.number}
          </span>
        </nav>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="text-3xl leading-10 font-medium sm:text-4xl sm:leading-12">
            {module.titlePl} <span className="font-normal text-ink-2">({module.titleEn})</span>
          </h1>
          <CopyLinkButton rest={shareRest} variant="secondary" />
        </div>
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-2">{meta}</p>
      </div>
      <div className="px-4 sm:px-6 lg:px-8">
        <Tabs items={tabs} value={isSpeakingSection(activeSection) ? 'opis-foto' : activeSection} onChange={onSectionChange} ariaLabel={t('hdr.sections')} />
      </div>
    </div>
  );
};
