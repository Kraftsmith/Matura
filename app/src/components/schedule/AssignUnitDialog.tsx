import React, { useState } from 'react';
import type { CourseUnit } from '../../data/courseUnits';
import { suggestDue } from '../../homework';
import { assignFromCourse } from '../../scheduleApi';
import { formatMoment } from '../../time';
import type { MaturaModule } from '../../types';
import { assignRows, type AssignRow } from '../../unitAssign';
import { unitsOf } from '../../units';
import { useFlashcardDialog } from '../../useAddFlashcard';
import { useNow } from '../../useNow';
import { useSchedule } from '../../useSchedule';
import { useSettings } from '../../useSettings';
import { useUser } from '../../useUser';
import { LevelChip } from '../LevelFilter';
import { Button, Chip, Dialog } from '../ui';
import { DueField } from './DueField';
import { StudentPicker } from './StudentPicker';
import { useLocale } from './scheduleFormat';

/** "Zadaj lekcję": the tasks of a lesson as ordinary homework; the teacher takes off what is not needed (§5.6). */
const AssignUnitDialog: React.FC<{ module: MaturaModule; unit: CourseUnit; onClose: () => void }> = ({ module, unit, onClose }) => {
  const { t } = useSettings();
  const locale = useLocale();
  const { students } = useUser();
  const { lessonStudent } = useFlashcardDialog();
  const { lessons, refresh } = useSchedule();
  const now = useNow();
  const [studentIds, setStudentIds] = useState<string[]>(lessonStudent ? [lessonStudent] : students.length === 1 ? [students[0].id] : []);
  const [ownDue, setOwnDue] = useState<string>();
  /** What the teacher ticked or took off; the rest follows the level of the learners chosen. */
  const [own, setOwn] = useState<Record<string, boolean>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<string>();
  const [error, setError] = useState(false);

  const rows = assignRows(module, unit);
  const chosen = students.filter((s) => studentIds.includes(s.id));
  const basic = chosen.some((s) => s.level === 'podstawowa');
  const isOn = (r: AssignRow) => own[r.key] ?? !(basic && r.level === 'R');
  const targets = rows.filter(isOn).flatMap((r) => r.targets);

  const suggested = suggestDue(studentIds, lessons, now);
  const dueAt = ownDue ?? suggested.dueAt;
  const past = new Date(dueAt).getTime() <= now;

  const submit = async () => {
    setBusy(true);
    setError(false);
    try {
      await assignFromCourse({ studentIds, targets, text: '', dueAt });
      await refresh();
      setDone(t('hw.assignedDue', { who: chosen.map((s) => s.name).join(', '), date: formatMoment(dueAt, locale) }));
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  };

  const nameOf = (r: AssignRow) => {
    const name = [r.nameKey && t(r.nameKey), r.title].filter(Boolean).join(': ');
    return r.targets.length > 1 ? `${name} (${r.targets.length})` : name;
  };

  return (
    <Dialog
      title={t('unit.assignTitle', { n: unitsOf(module.id).indexOf(unit) + 1, title: unit.titlePl })}
      onClose={onClose}
      footer={
        done ? (
          <Button onClick={onClose}>{t('misc.close')}</Button>
        ) : (
          <>
            <Button disabled={busy || past || chosen.length === 0 || targets.length === 0} onClick={() => void submit()}>
              {busy ? t('save.saving') : t('unit.assignChosen', { n: targets.length })}
            </Button>
            <Button variant="secondary" onClick={onClose}>
              {t('add.cancel')}
            </Button>
            {error && <span className="text-sm leading-5 text-error">{t('hw.saveFailed')}</span>}
          </>
        )
      }
    >
      {done ? (
        <p role="status" className="text-base leading-6 text-success">
          {done}
        </p>
      ) : (
        <>
          <p className="text-base leading-6 text-ink-2">{t('unit.assignNote')}</p>
          <StudentPicker value={studentIds} onChange={setStudentIds} />
          <DueField value={dueAt} onChange={setOwnDue} suggested={suggested} now={now} error={past ? t('hw.duePast') : undefined} />
          <div>
            {rows.map((r) => (
              <label key={r.key} className="flex min-h-13 cursor-pointer items-center gap-3.5 border-t border-line-soft py-1.5 text-base leading-6 text-ink">
                <input type="checkbox" checked={isOn(r)} onChange={(e) => setOwn((o) => ({ ...o, [r.key]: e.target.checked }))} className="h-5 w-5 shrink-0 accent-primary" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm leading-5 text-ink-2">{t(`unit.section.${r.section}`)}</span>
                  {nameOf(r)}
                </span>
                {r.level === 'P' || r.level === 'R' ? <LevelChip level={r.level} /> : <Chip>{t(r.level === 'oral' ? 'unit.assignOral' : 'unit.assignWords')}</Chip>}
              </label>
            ))}
          </div>
          {basic && rows.some((r) => r.level === 'R' && !isOn(r)) && <p className="text-sm leading-5 text-ink-2">{t('unit.assignBasic')}</p>}
        </>
      )}
    </Dialog>
  );
};

export default AssignUnitDialog;
