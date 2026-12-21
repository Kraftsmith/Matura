import React, { useEffect, useState } from 'react';
import { ArrowLeft, Languages } from 'lucide-react';
import type { ReadingSet } from '../../types';
import type { ExerciseResult } from '../../progress-context';
import { pluralForm } from '../../i18n';
import { useSettings } from '../../useSettings';
import { useLevelFilter } from '../../useLevelFilter';
import { splitByLevel } from '../../levelFilter';
import { Button, SectionTitle } from '../ui';
import { FoldedLevel, LevelFilter } from '../LevelFilter';
import { ReadingSetCard } from './ReadingSetCard';

interface ReadingViewProps {
  moduleId: string;
  sets: ReadingSet[];
  /** When set, only this set is shown: its own page, the one to send as homework. */
  setId?: string;
  moduleTitle: string;
  results?: Record<string, ExerciseResult>;
}

/** The "Czytanie" tab of a topic: reading sets as in the exam, filtered by the learner's level (Spec - Egzamin i luki §8). */
export const ReadingView: React.FC<ReadingViewProps> = ({ moduleId, sets, setId, moduleTitle, results }) => {
  const { t, translationLang } = useSettings();
  const [showTranslations, setShowTranslations] = useState(false);
  const [level, setLevel] = useLevelFilter();
  const sectionRoute = `${moduleId}/czytanie`;
  const focused = sets.find((s) => s.id === setId);
  const bothLevels = sets.some((s) => s.level === 'P') && sets.some((s) => s.level === 'R');
  const { shown, folded } = splitByLevel(sets, bothLevels ? level : 'all');

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [setId]);

  const card = (set: ReadingSet) => (
    <ReadingSetCard key={set.id} moduleId={moduleId} set={set} number={sets.indexOf(set) + 1} route={`${sectionRoute}/${set.id}`} result={results?.[set.id]} showTranslations={showTranslations} />
  );

  return (
    <div className="grid gap-8 py-6">
      <SectionTitle
        title={`${t('read.title')}: ${moduleTitle}`}
        description={t('read.desc', { n: sets.length, word: t(`plural.set${pluralForm(sets.length)}`) })}
        action={
          translationLang === 'ru' && (
            <Button variant={showTranslations ? 'primary' : 'secondary'} size="sm" onClick={() => setShowTranslations((v) => !v)} aria-pressed={showTranslations} title={t('srodki.translationsHint')}>
              <Languages className="h-4 w-4" />
              {t('vocab.translations')}
            </Button>
          )
        }
      />

      {focused ? (
        <div className="grid gap-4">
          <a href={`#${sectionRoute}`} className="inline-flex items-center gap-1.5 justify-self-start text-sm font-semibold text-primary hover:underline">
            <ArrowLeft className="h-4 w-4" />
            {t('read.all')} ({sets.length})
          </a>
          {card(focused)}
        </div>
      ) : sets.length === 0 ? (
        <p className="card p-10 text-center text-base leading-6 font-semibold text-ink">{t('read.empty')}</p>
      ) : (
        <>
          {bothLevels && <LevelFilter value={level} onChange={setLevel} />}
          <div className="grid gap-8">{shown.map(card)}</div>
          <FoldedLevel count={folded.length}>{folded.map(card)}</FoldedLevel>
        </>
      )}
    </div>
  );
};
