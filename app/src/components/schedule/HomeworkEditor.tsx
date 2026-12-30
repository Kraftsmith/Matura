import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { ApiError } from '../../accountApi';
import { assignedAtOf, homeworkItemStatus, homeworkProgress, workForItem, type SuggestedDue } from '../../homework';
import type { Homework, ItemDraft } from '../../schedule';
import { createHomework, deleteHomework, patchHomework } from '../../scheduleApi';
import { formatMoment } from '../../time';
import { useNow } from '../../useNow';
import { useProgress } from '../../useProgress';
import { useSchedule } from '../../useSchedule';
import { useSettings } from '../../useSettings';
import { useUser } from '../../useUser';
import { WorkAnswers } from '../CompletedTasks';
import { MessageDialog } from '../messages/MessageDialog';
import { Button, Dialog, TextField } from '../ui';
import { ItemLine } from './common';
import { DueField } from './DueField';
import { useItemParts, useLocale } from './scheduleFormat';
import { StudentPicker } from './StudentPicker';
import { TargetPicker } from './TargetPicker';

/** One learner's items: the state of each, when it was done and the answers behind it. */
const LearnerItems: React.FC<{ homework: Homework; studentId: string }> = ({ homework, studentId }) => {
  const { t } = useSettings();
  const locale = useLocale();
  const { allStates } = useProgress();
  const state = allStates[studentId];

  return (
    <ul className="divide-y divide-line-soft">
      {homework.items.map((item) => {
        const status = homeworkItemStatus(item, state, assignedAtOf(homework, item, studentId), homework.ticks[item.id]?.[studentId]);
        const work = workForItem(item, state);
        const doneAt = status.tick?.by === 'student' ? status.tick.doneAt : status.state === 'done' && !status.earlier ? status.evidence.at : undefined;
        return (
          <ItemLine
            key={item.id}
            item={item}
            status={status}
            href={status.evidence.href ?? (item.kind === 'link' && item.target ? `#${item.target}` : undefined)}
            note={doneAt ? formatMoment(doneAt, locale) : status.state === 'todo' && work ? t('hw.started') : undefined}
            details={work?.answers ? <WorkAnswers answers={work.answers} /> : work?.text ? <p className="max-w-[72ch] text-sm leading-6 whitespace-pre-wrap text-ink">{work.text}</p> : undefined}
          />
        );
      })}
    </ul>
  );
};

/** Each learner's items with the way to check them, and "Przypomnij" while something is still to do. */
export const HomeworkStatusTable: React.FC<{ homework: Homework }> = ({ homework }) => {
  const { t } = useSettings();
  const locale = useLocale();
  const { students } = useUser();
  const { allStates } = useProgress();
  const { refresh } = useSchedule();
  const [remind, setRemind] = useState<{ id: string; name: string }>();

  return (
    <div className="grid gap-3">
      {homework.students.map((s) => {
        const name = students.find((x) => x.id === s.id)?.name ?? s.id;
        const { complete, checked } = homeworkProgress(homework, s.id, allStates[s.id]);
        return (
          <div key={s.id} className="rounded-lg border border-line px-4 py-2">
            <p className="flex flex-wrap items-center justify-between gap-2 text-sm leading-5 font-semibold text-ink">
              {name}
              <span className="flex items-center gap-3">
                {!complete && !checked && (
                  <button type="button" onClick={() => setRemind({ id: s.id, name })} className="cursor-pointer font-semibold text-primary hover:underline">
                    {t('msg.remind')}
                  </button>
                )}
                {students.some((x) => x.id === s.id) && (
                  <a href={`#zadania/${homework.id}/${s.id}`} className="font-semibold text-primary hover:underline">
                    {t(checked ? 'hw.checked' : 'teacher.check')}
                  </a>
                )}
              </span>
            </p>
            <LearnerItems homework={homework} studentId={s.id} />
          </div>
        );
      })}
      {remind && <MessageDialog students={[remind]} homeworkId={homework.id} initialText={t('msg.remindText', { date: formatMoment(homework.dueAt, locale) })} onClose={() => setRemind(undefined)} onSent={() => void refresh()} />}
    </div>
  );
};

interface HomeworkEditorProps {
  /** Who it can be given to: the participants of the lesson, or the class. */
  people: { id: string; name: string }[];
  /** Chosen from the start when the homework is new. */
  initialStudents?: string[];
  /** The lesson new homework is given on; none from the homework panel. */
  lessonId?: string;
  homework?: Homework;
  /** The deadline for the learners chosen. Followed until the teacher sets another one. */
  suggest: (studentIds: string[]) => SuggestedDue;
  /** Saved, with the learners it went to; nobody when it was deleted. */
  onChanged: (studentIds: string[]) => void;
  onCancel?: () => void;
  /** Whether closing the editor now would lose something. */
  onDirty?: (dirty: boolean) => void;
}

const draftsOf = (homework?: Homework): ItemDraft[] => homework?.items.map((i) => ({ id: i.id, kind: i.kind, target: i.target, text: i.text })) ?? [];

/** Create or edit homework, given on a lesson or not. Saved with one button. */
export const HomeworkEditor: React.FC<HomeworkEditorProps> = ({ people, initialStudents = [], lessonId, homework, suggest, onChanged, onCancel, onDirty }) => {
  const { t } = useSettings();
  const parts = useItemParts();
  const { students } = useUser();
  const inClass = (id: string) => students.some((s) => s.id === id);
  // Only the class can be given homework: a lesson may still list someone who left. Those who already have it stay in the choice.
  const choices = [...people.filter((p) => inClass(p.id)), ...students.filter((s) => homework?.students.some((x) => x.id === s.id) && !people.some((p) => p.id === s.id))];
  const given = homework?.students.map((s) => s.id).filter(inClass);
  const [studentIds, setStudentIds] = useState<string[]>(given ?? initialStudents.filter(inClass));
  const [start] = useState(studentIds);
  const [ownDue, setOwnDue] = useState(homework?.dueAt);
  const suggested = suggest(studentIds);
  const dueAt = ownDue ?? suggested.dueAt;
  const now = useNow();
  // Homework already given may be late; new homework cannot be.
  const past = !homework && new Date(dueAt).getTime() <= now;
  const [items, setItems] = useState<ItemDraft[]>(() => draftsOf(homework));
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [removing, setRemoving] = useState(false);
  const [error, setError] = useState<string>();
  // A text typed and not yet added belongs to the homework all the same.
  const all: ItemDraft[] = text.trim() ? [...items, { kind: 'text', text: text.trim() }] : items;
  const ready = all.length > 0 && studentIds.length > 0 && !past;

  const dirty = JSON.stringify(all) !== JSON.stringify(draftsOf(homework)) || (!!homework && (dueAt !== homework.dueAt || start.length !== studentIds.length || start.some((id) => !studentIds.includes(id))));
  useEffect(() => onDirty?.(dirty), [dirty, onDirty]);

  const addTarget = (target: string) => setItems((list) => (list.some((i) => i.target === target) ? list : [...list, { kind: 'link', target, text: '' }]));

  const addText = () => {
    setItems(all);
    setText('');
  };

  const save = async () => {
    if (!ready) return;
    setBusy(true);
    setError(undefined);
    try {
      if (homework) await patchHomework(homework.id, { studentIds, dueAt, items: all });
      else await createHomework({ lessonId, studentIds, dueAt, items: all });
      onChanged(studentIds);
    } catch (e) {
      setError(e instanceof ApiError ? t('hw.saveFailed') : t('auth.failed'));
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!homework) return;
    setRemoving(false);
    setBusy(true);
    setError(undefined);
    try {
      await deleteHomework(homework.id);
      onChanged([]);
    } catch {
      setError(t('hw.saveFailed'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid gap-4">
      <StudentPicker people={choices} value={studentIds} onChange={setStudentIds} />

      <div className="grid gap-1.5">
        <span className="text-sm leading-5 font-semibold text-ink">{t('hw.items')}</span>
        {items.length > 0 && (
          <ul className="divide-y divide-line-soft rounded-lg border border-line px-4">
            {items.map((item, i) => {
              const { section, title } = parts({ kind: item.kind, target: item.target, text: item.text });
              return (
                <li key={item.id ?? item.target ?? `${i}-${item.text}`} className="flex items-center justify-between gap-3 py-1.5">
                  <span className="min-w-0 text-base leading-6 text-ink">
                    {item.kind === 'text' ? title : `${section}: ${title}`}
                    {item.kind === 'link' && item.text && <span className="block text-sm leading-5 text-ink-2">{item.text}</span>}
                  </span>
                  <Button variant="ghost" size="icon" className="shrink-0" aria-label={`${t('hw.removeItem')}: ${title}`} title={t('hw.removeItem')} onClick={() => setItems((list) => list.filter((_, j) => j !== i))}>
                    <X className="h-4 w-4" />
                  </Button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <TargetPicker onPick={addTarget} taken={items.flatMap((i) => (i.target ? [i.target] : []))} />
      <div className="flex items-end gap-2">
        <TextField
          className="min-w-0 flex-1"
          label={t('hw.ownTask')}
          placeholder={t('hw.textPlaceholder')}
          maxLength={500}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') addText();
          }}
        />
        <Button variant="secondary" disabled={!text.trim()} onClick={addText}>
          {t('hw.addItem')}
        </Button>
      </div>

      <DueField value={dueAt} onChange={setOwnDue} suggested={suggested} now={now} error={past ? t('hw.duePast') : undefined} />

      {error && <p className="text-sm leading-5 text-error">{error}</p>}
      <div className="flex flex-wrap items-center gap-2">
        <Button disabled={busy || !ready} onClick={() => void save()}>
          {t(busy ? 'save.saving' : homework ? 'profile.save' : 'hw.assign')}
        </Button>
        {onCancel && (
          <Button variant="secondary" onClick={onCancel}>
            {t('add.cancel')}
          </Button>
        )}
        {homework && (
          <Button variant="ghost" className="text-error!" disabled={busy} onClick={() => setRemoving(true)}>
            {t('hw.remove')}
          </Button>
        )}
      </div>

      {removing && (
        <Dialog
          title={t('hw.removeTitle')}
          onClose={() => setRemoving(false)}
          footer={
            <>
              <Button onClick={() => void remove()}>{t('hw.remove')}</Button>
              <Button variant="secondary" onClick={() => setRemoving(false)}>
                {t('add.cancel')}
              </Button>
            </>
          }
        >
          <p>{t('hw.removeText')}</p>
        </Dialog>
      )}
    </div>
  );
};
