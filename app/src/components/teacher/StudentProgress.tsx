import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { courseCoverage, moduleTaskCount, type CoveragePart } from '../../maturaCoverage';
import type { I18nKey } from '../../i18n';
import type { ProgressState } from '../../progress-context';
import { summarizeModule } from '../../progressSummary';
import { deckOf } from '../../decks';
import { savedTasks, taskGroups, type SavedTask } from '../../studentTasks';
import { dayOf, formatDate } from '../../time';
import type { MaturaModule } from '../../types';
import { useSettings } from '../../useSettings';
import { useTeacherCards } from '../../useTeacherCards';
import type { ClassStudent } from '../../users';
import { dayMonth } from '../../exam/facts';
import type { OralMockResult } from '../../speaking';
import { OralMocks, WorkAnswers } from '../CompletedTasks';
import { OralMarkDialog } from '../exam/OralMarkDialog';
import { useNotesStrings } from '../notes/notesStrings';
import { useItemParts, useItemResult, useLocale } from '../schedule/scheduleFormat';
import { Card, Chip, Meter, SectionTitle } from '../ui';
import { StudentTextChecks } from '../writing/TextCheckCard';

const PARTS: { part: CoveragePart; key: I18nKey }[] = [
  { part: 'listening', key: 'tab.listening' },
  { part: 'reading', key: 'tab.reading' },
  { part: 'language', key: 'tab.srodki' },
  { part: 'writing', key: 'tab.writing' },
  { part: 'speaking', key: 'matura.speaking' },
];

/** One finished or started task; a click opens the learner's answers under it. */
const TaskRow: React.FC<{ task: SavedTask; student: string }> = ({ task, student }) => {
  const { t } = useSettings();
  const locale = useLocale();
  const parts = useItemParts();
  const result = useItemResult();
  const item = { kind: 'link' as const, target: task.target, text: '' };
  const { section, title } = parts(item);
  const chip = task.self ? { text: t('hwp.countOf', { done: task.self.score, total: task.self.max }), tone: 'neutral' as const } : result(item, task.status, task.work, true);
  const line = (
    <>
      <span className="min-w-0 flex-1">
        <span className="block text-sm leading-5 text-ink-2">{[section, task.at && formatDate(dayOf(task.at), locale)].filter(Boolean).join(' · ')}</span>
        <span className="block text-base leading-6 text-ink">{title}</span>
      </span>
      <Chip tone={chip.tone}>{chip.text}</Chip>
    </>
  );
  const row = 'flex items-center gap-3 py-3';
  // The key was shown before anything was checked: there are no answers of the learner's own to open.
  if (!task.work?.answers && !task.work?.text) return <li className={`${row} pr-8`}>{line}</li>;
  return (
    <li>
      <details className="group/task">
        <summary className={`${row} cursor-pointer list-none hover:bg-hero focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden`}>
          {line}
          <ChevronRight aria-hidden className="h-5 w-5 shrink-0 text-ink-2 transition-transform group-open/task:rotate-90" />
        </summary>
        <div className="pb-4">
          {task.work.answers && <WorkAnswers answers={task.work.answers} />}
          {task.work.text && (
            <p lang="en" className="mt-2 max-w-[72ch] text-base leading-6 whitespace-pre-wrap text-ink">
              {task.work.text}
            </p>
          )}
          {task.work.prompt?.level === 'P' && (
            <div className="mt-4">
              <StudentTextChecks task={task.work.prompt.id} student={student} bullets={task.work.prompt.bulletPoints} />
            </div>
          )}
        </div>
      </details>
    </li>
  );
};

const ModuleDetails: React.FC<{ module: MaturaModule; student: ClassStudent; state: ProgressState | undefined }> = ({ module, student, state }) => {
  const { t } = useSettings();
  const nt = useNotesStrings();
  const { cardsOf } = useTeacherCards();
  const words = summarizeModule(module, state?.modules[module.id], deckOf(module, state, cardsOf(student.id)));
  const groups = taskGroups(module, state, student.level);
  const line = 'flex items-baseline justify-between gap-4 text-base leading-6';
  const byLesson = groups.some((g) => g.unit);
  if (words.mastered === 0 && savedTasks(module, state).length === 0) return <p className="pb-5 text-base leading-6 text-ink-2">{nt('stud.noTasks')}</p>;
  return (
    <div className="grid gap-5 pb-5">
      <p className={`${line} text-ink-2`}>
        <span>{nt('stud.words')}</span>
        <span className="tabular-nums">{t('hwp.countOf', { done: words.mastered, total: words.total })}</span>
      </p>
      {groups.map(({ unit, count, tasks }) => (
        <section key={unit?.id ?? 'module'}>
          {byLesson && (
            <h4 className={`${line} pb-1 font-semibold`}>
              <span>{unit ? unit.titlePl : t('work.test')}</span>
              <span className="font-normal tabular-nums">{t('hwp.countOf', count)}</span>
            </h4>
          )}
          {tasks.length > 0 && (
            <ul className="divide-y divide-line-soft">
              {tasks.map((x) => (
                <TaskRow key={x.target} task={x} student={student.id} />
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
};

interface Props {
  modules: MaturaModule[];
  student: ClassStudent;
  state: ProgressState | undefined;
  /** Open from the start: a cell of the panel's "Moduły" was clicked. */
  focusModuleId?: string;
}

/** Tab "Postępy": all of the course, its exam parts at the learner's level, and every module with what was done in it. */
export const StudentProgress: React.FC<Props> = ({ modules, student, state, focusModuleId }) => {
  const { t, uiLang } = useSettings();
  const nt = useNotesStrings();
  const [marking, setMarking] = useState<OralMockResult>();
  const [open, setOpen] = useState<string[]>(focusModuleId ? [focusModuleId] : []);
  useEffect(() => {
    if (focusModuleId) document.getElementById(`modul-${focusModuleId}`)?.scrollIntoView({ block: 'start' });
  }, [focusModuleId]);

  const { counts, done, total, parts } = useMemo(() => {
    const list = modules.map((module) => ({ module, count: moduleTaskCount(module, state, student.level) }));
    const levels = (student.level === 'rozszerzona' ? (['P', 'R'] as const) : (['P'] as const)).map((l) => courseCoverage(l, state));
    return {
      counts: list,
      done: list.reduce((n, x) => n + x.count.done, 0),
      total: list.reduce((n, x) => n + x.count.total, 0),
      parts: PARTS.map(({ part, key }) => {
        // The oral exam has no level: both lists hold the same tasks.
        const found = (part === 'speaking' ? levels.slice(0, 1) : levels).flatMap((l) => l.find((c) => c.part === part) ?? []);
        return { key, done: found.reduce((n, c) => n + c.done, 0), total: found.reduce((n, c) => n + c.total, 0) };
      }),
    };
  }, [modules, state, student.level]);
  const percent = total ? Math.round((100 * done) / total) : 0;
  const toggle = (id: string) => setOpen((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  return (
    <div className="grid gap-8">
      <section className="grid gap-4">
        <SectionTitle title={nt('stud.course')} />
        <Card className="grid gap-3">
          <p className="flex items-baseline justify-between gap-4 text-base leading-6 text-ink-2">
            <span>
              <span className="text-3xl leading-10 font-semibold text-ink tabular-nums">{done}</span> {nt('stud.passedOf', { n: total })}
            </span>
            <span className="tabular-nums">{percent}%</span>
          </p>
          <Meter value={percent} label={nt('stud.course')} />
        </Card>
      </section>

      <section className="grid gap-4">
        <SectionTitle title={nt('stud.parts')} />
        <Card>
          <ul className="grid gap-3">
            {parts.map((p) => (
              <li key={p.key} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 text-base leading-6 sm:grid-cols-[11rem_minmax(0,1fr)_6rem]">
                <span className="font-semibold">{t(p.key)}</span>
                <span className="text-right tabular-nums sm:order-last">{t('hwp.countOf', { done: p.done, total: p.total })}</span>
                <Meter className="max-sm:col-span-2" value={p.total ? (100 * p.done) / p.total : 0} label={t(p.key)} />
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <section className="grid gap-4">
        <SectionTitle title={t('side.modules')} />
        <Card padding="none" className="divide-y divide-line-soft overflow-hidden">
          {counts.map(({ module: m, count }) => {
            const on = open.includes(m.id);
            return (
              <section key={m.id} id={`modul-${m.id}`} className="scroll-mt-20">
                <h3>
                  <button
                    type="button"
                    aria-expanded={on}
                    onClick={() => toggle(m.id)}
                    className="flex w-full cursor-pointer items-center gap-4 px-5 py-3.5 text-left text-base leading-6 hover:bg-hero focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
                  >
                    <span className="min-w-0 flex-1 font-semibold">
                      {m.number}. {m.titlePl}
                    </span>
                    {count.started && (
                      <span className="w-44 max-sm:hidden">
                        <Meter value={count.total ? (100 * count.done) / count.total : 0} label={m.titlePl} />
                      </span>
                    )}
                    <span className="shrink-0 text-right tabular-nums sm:w-20">{count.started ? t('hwp.countOf', { done: count.done, total: count.total }) : '—'}</span>
                    <ChevronDown aria-hidden className={`h-5 w-5 shrink-0 text-ink-2 transition-transform ${on ? 'rotate-180' : ''}`} />
                  </button>
                </h3>
                {on && (
                  <div className="px-5">
                    <ModuleDetails module={m} student={student} state={state} />
                  </div>
                )}
              </section>
            );
          })}
        </Card>
      </section>

      {!!state?.exams?.length && (
        <section className="grid gap-3">
          <SectionTitle title={t('exam.results')} />
          <ul className="card divide-y divide-line-soft px-5">
            {[...state.exams].reverse().map((e) => (
              <li key={e.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-3 text-base leading-6">
                <a href={`#egzamin/wynik/${e.id}`} className="font-semibold hover:text-primary hover:underline">
                  {t(e.paperId[0] === 'r' ? 'exam.written.R' : 'exam.written.P')}, {t('exam.paper', { n: e.paperId.slice(1) })}
                </a>
                <span className="text-ink-2">{dayMonth(e.at, uiLang)}</span>
                {e.repeat && <Chip>{t('exam.repeatMark')}</Chip>}
                <span className="ml-auto tabular-nums">{e.points === null ? t('exam.notOpened') : t('exam.xOfY', { x: e.points, y: e.max ?? 0 })}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <OralMocks onMark={setMarking} mocks={[...(state?.oralMocks ?? [])].reverse()} titleOf={(id) => modules.find((m) => m.id === id)?.titlePl ?? id} />
      {marking && <OralMarkDialog learner={student} mock={marking} onClose={() => setMarking(undefined)} />}
    </div>
  );
};
