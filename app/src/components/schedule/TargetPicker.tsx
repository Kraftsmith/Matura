import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { allModules } from '../../data/modulesData';
import { describeTarget, moduleTargets, targetString, type CourseTarget } from '../../courseTargets';
import { Button, fieldClass } from '../ui';
import { useSettings } from '../../useSettings';

interface TargetPickerProps {
  onPick: (target: string) => void;
  /** Pages already in the homework: shown with a tick, not to be picked again. */
  taken?: string[];
}

/** Topic → page or exercise of the course, for a homework item. */
export const TargetPicker: React.FC<TargetPickerProps> = ({ onPick, taken = [] }) => {
  const { t } = useSettings();
  const [moduleId, setModuleId] = useState(allModules[0].id);
  const targets = moduleTargets(moduleId);
  const ids = targets.map(targetString);
  const [chosen, setChosen] = useState(ids[0]);

  // Once a page is taken the choice moves on to the next free one, so several pages take one click each.
  const free = ids.filter((id) => !taken.includes(id));
  const target = free.includes(chosen) ? chosen : (free.find((id) => ids.indexOf(id) > ids.indexOf(chosen)) ?? free[0]);

  const changeModule = (id: string) => {
    setModuleId(id);
    setChosen(targetString(moduleTargets(id)[0]));
  };

  // One group per section, in the order of the tabs: a topic has dozens of exercises.
  const sections = [...new Set(targets.map((x) => x.section))].map((section) => targets.filter((x) => x.section === section));

  const sectionLabel = (x: CourseTarget) => {
    const label = describeTarget(x);
    return label ? t(label.section) : '';
  };

  const pageLabel = (x: CourseTarget, alone: boolean) => {
    const item = describeTarget(x)?.item;
    if (!item) return alone ? sectionLabel(x) : t('hw.wholeSection');
    return item.key ? `${t(item.key, { n: item.n ?? '' })}${item.text ? ` · ${item.text}` : ''}` : item.text;
  };

  return (
    <div className="grid gap-2 sm:grid-cols-[1fr_1.4fr_auto] sm:items-end">
      <label className="grid min-w-0 gap-1.5">
        <span className="text-sm leading-5 font-semibold text-ink">{t('hw.topic')}</span>
        <select className={fieldClass} value={moduleId} onChange={(e) => changeModule(e.target.value)}>
          {allModules.map((m) => (
            <option key={m.id} value={m.id}>
              {m.number}. {m.titlePl}
            </option>
          ))}
        </select>
      </label>
      <label className="grid min-w-0 gap-1.5">
        <span className="text-sm leading-5 font-semibold text-ink">{t('hw.page')}</span>
        <select className={fieldClass} value={target ?? ''} onChange={(e) => setChosen(e.target.value)}>
          {!target && <option value="">{t('hw.allTaken')}</option>}
          {sections.map((list) => (
            <optgroup key={list[0].section} label={sectionLabel(list[0])}>
              {list.map((x) => {
                const value = targetString(x);
                return (
                  <option key={value} value={value} disabled={taken.includes(value)}>
                    {pageLabel(x, list.length === 1)}
                    {taken.includes(value) ? ' ✓' : ''}
                  </option>
                );
              })}
            </optgroup>
          ))}
        </select>
      </label>
      <Button size="sm" variant="secondary" disabled={!target} onClick={() => target && onPick(target)}>
        <Plus className="h-4 w-4" />
        {t('hw.addItem')}
      </Button>
    </div>
  );
};
