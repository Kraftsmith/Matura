import React, { useState } from 'react';
import { suggestDue } from '../../homework';
import type { Assignment } from '../../homeworkBoard';
import { assignFromCourse } from '../../scheduleApi';
import { formatMoment } from '../../time';
import { useNow } from '../../useNow';
import { useSchedule } from '../../useSchedule';
import { useSettings } from '../../useSettings';
import { useUser } from '../../useUser';
import { Button, Chip, Dialog, TextField } from '../ui';
import { DueField } from './DueField';
import { useItemLabel, useLocale } from './scheduleFormat';

interface AssignDialogProps {
  /** Route of the exercise or page being assigned. */
  target: string;
  /** Where it is homework already. */
  given: Assignment[];
  /** The learner chosen in the lesson bar, if any. */
  initialStudent?: string;
  onClose: () => void;
}

/** "Zadaj" next to an exercise: mark it as homework for the learners chosen, with a date. */
const AssignDialog: React.FC<AssignDialogProps> = ({ target, given, initialStudent, onClose }) => {
  const { t } = useSettings();
  const locale = useLocale();
  const { students } = useUser();
  const { lessons, refresh } = useSchedule();
  const label = useItemLabel();
  const now = useNow();
  const [studentIds, setStudentIds] = useState<string[]>(initialStudent ? [initialStudent] : students.length === 1 ? [students[0].id] : []);
  const [ownDue, setOwnDue] = useState<string>();
  const [comment, setComment] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<string>();
  const [error, setError] = useState(false);

  const suggested = suggestDue(studentIds, lessons, now);
  // Follows the next lesson of whoever is chosen until the teacher sets a date.
  const dueAt = ownDue ?? suggested.dueAt;
  const past = new Date(dueAt).getTime() <= now;
  const nameOf = (id: string) => students.find((s) => s.id === id)?.name ?? '';
  const everyone = students.every((s) => studentIds.includes(s.id));
  const toggle = (id: string) => setStudentIds((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
  // For this very date some of them have it already: the server leaves them out.
  const again = given.find((a) => a.dueAt === dueAt)?.learners.filter((l) => studentIds.includes(l.id)) ?? [];
  const fresh = studentIds.filter((id) => !again.some((l) => l.id === id));

  const submit = async () => {
    setBusy(true);
    setError(false);
    try {
      await assignFromCourse({ studentIds, target, text: comment.trim(), dueAt });
      await refresh();
      setDone(t('hw.assignedDue', { who: fresh.map(nameOf).join(', '), date: formatMoment(dueAt, locale) }));
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog
      title={t('hw.assignTitle')}
      onClose={onClose}
      footer={
        done ? (
          <Button onClick={onClose}>{t('misc.close')}</Button>
        ) : (
          <>
            <Button disabled={busy || past || fresh.length === 0} onClick={() => void submit()}>
              {t(busy ? 'save.saving' : 'hw.assign')}
            </Button>
            <Button variant="secondary" onClick={onClose}>
              {t('add.cancel')}
            </Button>
            {error && <span className="text-sm leading-5 text-error">{t('hw.saveFailed')}</span>}
          </>
        )
      }
    >
      <p className="text-base leading-6 font-semibold text-ink">{label({ kind: 'link', target, text: '' })}</p>

      {done ? (
        <p role="status" className="text-base leading-6 text-success">
          {done}
        </p>
      ) : (
        <>
          {given.length > 0 && (
            <div className="grid gap-1 rounded-lg bg-hero px-4 py-3 text-sm leading-5">
              <p className="font-semibold text-ink">{t('hw.alreadyGiven')}</p>
              <ul className="grid gap-1 text-ink-2">
                {given.map((a) => (
                  <li key={a.homeworkId}>
                    {formatMoment(a.dueAt, locale)} · {a.learners.map((l) => `${nameOf(l.id)}${l.done ? ' ✓' : ''}`).join(', ')}
                  </li>
                ))}
              </ul>
              <a href="#zadania" onClick={onClose} className="justify-self-start font-semibold text-primary hover:underline">
                {t('hw.changeInPanel')}
              </a>
            </div>
          )}

          <div className="grid gap-1.5">
            <span className="text-sm leading-5 font-semibold text-ink">{t('hw.forWhom')}</span>
            <div className="flex flex-wrap items-center gap-2">
              {students.map((s) => (
                <button key={s.id} type="button" aria-pressed={studentIds.includes(s.id)} onClick={() => toggle(s.id)} className="cursor-pointer rounded-full">
                  <Chip tone={studentIds.includes(s.id) ? 'primary' : 'neutral'}>{s.name}</Chip>
                </button>
              ))}
              {students.length > 1 && (
                <button type="button" onClick={() => setStudentIds(everyone ? [] : students.map((s) => s.id))} className="cursor-pointer px-1 text-sm leading-5 font-semibold text-primary hover:underline">
                  {t(everyone ? 'hw.nobody' : 'hw.everyone')}
                </button>
              )}
            </div>
            {students.length === 0 && <p className="text-sm leading-5 text-ink-2">{t('cal.noStudents')}</p>}
            {again.length > 0 && <p className="text-sm leading-5 text-ink-2">{t('hw.alreadyThatDay', { who: again.map((l) => nameOf(l.id)).join(', ') })}</p>}
          </div>

          <DueField value={dueAt} onChange={setOwnDue} suggested={suggested} now={now} error={past ? t('hw.duePast') : undefined} />

          <TextField label={t('hw.commentLabel')} placeholder={t('hw.comment')} maxLength={200} value={comment} onChange={(e) => setComment(e.target.value)} />
        </>
      )}
    </Dialog>
  );
};

export default AssignDialog;
