import React, { useEffect, useRef, useState } from 'react';
import type { GrammarRule, TestPassage, TestQuestion } from '../types';
import { CheckCircle2, XCircle, RotateCcw, BookOpen } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Button, Chip, KeyTag, OptionCard, onAnswerGroupKeyDown, radioTabIndex } from './ui';
import { SaveWork } from './SaveWork';
import { AssignButton } from './schedule/AssignButton';
import { answersToShow } from '../progressSummary';
import { useSettings } from '../useSettings';
import { GRAMMAR_PASS_SCORE } from '../progress-context';
import { useProgress } from '../useProgress';
import { useTestWork } from '../useTaskWork';
import { normalise } from '../text';
import { PASSAGE_GAP, exerciseTarget, testExercises, type TestExercise } from '../testOrder';
import { pluralForm } from '../i18n';
import { ruleAnchor, taskAnchor, tasksAnchor } from '../grammarAnchors';
import { splitByLevel } from '../levelFilter';
import { FoldedLevel, LevelChip, LevelFilter } from './LevelFilter';
import { useLevelFilter } from '../useLevelFilter';
import { focusFirstAnswer } from './unit/focus';
import { AnswerField, AnswerFooter, VerdictLine } from './unit/parts';

interface InteractiveTestViewProps {
  moduleId: string;
  questions: TestQuestion[];
  /** When given, tasks are grouped under the rule they check (grammarRef.ruleId). */
  rules?: GrammarRule[];
  /** Texts with gaps; their tasks are shown under them. */
  passages?: TestPassage[];
  moduleTitle: string;
  /** Inside the grammar section: no own page header. */
  embedded?: boolean;
}

export const InteractiveTestView: React.FC<InteractiveTestViewProps> = ({ moduleId, questions, rules = [], passages = [], moduleTitle, embedded = false }) => {
  const { t } = useSettings();
  const { getModule, updateModule } = useProgress();
  const [onlyIncorrectFilter, setOnlyIncorrectFilter] = useState(false);
  const [levelFilter, setLevelFilter] = useLevelFilter();
  const hasBothLevels = questions.some((q) => q.level === 'R') && questions.some((q) => q.level !== 'R');

  const { shown: mainTasks, folded: foldedTasks } = splitByLevel(questions, hasBothLevels ? levelFilter : 'all');
  const runTasks = foldedTasks.length ? mainTasks : questions;
  const { answers, checkedIds, isCorrect: isQuestionCorrect, tallyOf, setAnswer, answer, tryAgain } = useTestWork(moduleId, runTasks);

  // The run's score is saved with its last answer: a good one is celebrated when it is given, not when the page opens.
  const { test } = getModule(moduleId);
  const attempts = test?.attempts ?? 0;
  const last = test?.last ?? 0;
  const attemptsBefore = useRef<number>(undefined);
  useEffect(() => {
    if (attemptsBefore.current === undefined || attempts <= attemptsBefore.current) return;
    attemptsBefore.current = undefined;
    if (last >= GRAMMAR_PASS_SCORE) confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
  }, [attempts, last]);

  const root = useRef<HTMLDivElement>(null);
  const resetTest = () => {
    updateModule(moduleId, (m) => ({ ...m, testWork: undefined }));
    setOnlyIncorrectFilter(false);
    focusFirstAnswer(root.current?.querySelector('[data-exercise]'));
  };

  const { answered: checkedCount, correct: correctCount, total } = tallyOf(runTasks);
  const complete = checkedCount === total;
  const scorePercent = Math.round((correctCount / total) * 100);
  const wrongCount = questions.filter((q) => checkedIds[q.id] && !isQuestionCorrect(q)).length;

  // The exercises of the test, each with a heading: by the rule they check, by their text, the rest last.
  const exercises = testExercises({ id: moduleId, testQuestions: questions, grammarRules: rules, testPassages: passages });
  const titleOf = ({ rule, part, passage, unit, answer, hasTwin }: TestExercise) => {
    const title = rule?.title ?? passage?.title ?? t(passage ? 'test.passage' : 'gram.otherGroup');
    const place = part === 'exceptions' ? rule?.tense?.exceptions?.titlePl : part ? t(`tense.${part}`) : unit?.titlePl;
    return `${place ? `${title}: ${place}` : title}${hasTwin ? ` (${t(`answer.${answer}`)})` : ''}`;
  };
  const folded = new Set(foldedTasks);
  const groups = exercises.filter((e) => !folded.has(e.questions[0]));
  const foldedGroups = exercises.filter((e) => folded.has(e.questions[0]));
  // A rule may have several exercises; the address of its tasks goes to the first one only.
  const firstOfRule = new Map([...groups, ...foldedGroups].reverse().map((e) => [e.rule?.id, e.id]));

  // Task numbers follow the full test order, whatever the level switch folds away: the homework names use them too.
  const numberOf = new Map<string, number>();
  exercises.flatMap((e) => e.questions).forEach((q, i) => numberOf.set(q.id, i + 1));

  const ruleTitle = (q: TestQuestion) => rules.find((r) => r.id === q.grammarRef?.ruleId)?.title ?? q.grammarRef?.topic;

  const visible = (q: TestQuestion) => !onlyIncorrectFilter || (checkedIds[q.id] && !isQuestionCorrect(q));

  return (
    <div ref={root} className={embedded ? 'grid gap-6' : 'grid gap-8 py-6'}>
      <div className="flex flex-col items-start justify-between gap-6 card p-6 sm:p-8 md:flex-row md:items-center">
        <div>
          {!embedded && (
            <>
              <span className="text-sm text-ink-2">{t('gram.testKicker')}</span>
              <h2 className="mt-1 text-2xl font-semibold text-ink">
                {t('test.header')}: {moduleTitle}
              </h2>
            </>
          )}
          <p className={`text-sm text-ink-2 ${embedded ? '' : 'mt-1'}`}>{t('test.count', { n: questions.length })}</p>
          <SaveWork active={Object.values(answers).some(Boolean)} className="mt-3" />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="mr-2">
            <div className="text-sm text-ink-2">{t('test.score')}</div>
            <div className="text-2xl leading-8 font-semibold tabular-nums text-ink">
              {correctCount} / {checkedCount}
              {complete && <span className={`ml-2 text-base font-normal ${scorePercent >= GRAMMAR_PASS_SCORE ? 'text-success' : 'text-ink-2'}`}>{scorePercent}%</span>}
            </div>
          </div>
          {complete && (
            <Button variant="secondary" size="icon" onClick={resetTest} title={t('test.restart')} aria-label={t('test.restart')}>
              <RotateCcw className="h-5 w-5" />
            </Button>
          )}
        </div>
      </div>

      {/* Always here: appearing with the first answer it would push the questions down. */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <div className="flex items-center gap-2">
          <Button size="sm" variant={!onlyIncorrectFilter ? 'primary' : 'secondary'} onClick={() => setOnlyIncorrectFilter(false)}>
            {t('test.all')} ({questions.length})
          </Button>
          <Button size="sm" variant={onlyIncorrectFilter ? 'primary' : 'secondary'} disabled={!wrongCount && !onlyIncorrectFilter} onClick={() => setOnlyIncorrectFilter(true)}>
            {t('test.onlyWrong')} ({wrongCount})
          </Button>
        </div>
        <span className="text-ink-2">
          {t('test.checked')}: {checkedCount} / {runTasks.length}
        </span>
      </div>

      {hasBothLevels && <LevelFilter value={levelFilter} onChange={setLevelFilter} />}

      {renderGroups(groups)}
      {foldedGroups.length > 0 && <FoldedLevel count={foldedTasks.length}>{renderGroups(foldedGroups)}</FoldedLevel>}
    </div>
  );

  function renderGroups(list: TestExercise[]) {
    return list.map((g) => {
        const shown = g.questions.filter(visible);
        if (shown.length === 0) return null;
        return (
          <section key={g.id} id={taskAnchor(g.id)} data-exercise className="grid gap-4 scroll-mt-24">
            <div id={g.rule && firstOfRule.get(g.rule.id) === g.id ? tasksAnchor(g.rule.id) : undefined} className="flex scroll-mt-24 flex-wrap items-center gap-3 border-b border-line pb-2">
              <h3 className="text-lg leading-7 font-semibold text-ink">{titleOf(g)}</h3>
              {hasBothLevels && <LevelChip level={g.level} />}
              <span className="text-sm text-ink-2">
                {g.questions.length} {t(`plural.task${pluralForm(g.questions.length)}`)}
              </span>
              <div className="ml-auto flex flex-wrap items-center gap-3">
                {g.rule && (
                  <a href={`#${ruleAnchor(g.rule.id)}`} onClick={(e) => { e.preventDefault(); document.getElementById(ruleAnchor(g.rule!.id))?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }} className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                    <BookOpen className="h-4 w-4" />
                    {t('test.seeRule')}
                  </a>
                )}
                <AssignButton target={exerciseTarget(moduleId, g)} />
              </div>
            </div>

            {g.passage && <PassageBox passage={g.passage} number={(id) => numberOf.get(id)} answers={answers} />}

            <div className="grid gap-6">
              {shown.map((q) => {
                const isChecked = !!checkedIds[q.id];
                const isCorrect = isChecked && isQuestionCorrect(q);
                const currentAnswer = answers[q.id] || '';

                return (
                  <div key={q.id} id={taskAnchor(q.id)} className={`card scroll-mt-24 border p-6 ${isChecked ? (isCorrect ? 'border-success' : 'border-error') : 'border-line'}`}>
                    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-sm text-ink-2">
                          <span className="font-semibold text-ink">
                            {t('test.task')} {numberOf.get(q.id)}
                          </span>
                          <Chip size="sm">{t(`type.${q.type}` as const)}</Chip>
                          <LevelChip level={q.level} />
                        </div>
                        <h4 className="pt-1 text-base font-semibold text-ink">{q.prompt}</h4>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 sm:shrink-0 sm:flex-col sm:items-end">
                        {isChecked &&
                          (isCorrect ? (
                            <Chip tone="success">
                              <CheckCircle2 className="h-4 w-4" /> {t('test.correct')}
                            </Chip>
                          ) : (
                            <Chip tone="error">
                              <XCircle className="h-4 w-4" /> {t('test.wrong')}
                            </Chip>
                          ))}
                        <AssignButton markOnly target={exerciseTarget(moduleId, q)} />
                      </div>
                    </div>

                    {q.words && (
                      <div className="mb-3 flex flex-wrap items-center gap-2 text-sm text-ink-2">
                        <span>{t('test.words')}</span>
                        <KeyTag>{q.words.join(' / ')}</KeyTag>
                      </div>
                    )}

                    {q.targetWord && (
                      <div className="mb-3 flex items-center gap-2 text-sm text-ink-2">
                        <span>{q.type === 'key-word-transformation' ? t('test.keyWord') : t('test.baseWord')}</span>
                        <KeyTag>{q.targetWord}</KeyTag>
                      </div>
                    )}

                    <div className="mb-4 text-base leading-relaxed text-ink">
                      <TaskBody
                        q={q}
                        answer={currentAnswer}
                        isChecked={isChecked}
                        isCorrect={isCorrect}
                        onAnswer={(v) => setAnswer(q, v)}
                        onCheck={(v) => {
                          attemptsBefore.current = attempts;
                          answer(q, v);
                        }}
                      />
                    </div>

                    <VerdictLine>
                      {isChecked && (
                        <div className="mt-4 grid gap-2 border-t border-line-soft pt-4 text-sm leading-5">
                          <p className="sr-only">{t(isCorrect ? 'unit.good' : 'unit.wrong')}</p>
                          <p>
                            <span className="text-ink-2">{t('test.correctAnswer')}: </span>
                            <span className="font-semibold text-success">{answersToShow(q)}</span>
                          </p>
                          <p className="text-ink-2">
                            <span className="font-semibold text-ink">{t('test.explanation')}: </span>
                            {q.explanation}
                          </p>
                          {q.grammarRef && (
                            <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                              <span className="inline-flex items-center gap-1.5 text-ink-2">
                                <BookOpen className="h-4 w-4" />
                                {t('test.rule')}: {ruleTitle(q)}
                              </span>
                              {q.grammarRef.ruleId && (
                                <button
                                  type="button"
                                  onClick={() => document.getElementById(ruleAnchor(q.grammarRef!.ruleId!))?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                                  className="cursor-pointer font-semibold text-primary hover:underline"
                                >
                                  {t('test.seeRule')}
                                </button>
                              )}
                            </p>
                          )}
                        </div>
                      )}
                    </VerdictLine>
                  </div>
                );
              })}
            </div>
            <AnswerFooter
              tally={tallyOf(g.questions)}
              phase={g.questions.every((q) => checkedIds[q.id]) ? 'checked' : 'idle'}
              onReset={() => {
                tryAgain(g.questions.map((q) => q.id));
                // The questions to answer again are not wrong ones any more: the filter would hide them.
                setOnlyIncorrectFilter(false);
              }}
            />
          </section>
        );
      });
  }
};

const hasOptions = (q: TestQuestion) => !!q.options?.length;

/** The task itself: options for the closed formats, a gap for the open ones (Spec - Egzamin i luki §10). An option is checked when pressed, a gap by Enter or its button. */
export const TaskBody: React.FC<{ q: TestQuestion; answer: string; isChecked: boolean; isCorrect: boolean; onAnswer: (v: string) => void; onCheck: (v: string) => void }> = ({ q, answer, isChecked, isCorrect, onAnswer, onCheck }) => {
  const { t } = useSettings();
  const gap = (before?: React.ReactNode, after?: React.ReactNode) => (
    <AnswerField
      before={before}
      after={after}
      lang="en"
      value={answer}
      state={isChecked ? (isCorrect ? 'correct' : 'wrong') : 'idle'}
      label={t('test.answer')}
      placeholder={t('test.placeholder')}
      className="mx-1.5"
      onChange={onAnswer}
      onAnswer={onCheck}
    />
  );
  const limit = q.maxWords ? <p className="mt-2 text-sm leading-5 text-ink-2">{t('test.maxWords', { n: q.maxWords, word: t(`plural.word${pluralForm(q.maxWords)}`) })}</p> : null;

  if (hasOptions(q)) {
    return (
      <div>
        <div className="mb-4 whitespace-pre-line">
          {q.sentencePrefix}
          {q.type === 'closest-meaning' ? (
            <mark className="mx-1 rounded bg-primary-tint px-1 font-semibold text-ink">{q.highlight}</mark>
          ) : (
            <span className="mx-1 font-semibold text-primary underline underline-offset-4">{answer || '______'}</span>
          )}
          {q.sentenceSuffix}
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2" role="radiogroup" aria-label={q.prompt} onKeyDown={onAnswerGroupKeyDown}>
          {q.options!.map((option, i) => {
            const selected = answer === option;
            // The same comparison as the check (isTestAnswerCorrect), so the card and the verdict agree.
            const right = q.correctAnswers.some((a) => normalise(a) === normalise(option));
            const state = !isChecked ? (selected ? 'selected' : 'idle') : right ? 'correct' : selected ? 'wrong' : 'idle';
            return (
              <OptionCard key={i} letter={String.fromCharCode(65 + i)} state={state} checked={selected} tabIndex={radioTabIndex(selected, i, q.options!.includes(answer))} locked={isChecked} onSelect={() => onCheck(option)}>
                {option}
              </OptionCard>
            );
          })}
        </div>
      </div>
    );
  }

  if (q.sentences?.length) {
    return (
      <div className="grid gap-2">
        <ol className="grid list-decimal gap-1 pl-5">
          {q.sentences.map((sentence, i) => (
            <li key={i}>{sentence}</li>
          ))}
        </ol>
        <div className="flex flex-wrap items-center gap-1">
          <span className="text-sm text-ink-2">{t('test.oneWord')}</span>
          {gap()}
        </div>
        {limit}
      </div>
    );
  }

  return (
    <div>
      <div className="whitespace-pre-line">
        {gap(<span>{q.sentencePrefix}</span>, <span>{q.sentenceSuffix}</span>)}
      </div>
      {limit}
    </div>
  );
};

/** A text of the test with its gaps numbered like the tasks, showing what the learner wrote. */
export const PassageBox: React.FC<{ passage: TestPassage; number: (id: string) => number | undefined; answers: Record<string, string>; title?: string }> = ({ passage, number, answers, title }) => {
  const { t } = useSettings();
  const parts = passage.body.split(PASSAGE_GAP);
  return (
    <div className="grid gap-3 card p-6">
      {title && <h3 className="text-xl leading-7 font-semibold text-ink">{title}</h3>}
      {passage.words && (
        <div className="flex flex-wrap items-center gap-2" aria-label={t('test.wordBox')}>
          {passage.words.map((w) => (
            <KeyTag key={w}>{w}</KeyTag>
          ))}
        </div>
      )}
      <p className="text-base leading-8 whitespace-pre-line text-ink">
            {parts.map((part, i) =>
              i % 2 === 0 ? (
                <React.Fragment key={i}>{part}</React.Fragment>
              ) : (
                <span key={i} className="mx-0.5 inline-flex items-center rounded-md border border-dashed border-primary bg-primary-tint px-2 text-sm leading-6 font-semibold text-primary">
                  {number(part)}. {answers[part] || '…'}
                </span>
              ),
            )}
          </p>
    </div>
  );
};
