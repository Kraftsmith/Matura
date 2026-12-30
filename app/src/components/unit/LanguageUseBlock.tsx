import React from 'react';
import type { LanguageUseExercise, MatchingExercise, MiniDialogueExercise } from '../../types';
import { itemKeys } from '../../languageUse';
import { useProgress } from '../../useProgress';
import { useSettings } from '../../useSettings';
import { useExerciseWork } from '../../useTaskWork';
import { WordBankBody } from '../language-use/WordBankBody';
import { OptionCard, onAnswerGroupKeyDown, radioTabIndex, type OptionState } from '../ui';
import { AnswerFooter, CardTitle, CheckFooter, Columns, LetterButtons, LetterList, TaskBlock, Verdict, VerdictLine } from './parts';

/** An exercise of "Środki językowe" on the page of a lesson. */
export const LanguageUseBlock: React.FC<{ moduleId: string; exercise: LanguageUseExercise; number: number }> = ({ moduleId, exercise, number }) => {
  const { t } = useSettings();
  const { saveExerciseResult } = useProgress();
  const work = useExerciseWork(moduleId, exercise, (score) => saveExerciseResult(moduleId, exercise.id, score));
  const { answers, phase, score, setAnswers, check, reset } = work;
  const complete = itemKeys(exercise).every((k) => answers[k]?.trim());
  const heading = t('unit.exercise', { n: number });
  const footer = <CheckFooter phase={phase} complete={complete} hint={t('unit.answerAll')} correct={score.correct} total={score.total} onCheck={check} onReset={reset} />;
  const body = { answers, locked: phase !== 'idle', setAnswers };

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
      {exercise.type === 'matching' && <Matching exercise={exercise} heading={heading} footer={footer} {...body} />}
      {exercise.type === 'mini-dialogue' && <MiniDialogues exercise={exercise} heading={heading} work={work} />}
      {exercise.type === 'word-bank' && (
        <section data-exercise className="card grid gap-5 p-6">
          <CardTitle>{heading}</CardTitle>
          <WordBankBody exercise={exercise} answers={answers} phase={phase} onChange={setAnswers} onCheck={check} onAnswer={work.answer} isAnswered={work.isAnswered} isOwn={work.isOwn} showTranslations={false} />
          <AnswerFooter tally={work.tally} phase={phase} onReset={reset} />
        </section>
      )}
    </TaskBlock>
  );
};

interface BodyProps<E> {
  exercise: E;
  heading: string;
  footer: React.ReactNode;
  answers: Record<string, string>;
  locked: boolean;
  setAnswers: (answers: Record<string, string>) => void;
}

const Matching: React.FC<BodyProps<MatchingExercise>> = ({ exercise, heading, footer, answers, locked, setAnswers }) => {
  const { t } = useSettings();
  const { prompts, replies } = exercise;
  /** A reply answers one line, so picking it again moves it. */
  const pick = (promptId: string, replyId: string) => {
    const rest = Object.fromEntries(Object.entries(answers).filter(([p, r]) => r !== replyId && p !== promptId));
    setAnswers(answers[promptId] === replyId ? rest : { ...rest, [promptId]: replyId });
  };
  return (
    <Columns narrowLeft>
      <section className="card grid gap-4 p-6">
        <CardTitle>{t('unit.replies')}</CardTitle>
        <LetterList items={replies} cardText={exercise.id} />
      </section>
      <section className="card grid gap-4 p-6">
        <CardTitle>{heading}</CardTitle>
        <ol className="grid divide-y divide-line-soft">
          {prompts.map((p, i) => {
            const right = exercise.answers[p.id];
            const rightIndex = replies.findIndex((r) => r.id === right);
            return (
              <li key={p.id} className="grid gap-2.5 py-4 first:pt-0">
                <p className="text-base leading-6 text-ink">
                  <span className="mr-1.5 font-semibold tabular-nums">{i + 1}.</span>
                  <span lang="en" data-card-text={exercise.id}>
                    {p.text}
                  </span>
                </p>
                <LetterButtons label={`${t('srodki.chooseReply')} ${i + 1}`} options={replies.map((r) => ({ value: r.id, text: r.text }))} value={answers[p.id]} right={right} locked={locked} onPick={(r) => pick(p.id, r)} />
                {locked && <Verdict correct={answers[p.id] === right} answer={String.fromCharCode(65 + rightIndex)} why={exercise.explanations?.[p.id]?.pl} />}
              </li>
            );
          })}
        </ol>
        {footer}
      </section>
    </Columns>
  );
};

const MiniDialogues: React.FC<{ exercise: MiniDialogueExercise; heading: string; work: ReturnType<typeof useExerciseWork> }> = ({ exercise, heading, work: { answers, phase, tally, isAnswered, isOwn, answer, reset } }) => (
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
