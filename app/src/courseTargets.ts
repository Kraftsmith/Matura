import type { MaturaModule, SectionType } from './types';
import type { ExamLevel } from './users';
import { allModules } from './data/modulesData';
import { vocabularyTextsByModule } from './data/vocabularyTexts';
import { languageUseExercisesByModule } from './data/languageUseExercises';
import { listeningSetsByModule } from './data/listening';
import { writingPromptsByModule } from './data/writingPrompts';
import { readingSetsByModule } from './data/reading';
import { rolePlayByModule, stimulusByModule } from './data/speaking';
import { vocabularyExercisesByText } from './data/vocabularyExercises';
import type { I18nKey } from './i18n';
import { pictureOf, questionItem } from './pictureAnchors';
import { unitsByModule } from './data/courseUnits';
import { UNIT_DECK_PREFIX, isModuleId, moduleSections, validItem } from './routing';
import { orderedTasks } from './testOrder';

/**
 * A homework target is a page of the course written as its route: "czlowiek/slownictwo/czl-txt-2",
 * "czlowiek/gramatyka/test", "czlowiek/gramatyka/test/test-4" (one task of it), "czlowiek/opis-foto/pytanie-2",
 * "czlowiek/pisanie", "czlowiek/rola" and "czlowiek/material" (oral tasks 1 and 3), "czlowiek/opis-foto/czl-foto-2" (a picture of a lesson),
 * "fiszki/czlowiek" (a deck), "czlowiek/fiszki/lekcja-2" (the words of a lesson). The same string opens the page.
 */
export interface CourseTarget {
  moduleId: string;
  section: SectionType;
  item?: string;
  /** One task of the grammar test: the item is "test". */
  task?: string;
}

/** What the site can tell about the work: counted by itself, or only by hand. */
export type TargetKind = 'gap' | 'exercise' | 'test' | 'task' | 'essay' | 'deck' | 'manual';

export const parseTarget = (target: string): CourseTarget | undefined => {
  const [a, b, c, d, e] = target.split('/');
  if (e !== undefined) return undefined;
  if (a === 'fiszki') return b && isModuleId(b) && c === undefined ? { moduleId: b, section: 'fiszki' } : undefined;
  if (!isModuleId(a) || !b || !moduleSections.includes(b as SectionType)) return undefined;
  // Of a module's own deck pages only the words of one lesson are a target; the whole deck is "fiszki/<module>".
  if (b === 'fiszki' && !c?.startsWith(UNIT_DECK_PREFIX)) return undefined;
  const section = b as SectionType;
  if (c !== undefined && validItem(a, section, c) !== c) return undefined;
  if (d === undefined) return { moduleId: a, section, item: c };
  const isTask = section === 'gramatyka' && c === 'test' && allModules.some((m) => m.id === a && m.testQuestions.some((q) => q.id === d));
  return isTask ? { moduleId: a, section, item: c, task: d } : undefined;
};

export const targetString = (t: CourseTarget): string => {
  if (t.section === 'fiszki' && !t.item) return `fiszki/${t.moduleId}`;
  return [t.moduleId, t.section, t.item, t.task].filter(Boolean).join('/');
};

/**
 * Where a homework link takes the learner. An old writing target without a task ("czlowiek/pisanie") opens the task
 * of the learner's level, as Spec - Egzamin i luki §15 asks; the tab itself shows both levels (§6.2).
 */
export const homeworkHref = (target: string, level?: ExamLevel): string => {
  const t = parseTarget(target);
  if (t?.section !== 'pisanie' || t.item) return `#${target}`;
  const prompts = writingPromptsByModule[t.moduleId] ?? [];
  const prompt = prompts.find((p) => p.level === (level === 'rozszerzona' ? 'R' : 'P')) ?? prompts[0];
  return prompt ? `#${t.moduleId}/pisanie/${prompt.id}` : `#${target}`;
};

export const targetKind = (t: CourseTarget): TargetKind => {
  if (t.section === 'slownictwo' && t.item) return vocabularyExercisesByText[t.item] ? 'gap' : 'manual';
  if ((t.section === 'srodki' || t.section === 'sluchanie' || t.section === 'czytanie') && t.item) return 'exercise';
  if (t.section === 'gramatyka' && t.item === 'test') return t.task ? 'task' : 'test';
  if (t.section === 'pisanie') return 'essay';
  if (t.section === 'fiszki') return 'deck';
  return 'manual';
};

/** Only work the site records with a time counts by itself; everything else the learner ticks off. */
export const autoCounted = (t: CourseTarget): boolean => targetKind(t) !== 'manual' && targetKind(t) !== 'deck';

export const sectionKey: Record<string, I18nKey> = {
  'opis-foto': 'tab.picture',
  rola: 'speak.task1',
  material: 'speak.task3',
  gramatyka: 'tab.grammar',
  slownictwo: 'tab.vocabulary',
  srodki: 'tab.srodki',
  czytanie: 'tab.reading',
  sluchanie: 'tab.listening',
  pisanie: 'tab.writing',
  fiszki: 'tab.flashcards',
};

export interface TargetLabel {
  topic: string;
  section: I18nKey;
  /** The text's title, the rule's title, "Test", or the exercise number with its language function. */
  item?: { text: string; key?: I18nKey; n?: number };
}

/** Pieces of a target's name; the component joins them with the UI dictionary. */
export const describeTarget = (t: CourseTarget): TargetLabel | undefined => {
  const module = allModules.find((m) => m.id === t.moduleId);
  if (!module) return undefined;
  const label: TargetLabel = { topic: module.titlePl, section: sectionKey[t.section] };
  if (!t.item) return label;
  if (t.section === 'slownictwo') {
    const text = vocabularyTextsByModule[t.moduleId]?.find((x) => x.id === t.item);
    if (text) label.item = { text: text.title };
  } else if (t.section === 'srodki') {
    const list = languageUseExercisesByModule[t.moduleId] ?? [];
    const i = list.findIndex((e) => e.id === t.item);
    if (i >= 0) label.item = { text: list[i].functionLabel, key: 'hw.exerciseN', n: i + 1 };
  } else if (t.section === 'pisanie' && t.item) {
    const prompt = writingPromptsByModule[t.moduleId]?.find((p) => p.id === t.item);
    if (prompt) label.item = { text: prompt.title, key: prompt.level === 'R' ? 'hw.writingR' : 'hw.writingP' };
  } else if (t.section === 'czytanie') {
    const list = readingSetsByModule[t.moduleId] ?? [];
    const i = list.findIndex((s) => s.id === t.item);
    if (i >= 0) label.item = { text: list[i].title, key: 'hw.readingN', n: i + 1 };
  } else if (t.section === 'sluchanie') {
    const list = listeningSetsByModule[t.moduleId] ?? [];
    const i = list.findIndex((s) => s.id === t.item);
    if (i >= 0) label.item = { text: list[i].title, key: 'hw.listeningN', n: i + 1 };
  } else if (t.section === 'gramatyka') {
    if (t.task) {
      const tasks = orderedTasks(module);
      const i = tasks.findIndex((q) => q.id === t.task);
      const ref = tasks[i]?.grammarRef;
      if (i >= 0) label.item = { text: module.grammarRules.find((r) => r.id === ref?.ruleId)?.title ?? ref?.topic ?? '', key: 'hw.testTaskN', n: i + 1 };
    } else if (t.item === 'test') label.item = { text: '', key: 'hdr.test' };
    else {
      const rule = module.grammarRules.find((r) => r.id === t.item);
      if (rule) label.item = { text: rule.title };
    }
  } else if (t.section === 'fiszki') {
    const unit = unitsByModule[t.moduleId]?.[Number(t.item.slice(UNIT_DECK_PREFIX.length)) - 1];
    if (unit) label.item = { text: unit.titlePl };
  } else if (t.section === 'opis-foto' && module.pictureDescriptions.some((p) => p.id === t.item)) {
    label.item = { text: pictureOf(module, t.item).title };
  } else if (t.section === 'opis-foto') {
    const question = module.pictureDescriptions[0].examQuestions.find((q) => questionItem(q.questionNumber) === t.item);
    if (question) label.item = { text: question.questionText, key: 'hw.questionN', n: question.questionNumber };
  }
  return label;
};

/** Every page of a module that can be set as homework, in the order of the tabs. */
export const moduleTargets = (moduleId: string): CourseTarget[] => {
  const module = allModules.find((m) => m.id === moduleId);
  if (!module) return [];
  return [
    { moduleId, section: 'opis-foto' },
    ...module.pictureDescriptions[0].examQuestions.map((q): CourseTarget => ({ moduleId, section: 'opis-foto', item: questionItem(q.questionNumber) })),
    ...module.pictureDescriptions.flatMap((p): CourseTarget[] => (p.id ? [{ moduleId, section: 'opis-foto', item: p.id }] : [])),
    ...(rolePlayByModule[moduleId] ? [{ moduleId, section: 'rola' } as CourseTarget] : []),
    ...(stimulusByModule[moduleId] ? [{ moduleId, section: 'material' } as CourseTarget] : []),
    ...module.grammarRules.map((r): CourseTarget => ({ moduleId, section: 'gramatyka', item: r.id })),
    { moduleId, section: 'gramatyka', item: 'test' },
    // A test of one task is that task.
    ...(module.testQuestions.length > 1 ? orderedTasks(module).map((q): CourseTarget => ({ moduleId, section: 'gramatyka', item: 'test', task: q.id })) : []),
    ...(vocabularyTextsByModule[moduleId] ?? []).map((x): CourseTarget => ({ moduleId, section: 'slownictwo', item: x.id })),
    ...(languageUseExercisesByModule[moduleId] ?? []).map((e): CourseTarget => ({ moduleId, section: 'srodki', item: e.id })),
    ...(readingSetsByModule[moduleId] ?? []).map((s): CourseTarget => ({ moduleId, section: 'czytanie', item: s.id })),
    ...(listeningSetsByModule[moduleId] ?? []).map((s): CourseTarget => ({ moduleId, section: 'sluchanie', item: s.id })),
    ...(writingPromptsByModule[moduleId] ?? []).map((p): CourseTarget => ({ moduleId, section: 'pisanie', item: p.id })),
    { moduleId, section: 'fiszki' },
  ];
};

/** The level a task was written for; "B" (both) for a rule of either. The oral tasks and the decks have none. */
export const targetLevel = (module: MaturaModule, t: CourseTarget): string | undefined => {
  const lists: Partial<Record<SectionType, { id: string; level: string }[] | undefined>> = {
    gramatyka: t.task ? module.testQuestions : module.grammarRules,
    slownictwo: vocabularyTextsByModule[module.id],
    srodki: languageUseExercisesByModule[module.id],
    czytanie: readingSetsByModule[module.id],
    sluchanie: listeningSetsByModule[module.id],
    pisanie: writingPromptsByModule[module.id],
  };
  return lists[t.section]?.find((x) => x.id === (t.task ?? t.item))?.level;
};
