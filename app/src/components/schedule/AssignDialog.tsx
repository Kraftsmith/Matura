import React, { useState } from 'react';
import { suggestDue } from '../../homework';
import type { Assignment } from '../../homeworkBoard';
import { assignFromCourse } from '../../scheduleApi';
import { formatMoment } from '../../time';
import { useNow } from '../../useNow';
import { useSchedule } from '../../useSchedule';
import { useSettings } from '../../useSettings';
import { useUser } from '../../useUser';
import { Button, Dialog, TextField } from '../ui';
import { DueField } from './DueField';
import { StudentPicker } from './StudentPicker';
import { useItemParts, useLocale } from './scheduleFormat';

interface AssignDialogProps {
  /** Route of the exercise or page being assigned. */
  target: string;
  /** Where it is homework already. */
  given: Assignment[];
  /** The learner chosen in the lesson bar, if any. */
  initialStudent?: string;
  /** What to know before giving it. */
  note?: string;
  onClose: () => void;
}

/** "Zadaj" next to an exercise: mark it as homework for the learners chosen, with a date. */
const AssignDialog: React.FC<AssignDialogProps> = ({ target, given, initialStudent, note, onClose }) => {
  const { t } = useSettings();
  const locale = useLocale();
  const { students } = useUser();
  const { lessons, refresh } = useSchedule();
  const { section, title } = useItemParts()({ kind: 'link', target, text: '' });
  const now = useNow();
  const [studentIds, setStudentIds] = useState<string[]>(initialStudent ? [initialStudent] : students.length === 1 ? [students[0].id] : []);
  const [ownDue, setOwnDue] = useState<string>();
  const [comment, setComment] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  const suggested = suggestDue(studentIds, lessons, now);
  // Follows the next lesson of whoever is chosen until the teacher sets a date.
  const dueAt = ownDue ?? suggested.dueAt;
  const past = new Date(dueAt).getTime() <= now;
  const nameOf = (id: string) => students.find((s) => s.id === id)?.name ?? '';
  // For this very date some of them have it already: the server leaves them out.
  const again = given.find((a) => a.dueAt === dueAt)?.learners.filter((l) => studentIds.includes(l.id)) ?? [];
  const fresh = studentIds.filter((id) => !again.some((l) => l.id === id));

  const submit = async () => {
    setBusy(true);
    setError(false);
    try {
      await assignFromCourse({ studentIds, target, text: comment.trim(), dueAt });
      await refresh();
      // The mark on the exercise says the rest: until when and for whom.
      onClose();
    } catch {
      setError(true);
      setBusy(false);
    }
  };

  return (
    <Dialog
      title={t('hw.assignTitle')}
      onClose={onClose}
      footer={
        <>
          <Button disabled={busy || past || fresh.length === 0} onClick={() => void submit()}>
            {t(busy ? 'save.saving' : 'hw.assign')}
          </Button>
          <Button variant="secondary" onClick={onClose}>
            {t('add.cancel')}
          </Button>
          {error && <span className="text-sm leading-5 text-error">{t('hw.saveFailed')}</span>}
        </>
      }
    >
      <p className="text-base leading-6 text-ink-2">
        {section}: {title}
      </p>
      {note && <p className="text-base leading-6">{note}</p>}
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

      <StudentPicker value={studentIds} onChange={setStudentIds}>
        {again.length > 0 && <p className="text-sm leading-5 text-ink-2">{t('hw.alreadyThatDay', { who: again.map((l) => nameOf(l.id)).join(', ') })}</p>}
      </StudentPicker>

      <DueField value={dueAt} onChange={setOwnDue} suggested={suggested} now={now} error={past ? t('hw.duePast') : undefined} />

      <TextField label={t('hw.commentLabel')} placeholder={t('hw.comment')} maxLength={200} value={comment} onChange={(e) => setComment(e.target.value)} />
    </Dialog>
  );
};

export default AssignDialog;
