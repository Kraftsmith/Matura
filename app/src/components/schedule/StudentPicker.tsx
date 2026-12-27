import React from 'react';
import { Check } from 'lucide-react';
import { useSettings } from '../../useSettings';
import { useUser } from '../../useUser';
import { Chip } from '../ui';

interface StudentPickerProps {
  /** Who can be chosen: the class, unless a lesson has its own participants. */
  people?: { id: string; name: string }[];
  value: string[];
  onChange: (ids: string[]) => void;
  children?: React.ReactNode;
}

/** For whom the homework is: the learners as chips, and everyone at once. `children` is a note under them. */
export const StudentPicker: React.FC<StudentPickerProps> = ({ people, value, onChange, children }) => {
  const { t } = useSettings();
  const { students: klass } = useUser();
  const students = [...(people ?? klass)].sort((a, b) => a.name.localeCompare(b.name, 'pl'));
  const everyone = students.length > 0 && students.every((s) => value.includes(s.id));
  const toggle = (id: string) => onChange(value.includes(id) ? value.filter((x) => x !== id) : [...value, id]);
  return (
    <div className="grid gap-1.5">
      <span className="text-sm leading-5 font-semibold text-ink">{t('hw.forWhom')}</span>
      <div className="flex flex-wrap items-center gap-2">
        {students.map((s) => (
          <button key={s.id} type="button" aria-pressed={value.includes(s.id)} onClick={() => toggle(s.id)} className="cursor-pointer rounded-full">
            <Chip tone={value.includes(s.id) ? 'primary' : 'neutral'}>
              {value.includes(s.id) && <Check aria-hidden className="h-4 w-4" />}
              {s.name}
            </Chip>
          </button>
        ))}
        {students.length > 1 && (
          <button type="button" onClick={() => onChange(everyone ? [] : students.map((s) => s.id))} className="cursor-pointer px-1 text-sm leading-5 font-semibold text-primary hover:underline">
            {t(everyone ? 'hw.nobody' : 'hw.everyone')}
          </button>
        )}
      </div>
      {students.length === 0 && <p className="text-sm leading-5 text-ink-2">{t('cal.noStudents')}</p>}
      {children}
    </div>
  );
};
