import React, { lazy, Suspense, useState } from 'react';
import { CheckCircle2, ClipboardCheck, ClipboardList } from 'lucide-react';
import { homeworkItemStatus } from '../../homework';
import { assignmentsOf } from '../../homeworkBoard';
import type { ScheduleValue } from '../../schedule-context';
import { dayOf, formatDate, formatMoment } from '../../time';
import { useFlashcardDialog } from '../../useAddFlashcard';
import { useNow } from '../../useNow';
import { useProgress } from '../../useProgress';
import { useSettings } from '../../useSettings';
import { useUser } from '../../useUser';
import { Button, Chip, type ButtonVariant } from '../ui';
import { namesOf, useLocale } from './scheduleFormat';

// The dialog reaches only the teacher's browser.
const AssignDialog = lazy(() => import('./AssignDialog'));

interface MarkProps {
  target: string;
  schedule: ScheduleValue;
}

/** The teacher marks this exercise as homework, or sees that it is marked: until when and for whom. */
const TeacherMark: React.FC<MarkProps & { variant: ButtonVariant }> = ({ target, variant, schedule }) => {
  const { t } = useSettings();
  const locale = useLocale();
  const { students } = useUser();
  const { allStates } = useProgress();
  const { lessonStudent } = useFlashcardDialog();
  const now = useNow();
  const [open, setOpen] = useState(false);
  const given = assignmentsOf(target, schedule.homework, students.map((s) => s.id), allStates, now);
  const nameOf = (id: string) => ({ id, name: students.find((s) => s.id === id)?.name ?? '' });
  // The nearest deadline still ahead; with none ahead, the late one closest to today.
  const shown = given.find((a) => new Date(a.dueAt).getTime() >= now) ?? given.at(-1);

  return (
    <>
      <Button
        variant={shown ? 'secondary' : variant}
        size="sm"
        className={shown ? 'whitespace-normal! text-left' : ''}
        onClick={() => setOpen(true)}
        title={given.length > 0 ? given.map((a) => `${formatMoment(a.dueAt, locale)}: ${a.learners.map((l) => nameOf(l.id).name).join(', ')}`).join('\n') : t('hw.assignTitle')}
      >
        {shown ? <ClipboardCheck className="h-4 w-4 shrink-0" /> : <ClipboardList className="h-4 w-4 shrink-0" />}
        {shown ? `${t('hw.marked', { date: formatDate(dayOf(shown.dueAt), locale) })} · ${namesOf(shown.learners.map((l) => nameOf(l.id)))}` : t('hw.assign')}
      </Button>
      {open && (
        <Suspense fallback={null}>
          <AssignDialog target={target} given={given} initialStudent={lessonStudent} onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </>
  );
};

/** The learner sees on the exercise itself that it is homework: until when, or that it is done. */
const LearnerMark: React.FC<MarkProps> = ({ target, schedule }) => {
  const { t } = useSettings();
  const locale = useLocale();
  const { state } = useProgress();
  const now = useNow();
  const mine = schedule.myHomework
    .flatMap((h) => {
      const item = h.items.find((i) => i.kind === 'link' && i.target === target);
      if (!item) return [];
      const done = homeworkItemStatus(item, state, h.assignedAt > item.createdAt ? h.assignedAt : item.createdAt, item.tick).state === 'done';
      const late = new Date(h.dueAt).getTime() < now;
      // Done and over: nothing to say about it any more.
      return done && late ? [] : [{ dueAt: h.dueAt, done, late }];
    })
    .sort((a, b) => Number(a.done) - Number(b.done) || a.dueAt.localeCompare(b.dueAt))[0];
  if (!mine) return null;
  return (
    <Chip tone={mine.done ? 'success' : mine.late ? 'error' : 'primary'} className="whitespace-normal!">
      {mine.done ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <ClipboardList className="h-4 w-4 shrink-0" />}
      {mine.done ? t('hw.markDone') : t('hw.markMine', { date: formatMoment(mine.dueAt, locale) })}
    </Chip>
  );
};

/** Which of the two this account gets. Loaded apart from the pages it stands on: see AssignButton. */
const AssignMarks: React.FC<{ target: string; variant: ButtonVariant; schedule: ScheduleValue; markOnly?: boolean }> = ({ target, variant, schedule, markOnly }) => {
  const { user } = useUser();
  if (user.role === 'teacher' && markOnly) return null;
  return user.role === 'teacher' ? <TeacherMark target={target} variant={variant} schedule={schedule} /> : <LearnerMark target={target} schedule={schedule} />;
};

export default AssignMarks;
