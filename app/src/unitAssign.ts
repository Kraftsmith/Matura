import type { MaturaModule } from './types';
import { UNIT_SECTIONS, type CourseUnit, type UnitSection } from './data/courseUnits';
import { writingPromptsByModule } from './data/writingPrompts';
import { describeTarget, parseTarget, sectionKey, targetLevel } from './courseTargets';
import type { I18nKey } from './i18n';
import { pictureName, pictureOf } from './pictureAnchors';
import { UNIT_DECK_PREFIX } from './routing';
import { unitsOf } from './units';

/** A line of "Zadaj lekcję": one task of the lesson, or its questions of the module test taken together. */
export interface AssignRow {
  key: string;
  section: UnitSection;
  /** The dictionary's name of the task, before or instead of its own. */
  nameKey?: I18nKey;
  title?: string;
  level: 'oral' | 'words' | 'P' | 'R';
  /** Homework addresses; more than one only for the questions of the test. */
  targets: string[];
}

/**
 * What the teacher may assign from a lesson, in the order of its tabs (Spec - Lekcje w tematach §5.6). A rule brings its
 * exercises along: they stand on the same page. The other questions of the test have no page of their own, so they are
 * one line for each level.
 */
export const assignRows = (module: MaturaModule, unit: CourseUnit): AssignRow[] =>
  UNIT_SECTIONS.flatMap((section): AssignRow[] => {
    if (section === 'vocabulary') {
      const n = unitsOf(module.id).findIndex((u) => u.id === unit.id) + 1;
      return [{ key: 'words', section, nameKey: 'tab.flashcards', level: 'words', targets: [`${module.id}/fiszki/${UNIT_DECK_PREFIX}${n}`] }];
    }
    const rows: AssignRow[] = [];
    for (const target of unit.sections[section]) {
      const t = parseTarget(target);
      if (!t) continue;
      const level = targetLevel(module, t) === 'R' ? 'R' : 'P';
      if (t.task) {
        if (section === 'grammar') continue;
        const key = `questions-${level}`;
        const row = rows.find((r) => r.key === key);
        if (row) row.targets.push(target);
        else rows.push({ key, section, nameKey: 'unit.testTasks', level, targets: [target] });
        continue;
      }
      const row = { key: target, section, targets: [target] };
      if (section === 'speaking') rows.push({ ...row, level: 'oral', nameKey: sectionKey[t.section], title: t.section === 'opis-foto' ? pictureName(pictureOf(module, t.item)) : undefined });
      else if (section === 'grammar') {
        const rule = module.grammarRules.find((r) => r.id === t.item);
        rows.push({ ...row, level, title: rule?.lessonTitle ?? rule?.title });
      } else if (section === 'writing') {
        const prompt = writingPromptsByModule[module.id]?.find((p) => p.id === t.item);
        rows.push({ ...row, level, title: prompt?.level === 'P' ? `${prompt.type}: ${prompt.title}` : prompt?.title });
      } else rows.push({ ...row, level, title: describeTarget(t)?.item?.text });
    }
    return rows;
  });
