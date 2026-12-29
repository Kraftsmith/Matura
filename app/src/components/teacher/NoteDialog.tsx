import React, { useCallback, useState } from 'react';
import { useSettings } from '../../useSettings';
import { MAX_NOTE, createNote } from '../notes/notesApi';
import { useNotesStrings } from '../notes/notesStrings';
import { Button, Dialog, TextArea } from '../ui';

interface Props {
  student: { id: string; name: string };
  onClose: () => void;
  onSaved: () => void;
}

/** "Dodaj notatkę" on the learner's tile: one field, the date is set by the server. A failed save keeps the text. */
export const NoteDialog: React.FC<Props> = ({ student, onClose, onSaved }) => {
  const { t } = useSettings();
  const nt = useNotesStrings();
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const trimmed = text.trim();

  const close = useCallback(() => {
    if (busy || (trimmed && !window.confirm(t('hwp.unsaved')))) return;
    onClose();
  }, [busy, trimmed, t, onClose]);

  const save = async () => {
    setBusy(true);
    setFailed(false);
    try {
      await createNote(student.id, { text: trimmed, tag: 'general' });
      onSaved();
    } catch {
      setBusy(false);
      setFailed(true);
    }
  };

  return (
    <Dialog
      title={nt('notes.dialogTitle', { name: student.name })}
      onClose={close}
      footer={
        <>
          <Button disabled={busy || !trimmed} onClick={() => void save()}>
            {nt('notes.add')}
          </Button>
          <Button variant="ghost" disabled={busy} onClick={close}>
            {nt('notes.cancel')}
          </Button>
          {failed && (
            <span role="alert" className="text-sm leading-5 text-error">
              {nt('notes.saveFailed')}
            </span>
          )}
        </>
      }
    >
      <TextArea
        label={nt('notes.label')}
        hint={nt('notes.privateOne')}
        placeholder={nt('notes.placeholder')}
        rows={4}
        maxLength={MAX_NOTE}
        autoFocus
        readOnly={busy}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </Dialog>
  );
};
