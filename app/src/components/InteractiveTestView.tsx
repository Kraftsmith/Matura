import React, { useState } from 'react';
import type { GrammarRule, TestPassage, TestQuestion } from '../types';
import { CheckCircle2, XCircle, RotateCcw, BookOpen } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Button, Chip, KeyTag, OptionCard, InlineInput, onRadioGroupKeyDown, radioTabIndex } from './ui';
import { SaveWork } from './SaveWork';
import { AssignButton } from './schedule/AssignButton';
import { useSettings } from '../useSettings';
import { useProgress } from '../useProgress';
import type { TestWork } from '../progress-context';
import { isTestAnswerCorrect } from '../progressSummary';
import { normalise } from '../text';
import { withTaskResults } from '../progressOps';
import { PASSAGE_GAP, groupTasks } from '../testOrder';
import { pluralForm } from '../i18n';
import { ruleAnchor, taskAnchor, tasksAnchor } from '../grammarAnchors';
import { splitByLevel } from '../levelFilter';
import { FoldedLevel, LevelChip, LevelFilter } from './LevelFilter';
import { useLevelFilter } from '../useLevelFilter';

interface InteractiveTestViewProps {
  moduleId: string;
  questions: TestQuestion[];
  /** When given, tasks are grouped under the rule they check (grammarRef.ruleId). */
  rules?: GrammarRule[];
  /** Texts with gaps; their tasks are shown under them. */
  passages?: TestPassage[];
  moduleTitle: string;
  onScoreSave?: (score: number) => void;
  /** Inside the grammar section: no own page header. */
  embedded?: boolean;
}

export const InteractiveTestView: React.FC<InteractiveTestViewProps> = ({ moduleId, questions, rules = [], passages = [], moduleTitle, onScoreSave, embedded = false }) => {
  const { t } = useSettings();
  const { getModule, updateModule } = useProgress();
  const work = getModule(moduleId).testWork;
  const answers = work?.answers ?? {};
  const checkedIds = work?.checked ?? {};
  const [onlyIncorrectFilter, setOnlyIncorrectFilter] = useState(false);
  const [levelFilter, setLevelFilter] = useLevelFilter();
  const hasBothLevels = questions.some((q) => q.level === 'R') && questions.some((q) => q.level !== 'R');

  const saveWork = (next: Partial<TestWork>) =>
    updateModule(moduleId, (m) => ({ ...m, testWork: { answers: {}, checked: {}, ...m.testWork, ...next } }));

  const handleInputChange = (id: string, value: string) => saveWork({ answers: { ...answers, [id]: value } });
  const handleOptionSelect = (id: string, option: string) => saveWork({ answers: { ...answers, [id]: option } });

  const isQuestionCorrect = (q: TestQuestion): boolean => isTestAnswerCorrect(q, answers[q.id]);

  // Tasks grouped by the rule they check, in the order of the rules; the rest go into one trailing group.
  const { shown: mainTasks, folded: foldedTasks } = splitByLevel(questions, hasBothLevels ? levelFilter : 'all');
  /**
   * The tasks the run is made of: for a basic-level learner the P tasks, the R ones being folded away as extra
   * (Spec - Egzamin i luki §6.2); for the others all of them.
   */
  const runTasks = foldedTasks.length ? mainTasks : questions;

  /**
   * Checks the tasks that are not checked yet. Each keeps a result of its own, so one task can be homework. Once every
   * task has been checked, in one go or one by one, the run is complete and its score is saved, once: it counts how
   * each task came out the first time, so trying one again is practice and does not change it.
   */
  const check = (tasks: TestQuestion[]): number | undefined => {
    const fresh = tasks.filter((q) => !checkedIds[q.id]);
    if (fresh.length === 0) return undefined;
    const checked = { ...checkedIds, ...Object.fromEntries(fresh.map((q) => [q.id, true])) };
    const first = { ...Object.fromEntries(fresh.map((q) => [q.id, isQuestionCorrect(q)])), ...work?.first };
    const complete = !work?.finished && runTasks.every((q) => checked[q.id]);
    const results = fresh.map((q) => ({ id: q.id, answer: answers[q.id] ?? '', correct: isQuestionCorrect(q) }));
    updateModule(moduleId, (m) => withTaskResults({ ...m, testWork: { answers: {}, ...m.testWork, checked, first, finished: complete || m.testWork?.finished } }, results));
    if (!complete) return undefined;
    const score = Math.round((runTasks.filter((q) => first[q.id] ?? isQuestionCorrect(q)).length / runTasks.length) * 100);
    onScoreSave?.(score);
    return score;
  };

  const checkAllQuestions = () => {
    const score = check(runTasks);
    if (score !== undefined && score >= 80) confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
  };

  /** One task again, the rest of the test as it was. */
  const tryAgain = (id: string) => {
    const without = <T,>(map: Record<string, T>) => Object.fromEntries(Object.entries(map).filter(([key]) => key !== id)) as Record<string, T>;
    saveWork({ answers: without(answers), checked: without(checkedIds), finished: work?.finished || runTasks.every((q) => checkedIds[q.id]) });
  };

  const resetTest = () => {
    updateModule(moduleId, (m) => ({ ...m, testWork: undefined }));
    setOnlyIncorrectFilter(false);
  };

  // The score shown is the score the run saves: of the run's tasks.
  const checkedCount = runTasks.filter((q) => checkedIds[q.id]).length;
  const correctCount = runTasks.filter((q) => checkedIds[q.id] && isQuestionCorrect(q)).length;
  const scorePercent = checkedCount > 0 ? Math.round((correctCount / runTasks.length) * 100) : 0;
  const wrongCount = questions.filter((q) => checkedIds[q.id] && !isQuestionCorrect(q)).length;

  const groupsOf = (tasks: TestQuestion[]) => groupTasks(tasks, rules, passages).map((g) => ({
    id: g.rule?.id ?? g.passage?.id ?? 'other',
    title: g.rule?.title ?? g.passage?.title ?? (g.passage ? t('test.passage') : rules.length > 0 ? t('gram.otherGroup') : ''),
    ruleId: g.rule?.id,
    passage: g.passage,
    questions: g.questions,
  }));
  const groups = groupsOf(mainTasks);
  const foldedGroups = groupsOf(foldedTasks);
  // A rule with tasks of both levels has a group in each part; the address of its tasks goes to the first one only.
  const anchoredRules = new Set(groups.map((g) => g.ruleId));

  // Task numbers follow the full test order, whatever the level switch folds away: the homework names use them too.
  const numberOf = new Map<string, number>();
  groupTasks(questions, rules, passages).flatMap((g) => g.questions).forEach((q, i) => numberOf.set(q.id, i + 1));

  const ruleTitle = (q: TestQuestion) => rules.find((r) => r.id === q.grammarRef?.ruleId)?.title ?? q.grammarRef?.topic;

  const visible = (q: TestQuestion) => !onlyIncorrectFilter || (checkedIds[q.id] && !isQuestionCorrect(q));

  return (
    <div className={embedded ? 'grid gap-6' : 'grid gap-8 py-6'}>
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
              {correctCount} / {runTasks.length}
              <span className={`ml-2 text-base font-normal ${checkedCount > 0 && scorePercent >= 80 ? 'text-success' : 'text-ink-2'}`}>{scorePercent}%</span>
            </div>
          </div>
          <Button onClick={checkAllQuestions}>{t('test.checkAll')}</Button>
          <Button variant="secondary" size="icon" onClick={resetTest} title={t('test.restart')} aria-label={t('test.restart')}>
            <RotateCcw className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {questions.some((q) => checkedIds[q.id]) && (
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <div className="flex items-center gap-2">
            <Button size="sm" variant={!onlyIncorrectFilter ? 'primary' : 'secondary'} onClick={() => setOnlyIncorrectFilter(false)}>
              {t('test.all')} ({questions.length})
            </Button>
            <Button size="sm" variant={onlyIncorrectFilter ? 'primary' : 'secondary'} onClick={() => setOnlyIncorrectFilter(true)}>
              {t('test.onlyWrong')} ({wrongCount})
            </Button>
          </div>
          <span className="text-ink-2">
            {t('test.checked')}: {checkedCount} / {runTasks.length}
          </span>
        </div>
      )}

      {hasBothLevels && <LevelFilter value={levelFilter} onChange={setLevelFilter} />}

      {renderGroups(groups, true)}
      {foldedGroups.length > 0 && <FoldedLevel count={foldedTasks.length}>{renderGroups(foldedGroups, false)}</FoldedLevel>}
    </div>
  );

  function renderGroups(list: typeof groups, main: boolean) {
    return list.map((g) => {
        const shown = g.questions.filter(visible);
        if (shown.length === 0) return null;
        return (
          <section key={g.id} id={g.ruleId && (main || !anchoredRules.has(g.ruleId)) ? tasksAnchor(g.ruleId) : undefined} className="grid gap-4 scroll-mt-24">
            {g.title && (
              <div className="flex flex-wrap items-center gap-3 border-b border-line pb-2">
                <h3 className="text-lg leading-7 font-semibold text-ink">{g.title}</h3>
                <span className="text-sm text-ink-2">
                  {g.questions.length} {t(`plural.task${pluralForm(g.questions.length)}`)}
                </span>
                {g.ruleId && (
                  <a href={`#${ruleAnchor(g.ruleId)}`} onClick={(e) => { e.preventDefault(); document.getElementById(ruleAnchor(g.ruleId!))?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }} className="ml-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                    <BookOpen className="h-4 w-4" />
                    {t('test.seeRule')}
                  </a>
                )}
              </div>
            )}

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
                        <AssignButton target={`${moduleId}/gramatyka/test/${q.id}`} />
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
                        onAnswer={(v) => (hasOptions(q) ? handleOptionSelect(q.id, v) : handleInputChange(q.id, v))}
                        onEnter={() => check([q])}
                      />
                    </div>

                    {!isChecked && (
                      <div className="flex justify-end">
                        <Button size="sm" variant="secondary" onClick={() => check([q])} disabled={!currentAnswer.trim()}>
                          {t('test.check')}
                        </Button>
                      </div>
                    )}

                    {isChecked && (
                      <div className="mt-4 grid gap-2 border-t border-line-soft pt-4 text-sm leading-5">
                        <p>
                          <span className="text-ink-2">{t('test.correctAnswer')}: </span>
                          <span className="font-semibold text-success">{q.correctAnswers.join(' / ')}</span>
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
                        <Button size="sm" variant="ghost" className="justify-self-start" onClick={() => tryAgain(q.id)}>
                          <RotateCcw className="h-4 w-4" />
                          {t('srodki.tryAgain')}
                        </Button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      });
  }
};

const hasOptions = (q: TestQuestion) => !!q.options?.length;

/** The task itself: options for the closed formats, a gap for the open ones (Spec - Egzamin i luki §10). */
const TaskBody: React.FC<{ q: TestQuestion; answer: string; isChecked: boolean; isCorrect: boolean; onAnswer: (v: string) => void; onEnter: () => void }> = ({ q, answer, isChecked, isCorrect, onAnswer, onEnter }) => {
  const { t } = useSettings();
  const gap = (
    <InlineInput
      type="text"
      value={answer}
      onChange={(e) => onAnswer(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') onEnter();
      }}
      disabled={isChecked}
      placeholder={t('test.placeholder')}
      aria-label={t('test.answer')}
      state={isChecked ? (isCorrect ? 'correct' : 'wrong') : 'idle'}
      className="mx-1.5"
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
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2" role="radiogroup" aria-label={q.prompt} onKeyDown={onRadioGroupKeyDown}>
          {q.options!.map((option, i) => {
            const selected = answer === option;
            // The same comparison as the check (isTestAnswerCorrect), so the card and the verdict agree.
            const right = q.correctAnswers.some((a) => normalise(a) === normalise(option));
            const state = !isChecked ? (selected ? 'selected' : 'idle') : right ? 'correct' : selected ? 'wrong' : 'idle';
            return (
              <OptionCard key={i} letter={String.fromCharCode(65 + i)} state={state} checked={selected} tabIndex={radioTabIndex(selected, i, q.options!.includes(answer))} disabled={isChecked} onSelect={() => onAnswer(option)}>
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
          {gap}
        </div>
        {limit}
      </div>
    );
  }

  return (
    <div>
      <div className="whitespace-pre-line">
        <span>{q.sentencePrefix}</span>
        {gap}
        <span>{q.sentenceSuffix}</span>
      </div>
      {limit}
    </div>
  );
};

/** A text of the test with its gaps numbered like the tasks, showing what the learner wrote. */
const PassageBox: React.FC<{ passage: TestPassage; number: (id: string) => number | undefined; answers: Record<string, string> }> = ({ passage, number, answers }) => {
  const { t } = useSettings();
  const parts = passage.body.split(PASSAGE_GAP);
  return (
    <div className="grid gap-3 card p-6">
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
