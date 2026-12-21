import React from 'react';
import type { SectionType } from '../../types';
import { useSettings } from '../../useSettings';
import { SPEAKING_SECTIONS } from '../../routing';

const LABELS = { rola: 'speak.task1', 'opis-foto': 'speak.task2', material: 'speak.task3' } as const;

/** The three tasks inside the Mówienie tab (Spec - Egzamin i luki §7.1), in the order of the exam. */
export const SpeakingNav: React.FC<{ active: SectionType; onChange: (s: SectionType) => void }> = ({ active, onChange }) => {
  const { t } = useSettings();
  return (
    <nav aria-label={t('speak.tasks')} className="-mb-2 flex flex-wrap gap-2 pt-2">
      {SPEAKING_SECTIONS.map((s) => {
        const on = s === active;
        return (
          <button
            key={s}
            type="button"
            aria-current={on ? 'page' : undefined}
            onClick={() => onChange(s)}
            className={`cursor-pointer rounded-full border px-4 py-2 text-sm leading-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              on ? 'border-primary bg-primary-tint font-semibold text-primary' : 'border-line bg-surface text-ink hover:border-primary'
            }`}
          >
            {t(LABELS[s as keyof typeof LABELS])}
          </button>
        );
      })}
    </nav>
  );
};
