import React from 'react';
import type { MaturaModule } from '../types';
import { CalendarDays, ClipboardList, GraduationCap, Layers, LayoutDashboard, X, type LucideIcon } from 'lucide-react';
import { matura } from '../data/exam';
import { useSettings } from '../useSettings';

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
  /** The "Matura" section is open. */
  maturaActive: boolean;
  testScoresMap: Record<string, number>;
  /** False for the teacher: module rows show deck size instead of personal progress. */
  showProgress?: boolean;
  dashboardLabel?: string;
  /** False for the teacher: their panel opens from the user menu instead. */
  showDashboard?: boolean;
  dashboardActive: boolean;
  /** Absent for a learner without lessons. */
  scheduleRow?: ScheduleRow;
  /** The homework panel: the teacher only. */
  homeworkRow?: ScheduleRow;
  onSelectModule: (moduleId: string) => void;
  onSelectUnit: (unitId: string) => void;
  onSelectDashboard: () => void;
  onSelectFiszki: () => void;
  onSelectMatura: () => void;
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
  maturaActive,
  testScoresMap,
  showProgress = true,
  dashboardLabel,
  showDashboard = true,
  dashboardActive,
  scheduleRow,
  homeworkRow,
  onSelectModule,
  onSelectUnit,
  onSelectDashboard,
  onSelectFiszki,
  onSelectMatura,
  onSelectSchedule,
  onSelectHomework,
  isOpen,
  onClose,
}) => {
  const { t } = useSettings();

  const planRow = (row: ScheduleRow, Icon: LucideIcon, onSelect: () => void) => (
    <SideRow
      active={row.active}
      aria-current={row.active ? 'page' : undefined}
      onClick={() => {
        onSelect();
        onClose();
      }}
    >
      <span className="flex min-w-0 items-center gap-2">
        <Icon className="h-5 w-5 shrink-0 text-side-muted" />
        <span className="min-w-0">
          <span className="flex items-center gap-2 truncate">
            {row.label}
            {row.alert && <span className="h-2 w-2 shrink-0 rounded-full bg-error" aria-label={t('hw.overdue')} />}
          </span>
          {row.hint && <span className="block truncate text-sm font-normal text-side-muted">{row.hint}</span>}
        </span>
      </span>
    </SideRow>
  );

  return (
    <>
      {isOpen && <div className="fixed inset-0 z-40 bg-ink/40 lg:hidden" onClick={onClose} aria-hidden />}

      <aside
        className={`fixed top-0 z-50 h-screen w-80 shrink-0 overflow-y-auto bg-side text-side-text transition-transform duration-300 ease-in-out lg:sticky lg:top-16 lg:z-10 lg:h-[calc(100vh-4rem)] lg:w-72 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
        aria-label={t('side.modules')}
      >
        <div className="flex items-center justify-between gap-3 px-4 pt-5 pb-3">
          <div>
            <h2 className="text-xl leading-7 font-semibold text-white">{t('side.modules')}</h2>
            <p className="text-sm text-side-muted">
              {modules.length} {t('side.topics')}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-lg text-side-muted hover:bg-side-2 hover:text-white lg:hidden"
            aria-label={t('side.close')}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="border-t border-side-line">
{showDashboard && (
          <SideRow
            active={dashboardActive}
            aria-current={dashboardActive ? 'page' : undefined}
            onClick={() => {
              onSelectDashboard();
              onClose();
            }}
          >
            <span className="flex min-w-0 items-center gap-2">
              <LayoutDashboard className="h-5 w-5 shrink-0 text-side-muted" />
              <span className="block truncate">{dashboardLabel ?? t('side.myProgress')}</span>
            </span>
          </SideRow>
          )}

          {scheduleRow && planRow(scheduleRow, CalendarDays, onSelectSchedule)}
          {homeworkRow && planRow(homeworkRow, ClipboardList, onSelectHomework)}

          <SideRow
            active={fiszkiActive}
            aria-current={fiszkiActive ? 'page' : undefined}
            onClick={() => {
              onSelectFiszki();
              onClose();
            }}
          >
            <span className="flex min-w-0 items-center gap-2">
              <Layers className="h-5 w-5 shrink-0 text-side-muted" />
              <span className="min-w-0">
                <span className="block truncate">{t('side.flashcards')}</span>
                {showProgress && reviewCount > 0 && <span className="block truncate text-sm font-normal text-side-muted">{t('side.toReview', { n: reviewCount })}</span>}
              </span>
            </span>
          </SideRow>

          <SideRow
            active={maturaActive}
            aria-current={maturaActive ? 'page' : undefined}
            onClick={() => {
              onSelectMatura();
              onClose();
            }}
          >
            <span className="flex min-w-0 items-center gap-2">
              <GraduationCap className="h-5 w-5 shrink-0 text-side-muted" />
              <span className="block truncate">{t('matura.nav', { year: matura.year })}</span>
            </span>
          </SideRow>

          {modules.map((mod) => {
            const open = mod.id === currentModuleId;
            // On a page of a lesson its own row is the marked one.
            const active = open && !currentUnitId;
            const mastered = masteredCardsMap[mod.id] ?? 0;
            const score = testScoresMap[mod.id];
            // Only real progress earns a second line; deck sizes alone are noise here.
            const parts: string[] = [];
            if (showProgress && mastered > 0) parts.push(`${mastered}/${deckSizeMap[mod.id] ?? mod.flashcards.length} ${t('side.words')}`);
            if (showProgress && score !== undefined) parts.push(`${t('side.test')} ${score}%`);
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
                      {mod.number}. {mod.titlePl}
                    </span>
                    {parts.length > 0 && (
                      <span className="block truncate text-sm font-normal text-side-muted">{parts.join(' · ')}</span>
                    )}
                  </span>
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
      </aside>
    </>
  );
};
