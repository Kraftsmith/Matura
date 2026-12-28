import React from 'react';
import { exerciseTarget, type TestExercise } from '../../testOrder';
import type { TestQuestion } from '../../types';
import { blockAnchor } from '../../units';
import { useSettings } from '../../useSettings';
import { useTestWork, type WorkPhase } from '../../useTaskWork';
import { answersToShow } from '../../progressSummary';
import { PassageBox, TaskBody } from '../InteractiveTestView';
import { LevelChip } from '../LevelFilter';
import { AssignButton } from '../schedule/AssignButton';
import { KeyTag } from '../ui';
import { CardTitle, CheckFooter, Columns, Verdict } from './parts';

export interface TestRun {
  moduleId: string;
  /** The tasks the score of the module test is counted from. */
  runTasks: TestQuestion[];
  onScoreSave: (score: number) => void;
}

/**
 * Questions of the module test as one exercise of a lesson, checked together. The answers and results are those of the
 * test, so what was done before the lessons stays done. The exercise is homework as a whole.
 */
export const QuestionSet: React.FC<TestRun & { number: number; exercise: TestExercise }> = ({ moduleId, runTasks, onScoreSave, number, exercise }) => {
  const { t } = useSettings();
  const { questions, passage } = exercise;
  const own = exerciseTarget(moduleId, exercise);
  const { answers, checkedIds, isCorrect, setAnswer, check, tryAgain } = useTestWork(moduleId, runTasks, onScoreSave);
  const phase: WorkPhase = questions.every((q) => checkedIds[q.id]) ? 'checked' : 'idle';
  const complete = questions.every((q) => checkedIds[q.id] || answers[q.id]?.trim());

  // The questions of one text often share their instruction: it is said once, above them.
  const same = questions.length > 1 && questions.every((q) => q.prompt === questions[0].prompt);
  // On the page of a tense the sentences speak for themselves (§5.9): no instruction, unless it holds the sentence to transform.
  const plain = questions.every((q) => q.grammarRef?.part && q.type !== 'key-word-transformation');
  const shared = same && !plain ? questions[0].prompt : undefined;

  const card = (
    <section id={passage ? undefined : blockAnchor(own)} className="card grid scroll-mt-20 gap-4 p-6">
      <div className="grid gap-1">
        <CardTitle action={<AssignButton target={own} />}>{t('unit.exercise', { n: number })}</CardTitle>
        {shared && <p className="text-base leading-6 text-ink-2">{shared}</p>}
      </div>
      <ol className="grid divide-y divide-line-soft">
        {questions.map((q, i) => {
          const checked = !!checkedIds[q.id];
          const target = exerciseTarget(moduleId, q);
          const word = (q.words || q.targetWord) && (
            <div className="flex flex-wrap items-center gap-2 text-sm leading-5 text-ink-2">
              <span>{q.words ? t('test.words') : q.type === 'key-word-transformation' ? t('test.keyWord') : t('test.baseWord')}</span>
              <KeyTag>{q.words ? q.words.join(' / ') : q.targetWord}</KeyTag>
            </div>
          );
          const body = <TaskBody q={q} answer={answers[q.id] ?? ''} isChecked={checked} isCorrect={checked && isCorrect(q)} onAnswer={(v) => setAnswer(q.id, v)} onEnter={() => complete && check(questions)} />;
          return (
            <li key={q.id} id={blockAnchor(target)} className="grid scroll-mt-20 gap-3 py-5 first:pt-0">
              {same || plain ? (
                <div className="flex items-baseline gap-2 text-base leading-relaxed text-ink">
                  <span className="shrink-0 font-semibold tabular-nums">{i + 1}.</span>
                  <div className="grid min-w-0 flex-1 gap-2">
                    {word}
                    {body}
                  </div>
                  {q.level === 'R' && <LevelChip level="R" />}
                  <AssignButton markOnly target={target} />
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p className="flex min-w-0 flex-1 items-start gap-2 text-base leading-6 text-ink">
                      <span className="font-semibold tabular-nums">{i + 1}.</span>
                      <span className="min-w-0">{q.prompt}</span>
                      {q.level === 'R' && <LevelChip level="R" />}
                    </p>
                    <AssignButton markOnly target={target} />
                  </div>
                  {word}
                  <div className="text-base leading-relaxed text-ink">{body}</div>
                </>
              )}
              {checked && <Verdict correct={isCorrect(q)} answer={answersToShow(q)} why={q.explanation} />}
            </li>
          );
        })}
      </ol>
      <CheckFooter
        phase={phase}
        complete={complete}
        hint={t('unit.answerAll')}
        correct={questions.filter(isCorrect).length}
        total={questions.length}
        onCheck={() => check(questions)}
        onReset={() => tryAgain(questions.map((q) => q.id))}
      />
    </section>
  );

  if (!passage) return card;
  const numberOf = (id: string) => questions.findIndex((q) => q.id === id) + 1 || undefined;
  return (
    <div id={blockAnchor(own)} className="scroll-mt-20">
      <Columns>
        <PassageBox passage={passage} title={passage.title} number={numberOf} answers={answers} />
        {card}
      </Columns>
    </div>
  );
};
