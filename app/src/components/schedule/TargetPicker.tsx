import React, { useEffect, useState } from 'react';
import { isFreeAccountModule } from '../../data/access';
import { allModules } from '../../data/modulesData';
import { describeTarget, moduleTargets, targetString, type CourseTarget } from '../../courseTargets';
import { fetchExams } from '../../exam/api';
import { ORAL_MOCK_ITEM } from '../../routing';
import { assignRows } from '../../unitAssign';
import { unitsOf } from '../../units';
import { Button, fieldClass } from '../ui';
import { useSettings } from '../../useSettings';
import { freePaperNames, itemName } from './scheduleFormat';

interface TargetPickerProps {
  onPick: (target: string) => void;
  /** Pages already in the homework: shown with a tick, not to be picked again. */
  taken?: string[];
}

/** A line of the list. */
interface Option {
  /** The page's address. */
  value: string;
  label: string;
  group?: string;
}

/** Everything in the module, also what stands in no lesson. */
const WHOLE_MODULE = '*';
/** In the list of modules: the mock exams. */
const EXAMS = 'egzamin';

/** Module → lesson → task of the course, for a homework item. A module without lessons lists all its pages. */
export const TargetPicker: React.FC<TargetPickerProps> = ({ onPick, taken = [] }) => {
  const { t } = useSettings();
  const [moduleId, setModuleId] = useState(allModules[0].id);
  const module = allModules.find((m) => m.id === moduleId) ?? allModules[0];
  const units = unitsOf(moduleId);
  const [unitId, setUnitId] = useState<string>();
  const unit = unitId === WHOLE_MODULE ? undefined : (units.find((u) => u.id === unitId) ?? units[0]);
  const [chosen, setChosen] = useState<string>();
  const exams = moduleId === EXAMS;
  const [papers, setPapers] = useState<{ id: string; free: boolean }[]>([]);
  useEffect(() => {
    if (!exams) return;
    let on = true;
    // A learner does not see an unreleased paper.
    fetchExams().then((home) => on && setPapers(home.papers.filter((p) => p.released)), () => undefined);
    return () => {
      on = false;
    };
  }, [exams]);

  const pageOption = (x: CourseTarget): Option => {
    const label = describeTarget(x);
    const group = label ? t(label.section) : '';
    return { value: targetString(x), label: label?.item ? itemName(t, label.item) : t('hw.wholeSection'), group };
  };

  const examOption = (item: string) => pageOption({ moduleId: EXAMS, section: 'egzamin', item });

  const options: Option[] = exams
    ? [...papers.map((p) => p.id), ORAL_MOCK_ITEM].map(examOption)
    : unit
    ? assignRows(module, unit).map((r) => {
        const name = [r.nameKey && t(r.nameKey), r.title].filter(Boolean).join(': ');
        const notes = [r.answer && t(`answer.${r.answer}`), r.level === 'R' && t('level.extended')].filter(Boolean);
        return { value: r.target, label: `${t(`unit.section.${r.section}`)}: ${name}${notes.length > 0 ? ` (${notes.join(', ')})` : ''}` };
      })
    : moduleTargets(moduleId).map(pageOption);

  // Once a task is taken the choice moves on to the next free one, so several tasks take one click each.
  const isTaken = (o: Option) => taken.includes(o.value);
  const at = Math.max(options.findIndex((o) => o.value === chosen), 0);
  const current = [...options.slice(at), ...options.slice(0, at)].find((o) => !isTaken(o));

  const option = (o: Option) => (
    <option key={o.value} value={o.value} disabled={isTaken(o)}>
      {o.label}
      {isTaken(o) ? ' ✓' : ''}
    </option>
  );
  const groups = [...new Set(options.map((o) => o.group))];
  const caption = 'text-sm leading-5 font-semibold text-ink';

  return (
    <div className="grid gap-4">
      <div className={`grid gap-3 ${units.length > 0 ? 'sm:grid-cols-2' : ''}`}>
        <label className="grid min-w-0 gap-1.5">
          <span className={caption}>{t('teacher.module')}</span>
          <select
            className={fieldClass}
            value={moduleId}
            onChange={(e) => {
              setModuleId(e.target.value);
              setUnitId(undefined);
              setChosen(undefined);
            }}
          >
            {allModules.map((m) => (
              <option key={m.id} value={m.id}>
                {m.number}. {m.titlePl}
              </option>
            ))}
            <option value={EXAMS}>{t('exam.title')}</option>
          </select>
        </label>
        {units.length > 0 && (
          <label className="grid min-w-0 gap-1.5">
            <span className={caption}>{t('hw.lesson')}</span>
            <select
              className={fieldClass}
              value={unit?.id ?? WHOLE_MODULE}
              onChange={(e) => {
                setUnitId(e.target.value);
                setChosen(undefined);
              }}
            >
              {units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.titlePl}
                </option>
              ))}
              <option value={WHOLE_MODULE}>{t('hw.wholeModule')}</option>
            </select>
          </label>
        )}
      </div>
      <div className="flex items-end gap-2">
        <label className="grid min-w-0 flex-1 gap-1.5">
          <span className={caption}>{t('hw.task')}</span>
          <select className={fieldClass} value={current?.value ?? ''} onChange={(e) => setChosen(e.target.value)}>
            {!current && <option value="">{t('hw.allTaken')}</option>}
            {groups.map((g) => {
              const list = options.filter((o) => o.group === g).map(option);
              return g ? (
                <optgroup key={g} label={g}>
                  {list}
                </optgroup>
              ) : (
                list
              );
            })}
          </select>
        </label>
        <Button
          variant="secondary"
          disabled={!current}
          onClick={() => {
            if (!current) return;
            setChosen(current.value);
            onPick(current.value);
          }}
        >
          {t('hw.addItem')}
        </Button>
      </div>
      {exams ? papers.some((p) => !p.free) && <p className="text-sm leading-5 text-ink-2">{t('exam.assignPaidN', { free: freePaperNames(t, papers) })}</p> : !isFreeAccountModule(moduleId) && <p className="text-sm leading-5 text-ink-2">{t('closed.assign')}</p>}
    </div>
  );
};
