import React, { useRef } from 'react';
import type { WordBankExercise } from '../../types';
import { isItemCorrect } from '../../languageUse';
import { normalise } from '../../text';
import { useSettings } from '../../useSettings';
import { AnswerField, Verdict, VerdictLine } from '../unit/parts';
import type { ExerciseBodyProps } from './ExerciseCard';
import { Explanation } from './Explanation';

/** Sentences with a gap and a frame of words: type a word or press it to put it in a gap, then check the gap. */
export const WordBankBody: React.FC<ExerciseBodyProps<WordBankExercise>> = ({ exercise, answers, phase, isAnswered, isOwn, onChange, onAnswer, showTranslations }) => {
  const { t } = useSettings();
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const done = phase !== 'idle';
  const { bank, items } = exercise;
  // A word that turned out wrong is free again for the other gaps.
  const used = new Set(
    Object.entries(answers)
      .filter(([key, word]) => !isAnswered(key) || isItemCorrect(exercise, key, word))
      .map(([, word]) => normalise(word)),
  );

  const insert = (word: string, byKeyboard: boolean) => {
    const open = (i: number) => !isAnswered(String(i));
    const focused = inputs.current.findIndex((el, i) => el === document.activeElement && open(i));
    const target = focused >= 0 ? focused : items.findIndex((_, i) => open(i) && !answers[String(i)]?.trim());
    if (target < 0) return;
    onChange({ ...answers, [String(target)]: word });
    // The word waits in the gap; Enter checks it. The pressed word is spent, so it cannot keep the focus; a tap leaves it alone, or a phone would open its keyboard.
    if (byKeyboard) inputs.current[target]?.focus();
  };

  return (
    <div className="grid gap-4">
      <div role="group" aria-label={t('srodki.bank')} className="flex flex-wrap gap-2 rounded-lg bg-hero p-4">
        {bank.map((word) => {
          const isUsed = used.has(normalise(word));
          return (
            <button
              key={word}
              type="button"
              disabled={done || isUsed}
              onMouseDown={(e) => e.preventDefault() /* keeps the focus in the gap */}
              onClick={(e) => insert(word, e.detail === 0)}
              className={`rounded-full border px-3 py-1 text-base leading-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                isUsed || done ? 'border-line-soft text-ink-3' : 'cursor-pointer border-line bg-surface text-ink hover:border-ink-2'
              }`}
            >
              <span data-card-text={exercise.id}>{word}</span>
            </button>
          );
        })}
      </div>

      <ol className="grid gap-3">
        {items.map((item, i) => {
          const key = String(i);
          const [before, after] = item.sentence.split('___');
          const correct = isItemCorrect(exercise, key, answers[key]);
          const locked = isAnswered(key);
          return (
            <li key={item.sentence} className="grid gap-1">
              {/* The example on a card is the whole sentence; its answer appears in it only once it is known. */}
              <p className="text-base leading-7 text-ink" data-card-text={exercise.id} data-card-sentence={item.sentence.replace('___', locked ? item.answer : '…')}>
                <span className="mr-1.5 tabular-nums text-ink-3">{i + 1}.</span>
                <AnswerField
                  before={before}
                  after={after}
                  inputRef={(el) => {
                    inputs.current[i] = el;
                  }}
                  value={answers[key] ?? ''}
                  state={!locked ? 'idle' : correct ? 'correct' : 'wrong'}
                  label={`${t('srodki.gap')} ${i + 1}`}
                  className="mx-1 my-0.5 align-baseline"
                  onChange={(v) => onChange({ ...answers, [key]: v })}
                  onAnswer={(v) => onAnswer(key, v)}
                />
              </p>
              <VerdictLine>
                {locked && (
                  <div className="grid gap-1">
                    <Verdict correct={correct} mark={isOwn(key) ? 'answer' : 'key'} answer={item.answer} />
                    <Explanation text={item.explanation} showTranslations={showTranslations} />
                  </div>
                )}
              </VerdictLine>
            </li>
          );
        })}
      </ol>
    </div>
  );
};
