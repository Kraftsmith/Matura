import React, { useState } from 'react';
import { Pencil, Pin, PinOff, Trash2 } from 'lucide-react';
import { useSettings } from '../../useSettings';
import { formatDayFull } from '../../time';
import { Button, Card, TextArea } from '../ui';
import { MAX_NOTE } from './notesApi';
import { useNotesStrings } from './notesStrings';
import { NoteText } from './NoteText';
import type { ShownNote, useStudentNotes } from './useStudentNotes';

/** Grows with the text up to 12 lines, as far as the browser supports it. */
const growing: React.CSSProperties = { fieldSizing: 'content', maxHeight: '19rem' } as React.CSSProperties;
const LONG_NOTE_CHARS = 320;
const LONG_NOTE_LINES = 5;

const draftKey = (studentId: string) => `matura.noteDraft.${studentId}`;

const readDraft = (studentId: string): string => {
  try {
    return window.localStorage.getItem(draftKey(studentId)) ?? '';
  } catch {
    return '';
  }
};

const writeDraft = (studentId: string, text: string) => {
  try {
    if (text) window.localStorage.setItem(draftKey(studentId), text);
    else window.localStorage.removeItem(draftKey(studentId));
  } catch {
    /* storage unavailable: the draft just does not survive a reload */
  }
};

const NewNote: React.FC<{ studentId: string; onAdd: ReturnType<typeof useStudentNotes>['add'] }> = ({ studentId, onAdd }) => {
  const nt = useNotesStrings();
  const [text, setText] = useState(() => readDraft(studentId));
  const change = (value: string) => {
    setText(value);
    writeDraft(studentId, value);
  };
  const submit = () => {
    if (!text.trim()) return;
    // The date is today's: `add` sets it.
    onAdd({ text: text.trim(), tag: 'general' });
    change('');
  };
  return (
    <Card className="grid gap-4">
      <TextArea
        label={nt('notes.newLabel')}
        placeholder={nt('notes.placeholder')}
        rows={3}
        maxLength={MAX_NOTE}
        style={growing}
        value={text}
        onChange={(e) => change(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && e.ctrlKey) submit();
        }}
      />
      <Button className="justify-self-start" disabled={!text.trim()} onClick={submit}>
        {nt('notes.add')}
      </Button>
    </Card>
  );
};

const NoteCard: React.FC<{ note: ShownNote; actions: ReturnType<typeof useStudentNotes> }> = ({ note, actions }) => {
  const nt = useNotesStrings();
  const { uiLang } = useSettings();
  const [draft, setDraft] = useState<string>();
  const [expanded, setExpanded] = useState(false);
  const locale = uiLang === 'en' ? 'en-GB' : 'pl-PL';
  const long = note.text.length > LONG_NOTE_CHARS || note.text.split('\n').length > LONG_NOTE_LINES;
  const notOnServer = note.id.startsWith('local-');
  const saving = notOnServer && !note.unsaved;

  if (draft !== undefined) {
    const save = () => {
      if (!draft.trim()) return;
      actions.update(note, { text: draft.trim() });
      setDraft(undefined);
    };
    return (
      <Card as="article" className="grid gap-3">
        <TextArea aria-label={nt('notes.edit')} autoFocus rows={3} maxLength={MAX_NOTE} style={growing} value={draft} onChange={(e) => setDraft(e.target.value)} />
        <div className="flex flex-wrap gap-2">
          <Button size="sm" disabled={!draft.trim()} onClick={save}>
            {nt('notes.save')}
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setDraft(undefined)}>
            {nt('notes.cancel')}
          </Button>
        </div>
      </Card>
    );
  }

  const pinLabel = nt(note.pinned ? 'notes.unpin' : 'notes.pin');
  return (
    <Card as="article" className="grid gap-3">
      <NoteText text={note.text} className={`text-base leading-6 text-ink ${long && !expanded ? 'line-clamp-6' : ''}`} />
      {long && (
        <button type="button" onClick={() => setExpanded(!expanded)} className="cursor-pointer justify-self-start text-sm leading-5 font-semibold text-primary hover:underline">
          {expanded ? nt('notes.less') : nt('notes.more')}
        </button>
      )}
      {note.unsaved && (
        <p role="alert" className="flex flex-wrap items-center gap-2 text-sm leading-5 font-semibold text-error">
          {nt('notes.notSaved')}
          <button type="button" onClick={() => actions.retry(note)} className="cursor-pointer text-primary hover:underline">
            {nt('notes.retry')}
          </button>
        </p>
      )}
      <div className="flex items-center justify-between gap-2">
        <p className="flex min-w-0 flex-wrap items-center gap-2 text-sm leading-5 text-ink-2">
          {note.pinned && <Pin className="h-4 w-4 text-primary" aria-label={nt('notes.pinned')} />}
          {formatDayFull(note.day, locale)}
        </p>
        <div className="flex gap-1">
          {!notOnServer && (
            <Button variant="ghost" size="icon" aria-label={pinLabel} title={pinLabel} onClick={() => actions.update(note, { pinned: !note.pinned })}>
              {note.pinned ? <PinOff className="h-4 w-4" /> : <Pin className="h-4 w-4" />}
            </Button>
          )}
          <Button variant="ghost" size="icon" disabled={saving} aria-label={nt('notes.edit')} title={nt('notes.edit')} onClick={() => setDraft(note.text)}>
            <Pencil className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" disabled={saving} aria-label={nt('notes.delete')} title={nt('notes.delete')} onClick={() => actions.remove(note)}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

/** Tab "Notatki": the teacher's own notes about a learner, the pinned ones first. */
export const TeacherNotesPanel: React.FC<{ studentId: string; notesState: ReturnType<typeof useStudentNotes> }> = ({ studentId, notesState }) => {
  const nt = useNotesStrings();
  const { notes, status, load } = notesState;
  return (
    <div className="grid gap-4">
      <p className="text-base leading-6 text-ink-2">{nt('notes.private')}</p>
      <NewNote key={studentId} studentId={studentId} onAdd={notesState.add} />
      {status === 'loading' && <p className="text-base leading-6 text-ink-2">{nt('notes.loading')}</p>}
      {status === 'failed' && (
        <p role="alert" className="flex flex-wrap items-center gap-3 text-base leading-6 text-error">
          {nt('notes.loadFailed')}
          <Button size="sm" variant="secondary" onClick={load}>
            {nt('notes.retry')}
          </Button>
        </p>
      )}
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} actions={notesState} />
      ))}
    </div>
  );
};
