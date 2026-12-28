import type { MaturaModule } from './types';
import { UNITS_LIVE, UNIT_SECTIONS, unitsByModule, unitsComplete, type CourseUnit, type UnitSection } from './data/courseUnits';
import { allModules } from './data/modulesData';
import { vocabularyTextsByModule } from './data/vocabularyTexts';
import { tenseParts } from './units';
import { exerciseTarget, testExercises } from './testOrder';
import { languageUseExercisesByModule } from './data/languageUseExercises';
import { listeningSetsByModule } from './data/listening';
import { readingSetsByModule } from './data/reading';
import { vocabularyExercisesByText } from './data/vocabularyExercises';
import { itemKeys } from './languageUse';
import { moduleTargets, parseTarget, targetLevel, targetString, type CourseTarget } from './courseTargets';

/** The app's sections whose tasks may stand in a section of a lesson. */
const ALLOWED: Record<UnitSection, string[]> = {
  speaking: ['opis-foto', 'rola', 'material'],
  grammar: ['gramatyka'],
  vocabulary: [],
  'use-of-english': ['srodki', 'gramatyka'],
  reading: ['slownictwo', 'czytanie'],
  listening: ['sluchanie'],
  writing: ['pisanie'],
};

/** What a lesson must hold: every task but the wholes of others (the test and its exercises, the deck), and every question of the test. */
const taskTargets = (module: MaturaModule): string[] => [
  ...moduleTargets(module.id)
    .filter((t) => t.section !== 'fiszki' && t.item !== 'test')
    .map(targetString),
  ...module.testQuestions.map((q) => exerciseTarget(module.id, q)),
];

/** Whether a learner of the basic level gets the task unfolded. The oral exam has no level: its tasks are for everyone. */
const isBasic = (module: MaturaModule, t: CourseTarget): boolean => targetLevel(module, t) !== 'R';

/** An exercise holds at least this many questions (the owner's rule of 2026-12-28); the examiner's questions and those for a talk are not exercises. */
export const MIN_QUESTIONS = 5;

/** Every exercise of a module, by its address, with the number of its questions. */
export const exerciseSizes = (module: MaturaModule): [target: string, questions: number][] => [
  ...testExercises(module).map((e): [string, number] => [exerciseTarget(module.id, e), e.questions.length]),
  ...(languageUseExercisesByModule[module.id] ?? []).map((e): [string, number] => [`${module.id}/srodki/${e.id}`, itemKeys(e).length]),
  ...(vocabularyTextsByModule[module.id] ?? []).map((x): [string, number] => [`${module.id}/slownictwo/${x.id}`, vocabularyExercisesByText[x.id]?.items.length ?? 0]),
  ...(readingSetsByModule[module.id] ?? []).map((s): [string, number] => [`${module.id}/czytanie/${s.id}`, s.items.length]),
  ...(listeningSetsByModule[module.id] ?? []).map((s): [string, number] => [`${module.id}/sluchanie/${s.id}`, s.items.length]),
];

/**
 * The build's check of the lessons (Spec - Lekcje w tematach §6). Errors stop the build. A section still waiting for
 * its basic-level task and an exercise with too few questions are a warning until the module is in `complete`, then an error too. A missing picture is a warning
 * until learners see the lessons; `pictureExists` looks into /public, which only the build and the tests can.
 */
export const validateUnits = (byModule: Record<string, CourseUnit[]> = unitsByModule, complete: readonly string[] = unitsComplete, modules: MaturaModule[] = allModules, pictureExists: (src: string) => boolean = () => true, live = UNITS_LIVE) => {
  const errors: string[] = [];
  const warnings: string[] = [];
  for (const [moduleId, units] of Object.entries(byModule)) {
    const module = modules.find((m) => m.id === moduleId);
    if (!module) {
      errors.push(`${moduleId}: no such module`);
      continue;
    }
    if (units.length !== 3) errors.push(`${moduleId}: ${units.length} lessons instead of 3`);
    if (new Set(units.map((u) => u.id)).size !== units.length) errors.push(`${moduleId}: two lessons with one id`);

    const seen = new Map<string, string>();
    const once = (key: string, where: string) => {
      const before = seen.get(key);
      if (before) errors.push(`${where}: ${key} already stands in ${before}`);
      else seen.set(key, where);
    };

    for (const unit of units) {
      for (const section of UNIT_SECTIONS) {
        const where = `${unit.id}/${section}`;
        const targets = unit.sections[section];
        if (!targets) {
          errors.push(`${where}: no such section`);
          continue;
        }
        const parsed = targets.flatMap((target) => {
          const t = parseTarget(target);
          if (!t || t.moduleId !== moduleId) {
            errors.push(`${where}: no task ${target}`);
            return [];
          }
          if (!ALLOWED[section].includes(t.section)) errors.push(`${where}: ${target} belongs to another section`);
          once(target, where);
          return [t];
        });
        if (section === 'vocabulary') {
          if (!unit.cards.length) errors.push(`${where}: no cards`);
        } else if (!parsed.some((t) => isBasic(module, t))) {
          (complete.includes(moduleId) ? errors : warnings).push(`${where}: no basic-level task`);
        }
        // A question of the module test stands under its rule in Gramatyka, any other one in Środki językowe.
        for (const t of parsed) {
          if (!t.task) continue;
          const rule = module.testQuestions.find((q) => q.id === t.task)?.grammarRef?.ruleId;
          const underRule = !!rule && unit.sections.grammar.includes(`${moduleId}/gramatyka/${rule}`);
          if (section === 'grammar' && !underRule) errors.push(`${where}: ${t.task} checks no rule of the lesson`);
          if (section === 'use-of-english' && rule) errors.push(`${where}: ${t.task} checks ${rule} and belongs to grammar`);
        }
      }
      for (const card of unit.cards) {
        if (!module.flashcards.some((c) => c.id === card)) errors.push(`${unit.id}: no card ${card}`);
        once(card, unit.id);
      }
    }

    // The page of a tense (§5.9): an exercise after each part, a picture beside every example of its use.
    for (const rule of module.grammarRules) {
      if (!rule.tense) continue;
      const parts = tenseParts(rule.tense);
      const questions = module.testQuestions.filter((q) => q.grammarRef?.ruleId === rule.id);
      for (const part of parts) {
        if (!questions.some((q) => q.grammarRef?.part === part)) errors.push(`${moduleId}/${rule.id}: no questions on "${part}"`);
      }
      for (const q of questions) if (!q.grammarRef?.part || !parts.includes(q.grammarRef.part)) errors.push(`${moduleId}/${rule.id}: ${q.id} stands after no part of the page`);
      for (const e of rule.tense.uses.flatMap((u) => u.examples)) if (!e.image || !pictureExists(e.image)) (live && complete.includes(moduleId) ? errors : warnings).push(`${moduleId}/${rule.id}: no picture for "${e.en.replaceAll('**', '')}"`);
    }

    for (const [target, n] of exerciseSizes(module)) if (n < MIN_QUESTIONS) (complete.includes(moduleId) ? errors : warnings).push(`${target}: ${n} questions instead of ${MIN_QUESTIONS}`);

    for (const target of taskTargets(module)) if (!seen.has(target)) errors.push(`${moduleId}: ${target} is in no lesson`);
    const glossary = (id: string) => vocabularyTextsByModule[moduleId]?.some((x) => id.startsWith(`${x.id}-g`));
    for (const c of module.flashcards) if (!glossary(c.id) && !seen.has(c.id)) errors.push(`${moduleId}: card ${c.id} is in no lesson`);
  }
  return { errors, warnings };
};
