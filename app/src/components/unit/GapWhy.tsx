import React from 'react';
import type { GapFillItem, GlossaryEntry } from '../../types';
import { gapMeaning } from '../../languageUse';
import { normalise } from '../../text';
import { useSettings } from '../../useSettings';

/** Why the word fits the gap: what it means, in English and translated. */
export const GapWhy: React.FC<{ item: GapFillItem; glossary: GlossaryEntry[] }> = ({ item, glossary }) => {
  const { tr } = useSettings();
  const meaning = gapMeaning(item, glossary);
  if (!meaning) return null;
  const translation = tr(meaning.polish, meaning.russian) || meaning.polish;
  return (
    <>
      <span lang="en">
        {/* The base form, when the gap holds another one: shrugged, shrug. */}
        {normalise(meaning.term) !== normalise(item.answer) && (
          <>
            <span className="font-semibold text-ink">{meaning.term}</span>:{' '}
          </>
        )}
        {meaning.definition}
      </span>
      {translation && ` (${translation})`}
    </>
  );
};
