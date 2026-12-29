import React, { useLayoutEffect, useRef } from 'react';
import type { ElementMark } from '../../types';
import { useSettings } from '../../useSettings';
import { COMMUNICATION_MAX, communicationScore } from '../../speaking';
import { onRadioGroupKeyDown, radioTabIndex } from '../ui';
import { SaveOffer } from '../SaveOffer';

const MARKS: ElementMark[] = ['none', 'addressed', 'developed'];

interface SelfCheckProps {
  /** The four parts of the task, in order: points of the role-play, the description and questions, the choice and questions. */
  elements: string[];
  marks: ElementMark[] | undefined;
  onChange: (marks: ElementMark[]) => void;
  /** Heading level inside the page. */
  title?: string;
  /** Inside a card of the lesson: no frame and no notes, the score beside the heading. */
  plain?: boolean;
  /** One of the three tasks of a mock exam, which goes on after it: no offer of an account here. */
  inMock?: boolean;
}

/**
 * "Sprawdź się jak egzaminator" for an oral task (Spec - Egzamin i luki §7.2, step 4): one mark per part, and the
 * points of TABELA A (Informator 2024/2025, s. 11) as a pointer, not a grade. The score shows once every part is marked.
 */
export const SelfCheck: React.FC<SelfCheckProps> = ({ elements, marks, onChange, title, plain, inMock }) => {
  const { t } = useSettings();
  const current = marks ?? [];
  const complete = elements.every((_, i) => !!current[i]);
  // Marks set before the next render build on each other, not on the marks of this render.
  const latest = useRef(current);
  useLayoutEffect(() => {
    latest.current = marks ?? [];
  }, [marks]);
  const set = (i: number, m: ElementMark) => {
    const next = elements.map((_, j) => (j === i ? m : latest.current[j])) as ElementMark[];
    latest.current = next;
    onChange(next);
  };

  return (
    <section className={plain ? 'grid gap-3' : 'grid gap-3 rounded-lg border border-line bg-surface p-5'} aria-label={title ?? t('speak.self.title')}>
      {plain ? (
        <h4 className="flex items-baseline justify-between gap-3 border-b border-line-soft pb-2 text-base leading-6 font-semibold text-ink">
          {title ?? t('speak.self.title')}
          <span className="text-success tabular-nums" aria-live="polite">
            {complete && `${communicationScore(current)}/${COMMUNICATION_MAX}`}
          </span>
        </h4>
      ) : (
        <div className="grid gap-1">
          <h3 className="text-lg leading-7 font-semibold text-ink">{title ?? t('speak.self.title')}</h3>
          <p className="text-sm leading-5 text-ink-2">{t('speak.self.hint')}</p>
        </div>
      )}
      <ol className="grid gap-2">
        {elements.map((label, i) => (
          <li key={i} className={`${plain ? 'grid' : 'flex flex-wrap items-center justify-between'} gap-2 border-b border-line-soft pb-2 last:border-b-0 last:pb-0`}>
            <span className="text-base leading-6 text-ink">
              <span className="text-ink-2">{i + 1}.</span> {label}
            </span>
            <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-1" onKeyDown={onRadioGroupKeyDown}>
              {MARKS.map((m, k) => {
                const on = current[i] === m;
                return (
                  <button
                    key={m}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    tabIndex={radioTabIndex(on, k, !!current[i])}
                    onClick={() => set(i, m)}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-sm leading-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      on
                        ? m === 'developed'
                          ? 'border-success bg-success-tint font-semibold text-success'
                          : m === 'addressed'
                            ? 'border-primary bg-primary-tint font-semibold text-primary'
                            : 'border-ink-2 bg-chip font-semibold text-ink'
                        : 'border-line bg-surface text-ink hover:border-primary'
                    }`}
                  >
                    {t(`speak.self.${m}`)}
                  </button>
                );
              })}
            </div>
          </li>
        ))}
      </ol>
      {!plain && complete && (
        <p className="text-base leading-6 font-semibold text-ink" aria-live="polite">
          {t('speak.self.score', { n: communicationScore(current), max: COMMUNICATION_MAX })}
        </p>
      )}
      {!plain && <p className="text-sm leading-5 text-ink-2">
        {t('speak.self.note')} <span className="text-ink-3">{t('speak.self.source')}.</span>
      </p>}
      {!inMock && <SaveOffer done={complete} />}
    </section>
  );
};
