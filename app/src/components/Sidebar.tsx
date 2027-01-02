import React from 'react';
import type { MaturaModule } from '../types';
import { LockKeyhole, X } from 'lucide-react';
import { useCanOpen } from '../access';
import { isGuest } from '../guest/guestUser';
import { useSettings } from '../useSettings';
import { useUser } from '../useUser';

/** The "Kalendarz" and "Zadania domowe" rows of the teacher, or the "Zajęcia" row of a learner with lessons or homework. */
export interface ScheduleRow {
  label: string;
  active: boolean;
  /** Second line, e.g. how many items are still to do. */
  hint?: string;
  /** Something is overdue. */
  alert?: boolean;
}

interface SidebarProps {
  modules: MaturaModule[];
  /** null while the dashboard is open: no module row is highlighted. */
  currentModuleId: string | null;
  /** The lessons of the open module, if it has them and this user sees them. */
  units?: { id: string; title: string }[];
  currentUnitId?: string;
  masteredCardsMap: Record<string, number>;
  /** Cards in each module's deck for this user. */
  deckSizeMap: Record<string, number>;
  /** Cards marked "Do powtórki" across all decks. */
  reviewCount: number;
  fiszkiActive: boolean;
  /** The "Egzamin" section is open. */
  examActive: boolean;
  /** The grammar handbook is open. */
  handbookActive: boolean;
  testScoresMap: Record<string, number>;
  /** The teacher's menu: the panel with the calendar and the homework in it, then the modules; no progress of their own. */
  isTeacher: boolean;
  dashboardActive: boolean;
  /** Absent for a learner without lessons. */
  scheduleRow?: ScheduleRow;
  /** The homework panel: the teacher only. */
  homeworkRow?: ScheduleRow;
  onSelectModule: (moduleId: string) => void;
  onSelectUnit: (unitId: string) => void;
  onSelectDashboard: () => void;
  onSelectFiszki: () => void;
  onSelectExam: () => void;
  onSelectHandbook: () => void;
  onSelectSchedule: () => void;
  onSelectHomework: () => void;
  isOpen: boolean;
  onClose: () => void;
}

/** Row of the dark sidebar: light text, a teal marker and a darker background for the active one. */
const SideRow: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }> = ({ active, className = '', children, ...rest }) => (
  <button
    type="button"
    className={`flex w-full items-center justify-between gap-3 border-b border-side-line border-l-4 px-4 py-3.5 text-left text-base leading-6 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white ${
      active ? 'border-l-primary bg-side-2 font-semibold text-white' : 'cursor-pointer border-l-transparent text-side-text hover:bg-side-2'
    } ${className}`}
    {...rest}
  >
    {children}
  </button>
);

export const Sidebar: React.FC<SidebarProps> = ({
  modules,
  currentModuleId,
  units = [],
  currentUnitId,
  masteredCardsMap,
  deckSizeMap,
  reviewCount,
  fiszkiActive,
  examActive,
  handbookActive,
  testScoresMap,
  isTeacher,
  dashboardActive,
  scheduleRow,
  homeworkRow,
  onSelectModule,
  onSelectUnit,
  onSelectDashboard,
  onSelectFiszki,
  onSelectExam,
  onSelectHandbook,
  onSelectSchedule,
  onSelectHomework,
  isOpen,
  onClose,
}) => {
  const { t } = useSettings();
  const canOpen = useCanOpen();
  const guest = isGuest(useUser().user);

  const row = (label: string, active: boolean, onSelect: () => void, hint?: string) => planRow({ label, active, hint }, onSelect);
  const planRow = (row: ScheduleRow, onSelect: () => void, nested = false) => (
    <SideRow
      active={row.active}
      className={nested ? `!py-2.5 !pl-[34px] ${row.active ? '' : 'bg-side-2'}` : ''}
      aria-current={row.active ? 'page' : undefined}
      onClick={() => {
        onSelect();
        onClose();
      }}
    >
      <span className="min-w-0">
        <span className="flex items-center gap-2 truncate">
          {row.label}
          {row.alert && <span className="h-2 w-2 shrink-0 rounded-full bg-error" aria-label={t('hw.overdue')} />}
        </span>
        {row.hint && <span className="block truncate text-sm font-normal text-side-muted">{row.hint}</span>}
      </span>
    </SideRow>
  );

  return (
    <>
      {isOpen && <div className="fixed inset-0 z-40 bg-ink/40 lg:hidden" onClick={onClose} aria-hidden />}

      <aside
        className={`fixed top-0 z-50 h-dvh w-80 shrink-0 flex flex-col overflow-y-auto bg-side text-side-text transition-transform duration-300 ease-in-out lg:sticky lg:top-16 lg:z-10 lg:h-[calc(100vh-4rem)] lg:w-72 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
        aria-label={t('side.menu')}
      >
        <div className="flex items-center justify-between gap-3 border-b border-side-line px-4 py-3 lg:hidden">
          <h2 className="text-xl leading-7 font-semibold text-white">{t('side.menu')}</h2>
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-lg text-side-muted hover:bg-side-2 hover:text-white"
            aria-label={t('side.close')}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav>
          {isTeacher ? (
            <>
              {row(t('side.teacherPanel'), dashboardActive, onSelectDashboard)}
              {scheduleRow && planRow(scheduleRow, onSelectSchedule, true)}
              {homeworkRow && planRow(homeworkRow, onSelectHomework, true)}
              {row(t('exam.title'), examActive, onSelectExam)}
            </>
          ) : (
            <>
              {row(t('dash.title'), dashboardActive, onSelectDashboard)}
              {scheduleRow && planRow(scheduleRow, onSelectSchedule)}
              {row(t('side.flashcards'), fiszkiActive, onSelectFiszki, reviewCount > 0 ? t('side.toReview', { n: reviewCount }) : undefined)}
              {row(t('exam.title'), examActive, onSelectExam)}
            </>
          )}
          {row(t('nav.handbook'), handbookActive, onSelectHandbook)}

          {modules.map((mod) => {
            const open = mod.id === currentModuleId;
            // On a page of a lesson its own row is the marked one.
            const active = open && !currentUnitId;
            const mastered = masteredCardsMap[mod.id] ?? 0;
            const score = testScoresMap[mod.id];
            // Only real progress earns a second line; deck sizes alone are noise here.
            const parts: string[] = [];
            if (!isTeacher && mastered > 0) parts.push(`${mastered}/${deckSizeMap[mod.id] ?? mod.flashcards.length} ${t('side.words')}`);
            if (!isTeacher && score !== undefined) parts.push(`${t('side.test')} ${score}%`);
            return (
              <React.Fragment key={mod.id}>
                <SideRow
                  active={active}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => {
                    onSelectModule(mod.id);
                    onClose();
                  }}
                >
                  <span className="min-w-0">
                    <span className="block truncate">
                      {mod.titlePl}
                    </span>
                    {parts.length > 0 && (
                      <span className="block truncate text-sm font-normal text-side-muted">{parts.join(' · ')}</span>
                    )}
                  </span>
                  {!canOpen(mod.id) && <LockKeyhole role="img" aria-label={t('closed.short')} className="h-4 w-4 shrink-0 text-side-muted" />}
                </SideRow>
                {open &&
                  units.map((unit) => {
                    const current = unit.id === currentUnitId;
                    return (
                      <SideRow
                        key={unit.id}
                        active={current}
                        aria-current={current ? 'page' : undefined}
                        className={`!py-2.5 !pl-[34px] ${current ? '' : 'bg-side-2'}`}
                        onClick={() => {
                          onSelectUnit(unit.id);
                          onClose();
                        }}
                      >
                        <span className="min-w-0">{unit.title}</span>
                      </SideRow>
                    );
                  })}
              </React.Fragment>
            );
          })}
        </nav>
        {guest && (
          <div className="sticky bottom-0 mt-auto border-t border-side-line bg-side-2 px-5 py-3.5">
            <p className="text-sm leading-5 text-side-text">{t('offer.onlyHere')}</p>
            <a href="#register" onClick={onClose} className="text-base leading-6 font-semibold text-white underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              {t('account.save')}
            </a>
          </div>
        )}
      </aside>
    </>
  );
};
