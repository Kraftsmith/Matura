import React from 'react';
import type { LanguageUseExercise, MatchingExercise, MiniDialogueExercise } from '../../types';
import { placedReplies } from '../../languageUse';
import { useSettings } from '../../useSettings';
import { useExerciseWork } from '../../useTaskWork';
import { WordBankBody } from '../language-use/WordBankBody';
import { OptionCard, onAnswerGroupKeyDown, radioTabIndex, type OptionState } from '../ui';
import { AnswerFooter, CardTitle, Columns, LetterButtons, LetterList, TaskBlock, Verdict, VerdictLine } from './parts';

/** An exercise of "Środki językowe" on the page of a lesson. */
export const LanguageUseBlock: React.FC<{ moduleId: string; exercise: LanguageUseExercise; number: number }> = ({ moduleId, exercise, number }) => {
  const { t } = useSettings();
  const work = useExerciseWork(moduleId, exercise);
  const heading = t('unit.exercise', { n: number });

  return (
    <TaskBlock
      target={`${moduleId}/srodki/${exercise.id}`}
      title={exercise.functionLabel}
      instruction={
        exercise.type === 'matching'
          ? t('unit.matching', { n: exercise.prompts.length, last: String.fromCharCode(64 + exercise.replies.length) })
          : exercise.type === 'mini-dialogue'
            ? t('unit.miniDialogues')
            : exercise.instruction
      }
    >
      {exercise.type === 'matching' && <Matching exercise={exercise} heading={heading} work={work} />}
      {exercise.type === 'mini-dialogue' && <MiniDialogues exercise={exercise} heading={heading} work={work} />}
      {exercise.type === 'word-bank' && (
        <section data-exercise className="card grid gap-5 p-6">
          <CardTitle>{heading}</CardTitle>
          <WordBankBody exercise={exercise} answers={work.answers} phase={work.phase} onChange={work.setAnswers} onAnswer={work.answer} isAnswered={work.isAnswered} isOwn={work.isOwn} showTranslations={false} />
          <AnswerFooter tally={work.tally} phase={work.phase} onReset={work.reset} />
        </section>
      )}
    </TaskBlock>
  );
};

interface BodyProps<E> {
  exercise: E;
  heading: string;
  work: ReturnType<typeof useExerciseWork>;
}

const Matching: React.FC<BodyProps<MatchingExercise>> = ({ exercise, heading, work: { answers, phase, tally, isAnswered, isOwn, answer, reset } }) => {
  const { t } = useSettings();
  const { prompts, replies } = exercise;
  const taken = placedReplies(exercise, isAnswered);
  return (
    <Columns narrowLeft>
      <section className="card grid gap-4 p-6">
        <CardTitle>{t('unit.replies')}</CardTitle>
        <LetterList items={replies} cardText={exercise.id} />
      </section>
      <section data-exercise className="card grid gap-4 p-6">
        <CardTitle>{heading}</CardTitle>
        <ol className="grid divide-y divide-line-soft">
          {prompts.map((p, i) => {
            const right = exercise.answers[p.id];
            const locked = isAnswered(p.id);
            const rightIndex = replies.findIndex((r) => r.id === right);
            return (
              <li key={p.id} className="grid gap-2.5 py-4 first:pt-0">
                <p className="text-base leading-6 text-ink">
                  <span className="mr-1.5 font-semibold tabular-nums">{i + 1}.</span>
                  <span lang="en" data-card-text={exercise.id}>
                    {p.text}
                  </span>
                </p>
                <LetterButtons label={`${t('srodki.chooseReply')} ${i + 1}`} options={replies.map((r) => ({ value: r.id, text: r.text }))} value={answers[p.id]} right={right} locked={locked} taken={taken} onPick={(r) => answer(p.id, r)} />
                <VerdictLine>{locked && <Verdict correct={answers[p.id] === right} mark={isOwn(p.id) ? 'answer' : 'key'} answer={String.fromCharCode(65 + rightIndex)} why={exercise.explanations?.[p.id]?.pl} />}</VerdictLine>
              </li>
            );
          })}
        </ol>
        <AnswerFooter tally={tally} phase={phase} onReset={reset} />
      </section>
    </Columns>
  );
};

const MiniDialogues: React.FC<BodyProps<MiniDialogueExercise>> = ({ exercise, heading, work: { answers, phase, tally, isAnswered, isOwn, answer, reset } }) => (
  <div data-exercise className="grid gap-5">
    <h3 className="text-xl leading-7 font-semibold text-ink">{heading}</h3>
    <ol className="grid items-start gap-5 lg:grid-cols-2">
      {exercise.items.map((item, n) => {
        const locked = isAnswered(item.id);
        const chosen = answers[item.id] === undefined ? undefined : Number(answers[item.id]);
        const stateOf = (i: number): OptionState => (!locked ? (chosen === i ? 'selected' : 'idle') : i === item.correctIndex ? 'correct' : chosen === i ? 'wrong' : 'idle');
        return (
          <li key={item.id} className="card grid gap-4 p-6">
            <div className="flex items-start gap-2 text-base leading-6 text-ink">
              <span className="font-semibold tabular-nums">{n + 1}.</span>
              <div lang="en" className="grid min-w-0 gap-1">
                {item.lines.map((line, i) => (
                  <p key={i}>
                    <span className="mr-1 font-semibold">{line.speaker}:</span>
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
            <div className="grid gap-2" role="radiogroup" aria-label={`${heading}, ${n + 1}`} onKeyDown={onAnswerGroupKeyDown}>
              {item.options.map((option, i) => (
                <OptionCard key={option} letter={String.fromCharCode(65 + i)} state={stateOf(i)} checked={chosen === i} tabIndex={radioTabIndex(chosen === i, i, chosen !== undefined)} locked={locked} onSelect={() => answer(item.id, String(i))}>
                  <span lang="en" data-card-text={exercise.id}>
                    {option}
                  </span>
                </OptionCard>
              ))}
            </div>
            <VerdictLine>
              {locked && <Verdict correct={chosen === item.correctIndex} mark={isOwn(item.id) ? 'answer' : 'key'} answer={String.fromCharCode(65 + item.correctIndex)} why={item.explanation?.pl} />}
            </VerdictLine>
          </li>
        );
      })}
    </ol>
    <AnswerFooter tally={tally} phase={phase} onReset={reset} />
  </div>
);
