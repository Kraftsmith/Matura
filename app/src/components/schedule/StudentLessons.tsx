import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { homeworkProgress } from '../../homework';
import { byStart, type Lesson } from '../../schedule';
import { formatMoment } from '../../time';
import { useNow } from '../../useNow';
import { useProgress } from '../../useProgress';
import { useSchedule } from '../../useSchedule';
import { useSettings } from '../../useSettings';
import type { ClassStudent } from '../../users';
import { Button, Card, Chip, SectionTitle } from '../ui';
import { LessonFormDialog } from './LessonFormDialog';
import { StatusChip } from './common';
import { useLocale } from './scheduleFormat';

const SUMMARY_CHARS = 120;

interface Props {
  student: ClassStudent;
  lessons: Lesson[];
  onOpenLesson: (id: string) => void;
  onChanged: () => void;
}

/** Tab "Zajęcia" on a learner's page as the teacher sees it: the lessons ahead, then the past ones, the latest first. */
export const StudentLessons: React.FC<Props> = ({ student, lessons, onOpenLesson, onChanged }) => {
  const { t } = useSettings();
  const locale = useLocale();
  const { allStates } = useProgress();
  const schedule = useSchedule();
  const now = useNow();
  const [creating, setCreating] = useState(false);
  const isAhead = (l: Lesson) => l.status === 'planned' && new Date(l.startsAt).getTime() > now;
  const upcoming = lessons.filter(isAhead).sort(byStart);
  const past = lessons.filter((l) => !isAhead(l)).sort(byStart).reverse();

  const row = (l: Lesson) => {
    const hw = l.homework.find((h) => h.students.some((s) => s.id === student.id));
    const p = hw && homeworkProgress(hw, student.id, allStates[student.id]);
    return (
      <li key={l.id} className="grid gap-1 px-5 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => onOpenLesson(l.id)} className="cursor-pointer text-base leading-6 font-semibold text-ink hover:text-primary hover:underline">
            {formatMoment(l.startsAt, locale)}
          </button>
          <StatusChip status={l.status} />
          {l.participants.length > 1 && <span className="text-sm leading-5 text-ink-2">{l.participants.map((x) => x.name).join(', ')}</span>}
          {p && (
            <Chip size="sm" tone={p.complete ? 'success' : p.overdue ? 'error' : 'neutral'}>
              {t('hw.title')}: {t('hwp.countOf', { done: p.done, total: p.total })}
            </Chip>
          )}
        </div>
        {l.summary && <p className="text-sm leading-5 text-ink-2">{l.summary.length > SUMMARY_CHARS ? `${l.summary.slice(0, SUMMARY_CHARS)}…` : l.summary}</p>}
      </li>
    );
  };
  const list = (title: string, items: Lesson[]) =>
    items.length > 0 && (
      <section className="grid gap-4">
        <SectionTitle title={title} />
        <Card padding="none">
          <ul className="divide-y divide-line-soft">{items.map(row)}</ul>
        </Card>
      </section>
    );

  return (
    <>
      <Button variant="secondary" className="justify-self-start" onClick={() => setCreating(true)}>
        <Plus className="h-5 w-5" />
        {t('cal.new')}
      </Button>
      {lessons.length === 0 && <p className="text-base leading-6 text-ink-2">{t('teacher.noLessons')}</p>}
      {list(t('zaj.upcoming'), upcoming)}
      {list(t('zaj.past'), past)}
      {creating && (
        <LessonFormDialog
          mode={{ kind: 'new', studentIds: [student.id] }}
          lessons={schedule.lessons}
          onClose={() => setCreating(false)}
          onSaved={(lesson) => {
            setCreating(false);
            onChanged();
            onOpenLesson(lesson.id);
          }}
        />
      )}
    </>
  );
};
