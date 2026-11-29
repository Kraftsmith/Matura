import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, Link2, Plus, Trash2, Type } from 'lucide-react';
import { ApiError } from '../../accountApi';
import { assignedAtOf, homeworkItemStatus, homeworkProgress, workForItem, type SuggestedDue } from '../../homework';
import type { Homework, HomeworkItem, ItemDraft } from '../../schedule';
import { addTick, createHomework, deleteHomework, patchHomework, removeTick } from '../../scheduleApi';
import { formatMoment } from '../../time';
import { useNow } from '../../useNow';
import { useProgress } from '../../useProgress';
import { useSettings } from '../../useSettings';
import { useUser } from '../../useUser';
import { WorkAnswers } from '../CompletedTasks';
import { MessageDialog } from '../messages/MessageDialog';
import { Button, Chip, TextField, fieldClass } from '../ui';
import { ItemLine } from './common';
import { DueField } from './DueField';
import { useItemLabel, useLocale } from './scheduleFormat';
import { TargetPicker } from './TargetPicker';

/** One learner's items: the state of each, when it was done, the answers behind it and the teacher's "Zalicz". */
export const LearnerItems: React.FC<{ homework: Homework; studentId: string; onChanged: () => void }> = ({ homework, studentId, onChanged }) => {
  const { t } = useSettings();
  const locale = useLocale();
  const { allStates } = useProgress();
  const [busy, setBusy] = useState<string>();
  const state = allStates[studentId];

  const toggle = async (item: HomeworkItem, accept: boolean) => {
    setBusy(item.id);
    try {
      await (accept ? addTick(item.id, studentId) : removeTick(item.id, studentId));
      onChanged();
    } finally {
      setBusy(undefined);
    }
  };

  return (
    <ul className="divide-y divide-line-soft">
      {homework.items.map((item) => {
        const status = homeworkItemStatus(item, state, assignedAtOf(homework, item, studentId), homework.ticks[item.id]?.[studentId]);
        const teacherTick = status.tick?.by === 'teacher';
        const work = workForItem(item, state);
        const doneAt = status.tick?.by === 'student' ? status.tick.doneAt : status.state === 'done' ? status.evidence.at : undefined;
        return (
          <ItemLine
            key={item.id}
            item={item}
            status={status}
            href={item.kind === 'link' && item.target ? `#${item.target}` : undefined}
            note={doneAt ? formatMoment(doneAt, locale) : status.state === 'todo' && work ? t('hw.started') : undefined}
            details={work?.answers ? <WorkAnswers answers={work.answers} /> : work?.text ? <p className="max-w-[72ch] text-sm leading-6 whitespace-pre-wrap text-ink">{work.text}</p> : undefined}
            action={
              <Button size="sm" variant="ghost" disabled={busy === item.id} onClick={() => void toggle(item, !teacherTick)}>
                {teacherTick ? t('hw.unaccept') : t('hw.accept')}
              </Button>
            }
          />
        );
      })}
    </ul>
  );
};

/** Each learner's items, and "Przypomnij" while something is still to do. */
export const HomeworkStatusTable: React.FC<{ homework: Homework; onChanged: () => void }> = ({ homework, onChanged }) => {
  const { t } = useSettings();
  const locale = useLocale();
  const { students } = useUser();
  const { allStates } = useProgress();
  const [remind, setRemind] = useState<{ id: string; name: string }>();

  return (
    <div className="grid gap-3">
      {homework.students.map((s) => {
        const name = students.find((x) => x.id === s.id)?.name ?? s.id;
        const complete = homeworkProgress(homework, s.id, allStates[s.id]).complete;
        return (
          <div key={s.id} className="rounded-lg border border-line px-4 py-2">
            <p className="flex flex-wrap items-center justify-between gap-2 text-sm leading-5 font-semibold text-ink">
              {name}
              {!complete && (
                <button type="button" onClick={() => setRemind({ id: s.id, name })} className="cursor-pointer font-semibold text-primary hover:underline">
                  {t('msg.remind')}
                </button>
              )}
            </p>
            <LearnerItems homework={homework} studentId={s.id} onChanged={onChanged} />
          </div>
        );
      })}
      {remind && <MessageDialog students={[remind]} homeworkId={homework.id} initialText={t('msg.remindText', { date: formatMoment(homework.dueAt, locale) })} onClose={() => setRemind(undefined)} />}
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
  const locale = useLocale();
  const label = useItemLabel();
  const { students } = useUser();
  const inClass = (id: string) => students.some((s) => s.id === id);
  // Only the class can be given homework: a lesson may still list someone who left. Those who already have it stay in the choice.
  const choices = [...people.filter((p) => inClass(p.id)), ...students.filter((s) => homework?.students.some((x) => x.id === s.id) && !people.some((p) => p.id === s.id))];
  const given = homework?.students.map((s) => s.id).filter(inClass);
  const [studentIds, setStudentIds] = useState<string[]>(given ?? initialStudents.filter(inClass));
  const [ownDue, setOwnDue] = useState(homework?.dueAt);
  const suggested = suggest(studentIds);
  const dueAt = ownDue ?? suggested.dueAt;
  const now = useNow();
  // Homework already given may be late; new homework cannot be.
  const past = !homework && new Date(dueAt).getTime() <= now;
  const [items, setItems] = useState<ItemDraft[]>(() => draftsOf(homework));
  const [adding, setAdding] = useState<'course' | 'text' | undefined>(homework ? undefined : 'course');
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();
  // A text typed and not yet added belongs to the homework all the same.
  const all: ItemDraft[] = text.trim() ? [...items, { kind: 'text', text: text.trim() }] : items;
  const ready = all.length > 0 && studentIds.length > 0 && !past;

  const dirty =
    JSON.stringify(all) !== JSON.stringify(draftsOf(homework)) ||
    (!!given && (ownDue !== homework?.dueAt || given.length !== studentIds.length || given.some((id) => !studentIds.includes(id))));
  useEffect(() => onDirty?.(dirty), [dirty, onDirty]);

  const toggleStudent = (id: string) => setStudentIds((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
  const everyone = choices.every((c) => studentIds.includes(c.id));

  const move = (i: number, d: number) =>
    setItems((list) => {
      const next = [...list];
      const [item] = next.splice(i, 1);
      next.splice(i + d, 0, item);
      return next;
    });

  // Both ways of adding stay open: homework is usually several items.
  const addTarget = (target: string) => setItems((list) => [...list, { kind: 'link', target, text: '' }]);

  const addText = () => {
    setItems(all);
    setText('');
  };

  // A text typed and left in the field goes on the list: a closed field must not hide what will be saved.
  const switchAdding = (to: 'course' | 'text') => {
    addText();
    setAdding(adding === to ? undefined : to);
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
    if (!homework || !window.confirm(t('hw.removeConfirm'))) return;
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
      <div className="grid gap-1.5">
        <span className="text-sm leading-5 font-semibold text-ink">{t('hw.forWhom')}</span>
        <div className="flex flex-wrap items-center gap-2">
          {choices.map((p) => (
            <button key={p.id} type="button" aria-pressed={studentIds.includes(p.id)} onClick={() => toggleStudent(p.id)} className="cursor-pointer rounded-full">
              <Chip tone={studentIds.includes(p.id) ? 'primary' : 'neutral'}>{p.name}</Chip>
            </button>
          ))}
          {choices.length > 1 && (
            <button type="button" onClick={() => setStudentIds(everyone ? [] : choices.map((c) => c.id))} className="cursor-pointer px-1 text-sm leading-5 font-semibold text-primary hover:underline">
              {t(everyone ? 'hw.nobody' : 'hw.everyone')}
            </button>
          )}
        </div>
        {studentIds.length === 0 && <p className="text-sm leading-5 text-ink-2">{t('cal.pickStudents')}</p>}
      </div>

      <DueField value={dueAt} onChange={setOwnDue} suggested={suggested} now={now} error={past ? t('hw.duePast') : undefined} />

      <div className="grid gap-2">
        <span className="text-sm leading-5 font-semibold text-ink">{t('hw.items')}</span>
        {items.length > 0 ? (
          <ol className="grid gap-2">
            {items.map((item, i) => (
              <li key={item.id ?? item.target ?? `${i}-${item.text}`} className="grid gap-2 rounded-lg border border-line px-3 py-2">
                <div className="flex items-start gap-2">
                  {item.kind === 'link' ? <Link2 className="mt-1 h-4 w-4 shrink-0 text-primary" /> : <Type className="mt-1 h-4 w-4 shrink-0 text-primary" />}
                  <span className="min-w-0 flex-1 text-base leading-6 text-ink">{item.kind === 'link' ? label(item) : item.text}</span>
                  <div className="flex shrink-0 gap-1">
                    <Button variant="ghost" size="icon" disabled={i === 0} aria-label={t('hw.moveUp')} title={t('hw.moveUp')} onClick={() => move(i, -1)}>
                      <ArrowUp className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" disabled={i === items.length - 1} aria-label={t('hw.moveDown')} title={t('hw.moveDown')} onClick={() => move(i, 1)}>
                      <ArrowDown className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" aria-label={t('hw.removeItem')} title={t('hw.removeItem')} onClick={() => setItems((list) => list.filter((_, j) => j !== i))}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                {item.kind === 'link' && (
                  <input
                    className={`${fieldClass} py-1.5 text-sm`}
                    aria-label={t('hw.comment')}
                    placeholder={t('hw.comment')}
                    maxLength={200}
                    value={item.text}
                    onChange={(e) => setItems((list) => list.map((x, j) => (j === i ? { ...x, text: e.target.value } : x)))}
                  />
                )}
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-sm leading-5 text-ink-2">{t('hw.noItems')}</p>
        )}
      </div>

      <div className="grid gap-3">
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant={adding === 'course' ? 'secondary' : 'ghost'} aria-pressed={adding === 'course'} onClick={() => switchAdding('course')}>
            <Link2 className="h-4 w-4" />
            {t('hw.fromCourse')}
          </Button>
          <Button size="sm" variant={adding === 'text' ? 'secondary' : 'ghost'} aria-pressed={adding === 'text'} onClick={() => switchAdding('text')}>
            <Type className="h-4 w-4" />
            {t('hw.asText')}
          </Button>
        </div>
        {adding === 'course' && <TargetPicker onPick={addTarget} taken={items.flatMap((i) => (i.target ? [i.target] : []))} />}
        {adding === 'text' && (
          <div className="flex flex-wrap items-end gap-2">
            <TextField
              className="min-w-60 flex-1"
              aria-label={t('hw.asText')}
              placeholder={t('hw.textPlaceholder')}
              maxLength={500}
              value={text}
              autoFocus
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') addText();
              }}
            />
            <Button size="sm" variant="secondary" disabled={!text.trim()} onClick={addText}>
              <Plus className="h-4 w-4" />
              {t('hw.addItem')}
            </Button>
          </div>
        )}
      </div>

      {error && <p className="text-sm leading-5 text-error">{error}</p>}
      <div className="flex flex-wrap items-center gap-2 border-t border-line-soft pt-4">
        <Button size="sm" disabled={busy || !ready} onClick={() => void save()}>
          {t(busy ? 'save.saving' : homework ? 'profile.save' : 'hw.assign')}
        </Button>
        {onCancel && (
          <Button size="sm" variant="ghost" onClick={onCancel}>
            {t('add.cancel')}
          </Button>
        )}
        <span className="text-sm leading-5 text-ink-2">{t('hw.due', { date: formatMoment(dueAt, locale) })}</span>
        {homework && (
          <Button size="sm" variant="ghost" className="ml-auto" disabled={busy} onClick={() => void remove()}>
            <Trash2 className="h-4 w-4" />
            {t('hw.remove')}
          </Button>
        )}
      </div>
    </div>
  );
};
