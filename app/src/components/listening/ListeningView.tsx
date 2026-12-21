import React, { useEffect, useState } from 'react';
import { ArrowLeft, Languages } from 'lucide-react';
import type { ListeningSet } from '../../types';
import type { ExerciseResult } from '../../progress-context';
import { pluralForm } from '../../i18n';
import { useSettings } from '../../useSettings';
import { Button, SectionTitle } from '../ui';
import { ListeningSetCard } from './ListeningSetCard';

interface ListeningViewProps {
  moduleId: string;
  sets: ListeningSet[];
  /** When set, only this set is shown: its own page, the one to send as homework. */
  setId?: string;
  moduleTitle: string;
  results?: Record<string, ExerciseResult>;
}

/** The "Słuchanie" tab of a topic: listening sets as in the exam (Spec - Egzamin i luki §9). */
export const ListeningView: React.FC<ListeningViewProps> = ({ moduleId, sets, setId, moduleTitle, results }) => {
  const { t, translationLang } = useSettings();
  const [showTranslations, setShowTranslations] = useState(false);
  const sectionRoute = `${moduleId}/sluchanie`;
  const focused = sets.find((s) => s.id === setId);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [setId]);

  const card = (set: ListeningSet) => (
    <ListeningSetCard
      key={set.id}
      moduleId={moduleId}
      set={set}
      number={sets.indexOf(set) + 1}
      route={`${sectionRoute}/${set.id}`}
      result={results?.[set.id]}
      showTranslations={showTranslations}
    />
  );

  return (
    <div className="grid gap-8 py-6">
      <SectionTitle
        title={`${t('listen.title')}: ${moduleTitle}`}
        description={t('listen.desc', { n: sets.length, word: t(`plural.set${pluralForm(sets.length)}`) })}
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
            {t('listen.all')} ({sets.length})
          </a>
          {card(focused)}
        </div>
      ) : sets.length === 0 ? (
        <p className="card p-10 text-center text-base leading-6 font-semibold text-ink">{t('listen.empty')}</p>
      ) : (
        <div className="grid gap-8">{sets.map(card)}</div>
      )}
    </div>
  );
};
