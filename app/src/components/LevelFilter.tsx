import React, { useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { LEVEL_CHOICES, nextLevelChoice, type LevelFilterValue } from '../levelFilter';
import { useSettings } from '../useSettings';
import { useUser } from '../useUser';
import { isGuest } from '../guest/guestUser';
import { Button, Callout, Chip } from './ui';

const LABEL: Record<LevelFilterValue, 'level.basic' | 'level.extended' | 'level.all'> = { P: 'level.basic', R: 'level.extended', all: 'level.all' };
const choices = LEVEL_CHOICES.map((value) => ({ value, key: LABEL[value] }));

export const LevelFilter: React.FC<{ value: LevelFilterValue; onChange: (v: LevelFilterValue) => void; className?: string }> = ({ value, onChange, className = '' }) => {
  const { t } = useSettings();
  const buttons = useRef<Partial<Record<LevelFilterValue, HTMLButtonElement | null>>>({});
  const onKeyDown = (e: React.KeyboardEvent) => {
    const next = nextLevelChoice(value, e.key);
    if (!next) return;
    e.preventDefault();
    onChange(next);
    buttons.current[next]?.focus();
  };
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <span className="text-sm leading-5 text-ink-2">{t('level.mine')}:</span>
      <div className="inline-flex gap-1 rounded-lg bg-chip p-1" role="radiogroup" aria-label={t('level.mine')} onKeyDown={onKeyDown}>
        {choices.map((c) => (
          <button
            key={c.value}
            ref={(el) => {
              buttons.current[c.value] = el;
            }}
            type="button"
            role="radio"
            aria-checked={value === c.value}
            tabIndex={value === c.value ? 0 : -1}
            onClick={() => onChange(c.value)}
            className={`cursor-pointer rounded-md px-3 py-1 text-sm leading-5 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary ${
              value === c.value ? 'bg-surface text-ink' : 'text-ink-2 hover:text-ink'
            }`}
          >
            {t(c.key)}
          </button>
        ))}
      </div>
    </div>
  );
};

/**
 * "P" or "R" on a task, with what the level means: on hover for the eye, as text for a screen reader (a plain span
 * cannot carry an aria-label).
 */
export const LevelChip: React.FC<{ level: 'P' | 'R' }> = ({ level }) => {
  const { t } = useSettings();
  const hint = t(level === 'R' ? 'level.chipR' : 'level.chipP');
  return (
    <Chip size="sm" tone={level === 'R' ? 'warning' : 'neutral'} title={hint}>
      <span aria-hidden>{level}</span>
      <span className="sr-only">{hint}</span>
    </Chip>
  );
};

/** R tasks for a basic-level learner: there, but folded. */
export const FoldedLevel: React.FC<{ count: number; children: React.ReactNode }> = ({ count, children }) => {
  const { t } = useSettings();
  if (count === 0) return null;
  return (
    <details className="group grid gap-4">
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg border border-line bg-surface px-5 py-3 text-base leading-6 font-semibold text-ink hover:border-primary [&::-webkit-details-marker]:hidden">
        <ChevronDown className="h-5 w-5 text-ink-2 transition-transform group-open:rotate-180" aria-hidden />
        {t('level.collapsed', { n: count })}
      </summary>
      <div className="mt-4 grid gap-6">{children}</div>
    </details>
  );
};

/** A learner without a level sees everything; this asks them to choose (Spec - Egzamin i luki §6.3). */
export const PickLevelCard: React.FC<{ hasTeacher: boolean; className?: string }> = ({ hasTeacher, className = '' }) => {
  const { t } = useSettings();
  const { user, setAccount } = useUser();
  if (isGuest(user)) {
    return (
      <Callout className={className}>
        <p>{t('level.pickGuest')}.</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {(['podstawowa', 'rozszerzona'] as const).map((level) => (
            <Button key={level} size="sm" variant="secondary" onClick={() => setAccount({ ...user, level })}>
              {t(level === 'rozszerzona' ? 'profile.levelExtended' : 'profile.levelBasic')}
            </Button>
          ))}
        </div>
      </Callout>
    );
  }
  return (
    <Callout className={className}>
      <p>
        {t('level.pick')}
        {hasTeacher && <>. {t('level.pickTeacher')}</>}.
      </p>
      <a href="#profile" className="mt-1 inline-block text-sm leading-5 font-semibold text-primary hover:underline">
        {t('level.pickAction')}
      </a>
    </Callout>
  );
};
