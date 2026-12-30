import React, { useRef } from 'react';
import { CheckCircle2, ChevronDown, RotateCcw } from 'lucide-react';
import { blockAnchor } from '../../units';
import { useSettings } from '../../useSettings';
import type { Tally } from '../../answered';
import type { WorkPhase } from '../../useTaskWork';
import { AssignButton } from '../schedule/AssignButton';
import { Button, InlineInput, onAnswerGroupKeyDown, radioTabIndex } from '../ui';
import { RETRY, focusFirstAnswer } from './focus';
import { SaveOffer } from '../SaveOffer';

/** One task on the page of a section: its heading, what to do, and the task (Spec - Lekcje w tematach §5.5). */
export const TaskBlock: React.FC<{ target?: string; title: string; instruction?: string; children: React.ReactNode }> = ({ target, title, instruction, children }) => (
  <section id={target && blockAnchor(target)} className="grid scroll-mt-20 gap-6">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="grid min-w-0 gap-1">
        <h2 className="text-2xl leading-8 font-semibold text-ink">{title}</h2>
        {instruction && <p className="text-base leading-6 text-ink-2">{instruction}</p>}
      </div>
      {target && <AssignButton target={target} />}
    </div>
    {children}
  </section>
);

/** A sentence with the words between ** in bold. */
export const Sentence: React.FC<{ text: string }> = ({ text }) => (
  <span lang="en">
    {text.split('**').map((piece, i) =>
      i % 2 ? (
        <b key={i} className="font-semibold text-primary-hover">
          {piece}
        </b>
      ) : (
        piece
      ),
    )}
  </span>
);

export const Tile: React.FC<{ className: string; note?: string; children: React.ReactNode }> = ({ className, note, children }) => (
  <span className={`inline-grid rounded-lg px-3 py-1.5 ${className}`}>
    <span lang="en" className="font-semibold">
      {children}
    </span>
    {note && <span className="text-sm leading-5 text-ink-2">{note}</span>}
  </span>
);

export const Tiles: React.FC<{ children: React.ReactNode }> = ({ children }) => <div className="flex flex-wrap gap-1.5">{children}</div>;

export const Part: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="grid gap-2.5">
    <h4 className="text-base leading-6 font-semibold text-ink">{title}</h4>
    {children}
  </div>
);

/** Two columns on a desktop, one under the other on a phone; `narrowLeft` for a list beside its questions. */
export const Columns: React.FC<{ narrowLeft?: boolean; wideLeft?: boolean; children: React.ReactNode }> = ({ narrowLeft, wideLeft, children }) => (
  <div className={`grid items-start gap-5 ${narrowLeft ? 'lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]' : wideLeft ? 'lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]' : 'lg:grid-cols-2'}`}>{children}</div>
);

export const Column: React.FC<{ children: React.ReactNode }> = ({ children }) => <div className="grid min-w-0 content-start gap-4">{children}</div>;

export const CardTitle: React.FC<{ children: React.ReactNode; action?: React.ReactNode }> = ({ children, action }) => (
  <div className="flex flex-wrap items-center justify-between gap-3">
    <h3 className="text-xl leading-7 font-semibold text-ink">{children}</h3>
    {action}
  </div>
);

/** A white card of parts that open one by one; the parts are `Fold`s. */
export const FoldCard: React.FC<{ title?: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="card px-6 py-2">
    {title && <h3 className="pt-3 pb-1 text-xl leading-7 font-semibold text-ink">{title}</h3>}
    <div className="divide-y divide-line-soft">{children}</div>
  </section>
);

export const Fold: React.FC<{ title: React.ReactNode; id?: string; lang?: string; open?: boolean; children: React.ReactNode }> = ({ title, id, lang, open, children }) => (
  <details id={id} open={open} className="group/fold scroll-mt-20">
    <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-3 rounded py-2.5 text-base leading-6 font-semibold text-ink hover:text-primary focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
      <span lang={lang}>{title}</span>
      <ChevronDown className="h-5 w-5 shrink-0 text-ink-2 transition-transform group-open/fold:rotate-180" aria-hidden />
    </summary>
    <div className="grid gap-3 pb-4 text-base leading-6 text-ink">{children}</div>
  </details>
);

/**
 * "Dobrze." or the right answer, then why. `mark: 'key'`: the learner did not answer, the key was shown. Stands in a
 * `VerdictLine`, so that a screen reader says it the moment the question is answered.
 */
export const Verdict: React.FC<{ correct: boolean; mark?: 'answer' | 'key'; answer: string; why?: React.ReactNode }> = ({ correct, mark = 'answer', answer, why }) => {
  const { t } = useSettings();
  const good = correct && mark === 'answer';
  return (
    <p className="text-sm leading-5 text-ink-2">
      {!good && mark === 'answer' && <span className="sr-only">{t('unit.wrong')} </span>}
      <b className={`font-semibold ${good || mark === 'key' ? 'text-success' : 'text-error'}`}>{good ? t('unit.good') : t('unit.right', { answer: /[.?!]$/.test(answer) ? answer : `${answer}.` })}</b>
      {why && <> {why}</>}
    </p>
  );
};

/** The place of the verdict under a question. It is there before the answer, or a screen reader would not say what appears in it. */
export const VerdictLine: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <div aria-live="polite" className="empty:sr-only">
    {children}
  </div>
);

/**
 * The end of an exercise whose questions are checked one by one: how many are right so far, and after the last one the
 * result and another try. The exercise carries `data-exercise`, so the focus goes back to its first question.
 */
export const AnswerFooter: React.FC<{ tally: Tally; phase: WorkPhase; onReset: () => void; children?: React.ReactNode }> = ({ tally, phase, onReset, children }) => {
  const { t } = useSettings();
  const ref = useRef<HTMLDivElement>(null);
  const restart = () => {
    const exercise = ref.current?.closest('[data-exercise]');
    onReset();
    focusFirstAnswer(exercise);
  };
  // Hidden, not absent, before the first answer: a screen reader says only what appears in a line it already knows.
  const shown = phase !== 'idle' || tally.answered > 0 || !!children;
  return (
    <div ref={ref} className={shown ? 'grid gap-4' : 'sr-only'}>
      <div className="flex flex-wrap items-center gap-3">
        {phase !== 'checked' && tally.answered > 0 && <span className="text-base leading-6 text-ink-2 tabular-nums">{t('unit.tally', { n: tally.correct, max: tally.answered })}</span>}
        <span aria-live="polite" className="empty:sr-only">
          {phase === 'checked' && (
            <span className="inline-flex items-center gap-1.5 text-base leading-6 font-semibold text-success">
              <CheckCircle2 className="h-5 w-5" aria-hidden />
              {t('unit.done', { n: tally.correct, max: tally.total })}
            </span>
          )}
        </span>
        {phase !== 'idle' && (
          <Button variant="ghost" onClick={restart} {...RETRY}>
            <RotateCcw className="h-4 w-4" aria-hidden />
            {t('vocab.tryAgain')}
          </Button>
        )}
        {children}
      </div>
      <SaveOffer done={phase === 'checked'} />
    </div>
  );
};

/**
 * A sentence with a field, and "Sprawdź" after it. Enter or the button checks what is typed; an empty field is not
 * checked. An answered field keeps the focus and can still be read.
 */
export const AnswerField: React.FC<{
  before?: React.ReactNode;
  after?: React.ReactNode;
  value: string;
  state: 'idle' | 'correct' | 'wrong';
  label: string;
  onChange: (value: string) => void;
  onAnswer: (value: string) => void;
  inputRef?: (el: HTMLInputElement | null) => void;
  lang?: string;
  placeholder?: string;
  className?: string;
}> = ({ before, after, value, state, label, onChange, onAnswer, inputRef, lang, placeholder, className = 'mx-1' }) => {
  const { t } = useSettings();
  const field = useRef<HTMLInputElement>(null);
  const setField = (el: HTMLInputElement | null) => {
    field.current = el;
    inputRef?.(el);
  };
  const locked = state !== 'idle';
  const answer = () => {
    const typed = field.current?.value ?? value;
    if (locked || !typed.trim()) return;
    onAnswer(typed);
    // The button goes away with the answer; the focus must not go with it.
    field.current?.focus();
  };
  return (
    <>
      {before}
      <InlineInput
        ref={setField}
        lang={lang}
        type="text"
        value={value}
        state={state}
        readOnly={locked}
        aria-label={label}
        placeholder={placeholder}
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        className={className}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.nativeEvent.isComposing) answer();
        }}
      />
      {after}
      {!locked && (
        <Button size="sm" variant="secondary" className="ml-2 align-middle" disabled={!value.trim()} aria-label={`${t('unit.check')}: ${label}`} onClick={answer}>
          {t('unit.check')}
        </Button>
      )}
    </>
  );
};

/** The end of an exercise: a hint until every question has an answer, then "Sprawdź", then the result and another try. */
export const CheckFooter: React.FC<{ phase: WorkPhase; complete: boolean; hint: string; correct: number; total: number; onCheck: () => void; onReset: () => void }> = ({ phase, complete, hint, correct, total, onCheck, onReset }) => {
  const { t } = useSettings();
  return (
    <div className="grid gap-4">
      <div aria-live="polite">
        {phase === 'idle' && !complete && <p className="text-base leading-6 text-ink-2">{hint}</p>}
        {phase === 'idle' && complete && <Button onClick={onCheck}>{t('unit.check')}</Button>}
        {phase !== 'idle' && (
          <div className="flex flex-wrap items-center gap-3">
            {phase === 'checked' && (
              <span className="inline-flex items-center gap-1.5 text-base leading-6 font-semibold text-success">
                <CheckCircle2 className="h-5 w-5" aria-hidden />
                {t('unit.done', { n: correct, max: total })}
              </span>
            )}
            <Button variant="ghost" onClick={onReset}>
              <RotateCcw className="h-4 w-4" aria-hidden />
              {t('vocab.tryAgain')}
            </Button>
          </div>
        )}
      </div>
      <SaveOffer done={phase === 'checked'} />
    </div>
  );
};

/** Sentences, replies or headings to choose from, under their letters. */
export const LetterList: React.FC<{ items: { id: string; text: string }[]; cardText?: string }> = ({ items, cardText }) => (
  <ol lang="en" className="grid divide-y divide-line-soft">
    {items.map((o, i) => (
      <li key={o.id} className="grid grid-cols-[1.5rem_1fr] gap-x-2 py-2.5 text-base leading-6 text-ink first:pt-0 last:pb-0">
        <span className="font-semibold">{String.fromCharCode(65 + i)}</span>
        <span data-card-text={cardText}>{o.text}</span>
      </li>
    ))}
  </ol>
);

/**
 * The answer to a matching question: one letter of the list, checked when pressed. `taken`: the letters whose place is
 * known from the questions answered before. A letter that was a wrong answer is not among them, it may fit elsewhere.
 */
export const LetterButtons: React.FC<{ label: string; options: { value: string; text: string }[]; value?: string; right: string; locked: boolean; taken: Set<string>; onPick: (value: string) => void }> = ({ label, options, value, right, locked, taken, onPick }) => {
  const anyChosen = options.some((o) => o.value === value);
  const tone = (option: string) => {
    const chosen = option === value;
    if (locked) {
      if (option === right) return 'border-success bg-success-tint text-success';
      return chosen ? 'border-error bg-error-tint text-error' : 'border-line-soft text-ink-3';
    }
    if (taken.has(option)) return 'border-line-soft text-ink-3';
    return chosen ? 'cursor-pointer border-primary bg-primary-tint text-primary' : 'cursor-pointer border-line text-ink hover:border-ink-2';
  };
  return (
    <div role="radiogroup" aria-label={label} onKeyDown={onAnswerGroupKeyDown} className="flex flex-wrap gap-2">
      {options.map((o, i) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={o.value === value}
          aria-label={`${String.fromCharCode(65 + i)}. ${o.text}`}
          tabIndex={radioTabIndex(o.value === value, i, anyChosen)}
          aria-disabled={locked || taken.has(o.value) || undefined}
          onClick={locked || taken.has(o.value) ? undefined : () => onPick(o.value)}
          className={`grid h-11 w-11 place-items-center rounded-lg border text-base leading-6 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${tone(o.value)}`}
        >
          {String.fromCharCode(65 + i)}
        </button>
      ))}
    </div>
  );
};
