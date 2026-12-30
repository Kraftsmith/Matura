import React, { useMemo, useState } from 'react';
import { NotebookPen, Plus, UserPlus } from 'lucide-react';
import { boardWorks, tileWork, todosOf, type BoardWork, type Todo } from '../../homeworkBoard';
import { moduleTaskCount } from '../../maturaCoverage';
import type { ProgressState } from '../../progress-context';
import { daysSince, formatRelative } from '../../progressSummary';
import { byStart, type Lesson } from '../../schedule';
import { clockOf, dayOf, formatDate, formatMoment, formatSpan, today } from '../../time';
import type { MaturaModule } from '../../types';
import { useNow } from '../../useNow';
import { useProgress } from '../../useProgress';
import { useSchedule } from '../../useSchedule';
import { useSettings } from '../../useSettings';
import type { ClassStudent } from '../../users';
import { useUser } from '../../useUser';
import { Avatar } from '../GrammarStatusChip';
import { MessageDialog } from '../messages/MessageDialog';
import { useNotesStrings } from '../notes/notesStrings';
import { namesOf, useLocale } from '../schedule/scheduleFormat';
import { Button, Card, Chip, Meter, SectionTitle, Tabs, Toast, buttonClass, fieldClass } from '../ui';
import { ClassInvite } from './ClassInvite';
import { HomeworkDialog } from './HomeworkDialog';
import { InviteDialog } from './InviteDialog';
import { NoteDialog } from './NoteDialog';
import { PageHero } from './PageHero';
import { useFreshClass } from './useFreshClass';
import { groupTitle } from './workGroups';

const TODOS_FIRST = 5;
const QUIET_DAYS = 7;

const levelKey = (s: ClassStudent) => (s.level === 'rozszerzona' ? 'level.extended' : s.level ? 'level.basic' : 'level.unset');

const lastActive = (state: ProgressState | undefined): string | undefined => state?.updatedAt;

/** "dziś, 19:00", or the day with its date. */
const useMoment = () => {
  const { t } = useSettings();
  const locale = useLocale();
  return (iso: string) => (dayOf(iso) === today() ? `${t('dash.today')}, ${clockOf(iso)}` : formatMoment(iso, locale));
};

const StudentTile: React.FC<{ student: ClassStudent; state: ProgressState | undefined; modules: MaturaModule[]; next?: Lesson; work?: BoardWork; loaded: boolean; now: number; onAssign: () => void; onNote: () => void }> = ({ student, state, modules, next, work, loaded, now, onAssign, onNote }) => {
  const { t } = useSettings();
  const nt = useNotesStrings();
  const locale = useLocale();
  const moment = useMoment();
  const counts = modules.map((m) => moduleTaskCount(m, state, student.level));
  const done = counts.reduce((n, c) => n + c.done, 0);
  const total = counts.reduce((n, c) => n + c.total, 0);
  const at = lastActive(state);
  const quiet = (daysSince(at, now) ?? 0) > QUIET_DAYS;
  const line = 'flex items-center justify-between gap-3 text-base leading-6';
  return (
    <Card as="article" className="relative grid content-start gap-3 hover:bg-hero">
      <div className="flex items-start gap-3">
        <Avatar initials={student.initials} />
        <div className="grid min-w-0 flex-1 justify-items-start">
          {/* The link covers the tile; the homework line and the buttons stand above it. */}
          <a href={`#dashboard/${student.id}`} className="after:absolute after:inset-0 max-w-full truncate text-lg leading-6 font-semibold text-ink hover:text-primary hover:underline">
            {student.name}
          </a>
          {student.level ? <span className="text-sm leading-5 text-ink-2">{t(levelKey(student))}</span> : <Chip size="sm" tone="warning">{t('level.unset')}</Chip>}
        </div>
        <div className="grid shrink-0 justify-items-end">
          <span className={`text-sm leading-6 ${quiet ? 'font-semibold text-warning' : 'text-ink-2'}`}>{formatRelative(at, t, locale, now)}</span>
          <button
            type="button"
            title={nt('notes.add')}
            aria-label={`${nt('notes.add')}: ${student.name}`}
            className="relative z-1 -mr-3 -mb-3 grid h-11 w-11 cursor-pointer place-items-center rounded-lg text-primary hover:bg-primary-tint"
            onClick={onNote}
          >
            <NotebookPen className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div className="grid gap-2">
        <p className={line}>
          <span className="text-ink-2">{t('teacher.progress')}</span>
          <span className="tabular-nums">{t('hwp.countOf', { done, total })}</span>
        </p>
        <Meter value={total ? (done / total) * 100 : 0} label={`${t('teacher.progress')}: ${student.name}`} />
      </div>
      <div className="grid gap-1">
        <p className={line}>
          <span className="text-ink-2">{t('teacher.nextLesson')}</span>
          <span className="text-right">{next ? moment(next.startsAt) : loaded ? t('teacher.nothing') : '…'}</span>
        </p>
        <p className={line}>
          <span className="text-ink-2">{t('hw.title')}</span>
          {!work ? (
            <span>{loaded ? t('teacher.nothing') : '…'}</span>
          ) : (
            <a href={`#zadania/${work.homework.id}/${student.id}`} className="relative z-1 text-right hover:text-primary hover:underline">
              {work.group === 'overdue' || work.group === 'toCheck' ? (
                <Chip size="sm" tone={work.group === 'overdue' ? 'error' : 'warning'}>
                  {t(groupTitle[work.group])}
                </Chip>
              ) : (
                `${t('hwp.countOf', { done: work.done, total: work.total })} · ${t('hw.due', { date: formatDate(dayOf(work.homework.dueAt), locale) })}`
              )}
            </a>
          )}
        </p>
      </div>
      <Button size="sm" variant="secondary" className="relative z-1 mt-1 justify-self-start max-sm:hidden!" aria-label={`${t('hw.assign')}: ${student.name}`} onClick={onAssign}>
        <Plus className="h-4 w-4" />
        {t('hw.assign')}
      </Button>
    </Card>
  );
};

const TodoBlock: React.FC<{ todos: Todo[]; students: ClassStudent[]; onRemind: (work: BoardWork) => void }> = ({ todos, students, onRemind }) => {
  const { t } = useSettings();
  const locale = useLocale();
  const [all, setAll] = useState(false);
  if (todos.length === 0) return null;
  const nameOf = (id: string) => students.find((s) => s.id === id)?.name ?? '';
  return (
    <section className="grid gap-4">
      <SectionTitle title={t('hw.todo')} />
      <Card padding="none">
        <ul className="divide-y divide-line-soft">
          {(all ? todos : todos.slice(0, TODOS_FIRST)).map((x) => {
            const title = t(x.kind === 'lesson' ? 'teacher.todoLesson' : x.kind === 'check' ? 'teacher.todoCheck' : 'hw.overdue');
            const who =
              x.kind === 'lesson'
                ? `${namesOf(x.lesson.participants, 3)} · ${formatMoment(x.lesson.startsAt, locale)}`
                : `${nameOf(x.work.studentId)} · ${t('hwp.doneOf', { done: x.work.done, total: x.work.total })}, ${t('teacher.dueShort', { date: formatDate(dayOf(x.work.homework.dueAt), locale) })}`;
            return (
              <li key={x.kind === 'lesson' ? x.lesson.id : `${x.work.homework.id}-${x.work.studentId}`} className="flex items-center justify-between gap-4 px-5 py-3">
                <div className="min-w-0">
                  <p className="text-base leading-6 font-semibold">{title}</p>
                  <p className="text-base leading-6 text-ink-2 max-sm:text-sm max-sm:leading-5">{who}</p>
                </div>
                {x.kind === 'lesson' ? (
                  <a href={`#kalendarz/z/${x.lesson.id}`} aria-label={`${t('teacher.fillIn')}: ${who}`} className={buttonClass('secondary', 'sm')}>
                    {t('teacher.fillIn')}
                  </a>
                ) : x.kind === 'check' ? (
                  <a href={`#zadania/${x.work.homework.id}/${x.work.studentId}`} aria-label={`${t('teacher.check')}: ${who}`} className={buttonClass('secondary', 'sm')}>
                    {t('teacher.check')}
                  </a>
                ) : (
                  <Button size="sm" variant="secondary" aria-label={`${t('msg.remind')}: ${who}`} onClick={() => onRemind(x.work)}>
                    {t('msg.remind')}
                  </Button>
                )}
              </li>
            );
          })}
        </ul>
      </Card>
      {!all && todos.length > TODOS_FIRST && (
        <Button variant="secondary" size="sm" className="justify-self-start" onClick={() => setAll(true)}>
          {t('teacher.showAll')}
        </Button>
      )}
    </section>
  );
};

const TodayLessons: React.FC<{ lessons: Lesson[]; now: number }> = ({ lessons, now }) => {
  const { t } = useSettings();
  const locale = useLocale();
  const day = today();
  const todays = lessons.filter((l) => dayOf(l.startsAt) === day && (l.status === 'planned' || l.status === 'held')).sort(byStart);
  const next = lessons.filter((l) => l.status === 'planned' && new Date(l.startsAt).getTime() > now).sort(byStart)[0];
  return (
    <section className="grid gap-4">
      <SectionTitle title={t('cal.today')} />
      {todays.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {todays.map((l) => (
            <a key={l.id} href={`#kalendarz/z/${l.id}`} className="card grid content-start p-5 text-base leading-6 text-ink-2 hover:bg-hero focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              <span className="tabular-nums">{formatSpan(l.startsAt, l.durationMin)}</span>
              <span className="font-semibold text-ink">{namesOf(l.participants, 4)}</span>
              {l.plan && <span className="line-clamp-3 whitespace-pre-wrap">{l.plan}</span>}
            </a>
          ))}
        </div>
      ) : (
        <p className="text-base leading-6 text-ink-2">
          {t('cal.todayNone')}
          {next && (
            <>
              {' '}
              <a href={`#kalendarz/z/${next.id}`} className="text-primary hover:underline">
                {t('cal.nextLesson', { when: formatMoment(next.startsAt, locale), who: namesOf(next.participants) })}
              </a>
            </>
          )}
        </p>
      )}
    </section>
  );
};

/** Tab "Moduły": how many tasks of each module every learner has passed. On a phone, one module at a time. */
const ModulesTab: React.FC<{ modules: MaturaModule[]; students: ClassStudent[]; states: Record<string, ProgressState | undefined> }> = ({ modules, students, states }) => {
  const { t } = useSettings();
  const [moduleId, setModuleId] = useState(modules[0].id);
  const picked = modules.find((m) => m.id === moduleId) ?? modules[0];
  const cell = (m: MaturaModule, s: ClassStudent) => {
    const c = moduleTaskCount(m, states[s.id], s.level);
    return { ...c, text: c.started ? t('hwp.countOf', { done: c.done, total: c.total }) : '—', pct: c.total ? (c.done / c.total) * 100 : 0, label: `${s.name}, ${m.titlePl}: ${c.started ? t('hwp.countOf', { done: c.done, total: c.total }) : t('teacher.notStarted')}` };
  };
  return (
    <section className="grid gap-4">
      <SectionTitle title={t('teacher.passedTasks')} />
      <div className="card hidden overflow-x-auto md:block">
        <table className="w-full border-separate border-spacing-0 text-left text-base leading-6">
          <thead>
            <tr>
              <th scope="col" className="sticky left-0 z-10 min-w-56 border-r border-b border-line-soft bg-surface px-5 py-3 text-sm font-normal text-ink-2">
                {t('teacher.module')}
              </th>
              {students.map((s) => (
                <th key={s.id} scope="col" className="min-w-36 border-b border-line-soft px-4 py-3 font-semibold">
                  <span className="block truncate">{s.name}</span>
                  <span className="block text-sm leading-5 font-normal text-ink-2">{t(levelKey(s))}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {modules.map((m) => (
              <tr key={m.id} className="group">
                <th scope="row" className="sticky left-0 z-10 border-r border-b border-line-soft bg-surface px-5 py-3 font-semibold group-last:border-b-0">
                  {m.number}. {m.titlePl}
                </th>
                {students.map((s) => {
                  const c = cell(m, s);
                  return (
                    <td key={s.id} className="border-b border-line-soft p-0 group-last:border-b-0">
                      <a href={`#dashboard/${s.id}/${m.id}`} aria-label={c.label} className="grid min-h-14 content-center gap-1.5 px-4 py-2 tabular-nums hover:bg-hero focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary">
                        {c.text}
                        {c.started && <Meter value={c.pct} label={c.label} />}
                      </a>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid gap-4 md:hidden">
        <label className="grid gap-1.5">
          <span className="text-sm leading-5 font-semibold">{t('teacher.module')}</span>
          <select className={fieldClass} value={picked.id} onChange={(e) => setModuleId(e.target.value)}>
            {modules.map((m) => (
              <option key={m.id} value={m.id}>
                {m.number}. {m.titlePl}
              </option>
            ))}
          </select>
        </label>
        <Card padding="none">
          <ul className="divide-y divide-line-soft">
            {students.map((s) => {
              const c = cell(picked, s);
              return (
                <li key={s.id}>
                  <a href={`#dashboard/${s.id}/${picked.id}`} className="grid gap-2 px-4 py-3 text-base leading-6">
                    <span className="flex justify-between gap-3">
                      <span className="truncate font-semibold">{s.name}</span>
                      <span className="shrink-0 tabular-nums">{c.text}</span>
                    </span>
                    {c.started && <Meter value={c.pct} label={c.label} />}
                  </a>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>
    </section>
  );
};

export type PanelTab = 'students' | 'modules';

interface Props {
  modules: MaturaModule[];
  tab: PanelTab;
  onTab: (tab: PanelTab) => void;
}

/** The teacher's panel: who needs help and what to do today. Lazy chunk, teacher only. */
const TeacherPanelPage: React.FC<Props> = ({ modules, tab, onTab }) => {
  const { t, uiLang } = useSettings();
  const nt = useNotesStrings();
  const locale = useLocale();
  const { students: unsorted } = useUser();
  const { allStates } = useProgress();
  const { lessons, homework, status, refresh } = useSchedule();
  const now = useNow();
  useFreshClass();
  const [assigning, setAssigning] = useState<string[]>();
  const [inviting, setInviting] = useState(false);
  const [remind, setRemind] = useState<BoardWork>();
  const [noting, setNoting] = useState<ClassStudent>();
  const [toast, setToast] = useState<string>();
  const students = useMemo(() => [...unsorted].sort((a, b) => a.name.localeCompare(b.name, uiLang)), [unsorted, uiLang]);
  const works = useMemo(() => boardWorks(homework, students.map((s) => s.id), allStates, now), [homework, students, allStates, now]);
  const nameOf = (id: string) => students.find((s) => s.id === id)?.name ?? '';
  const nextOf = (id: string) => lessons.filter((l) => l.status === 'planned' && new Date(l.startsAt).getTime() > now && l.participants.some((p) => p.id === id)).sort(byStart)[0];

  const say = (text: string) => {
    setToast(text);
    window.setTimeout(() => setToast((current) => (current === text ? undefined : current)), 6000);
  };

  return (
    <div className="grid gap-8">
      <div>
        <PageHero title={t('teacher.title')}>
          {students.length > 0 && (
            <>
              <Button variant="secondary" onClick={() => setInviting(true)}>
                <UserPlus className="h-5 w-5" />
                {t('nav.invite')}
              </Button>
              <Button onClick={() => setAssigning([])}>
                <Plus className="h-5 w-5" />
                {t('hwp.new')}
              </Button>
            </>
          )}
        </PageHero>
        {students.length > 0 && (
          <Tabs<PanelTab>
            className="mt-2"
            ariaLabel={t('teacher.title')}
            value={tab}
            onChange={onTab}
            items={[
              { id: 'students', label: t('teacher.students') },
              { id: 'modules', label: t('side.modules') },
            ]}
          />
        )}
      </div>

      {students.length === 0 && (
        <Card as="section" padding="lg" className="grid max-w-2xl gap-6">
          <SectionTitle title={t('teacher.inviteFirst')} description={t('teacher.inviteDesc')} />
          <ClassInvite />
        </Card>
      )}
      {status === 'failed' && (
        <p className="flex flex-wrap items-center gap-3 text-error">
          {t('zaj.loadFailed')}
          <Button size="sm" variant="secondary" onClick={() => void refresh()}>
            {t('auth.retry')}
          </Button>
        </p>
      )}

      {students.length > 0 && tab === 'modules' && <ModulesTab modules={modules} students={students} states={allStates} />}
      {students.length > 0 && tab === 'students' && (
        <>
          <section className="grid gap-4">
            <SectionTitle title={t('teacher.students')} />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {students.map((s) => (
                <StudentTile key={s.id} student={s} state={allStates[s.id]} modules={modules} next={nextOf(s.id)} work={tileWork(works, s.id)} loaded={status === 'ready'} now={now} onAssign={() => setAssigning([s.id])} onNote={() => setNoting(s)} />
              ))}
            </div>
          </section>
          {status === 'ready' && (
            <>
              <TodoBlock todos={todosOf(lessons, works, now)} students={students} onRemind={setRemind} />
              <TodayLessons lessons={lessons} now={now} />
            </>
          )}
        </>
      )}

      {inviting && <InviteDialog onClose={() => setInviting(false)} />}
      {assigning && (
        <HomeworkDialog
          studentIds={assigning}
          onClose={() => setAssigning(undefined)}
          onSaved={(ids) => {
            setAssigning(undefined);
            void refresh();
            say(t('hw.assigned', { who: ids.map(nameOf).join(', ') }));
          }}
        />
      )}
      {noting && (
        <NoteDialog
          student={noting}
          onClose={() => setNoting(undefined)}
          onSaved={() => {
            setNoting(undefined);
            say(nt('notes.saved', { name: noting.name }));
          }}
        />
      )}
      {remind && (
        <MessageDialog
          students={[{ id: remind.studentId, name: nameOf(remind.studentId) }]}
          homeworkId={remind.homework.id}
          initialText={t('msg.remindText', { date: formatMoment(remind.homework.dueAt, locale) })}
          onClose={() => setRemind(undefined)}
          onSent={() => {
            void refresh();
            say(t('teacher.reminded', { name: nameOf(remind.studentId) }));
          }}
        />
      )}
      {toast && <Toast>{toast}</Toast>}
    </div>
  );
};

export default TeacherPanelPage;
