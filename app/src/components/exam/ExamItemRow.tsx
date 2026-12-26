import { pluralForm } from '../../i18n';
import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { ExamSetItem } from '../../types';
import { canSelfAccept, isItemCorrect, isOpen, keyText, openVerdict, optionsOf, type ExamSet } from '../../listeningCheck';
import { useSettings } from '../../useSettings';
import { Button, InlineInput, OptionCard, onRadioGroupKeyDown, radioTabIndex, type OptionState } from '../ui';
import { Explanation } from '../language-use/Explanation';

/** Before checking, after checking, after "Pokaż odpowiedzi". */
export type SetPhase = 'idle' | 'checked' | 'revealed';

const chipBase =
  'grid h-10 w-10 place-items-center rounded-lg border text-base leading-6 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

export interface ItemRowProps {
  set: ExamSet;
  item: ExamSetItem;
  value: string;
  phase: SetPhase;
  accepted: boolean;
  onChange: (value: string) => void;
  onAccept: () => void;
  showTranslations: boolean;
  /** On a lesson's page: "Dobrze." or the right answer first, as in the other exercises of the lesson. */
  verdictLine?: boolean;
}

/** One item of a listening or reading set: letter chips (matching), option cards (multiple choice) or a gap. */
export const ExamItemRow: React.FC<ItemRowProps> = ({ set, item, value, phase, accepted, onChange, onAccept, showTranslations, verdictLine }) => {
  const { t } = useSettings();
  const locked = phase !== 'idle';
  const correct = isItemCorrect(set, item, value, accepted ? [item.id] : []);
  const open = isOpen(set, item);
  const options = optionsOf(set, item);
  const showKey = locked && (!correct || phase === 'revealed');
  const verdict = open ? openVerdict(set, item, value) : undefined;
  const anyChosen = options.some((o) => o.letter === value);

  return (
    <li className="grid gap-2">
      {open ? (
        <div className="grid gap-1">
          <OpenPrompt item={item} value={value} locked={locked} state={!locked ? 'idle' : correct ? 'correct' : 'wrong'} onChange={onChange} />
          {(item.answerLanguage || item.maxWords) && (
            <p className="text-sm leading-5 text-ink-2">
              {[item.answerLanguage && t(item.answerLanguage === 'pl' ? 'read.answerPl' : 'read.answerEn'), item.maxWords && t('read.maxWords', { n: item.maxWords, word: t(`plural.word${pluralForm(item.maxWords)}`) })].filter(Boolean).join(' · ')}
            </p>
          )}
        </div>
      ) : set.options ? (
        <div className="grid gap-2">
          <p className="text-base leading-6 font-semibold text-ink">
            {item.id}. {item.prompt}
          </p>
          <div role="radiogroup" aria-label={`${item.id}. ${item.prompt ?? ''}`} onKeyDown={onRadioGroupKeyDown} className="flex flex-wrap gap-1.5">
            {options.map((o, i) => {
              const chosen = value === o.letter;
              const tone = locked
                ? chosen
                  ? o.letter === item.answer
                    ? 'border-success bg-success-tint text-success'
                    : 'border-error bg-error-tint text-error'
                  : 'border-line-soft text-ink-3'
                : chosen
                  ? 'cursor-pointer border-primary bg-primary-tint text-primary'
                  : 'cursor-pointer border-line text-ink hover:border-ink-2';
              return (
                <button
                  key={o.letter}
                  type="button"
                  role="radio"
                  aria-checked={chosen}
                  aria-label={`${o.letter}. ${o.text}`}
                  tabIndex={radioTabIndex(chosen, i, anyChosen)}
                  disabled={locked}
                  onClick={() => onChange(chosen ? '' : o.letter)}
                  className={`${chipBase} ${tone}`}
                >
                  {o.letter}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="grid gap-2">
          <p className="text-base leading-6 font-semibold text-ink">
            {item.id}. {item.prompt}
          </p>
          <div role="radiogroup" aria-label={`${item.id}. ${item.prompt ?? ''}`} onKeyDown={onRadioGroupKeyDown} className="grid gap-2">
            {options.map((o, i) => {
              const chosen = value === o.letter;
              const state: OptionState = locked ? (o.letter === item.answer ? (chosen || phase === 'revealed' ? 'correct' : 'idle') : chosen ? 'wrong' : 'idle') : chosen ? 'selected' : 'idle';
              return (
                <OptionCard key={o.letter} letter={o.letter} state={state} checked={chosen} tabIndex={radioTabIndex(chosen, i, anyChosen)} disabled={locked} onSelect={() => onChange(o.letter)}>
                  {o.text}
                </OptionCard>
              );
            })}
          </div>
        </div>
      )}

      {locked && (
        <div className="grid gap-1.5">
          {phase === 'checked' && <p className="sr-only">{t(correct ? 'test.correct' : 'test.wrong')}</p>}
          {verdictLine && correct && phase === 'checked' && <p className="text-sm leading-5 font-semibold text-success">{t('unit.good')}</p>}
          {showKey && (
            <p className="text-sm leading-5 font-semibold text-success">
              {!value.trim() && phase === 'checked' && <span className="font-normal text-error">{t('srodki.noAnswer')}. </span>}
              {phase === 'checked' && verdict === 'tooLong' && <span className="font-normal text-error">{t('read.tooLong', { n: item.maxWords ?? 0 })}. </span>}
              {t('srodki.answer')}: {keyText(set, item)}
            </p>
          )}
          {accepted && correct && <p className="text-sm leading-5 font-semibold text-success">{t('read.selfAccepted')}</p>}
          <p className="text-sm leading-5 text-ink-2">
            {t('read.evidence')}: „{item.evidence}”
          </p>
          {showKey && <Explanation text={item.explanation} showTranslations={showTranslations} />}
          {phase === 'checked' && open && item.strict && !correct && value.trim() && <p className="text-sm leading-5 text-ink-2">{t('listen.strict')}</p>}
          {phase === 'checked' && verdict === 'wrongLanguage' && item.answerLanguage && <p className="text-sm leading-5 text-ink-2">{t('read.wrongLanguage', { lang: t(item.answerLanguage === 'pl' ? 'read.langPl' : 'read.langEn') })}</p>}
          {phase === 'checked' && !accepted && canSelfAccept(set, item, value) && (
            <Button size="sm" variant="secondary" className="justify-self-start" onClick={onAccept}>
              <CheckCircle2 className="h-4 w-4" />
              {t('read.selfAccept')}
            </Button>
          )}
        </div>
      )}
    </li>
  );
};

/** "First meeting: Thursday at ___ in the library" with the gap as a field. */
const OpenPrompt: React.FC<{ item: ExamSetItem; value: string; locked: boolean; state: 'idle' | 'correct' | 'wrong'; onChange: (v: string) => void }> = ({ item, value, locked, state, onChange }) => {
  const { t } = useSettings();
  const [before, after] = (item.prompt ?? '___').split('___');
  return (
    <p className="text-base leading-9 text-ink">
      <span className="mr-1.5 font-semibold">{item.id}.</span>
      {before}
      <InlineInput
        value={value}
        state={state}
        disabled={locked}
        onChange={(e) => onChange(e.target.value)}
        aria-label={`${t('listen.yourAnswer')} ${item.id}`}
        autoComplete="off"
        spellCheck={false}
        className="mx-1"
      />
      {after}
    </p>
  );
};
