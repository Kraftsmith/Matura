import React, { lazy, Suspense, useContext, useState } from 'react';
import { ClipboardList } from 'lucide-react';
import type { MaturaModule } from '../../types';
import { UNIT_SECTIONS, type CourseUnit, type UnitSection } from '../../data/courseUnits';
import { UNIT_SECTION_SLUGS } from '../../routing';
import { ScheduleContext } from '../../schedule-context';
import { useSettings } from '../../useSettings';
import { useUser } from '../../useUser';
import { Button } from '../ui';

// The dialog reaches only the teacher's browser.
const AssignUnitDialog = lazy(() => import('../schedule/AssignUnitDialog'));

const FRAME = '-mx-4 -mt-4 mb-6 sm:-mx-6 sm:-mt-6 lg:-mx-8 lg:-mt-8';
const SIDES = 'px-4 sm:px-6 lg:px-8';

/** Tabs that are links to pages; they wrap on a phone instead of scrolling sideways (§5.5). */
const LinkTabs: React.FC<{ label: string; items: { href: string; text: string; active: boolean }[] }> = ({ label, items }) => (
  <nav aria-label={label} className="-mx-1.5 flex flex-wrap border-b border-line pt-2 sm:mx-0 sm:pt-6">
    {items.map((i) => (
      <a
        key={i.href}
        href={i.href}
        aria-current={i.active ? 'page' : undefined}
        className={`-mb-px border-b-[3px] px-1.5 py-2 sm:py-3 text-base leading-6 whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary sm:px-4 ${
          i.active ? 'border-primary font-semibold text-ink' : 'border-transparent text-ink hover:text-primary'
        }`}
      >
        {i.text}
      </a>
    ))}
  </nav>
);

const useLevelName = (module: MaturaModule) => {
  const { t } = useSettings();
  return module.level === 'P' ? t('hdr.levelBasic') : t('hdr.levelExtended');
};

/** The header of a module with lessons: its name and two tabs, "Lekcje" and "Słownictwo". */
export const UnitModuleHeader: React.FC<{ module: MaturaModule; active?: 'units' | 'words' }> = ({ module, active }) => {
  const { t } = useSettings();
  const level = useLevelName(module);
  return (
    <div className={FRAME}>
      <div className={`bg-hero pt-6 pb-5 ${SIDES}`}>
        <h1 className="text-3xl leading-10 font-medium sm:text-4xl sm:leading-12">{module.titlePl}</h1>
        <p className="mt-2 text-sm leading-5 text-ink-2">{level}</p>
      </div>
      <div className={SIDES}>
        <LinkTabs
          label={t('hdr.sections')}
          items={[
            { href: `#${module.id}/lekcja`, text: t('tab.units'), active: active === 'units' },
            { href: `#${module.id}/fiszki`, text: t('tab.words'), active: active === 'words' },
          ]}
        />
      </div>
    </div>
  );
};

/** The teacher assigns the lesson as homework. */
const AssignUnit: React.FC<{ module: MaturaModule; unit: CourseUnit }> = ({ module, unit }) => {
  const { t } = useSettings();
  const { user } = useUser();
  const schedule = useContext(ScheduleContext);
  const [open, setOpen] = useState(false);
  if (!schedule || user.role !== 'teacher') return null;
  return (
    <>
      <Button size="sm" className="shrink-0" onClick={() => setOpen(true)}>
        <ClipboardList className="h-4 w-4 shrink-0" />
        {t('unit.assign')}
      </Button>
      {open && (
        <Suspense fallback={null}>
          <AssignUnitDialog module={module} unit={unit} onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </>
  );
};

/** The header of a lesson: "module › lesson" and the seven sections. On a phone the names take one small line. */
export const UnitHeader: React.FC<{ module: MaturaModule; unit: CourseUnit; section: UnitSection }> = ({ module, unit, section }) => {
  const { t } = useSettings();
  const level = useLevelName(module);
  const home = `#${module.id}/lekcja/${unit.id}`;
  return (
    <div className={FRAME}>
      <div className={`flex flex-wrap items-start justify-between gap-3 pt-4 sm:bg-hero sm:pt-6 sm:pb-5 ${SIDES}`}>
        <div className="min-w-0">
        <h1 className="text-base leading-6 font-normal text-ink-2 sm:text-4xl sm:leading-12">
          <a href={`#${module.id}/lekcja`} className="hover:text-primary hover:underline">
            {module.titlePl}
          </a>
          <span aria-hidden> › </span>
          <a href={home} className="font-semibold text-ink hover:text-primary hover:underline sm:font-medium">
            {unit.titlePl}
          </a>
        </h1>
        <p className="mt-2 text-sm leading-5 text-ink-2 max-sm:hidden">{level}</p>
        </div>
        <AssignUnit module={module} unit={unit} />
      </div>
      <div className={SIDES}>
        <LinkTabs label={t('unit.sections')} items={UNIT_SECTIONS.map((s) => ({ href: `${home}/${UNIT_SECTION_SLUGS[s]}`, text: t(`unit.section.${s}`), active: s === section }))} />
      </div>
    </div>
  );
};
