import React, { useCallback, useEffect, useState } from 'react';
import { Eye, EyeOff, MessageSquare, Plus } from 'lucide-react';
import { ApiError } from '../../accountApi';
import { byStart, type Homework, type Lesson } from '../../schedule';
import { fetchStudentSchedule } from '../../scheduleApi';
import { clockOf, dayOf, formatMoment, today } from '../../time';
import type { MaturaModule } from '../../types';
import { useNow } from '../../useNow';
import { useProgress } from '../../useProgress';
import { useSchedule } from '../../useSchedule';
import { useSettings } from '../../useSettings';
import { useTeacherCards } from '../../useTeacherCards';
import { daysUntil, type ClassStudent } from '../../users';
import { MessageDialog } from '../messages/MessageDialog';
import { MessagesBlock } from '../messages/MessagesBlock';
import { StudentLessons } from '../schedule/StudentLessons';
import { useLocale } from '../schedule/scheduleFormat';
import { TeacherCardsPanel } from '../TeacherCardsPanel';
import { HomeworkDialog } from '../teacher/HomeworkDialog';
import { PageHero } from '../teacher/PageHero';
import { StudentHomework } from '../teacher/StudentHomework';
import { StudentProgress } from '../teacher/StudentProgress';
import { useFreshClass } from '../teacher/useFreshClass';
import { Button, Tabs, Toast } from '../ui';
import { useNotesStrings } from './notesStrings';
import { StudentPlanPanel } from './StudentPlanPanel';
import { TeacherNotesPanel } from './TeacherNotesPanel';
import { useStudentNotes } from './useStudentNotes';

const HIDDEN_KEY = 'matura.notesHidden';
const TOAST_MS = 6000;

const readHidden = (): boolean => {
  try {
    return window.localStorage.getItem(HIDDEN_KEY) === '1';
  } catch {
    return false;
  }
};

const writeHidden = (hidden: boolean) => {
  try {
    window.localStorage.setItem(HIDDEN_KEY, hidden ? '1' : '0');
  } catch {
    /* storage unavailable: the choice lasts until reload */
  }
};

type Tab = 'progress' | 'homework' | 'notes' | 'lessons' | 'cards' | 'plan';

interface TeacherStudentPageProps {
  modules: MaturaModule[];
  student: ClassStudent;
  /** Which tab to open first; the lesson bar links straight to the cards, a "homework done" notification to the homework. */
  initialTab?: 'cards' | 'homework';
  /** The module to open in the progress: a cell of the panel's "Moduły" was clicked. */
  focusModuleId?: string;
  onOpenLesson: (lessonId: string) => void;
  onBackToClass: () => void;
  onSignedOut: () => void;
}

/** A learner's page as the teacher sees it. Exists only in the lazy chunk, loaded after the server confirmed the teacher. */
const TeacherStudentPage: React.FC<TeacherStudentPageProps> = ({ modules, student, initialTab, focusModuleId, onOpenLesson, onBackToClass, onSignedOut }) => {
  const nt = useNotesStrings();
  const { t } = useSettings();
  const locale = useLocale();
  const { cardsOf } = useTeacherCards();
  const { allStates } = useProgress();
  const schedule = useSchedule();
  const now = useNow();
  const notesState = useStudentNotes(student.id, onSignedOut);
  useFreshClass();

  const [tab, setTab] = useState<Tab>(initialTab ?? 'progress');
  const [hidden, setHidden] = useState(readHidden);
  const [writing, setWriting] = useState(false);
  const [assigning, setAssigning] = useState(false);
  const [toast, setToast] = useState<string>();
  /** Everything of this learner, whatever its age; the class's own list holds only what is recent. */
  const [mine, setMine] = useState<{ lessons: Lesson[]; homework: Homework[] }>();
  const [failed, setFailed] = useState(false);
  const { deleted, deleteFailed, notes, undoDelete } = notesState;
  const state = allStates[student.id];
  const cardCount = Object.values(cardsOf(student.id)).reduce((n, cards) => n + cards.length, 0);

  const load = useCallback(() => {
    fetchStudentSchedule(student.id).then(
      (r) => {
        setMine(r);
        setFailed(false);
      },
      (e: unknown) => {
        if (e instanceof ApiError && e.status === 404) onSignedOut();
        else setFailed(true);
      },
    );
  }, [student.id, onSignedOut]);
  useEffect(load, [load]);
  const changed = () => {
    load();
    void schedule.refresh();
  };

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(undefined), TOAST_MS);
    return () => window.clearTimeout(id);
  }, [toast]);

  const toggleHidden = () => {
    writeHidden(!hidden);
    setHidden(!hidden);
    if (tab === 'notes') setTab('progress');
  };

  const next = (mine?.lessons ?? []).filter((l) => l.status === 'planned' && new Date(l.startsAt).getTime() > now).sort(byStart)[0];
  const when = !next ? t('teacher.nothing') : dayOf(next.startsAt) === today() ? `${t('dash.today')}, ${clockOf(next.startsAt)}` : formatMoment(next.startsAt, locale);
  const examDays = daysUntil(student.examDate);
  const plan = [
    student.level ? nt('stud.level', { level: t(student.level === 'rozszerzona' ? 'level.extended' : 'level.basic') }) : t('level.unset'),
    student.goal && nt('stud.goal', { goal: student.goal }),
    examDays !== undefined && nt(examDays === 1 ? 'stud.examInOne' : 'stud.examIn', { n: examDays }),
  ].filter(Boolean);
  const hideLabel = nt(hidden ? 'notes.show' : 'notes.hide');
  const loadFailed = failed && (
    <p role="alert" className="flex flex-wrap items-center gap-3 text-error">
      {t('zaj.loadFailed')}
      <Button size="sm" variant="secondary" onClick={load}>
        {t('auth.retry')}
      </Button>
    </p>
  );

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8">
      <div>
        <PageHero
          title={
            <>
              <a href="#dashboard" className="font-normal text-ink-2 hover:text-primary hover:underline">
                {t('teacher.title')}
              </a>
              <span aria-hidden className="font-normal text-ink-2">
                {' › '}
              </span>
              {student.name}
            </>
          }
          note={
            <>
              <span className="block">{plan.join(' · ')}</span>
              {mine && (
                <span className="block text-ink">
                  {t('teacher.nextLesson')}: {when}
                </span>
              )}
            </>
          }
        >
          <Button variant="ghost" size="icon" className="max-sm:flex-none!" aria-label={hideLabel} title={hideLabel} onClick={toggleHidden}>
            {hidden ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
          </Button>
          <Button variant="ghost" onClick={() => setWriting(true)}>
            <MessageSquare className="h-5 w-5" />
            {nt('stud.write')}
          </Button>
          <Button onClick={() => setAssigning(true)}>
            <Plus className="h-5 w-5" />
            {t('hwp.new')}
          </Button>
        </PageHero>
        <Tabs<Tab>
          className="mt-2"
          ariaLabel={nt('notes.tabsLabel')}
          value={tab}
          onChange={setTab}
          items={[
            { id: 'progress', label: nt('notes.tabProgress') },
            { id: 'homework', label: t('teacher.tabHomework') },
            ...(hidden ? [] : [{ id: 'notes' as const, label: nt('notes.tabNotes'), count: notes.length || undefined }]),
            { id: 'lessons', label: t('teacher.tabLessons') },
            { id: 'cards', label: t('lesson.tab'), count: cardCount || undefined },
            { id: 'plan', label: t('misc.settings') },
          ]}
        />
      </div>

      {tab === 'progress' && <StudentProgress modules={modules} student={student} state={state} focusModuleId={focusModuleId} />}
      {tab === 'homework' && (
        <>
          {loadFailed}
          {mine && <StudentHomework student={student} homework={mine.homework} state={state} />}
          <MessagesBlock student={student} onSignedOut={onSignedOut} />
        </>
      )}
      {tab === 'notes' && !hidden && <TeacherNotesPanel studentId={student.id} notesState={notesState} />}
      {tab === 'lessons' && (loadFailed || (mine && <StudentLessons student={student} lessons={mine.lessons} onOpenLesson={onOpenLesson} onChanged={changed} />))}
      {tab === 'cards' && <TeacherCardsPanel student={student} modules={modules} />}
      {tab === 'plan' && <StudentPlanPanel student={student} onRemoved={onBackToClass} />}

      {writing && <MessageDialog students={[student]} onClose={() => setWriting(false)} />}
      {assigning && (
        <HomeworkDialog
          studentIds={[student.id]}
          onClose={() => setAssigning(false)}
          onSaved={() => {
            setAssigning(false);
            changed();
            setToast(t('hw.assigned', { who: student.name }));
          }}
        />
      )}
      {deleted || deleteFailed ? (
        <Toast action={deleted ? { label: nt('notes.undo'), onClick: undoDelete } : undefined}>{deleted ? nt('notes.deleted') : nt('notes.deleteFailed')}</Toast>
      ) : (
        toast && <Toast>{toast}</Toast>
      )}
    </div>
  );
};

export default TeacherStudentPage;
