import React from 'react';
import type { Flashcard } from '../../types';
import { useSettings } from '../../useSettings';
import { Fold } from './parts';

const Words: React.FC<{ cards: Flashcard[] }> = ({ cards }) => {
  const { tr } = useSettings();
  return (
    <ul className="grid gap-x-10 md:grid-cols-2">
      {cards.map((c) => (
        <li key={c.id} className="grid grid-cols-2 items-baseline gap-3 border-b border-line-soft py-2.5 text-base leading-6">
          <span lang="en" className="font-semibold break-words text-ink">
            {c.front}
          </span>
          <span className="break-words text-ink-2">{tr(c.backMeaningPl, c.backMeaningRu) || c.backMeaningPl || c.backMeaningRu || c.backMeaningEn}</span>
        </li>
      ))}
    </ul>
  );
};

/** Words with their translations: the first `shown`, the rest folded under "Pozostałe słówka". */
export const WordList: React.FC<{ cards: Flashcard[]; shown: number }> = ({ cards, shown }) => {
  const { t } = useSettings();
  const rest = cards.slice(shown);
  return (
    <section className="card px-6 pt-3 pb-3">
      <Words cards={cards.slice(0, shown)} />
      {rest.length > 0 && (
        <Fold title={t('words.rest', { n: rest.length })}>
          <Words cards={rest} />
        </Fold>
      )}
    </section>
  );
};
