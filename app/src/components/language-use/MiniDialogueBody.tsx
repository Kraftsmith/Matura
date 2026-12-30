import React from 'react';
import type { MiniDialogueExercise } from '../../types';
import { useSettings } from '../../useSettings';
import { OptionCard, onAnswerGroupKeyDown, radioTabIndex, type OptionState } from '../ui';
import { Verdict, VerdictLine } from '../unit/parts';
import type { ExerciseBodyProps } from './ExerciseCard';
import { Explanation } from './Explanation';

/** Dialogues with one missing line and three options, each checked when an option is pressed. */
export const MiniDialogueBody: React.FC<ExerciseBodyProps<MiniDialogueExercise>> = ({ exercise, answers, isAnswered, isOwn, onAnswer, showTranslations }) => {
  const { t } = useSettings();

  return (
    <ol className="grid gap-6">
      {exercise.items.map((item, n) => {
        const locked = isAnswered(item.id);
        const chosen = answers[item.id] === undefined ? undefined : Number(answers[item.id]);
        const optionState = (index: number): OptionState => {
          if (!locked) return chosen === index ? 'selected' : 'idle';
          if (index === item.correctIndex) return 'correct';
          return chosen === index ? 'wrong' : 'idle';
        };
        return (
          <li key={item.id} className="grid gap-3">
            <div className="grid grid-cols-[auto_1fr] gap-x-2 text-base leading-6 text-ink">
              <span className="tabular-nums text-ink-3">{n + 1}.</span>
              <div className="grid min-w-0 gap-1">
                {item.lines.map((line, i) => (
                  <p key={i}>
                    <span className="mr-1 text-ink-3">{line.speaker}:</span>
                    {line.text !== null ? (
                      <span data-card-text={exercise.id}>{line.text}</span>
                    ) : (
                      <>
                        <span className="font-semibold text-primary">______</span>
                        {line.after && <span data-card-text={exercise.id}> {line.after}</span>}
                      </>
                    )}
                  </p>
                ))}
              </div>
            </div>
            <div className="grid gap-2" role="radiogroup" aria-label={`${t('srodki.exercise')} ${n + 1}`} onKeyDown={onAnswerGroupKeyDown}>
              {item.options.map((option, i) => (
                <OptionCard
                  key={option}
                  letter={String.fromCharCode(65 + i)}
                  state={optionState(i)}
                  checked={chosen === i}
                  tabIndex={radioTabIndex(chosen === i, i, chosen !== undefined)}
                  locked={locked}
                  onSelect={() => onAnswer(item.id, String(i))}
                >
                  <span data-card-text={exercise.id}>{option}</span>
                </OptionCard>
              ))}
            </div>
            <VerdictLine>
              {locked && (
                <div className="grid gap-1">
                  <Verdict correct={chosen === item.correctIndex} mark={isOwn(item.id) ? 'answer' : 'key'} answer={String.fromCharCode(65 + item.correctIndex)} />
                  <Explanation text={item.explanation} showTranslations={showTranslations} />
                </div>
              )}
            </VerdictLine>
          </li>
        );
      })}
    </ol>
  );
};
