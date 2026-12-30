import React, { useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { ExamSetItem } from '../../types';
import { pluralForm } from '../../i18n';
import { canSelfAccept, isItemCorrect, isOpen, keyText, openVerdict, optionsOf, placedLetters, type ExamSet } from '../../listeningCheck';
import type { useExamSetWork } from '../../useTaskWork';
import { useSettings } from '../../useSettings';
import { Button, OptionCard, onAnswerGroupKeyDown, radioTabIndex, type OptionState } from '../ui';
import { Explanation } from '../language-use/Explanation';
import { AnswerField, LetterButtons, Verdict, VerdictLine } from '../unit/parts';

export interface ItemRowProps {
  set: ExamSet;
  item: ExamSetItem;
  work: ReturnType<typeof useExamSetWork>;
  showTranslations: boolean;
}

/** One item of a listening or reading set: letters (matching), option cards (multiple choice) or a gap, checked on its own. */
export const ExamItemRow: React.FC<ItemRowProps> = ({ set, item, work, showTranslations }) => {
  const { t } = useSettings();
  const field = useRef<HTMLInputElement | null>(null);
  const value = work.answers[item.id] ?? '';
  const locked = work.isAnswered(item.id);
  // The learner's own answer, not one the key filled in.
  const own = locked && work.isOwn(item.id);
  const accepted = work.selfAccepted.includes(item.id);
  const correct = isItemCorrect(set, item, value, accepted ? [item.id] : []);
  const open = isOpen(set, item);
  const options = optionsOf(set, item);
  const verdict = open ? openVerdict(set, item, value) : undefined;
  const anyChosen = options.some((o) => o.letter === value);
  const [before, after] = (item.prompt ?? '___').split('___');
  const answer = (v: string) => work.answer(item.id, v);

  return (
    <li className="grid gap-2">
      {open ? (
        <div className="grid gap-1">
          <p className="text-base leading-9 text-ink">
            <span className="mr-1.5 font-semibold">{item.id}.</span>
            <AnswerField
              before={before}
              after={after}
              value={value}
              state={!locked ? 'idle' : correct ? 'correct' : 'wrong'}
              label={`${t('listen.yourAnswer')} ${item.id}`}
              inputRef={(el) => {
                field.current = el;
              }}
              onChange={(v) => work.setAnswer(item.id, v)}
              onAnswer={answer}
            />
          </p>
          {(item.answerLanguage || item.maxWords) && (
            <p className="text-sm leading-5 text-ink-2">
              {[item.answerLanguage && t(item.answerLanguage === 'pl' ? 'read.answerPl' : 'read.answerEn'), item.maxWords && t('read.maxWords', { n: item.maxWords, word: t(`plural.word${pluralForm(item.maxWords)}`) })].filter(Boolean).join(' · ')}
            </p>
          )}
        </div>
      ) : (
        <>
          <p className="text-base leading-6 font-semibold text-ink">
            {item.id}. {item.prompt}
          </p>
          {set.options ? (
            <LetterButtons
              label={`${item.id}. ${item.prompt ?? ''}`}
              options={options.map((o) => ({ value: o.letter, text: o.text }))}
              value={value || undefined}
              right={item.answer as string}
              locked={locked}
              taken={placedLetters(set, work.isAnswered)}
              onPick={answer}
            />
          ) : (
            <div role="radiogroup" aria-label={`${item.id}. ${item.prompt ?? ''}`} onKeyDown={onAnswerGroupKeyDown} className="grid gap-2">
              {options.map((o, i) => {
                const chosen = value === o.letter;
                const state: OptionState = !locked ? (chosen ? 'selected' : 'idle') : o.letter === item.answer ? 'correct' : chosen ? 'wrong' : 'idle';
                return (
                  <OptionCard key={o.letter} letter={o.letter} state={state} checked={chosen} tabIndex={radioTabIndex(chosen, i, anyChosen)} locked={locked} onSelect={() => answer(o.letter)}>
                    {o.text}
                  </OptionCard>
                );
              })}
            </div>
          )}
        </>
      )}

      <VerdictLine>
        {locked && (
          <div className="grid gap-1.5">
            {own && verdict === 'empty' && <p className="text-sm leading-5 text-error">{t('srodki.noAnswer')}.</p>}
            {own && verdict === 'tooLong' && <p className="text-sm leading-5 text-error">{t('read.tooLong', { n: item.maxWords ?? 0 })}.</p>}
            <Verdict correct={correct} mark={own ? 'answer' : 'key'} answer={keyText(set, item)} />
            {own && accepted && correct && <p className="text-sm leading-5 font-semibold text-success">{t('read.selfAccepted')}</p>}
            <Explanation text={item.explanation} showTranslations={showTranslations} />
            <p className="text-sm leading-5 text-ink-2">
              {t('read.evidence')}: „<span lang="en">{item.evidence}</span>”
            </p>
            {own && open && item.strict && !correct && value.trim() && <p className="text-sm leading-5 text-ink-2">{t('listen.strict')}</p>}
            {own && verdict === 'wrongLanguage' && item.answerLanguage && <p className="text-sm leading-5 text-ink-2">{t('read.wrongLanguage', { lang: t(item.answerLanguage === 'pl' ? 'read.langPl' : 'read.langEn') })}</p>}
          </div>
        )}
      </VerdictLine>
      {own && work.phase !== 'revealed' && !accepted && canSelfAccept(set, item, value) && (
        <Button
          size="sm"
          variant="secondary"
          className="justify-self-start"
          onClick={() => {
            // The button goes away: the focus goes back to the answer.
            field.current?.focus();
            work.accept(item.id);
          }}
        >
          <CheckCircle2 className="h-4 w-4" />
          {t('read.selfAccept')}
        </Button>
      )}
    </li>
  );
};
