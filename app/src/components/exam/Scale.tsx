import React from 'react';
import { onRadioGroupKeyDown, radioTabIndex } from '../ui/radioGroup';

/** Points of one criterion with what the chosen number means. `value` is empty until the learner has chosen. */
export const Scale: React.FC<{ title: string; note?: string; meanings: readonly string[]; names?: readonly string[]; value: number | undefined; onChange: (value: number) => void }> = ({ title, note, meanings, names, value, onChange }) => {
  const id = React.useId();
  return (
    <div className="grid gap-2 py-4 first:pt-0 last:pb-0">
      <p id={id} className="text-base leading-6">
        <b className="font-semibold">{title}</b>
        {note && <span className="text-ink-2">, {note}</span>}
      </p>
      <div role="radiogroup" aria-labelledby={id} aria-describedby={`${id}-means`} onKeyDown={onRadioGroupKeyDown} className="flex flex-wrap gap-2">
        {meanings.map((meaning, n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            aria-label={names ? undefined : `${n}${meaning ? `: ${meaning}` : ''}`}
            tabIndex={radioTabIndex(value === n, n, value !== undefined)}
            onClick={() => onChange(n)}
            className={`grid h-11 min-w-11 cursor-pointer place-items-center rounded-lg border px-3 text-base leading-6 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${value === n ? 'border-primary bg-primary-tint' : 'border-ink-2 bg-surface hover:bg-hero'}`}
          >
            {names?.[n] ?? n}
          </button>
        ))}
      </div>
      <p id={`${id}-means`} className="text-base leading-6 text-ink-2 empty:hidden">
        {value === undefined ? '' : meanings[value]}
      </p>
    </div>
  );
};
