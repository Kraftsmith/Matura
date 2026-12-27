import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronRight, Plus } from 'lucide-react';
import { ApiError } from '../../accountApi';
import { WORK_GROUPS, boardWorks, worksOf, type BoardWork } from '../../homeworkBoard';
import type { Homework } from '../../schedule';
import { fetchHomework, fetchOneHomework } from '../../scheduleApi';
import { dayOf, formatDate } from '../../time';
import { useNow } from '../../useNow';
import { useProgress } from '../../useProgress';
import { useSchedule } from '../../useSchedule';
import { useSettings } from '../../useSettings';
import type { ClassStudent } from '../../users';
import { useUser } from '../../useUser';
import { Avatar } from '../GrammarStatusChip';
import { useItemParts, useLocale } from '../schedule/scheduleFormat';
import { Button, Card, SectionTitle, Toast } from '../ui';
import { HomeworkDialog } from './HomeworkDialog';
import { PageHero } from './PageHero';
import { StudentWorkPage } from './StudentWorkPage';
import { useFreshClass } from './useFreshClass';
import { groupTitle } from './workGroups';

const TOAST_MS = 6000;
/** Checked works shown at first, and more with every "Pokaż starsze". */
const CHECKED_FIRST = 5;
const CHECKED_MORE = 20;

const WorkRow: React.FC<{ work: BoardWork; student: ClassStudent }> = ({ work, student }) => {
  const { t } = useSettings();
  const locale = useLocale();
  const parts = useItemParts();
  const hw = work.homework;
  const due = t('hw.due', { date: formatDate(dayOf(hw.dueAt), locale) });
  const count = t('hwp.countOf', { done: work.done, total: work.total });
  const late = work.group === 'overdue' ? 'text-error' : '';
  return (
    <li>
      <a href={`#zadania/${hw.id}/${student.id}`} className="flex items-center gap-4 px-4 py-3 text-base leading-6 text-ink hover:bg-hero focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary sm:px-5">
        <Avatar initials={student.initials} />
        <span className="grid min-w-0 flex-1 gap-x-4 md:grid-cols-[10rem_minmax(0,1fr)_6rem_4rem] md:items-center">
          <span className="flex min-w-0 justify-between gap-3 font-semibold">
            <span className="truncate">{student.name}</span>
            <span className="shrink-0 font-normal tabular-nums md:hidden">{count}</span>
          </span>
          <span className="max-md:text-sm max-md:leading-5 max-md:text-ink-2">{hw.items.map((i) => parts(i).title).join(', ')}</span>
          <span className={`tabular-nums max-md:text-sm max-md:leading-5 ${late || 'max-md:text-ink-2'}`}>{due}</span>
          <span className="tabular-nums max-md:hidden">{count}</span>
        </span>
        <ChevronRight aria-hidden className="h-5 w-5 shrink-0 text-ink-2" />
      </a>
    </li>
  );
};

interface Props {
  /** The work open: a homework and one of its learners. The list without it. */
  open?: { homeworkId: string; studentId: string };
  onSignedOut: () => void;
}

/** "Zadania domowe" of the teacher: every learner's work by what it waits for, and one work open. Lazy chunk, teacher only. */
const HomeworkListPage: React.FC<Props> = ({ open, onSignedOut }) => {
  const { t } = useSettings();
  const { students } = useUser();
  const { allStates } = useProgress();
  const { homework: recent, status, refresh } = useSchedule();
  const now = useNow();
  useFreshClass();
  /** Pages of everything ever given; `recent` has all that waits for the teacher, whatever its age. */
  const [older, setOlder] = useState<{ list: Homework[]; more: boolean }>({ list: [], more: false });
  const [single, setSingle] = useState<Homework>();
  const [missing, setMissing] = useState<string>();
  const [shown, setShown] = useState(CHECKED_FIRST);
  const [creating, setCreating] = useState(false);
  const [toast, setToast] = useState<string>();
  const [failed, setFailed] = useState(false);
  const pages = useRef(1);
  // A slow answer to an older request must not overwrite a newer one.
  const generation = useRef(0);

  const loadOlder = useCallback(async () => {
    const mine = ++generation.current;
    try {
      let list: Homework[] = [];
      let more = true;
      for (let i = 0; i < pages.current && more; i++) {
        const page = await fetchHomework(list.at(-1));
        if (mine !== generation.current) return;
        list = [...list, ...page.homework];
        more = page.more;
      }
      setOlder({ list, more });
      setFailed(false);
    } catch (e) {
      if (mine !== generation.current) return;
      if (e instanceof ApiError && (e.status === 401 || e.status === 404)) onSignedOut();
      else setFailed(true);
    }
  }, [onSignedOut]);

  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect
    void loadOlder();
  }, [loadOlder]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(undefined), TOAST_MS);
    return () => window.clearTimeout(id);
  }, [toast]);

  const homework = useMemo(() => [...new Map([...(single ? [single] : []), ...older.list, ...recent].map((h) => [h.id, h])).values()], [single, older.list, recent]);
  const works = useMemo(() => boardWorks(homework, students.map((s) => s.id), allStates, now), [homework, students, allStates, now]);

  const openId = open?.homeworkId;
  const openHomework = homework.find((h) => h.id === openId);
  const loadSingle = useCallback(async (id: string) => {
    try {
      setSingle(await fetchOneHomework(id));
    } catch (e) {
      if (e instanceof ApiError && e.status === 404) setMissing(id);
      else setFailed(true);
    }
  }, []);
  // An old address: the homework is in nothing loaded so far.
  const absent = status === 'ready' && !!openId && !openHomework;
  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect
    if (absent && openId) void loadSingle(openId);
  }, [absent, openId, loadSingle]);

  const changed = useCallback(async () => {
    await Promise.all([refresh(), loadOlder(), single ? loadSingle(single.id) : undefined]);
  }, [refresh, loadOlder, single, loadSingle]);

  const retry = () => {
    void refresh();
    void loadOlder();
  };
  const loadFailed = (failed || status === 'failed') && (
    <p className="flex flex-wrap items-center gap-3 text-error">
      {t('hwp.loadFailed')}
      <Button size="sm" variant="secondary" onClick={retry}>
        {t('auth.retry')}
      </Button>
    </p>
  );

  if (open) {
    const student = students.find((s) => s.id === open.studentId);
    const work = student && works.find((w) => w.homework.id === openId && w.studentId === student.id);
    if (student && work) return <StudentWorkPage key={`${openId}-${student.id}`} work={work} student={student} state={allStates[student.id]} onChanged={changed} />;
    const gone = missing === openId || (!!openHomework && !work);
    return (
      <div className="grid gap-6">
        <PageHero title={<a href="#zadania" className="hover:text-primary hover:underline">{t('hw.titlePlural')}</a>} />
        {gone ? <p className="text-base leading-6 text-ink-2">{t('hwp.gone')}</p> : loadFailed}
      </div>
    );
  }

  const checkedCount = worksOf(works, 'checked').length;
  const showOlder = () => {
    if (shown + CHECKED_MORE > checkedCount && older.more) {
      pages.current++;
      void loadOlder();
    }
    setShown(shown + CHECKED_MORE);
  };

  return (
    <div className="grid gap-8">
      <PageHero title={t('hw.titlePlural')}>
        {students.length > 0 && (
          <Button onClick={() => setCreating(true)}>
            <Plus className="h-5 w-5" />
            {t('hwp.new')}
          </Button>
        )}
      </PageHero>

      {loadFailed}
      {students.length === 0 && <p className="text-base leading-6 text-ink-2">{t('teacher.noStudents')}</p>}
      {students.length > 0 && status === 'ready' && works.length === 0 && <p className="text-base leading-6 text-ink-2">{t('hw.none')}</p>}

      {WORK_GROUPS.map((group) => {
        const all = worksOf(works, group);
        if (all.length === 0) return null;
        const list = group === 'checked' ? all.slice(0, shown) : all;
        return (
          <section key={group} className="grid gap-4">
            <SectionTitle title={t(groupTitle[group])} />
            <Card padding="none" className="overflow-hidden">
              <ul className="divide-y divide-line-soft">
                {list.map((w) => (
                  <WorkRow key={`${w.homework.id}-${w.studentId}`} work={w} student={students.find((s) => s.id === w.studentId)!} />
                ))}
              </ul>
            </Card>
            {group === 'checked' && (all.length > shown || older.more) && (
              <Button variant="secondary" size="sm" className="justify-self-start" onClick={showOlder}>
                {t('hwp.older')}
              </Button>
            )}
          </section>
        );
      })}

      {creating && (
        <HomeworkDialog
          onClose={() => setCreating(false)}
          onSaved={(ids) => {
            setCreating(false);
            void changed();
            setToast(t('hw.assigned', { who: ids.map((id) => students.find((s) => s.id === id)?.name ?? '').join(', ') }));
          }}
        />
      )}
      {toast && <Toast>{toast}</Toast>}
    </div>
  );
};

export default HomeworkListPage;
