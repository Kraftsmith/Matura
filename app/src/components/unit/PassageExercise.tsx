import React, { useRef } from 'react';
import { Check, X } from 'lucide-react';
import type { TestPassage, TestQuestion } from '../../types';
import { answersToShow } from '../../progressSummary';
import { exerciseTarget } from '../../testOrder';
import { useSettings } from '../../useSettings';
import type { useTestWork } from '../../useTaskWork';
import { AssignButton } from '../schedule/AssignButton';
import { Button, InlineInput, InlineSelect, KeyTag } from '../ui';
import { focusFirstAnswer, focusRetry } from './focus';
import { AnswerFooter, VerdictLine } from './parts';

interface PassageExerciseProps {
  moduleId: string;
  passage: TestPassage;
  /** The tasks of the text, in the order of its gaps. */
  questions: TestQuestion[];
  work: ReturnType<typeof useTestWork>;
  /** The id of a gap's place on the page: a link may lead to one task. */
  anchorOf: (q: TestQuestion) => string;
  /** Before answers are checked. */
  onCheck?: () => void;
  onReset?: () => void;
}

/** The gap `{{id}}` with the mark after it, which must not begin a line. */
const GAP = /(\{\{[^}]+\}\}[.,;:?!]?)/;
const GAP_PARTS = /^\{\{([^}]+)\}\}(.?)$/;

/**
 * A text of the test answered in the text itself: a field in every gap, or a list where there are options. Enter checks
 * one gap, "Sprawdź" all that are filled in; an option picked by pointer is checked at once. The reasons stand under the text.
 */
export const PassageExercise: React.FC<PassageExerciseProps> = ({ moduleId, passage, questions, work, anchorOf, onCheck, onReset }) => {
  const { t } = useSettings();
  const { answers, checkedIds, isCorrect, tallyOf, setAnswer, answer, tryAgain } = work;
  // The arrow keys change a closed list step by step: such a choice waits for "Sprawdź".
  const byKey = useRef(false);
  const open = questions.filter((q) => !checkedIds[q.id]);
  const filled = open.filter((q) => answers[q.id]?.trim());
  // One width for all the fields, so that it says nothing about the answer.
  const width = `calc(${Math.max(8, ...questions.flatMap((q) => q.correctAnswers.map((a) => a.length)))}ch + 1.75rem)`;

  const check = (q: TestQuestion, value: string) => {
    if (!value.trim()) return;
    onCheck?.();
    answer(q, value);
  };

  const gap = (q: TestQuestion, mark: string) => {
    const checked = !!checkedIds[q.id];
    const correct = checked && isCorrect(q);
    const state = !checked ? 'idle' : correct ? 'correct' : 'wrong';
    const label = `${t('vocab.gapLabel')} ${questions.indexOf(q) + 1}`;
    const value = answers[q.id] ?? '';
    return (
      <span key={q.id} id={anchorOf(q)} className={`scroll-mt-24 ${checked ? '' : 'whitespace-nowrap'}`}>
        {q.options?.length ? (
          <InlineSelect
            label={label}
            state={state}
            value={value}
            options={q.options.map((o) => ({ value: o, text: o }))}
            onPointerDown={() => (byKey.current = false)}
            onKeyDown={() => (byKey.current = true)}
            onChange={(v) => (byKey.current || !v ? setAnswer(q, v) : check(q, v))}
          />
        ) : (
          <InlineInput
            type="text"
            aria-label={label}
            state={state}
            value={value}
            readOnly={checked}
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="done"
            style={{ width, minWidth: 0 }}
            className="my-1 h-11 max-w-full align-middle"
            onChange={(e) => setAnswer(q, e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.nativeEvent.isComposing && !checked) check(q, e.currentTarget.value);
            }}
          />
        )}
        {checked && !correct && <b className="ml-1.5 font-semibold text-success">{answersToShow(q)}</b>}
        {mark}
      </span>
    );
  };

  return (
    <div className="grid gap-4">
      <p className="text-base leading-6 text-ink-2">{questions[0].prompt}</p>
      {passage.words && (
        <div role="group" className="flex flex-wrap items-center gap-2" aria-label={t('test.wordBox')}>
          {passage.words.map((w) => (
            <KeyTag key={w}>{w}</KeyTag>
          ))}
        </div>
      )}
      <p lang="en" className="max-w-[80ch] text-base leading-8 whitespace-pre-line text-ink">
        {passage.body.split(GAP).map((part) => {
          const found = GAP_PARTS.exec(part);
          const q = found && questions.find((x) => x.id === found[1]);
          return q ? gap(q, found[2]) : part;
        })}
      </p>
      {/* Homework given before exercises had addresses asks for one gap. */}
      <div className="flex flex-wrap gap-2 empty:hidden">
        {questions.map((q) => (
          <AssignButton key={q.id} markOnly target={exerciseTarget(moduleId, q)} />
        ))}
      </div>
      <ul className="grid max-w-[80ch]">
        {questions.map((q) => {
          const checked = !!checkedIds[q.id];
          const correct = checked && isCorrect(q);
          return (
            <li key={q.id}>
              <VerdictLine>
                {checked && (
                  <p className="flex gap-2 py-1.5 text-sm leading-5 text-ink-2">
                    {correct ? <Check aria-hidden className="h-5 w-5 shrink-0 text-success" /> : <X aria-hidden className="h-5 w-5 shrink-0 text-error" />}
                    <span>
                      <span className="sr-only">{t(correct ? 'unit.good' : 'unit.wrong')} </span>
                      <b lang="en" className="font-semibold text-ink">
                        {answersToShow(q)}
                      </b>
                      . {q.explanation}
                    </span>
                  </p>
                )}
              </VerdictLine>
            </li>
          );
        })}
      </ul>
      <AnswerFooter
        tally={tallyOf(questions)}
        phase={open.length ? 'idle' : 'checked'}
        onReset={() => {
          tryAgain(questions.map((q) => q.id));
          onReset?.();
        }}
      >
        {open.length > 0 && (
          <Button
            disabled={!filled.length}
            onClick={(e) => {
              filled.forEach((q) => check(q, answers[q.id]));
              // The button goes away or cannot be pressed now. A tap does not move on: a phone would open its keyboard.
              if (filled.length === open.length) focusRetry(e.currentTarget);
              else if (e.detail === 0) focusFirstAnswer(e.currentTarget.closest('[data-exercise]'));
            }}
          >
            {t('unit.check')}
          </Button>
        )}
      </AnswerFooter>
    </div>
  );
};
