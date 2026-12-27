import React, { useCallback, useRef } from 'react';
import { suggestDue } from '../../homework';
import type { Homework } from '../../schedule';
import { useNow } from '../../useNow';
import { useSchedule } from '../../useSchedule';
import { useSettings } from '../../useSettings';
import { useUser } from '../../useUser';
import { HomeworkEditor } from '../schedule/HomeworkEditor';
import { Dialog } from '../ui';

interface Props {
  /** Homework being changed; none for a new one. */
  homework?: Homework;
  /** Chosen from the start when the homework is new. */
  studentIds?: string[];
  onClose: () => void;
  /** Saved, with the learners it went to; nobody when it was deleted. */
  onSaved: (studentIds: string[]) => void;
}

/** "Zadaj zadanie" and "Edytuj zadanie": for whom, what and until when. */
export const HomeworkDialog: React.FC<Props> = ({ homework, studentIds = [], onClose, onSaved }) => {
  const { t } = useSettings();
  const { students } = useUser();
  const { lessons } = useSchedule();
  const now = useNow();
  const dirty = useRef(false);

  const close = useCallback(() => {
    if (dirty.current && !window.confirm(t('hwp.unsaved'))) return;
    onClose();
  }, [t, onClose]);
  const onDirty = useCallback((d: boolean) => {
    dirty.current = d;
  }, []);

  return (
    <Dialog title={t(homework ? 'hwp.editTitle' : 'hwp.new')} onClose={close}>
      <HomeworkEditor
        people={students}
        initialStudents={studentIds.length > 0 ? studentIds : students.length === 1 ? [students[0].id] : []}
        homework={homework}
        suggest={(ids) => suggestDue(ids, lessons, now)}
        onChanged={onSaved}
        onCancel={close}
        onDirty={onDirty}
      />
    </Dialog>
  );
};
