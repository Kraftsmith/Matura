import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ClipboardList, Pencil, Plus } from 'lucide-react';
import { ApiError } from '../../accountApi';
import { suggestDue } from '../../homework';
import { boardCounts, boardEntries, boardStudents, boardTab, type BoardEntry, type BoardLearner, type BoardState, type BoardStudent } from '../../homeworkBoard';
import type { Homework } from '../../schedule';
import { fetchHomework } from '../../scheduleApi';
import { dayOf, formatDate, formatMoment } from '../../time';
import { useNow } from '../../useNow';
import { useProgress } from '../../useProgress';
import { useSchedule } from '../../useSchedule';
import { useSettings } from '../../useSettings';
import { useUser } from '../../useUser';
import type { ClassStudent } from '../../users';
import { Avatar } from '../GrammarStatusChip';
import { MessageDialog } from '../messages/MessageDialog';
import { Button, Card, Chip, Drawer, Meter, SectionTitle, Tabs, Toast, type ChipTone } from '../ui';
import { HomeworkEditor, LearnerItems } from './HomeworkEditor';
import { useItemLabel, useLocale } from './scheduleFormat';

/** Learners work while the page is open: their results are asked for again now and then, as on the learner's own pages. */
const POLL_MS = 60_000;
const TOAST_MS = 5000;

const stateTone: Record<BoardState, ChipTone> = { open: 'neutral', overdue: 'error', done: 'success' };
const stateKey = { open: 'hwp.open', overdue: 'hw.overdue', done: 'hw.done' } as const;

/** One learner of a homework: how far they got, when they last worked on it, and their answers underneath. */
const LearnerRow: React.FC<{
  learner: BoardLearner;
  student: ClassStudent;
  homework: Homework;
  /** Shown open and without the toggle: the only learner of the card. */
  single: boolean;
  onRemind: () => void;
  onChanged: () => void;
}> = ({ learner, student, homework, single, onRemind, onChanged }) => {
  const { t } = useSettings();
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const shown = single || open;
  const details = [
    learner.lastAt && t('hwp.lastAt', { when: formatMoment(learner.lastAt, locale) }),
    learner.started > 0 && t('hwp.startedN', { n: learner.started }),
    learner.done + learner.earlier + learner.started === 0 && t('hwp.notStarted'),
  ].filter(Boolean);

  return (
    <li className="grid gap-1 py-3">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <a href={`#dashboard/${student.id}/zadania`} className="flex min-w-40 items-center gap-2 text-base leading-6 font-semibold text-ink hover:text-primary hover:underline">
          <Avatar initials={student.initials} size="sm" />
          {student.name}
        </a>
        <span className="flex items-center gap-2">
          <Meter className="!w-24" value={learner.total ? (learner.done / learner.total) * 100 : 100} tone="success" label={`${student.name}: ${t('hwp.doneOf', { done: learner.done, total: learner.total })}`} />
          <span className="text-sm leading-5 whitespace-nowrap text-ink tabular-nums">{t('hwp.doneOf', { done: learner.done, total: learner.total })}</span>
        </span>
        {learner.complete && (
          <Chip size="sm" tone="success">
            {t('hw.done')}
          </Chip>
        )}
        {learner.overdue && (
          <Chip size="sm" tone="error">
            {t('hw.overdue')}
          </Chip>
        )}
        {learner.earlier > 0 && (
          <Chip size="sm" tone="warning">
            {t('hwp.toAccept', { n: learner.earlier })}
          </Chip>
        )}
        <span className="text-sm leading-5 text-ink-2">{details.join(' · ')}</span>
        <span className="ml-auto flex items-center gap-1">
          {!learner.complete && (
            <Button size="sm" variant="ghost" onClick={onRemind}>
              {t('msg.remind')}
            </Button>
          )}
          {!single && (
            <Button size="sm" variant="ghost" aria-expanded={open} aria-label={`${t(open ? 'hwp.hide' : 'hwp.show')}: ${student.name}`} onClick={() => setOpen(!open)}>
              {t(open ? 'hwp.hide' : 'hwp.show')}
              <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
            </Button>
          )}
        </span>
      </div>
      {shown && (
        <div className={single ? '' : 'rounded-lg border border-line px-4'}>
          <LearnerItems homework={homework} studentId={student.id} onChanged={onChanged} />
        </div>
      )}
    </li>
  );
};

/** One homework: what was given, when and for when, and every learner's result. */
const HomeworkCard: React.FC<{ entry: BoardEntry; students: ClassStudent[]; onEdit: () => void; onChanged: () => void }> = ({ entry, students, onEdit, onChanged }) => {
  const { t } = useSettings();
  const locale = useLocale();
  const label = useItemLabel();
  const [remind, setRemind] = useState<ClassStudent>();
  const { homework: hw, learners, state } = entry;
  const single = learners.length === 1;
  const finished = learners.filter((l) => l.complete).length;

  return (
    <Card as="article" className="grid gap-3" aria-label={t('hwp.due', { date: formatMoment(hw.dueAt, locale) })}>
      <div className="flex items-start justify-between gap-3">
        <div className="grid min-w-0 gap-1">
          <h2 className="flex flex-wrap items-center gap-2 text-lg leading-6 font-semibold">
            {t('hwp.due', { date: formatMoment(hw.dueAt, locale) })}
            <Chip size="sm" tone={stateTone[state]}>
              {t(stateKey[state])}
            </Chip>
          </h2>
          <p className="text-sm leading-5 text-ink-2">
            {hw.lessonId && hw.lessonStartsAt ? (
              <a href={`#kalendarz/z/${hw.lessonId}`} className="text-primary hover:underline">
                {t('hwp.givenLesson', { when: formatMoment(hw.lessonStartsAt, locale) })}
              </a>
            ) : (
              t('hwp.given', { date: formatDate(dayOf(hw.createdAt), locale) })
            )}
            {!single && ` · ${t('hwp.learnersDone', { done: finished, total: learners.length })}`}
          </p>
        </div>
        <Button size="sm" variant="ghost" onClick={onEdit}>
          <Pencil className="h-4 w-4" />
          {t('hw.edit')}
        </Button>
      </div>

      {/* With one learner their list below names every item already. */}
      {!single && (
        <section className="grid gap-1">
          <h3 className="text-sm leading-5 font-semibold text-ink">{t('hwp.assigned')}</h3>
          <ol className="list-decimal pl-5 text-base leading-6 text-ink marker:text-ink-3">
            {hw.items.map((item) => (
              <li key={item.id}>
                {label(item)}
                {item.kind === 'link' && item.text && <span className="text-sm leading-5 text-ink-2"> · {item.text}</span>}
              </li>
            ))}
          </ol>
        </section>
      )}

      <section>
        {!single && <h3 className="text-sm leading-5 font-semibold text-ink">{t('hwp.learners')}</h3>}
        <ul className="divide-y divide-line-soft">
          {learners.map((l) => {
            const student = students.find((s) => s.id === l.id);
            return student ? <LearnerRow key={l.id} learner={l} student={student} homework={hw} single={single} onRemind={() => setRemind(student)} onChanged={onChanged} /> : null;
          })}
        </ul>
      </section>

      {remind && (
        <MessageDialog students={[remind]} homeworkId={hw.id} initialText={t('msg.remindText', { date: formatMoment(hw.dueAt, locale) })} onClose={() => setRemind(undefined)} />
      )}
    </Card>
  );
};

/** The whole class at a glance, one line per learner: what is under way, what is late, what waits for the teacher. */
const ClassSummary: React.FC<{ rows: BoardStudent[]; students: ClassStudent[]; only?: string; onFilter: (id?: string) => void; onAssign: (id: string) => void }> = ({ rows, students, only, onFilter, onAssign }) => {
  const { t } = useSettings();
  const locale = useLocale();
  return (
    <Card padding="none">
      <ul className="divide-y divide-line-soft">
        {rows.map((r) => {
          const student = students.find((s) => s.id === r.id);
          if (!student) return null;
          const active = only === r.id;
          return (
            <li key={r.id} className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 border-l-4 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto] ${active ? 'border-l-primary bg-primary-tint/50' : 'border-l-transparent'}`}>
              <button type="button" aria-pressed={active} onClick={() => onFilter(active ? undefined : r.id)} className="flex min-w-0 cursor-pointer items-center gap-3 text-left text-base leading-6 font-semibold text-ink hover:text-primary hover:underline">
                <Avatar initials={student.initials} />
                <span className="truncate">{student.name}</span>
              </button>
              <div className="order-last col-span-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm leading-5 text-ink-2 sm:order-none sm:col-span-1">
                {r.overdue > 0 && (
                  <Chip size="sm" tone="error">
                    {t('hw.overdue')}: {r.overdue}
                  </Chip>
                )}
                {r.toAccept > 0 && (
                  <Chip size="sm" tone="warning">
                    {t('hwp.toAccept', { n: r.toAccept })}
                  </Chip>
                )}
                {r.next && (
                  <span className="text-ink">
                    {t('hwp.next', { date: formatMoment(r.next.dueAt, locale) })} · <span className="whitespace-nowrap">{t('hwp.doneOf', { done: r.next.done, total: r.next.total })}</span>
                    {r.open > 1 && <span className="text-ink-2"> · {t('hwp.sideOpen', { n: r.open })}</span>}
                  </span>
                )}
                {r.given === 0 ? <span>{t('hwp.nothingGiven')}</span> : r.open + r.overdue === 0 && <span className="text-success">{t('hwp.allDone')}</span>}
                {r.lastAt && <span>{t('hwp.lastAt', { when: formatMoment(r.lastAt, locale) })}</span>}
              </div>
              <Button size="sm" variant="ghost" aria-label={`${t('hw.assign')}: ${student.name}`} onClick={() => onAssign(r.id)}>
                <Plus className="h-4 w-4" />
                {t('hw.assign')}
              </Button>
            </li>
          );
        })}
      </ul>
    </Card>
  );
};

interface HomeworkPageProps {
  /** Only this learner's homework; the whole class without it. */
  studentId?: string;
  onFilter: (studentId?: string) => void;
  onSignedOut: () => void;
}

/** The teacher's homework panel: what was given, giving more, and what the class has done. Lazy chunk, teacher only. */
const HomeworkPage: React.FC<HomeworkPageProps> = ({ studentId, onFilter, onSignedOut }) => {
  const { t } = useSettings();
  const { students, refreshClass } = useUser();
  const { allStates } = useProgress();
  const { lessons, refresh: refreshSchedule } = useSchedule();
  const now = useNow();
  const [homework, setHomework] = useState<Homework[]>([]);
  const [more, setMore] = useState(false);
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');
  const [tab, setTab] = useState<BoardState | 'all'>('all');
  /** Homework being changed, or the learners a new one starts with. */
  const [editing, setEditing] = useState<{ homework: Homework } | { forStudents: string[] }>();
  const [toast, setToast] = useState<string>();
  // How many pages are on screen: every reload asks for all of them, so a change never shortens the list.
  const pages = useRef(1);
  // A slow answer to an older request must not overwrite a newer one.
  const generation = useRef(0);
  const dirty = useRef(false);

  const load = useCallback(async () => {
    const mine = ++generation.current;
    try {
      let list: Homework[] = [];
      let rest = true;
      for (let i = 0; i < pages.current && rest; i++) {
        const page = await fetchHomework(list.at(-1));
        if (mine !== generation.current) return;
        list = [...list, ...page.homework];
        rest = page.more;
      }
      setHomework(list);
      setMore(rest);
      setStatus('ready');
    } catch (e) {
      if (mine !== generation.current) return;
      if (e instanceof ApiError && (e.status === 401 || e.status === 404)) onSignedOut();
      else setStatus('failed');
    }
  }, [onSignedOut]);

  // The learners' work comes with the class: both are fetched on opening, on coming back to the tab and now and then.
  useEffect(() => {
    const both = () => {
      if (document.visibilityState !== 'visible') return;
      void load();
      void refreshClass();
    };
    // oxlint-disable-next-line react/set-state-in-effect
    void load();
    void refreshClass();
    document.addEventListener('visibilitychange', both);
    const id = window.setInterval(both, POLL_MS);
    return () => {
      document.removeEventListener('visibilitychange', both);
      window.clearInterval(id);
    };
  }, [load, refreshClass]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(undefined), TOAST_MS);
    return () => window.clearTimeout(id);
  }, [toast]);

  const changed = useCallback(() => {
    void load();
    void refreshSchedule();
  }, [load, refreshSchedule]);

  // An address with a learner who is not in the class shows the whole class.
  const only = students.find((s) => s.id === studentId);
  const everyEntry = useMemo(() => boardEntries(homework, students.map((s) => s.id), allStates, now), [homework, students, allStates, now]);
  const summary = useMemo(() => boardStudents(everyEntry, students.map((s) => s.id)), [everyEntry, students]);
  const entries = useMemo(() => (only ? boardEntries(homework, [only.id], allStates, now) : everyEntry), [homework, only, allStates, now, everyEntry]);
  const counts = boardCounts(entries);
  const shown = boardTab(entries, tab);

  const closeEditor = useCallback(() => {
    if (dirty.current && !window.confirm(t('hwp.unsaved'))) return;
    dirty.current = false;
    setEditing(undefined);
  }, [t]);

  const onDirty = useCallback((d: boolean) => {
    dirty.current = d;
  }, []);

  const saved = (studentIds: string[]) => {
    const isNew = !!editing && 'forStudents' in editing;
    dirty.current = false;
    setEditing(undefined);
    changed();
    if (isNew) setToast(t('hw.assigned', { who: studentIds.map((id) => students.find((s) => s.id === id)?.name ?? '').join(', ') }));
  };

  const startWith = only ? [only.id] : students.length === 1 ? [students[0].id] : [];
  const edited = editing && 'homework' in editing ? editing.homework : undefined;

  return (
    <div className="grid gap-6">
      <div className="-mx-4 -mt-4 bg-hero px-4 pt-6 pb-6 sm:-mx-6 sm:-mt-6 sm:px-6 lg:-mx-8 lg:-mt-8 lg:px-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-3">
              <ClipboardList className="h-8 w-8 text-primary" />
              <h1 className="text-3xl leading-10 font-medium sm:text-4xl sm:leading-12">{t('hw.titlePlural')}</h1>
            </div>
            <p className="mt-2 text-base leading-6 text-ink-2">{t('hwp.intro')}</p>
          </div>
          {students.length > 0 && (
            <Button size="sm" onClick={() => setEditing({ forStudents: startWith })}>
              <Plus className="h-4 w-4" />
              {t('hwp.new')}
            </Button>
          )}
        </div>
      </div>

      {students.length === 0 && <p className="text-base leading-6 text-ink-2">{t('teacher.noStudents')}</p>}

      {status === 'failed' && (
        <p className="flex flex-wrap items-center gap-3 text-error">
          {t('hwp.loadFailed')}
          <Button size="sm" variant="secondary" onClick={() => void load()}>
            {t('auth.retry')}
          </Button>
        </p>
      )}

      {students.length > 0 && status !== 'loading' && (
        <section className="grid gap-4">
          <SectionTitle title={t('teacher.students')} description={t('hwp.summaryDesc')} />
          <ClassSummary rows={summary} students={students} only={only?.id} onFilter={onFilter} onAssign={(id) => setEditing({ forStudents: [id] })} />
        </section>
      )}

      {students.length > 0 && status === 'ready' && homework.length === 0 && <p className="card p-8 text-center text-base leading-6 text-ink-2">{t('hwp.none')}</p>}

      {students.length > 0 && homework.length > 0 && (
        <section className="grid gap-4">
          <SectionTitle
            title={only ? t('hwp.listOf', { name: only.name }) : t('hwp.list')}
            action={
              only && (
                <Button size="sm" variant="ghost" onClick={() => onFilter()}>
                  {t('hwp.everyone')}
                </Button>
              )
            }
          />
          <Tabs<BoardState | 'all'>
            ariaLabel={t('hwp.tabs')}
            value={tab}
            onChange={setTab}
            items={[
              { id: 'all', label: t('hwp.all'), count: counts.all },
              { id: 'open', label: t('hwp.open'), count: counts.open },
              { id: 'overdue', label: t('hw.overdue'), count: counts.overdue },
              { id: 'done', label: t('hw.done'), count: counts.done },
            ]}
          />
          {shown.length === 0 && <p className="card p-8 text-center text-base leading-6 text-ink-2">{t('hwp.noneHere')}</p>}
          {shown.map((e) => (
            <HomeworkCard key={e.homework.id} entry={e} students={students} onEdit={() => setEditing({ homework: e.homework })} onChanged={changed} />
          ))}
          {more && (
            <Button
              variant="secondary"
              className="justify-self-center"
              onClick={() => {
                pages.current++;
                void load();
              }}
            >
              {t('hwp.older')}
            </Button>
          )}
        </section>
      )}

      {editing && (
        <Drawer title={t(edited ? 'hwp.editTitle' : 'hwp.newTitle')} onClose={closeEditor}>
          <div className="py-5">
            <HomeworkEditor
              key={edited?.id ?? 'new'}
              people={students}
              initialStudents={'forStudents' in editing ? editing.forStudents : undefined}
              homework={edited}
              suggest={(ids) => suggestDue(ids, lessons, now)}
              onChanged={saved}
              onCancel={closeEditor}
              onDirty={onDirty}
            />
          </div>
        </Drawer>
      )}

      {toast && <Toast>{toast}</Toast>}
    </div>
  );
};

export default HomeworkPage;
