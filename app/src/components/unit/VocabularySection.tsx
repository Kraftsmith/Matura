import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import type { Flashcard } from '../../types';
import { speak } from '../../speech';
import { useProgress } from '../../useProgress';
import { useSettings } from '../../useSettings';
import { Button } from '../ui';
import { TaskBlock } from './parts';
import { WordList } from './WordList';

/** The cards of the lesson one by one. The marks are those of the module's deck. */
const LessonCards: React.FC<{ moduleId: string; cards: Flashcard[]; focusCardId?: string }> = ({ moduleId, cards, focusCardId }) => {
  const { t, tr } = useSettings();
  const { setCardStatus } = useProgress();
  const [index, setIndex] = useState(() => Math.max(cards.findIndex((c) => c.id === focusCardId), 0));
  const [flipped, setFlipped] = useState(false);
  const card = cards[Math.min(index, cards.length - 1)];

  const mark = (status: 'review' | 'mastered') => {
    setCardStatus(moduleId, card.id, status);
    setFlipped(false);
    setIndex((i) => (i + 1) % cards.length);
  };
  const meaning = tr(card.backMeaningPl, card.backMeaningRu) || card.backMeaningPl || card.backMeaningRu || card.backMeaningEn;

  return (
    <div className="grid w-full max-w-[640px] gap-4">
      <div className="flex items-center gap-3">
        <span aria-hidden className="h-2 flex-1 overflow-hidden rounded-full bg-line">
          <span className="block h-full rounded-full bg-success transition-all" style={{ width: `${((index + 1) / cards.length) * 100}%` }} />
        </span>
        <span className="text-sm leading-5 text-ink-2 tabular-nums">{t('cards.cardOf', { i: index + 1, n: cards.length })}</span>
      </div>
      <section aria-label={t('unit.cardLabel')} aria-live="polite" className="card flex min-h-80 flex-col items-center justify-center gap-2 p-6 text-center sm:p-10">
        <p lang="en" className="max-w-full text-3xl leading-10 font-semibold break-words text-ink sm:text-4xl sm:leading-12">
          {card.front}
        </p>
        <p className="flex items-center gap-1 text-base leading-6 text-ink-2">
          {card.phonetic}
          <button type="button" onClick={() => speak(card.front)} title={t('cards.listen')} aria-label={t('cards.listen')} className="grid h-11 w-11 cursor-pointer place-items-center rounded-lg text-primary hover:bg-primary-tint focus-visible:outline-2 focus-visible:outline-primary">
            <Volume2 className="h-5 w-5" aria-hidden />
          </button>
        </p>
        {flipped && (
          <>
            <p className="text-xl leading-7 font-semibold text-ink">{meaning}</p>
            {card.exampleSentence && (
              <p lang="en" className="text-base leading-6 text-ink">
                {card.exampleSentence}
              </p>
            )}
            <p className="text-base leading-6 text-ink-2">{tr(card.exampleTranslation, card.exampleTranslationRu)}</p>
          </>
        )}
      </section>
      {flipped ? (
        <div className="grid grid-cols-2 gap-3">
          <Button variant="secondary" full className="px-3!" onClick={() => mark('review')}>
            {t('cards.review')}
          </Button>
          <Button full className="px-3!" onClick={() => mark('mastered')}>
            {t('cards.mastered')}
          </Button>
        </div>
      ) : (
        <Button full onClick={() => setFlipped(true)}>
          {t('vocab.showTranslation')}
        </Button>
      )}
    </div>
  );
};

export const VocabularySection: React.FC<{ moduleId: string; target: string; cards: Flashcard[]; focusCardId?: string }> = ({ moduleId, target, cards, focusCardId }) => {
  const { t } = useSettings();
  return (
    <>
      <TaskBlock target={target} title={t('unit.words')}>
        <WordList cards={cards} shown={12} />
      </TaskBlock>
      {/* The address of a card names the module's deck, so its block is the lesson's cards. */}
      <div id={`zadanie-${moduleId}-fiszki`} className="scroll-mt-20">
        <TaskBlock title={t('unit.cards')}>
          <LessonCards key={focusCardId} moduleId={moduleId} cards={cards} focusCardId={focusCardId} />
        </TaskBlock>
      </div>
    </>
  );
};
