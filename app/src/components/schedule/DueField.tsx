import React from 'react';
import type { SuggestedDue } from '../../homework';
import { addDays, dayOf, formatMoment, fromWarsaw, toLocalInput } from '../../time';
import { useSettings } from '../../useSettings';
import { Chip, TextField } from '../ui';
import { useLocale } from './scheduleFormat';

interface DueFieldProps {
  /** The deadline, an ISO instant. */
  value: string;
  onChange: (dueAt: string) => void;
  /** The deadline for the learners chosen; its lesson becomes a shortcut. */
  suggested: SuggestedDue;
  now: number;
  error?: string;
}

/** The day and hour the homework is due: any date, with the usual ones a click away. Warsaw time, like every date here. */
export const DueField: React.FC<DueFieldProps> = ({ value, onChange, suggested, now, error }) => {
  const { t } = useSettings();
  const locale = useLocale();
  const today = dayOf(new Date(now));
  const shortcuts = [
    ...(suggested.lesson ? [{ label: t('hw.dueNextLesson', { when: formatMoment(suggested.lesson.startsAt, locale) }), dueAt: suggested.lesson.startsAt }] : []),
    { label: t('hw.dueTomorrow'), dueAt: fromWarsaw(addDays(today, 1), '23:59') },
    { label: t('hw.dueWeek'), dueAt: fromWarsaw(addDays(today, 7), '23:59') },
  ];

  return (
    <div className="grid gap-2">
      <TextField
        label={t('hw.deadline')}
        error={error}
        type="datetime-local"
        value={toLocalInput(value)}
        onChange={(e) => e.target.value && onChange(fromWarsaw(e.target.value.slice(0, 10), e.target.value.slice(11, 16)))}
      />
      <div className="flex flex-wrap gap-2">
        {shortcuts.map((s) => (
          <button key={s.label} type="button" aria-pressed={s.dueAt === value} onClick={() => onChange(s.dueAt)} className="cursor-pointer rounded-full">
            <Chip tone={s.dueAt === value ? 'primary' : 'neutral'}>{s.label}</Chip>
          </button>
        ))}
      </div>
    </div>
  );
};
