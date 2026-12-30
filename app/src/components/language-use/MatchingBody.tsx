import React from 'react';
import type { MatchingExercise } from '../../types';
import { useSettings } from '../../useSettings';
import type { ExerciseBodyProps } from './ExerciseCard';
import { placedReplies } from '../../languageUse';
import { LetterButtons, Verdict, VerdictLine } from '../unit/parts';
import { Explanation } from './Explanation';

const letterOf = (index: number) => String.fromCharCode(65 + index);

/** Sentences 1–n with a row of letters each, checked when a letter is pressed; the replies stand beside them. */
export const MatchingBody: React.FC<ExerciseBodyProps<MatchingExercise>> = ({ exercise, answers, isAnswered, isOwn, onAnswer, showTranslations }) => {
  const { t } = useSettings();
  const { prompts, replies } = exercise;
  const taken = placedReplies(exercise, isAnswered);

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <ol className="grid content-start gap-5">
        {prompts.map((prompt, i) => {
          const right = exercise.answers[prompt.id];
          const locked = isAnswered(prompt.id);
          return (
            <li key={prompt.id} className="grid gap-2">
              <p className="text-base leading-6 text-ink">
                <span className="mr-1.5 tabular-nums text-ink-3">{i + 1}.</span>
                <span data-card-text={exercise.id}>{prompt.text}</span>
              </p>
              <LetterButtons label={`${t('srodki.chooseReply')} ${i + 1}`} options={replies.map((r) => ({ value: r.id, text: r.text }))} value={answers[prompt.id]} right={right} locked={locked} taken={taken} onPick={(r) => onAnswer(prompt.id, r)} />
              <VerdictLine>
                {locked && (
                  <div className="grid gap-1">
                    <Verdict correct={answers[prompt.id] === right} mark={isOwn(prompt.id) ? 'answer' : 'key'} answer={letterOf(replies.findIndex((r) => r.id === right))} />
                    <Explanation text={exercise.explanations?.[prompt.id]} showTranslations={showTranslations} />
                  </div>
                )}
              </VerdictLine>
            </li>
          );
        })}
      </ol>

      {/* On a phone the replies come first, so they are on screen while choosing. */}
      <ol className="order-first grid content-start gap-2 rounded-lg bg-hero p-4 sm:order-none">
        {replies.map((reply, r) => {
          const promptIndex = prompts.findIndex((p) => exercise.answers[p.id] === reply.id);
          return (
            <li key={reply.id} className="grid grid-cols-[auto_1fr_auto] items-start gap-x-2 text-base leading-6 text-ink">
              <span className="font-semibold">{letterOf(r)}.</span>
              <span className="min-w-0" data-card-text={exercise.id}>
                {reply.text}
              </span>
              {taken.has(reply.id) && <span className="text-sm leading-6 font-semibold text-success tabular-nums">{promptIndex + 1}</span>}
            </li>
          );
        })}
      </ol>
    </div>
  );
};
