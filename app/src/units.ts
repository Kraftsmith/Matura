import type { Flashcard, TenseGuide, TensePart } from './types';
import { unitsByModule, type CourseUnit, type UnitSection } from './data/courseUnits';
import { vocabularyTextsByModule } from './data/vocabularyTexts';
import { allModules } from './data/modulesData';
import type { Route } from './routing';
import { exerciseTarget, findTestExercise } from './testOrder';
import { TEACHER_FILTER_ITEM, UNIT_DECK_PREFIX } from './routing';

export const unitsOf = (moduleId: string): CourseUnit[] => unitsByModule[moduleId] ?? [];
export const hasUnits = (moduleId: string): boolean => unitsOf(moduleId).length > 0;

/** Where a page of the course stands in its module's lessons. */
export interface UnitPlace {
  unit: CourseUnit;
  section: UnitSection;
  /** The task the address points at: the page opens scrolled to it. */
  focus?: { target: string; cardId?: string; question?: string };
}

/** The lesson and section a task belongs to; every task stands in exactly one (§2, decision 3). An exercise of the test stands where its questions do. */
export const unitOfTarget = (moduleId: string, target: string): { unit: CourseUnit; section: UnitSection } | undefined => {
  const module = allModules.find((m) => m.id === moduleId);
  const exercise = module && findTestExercise(module, target.split('/')[3] ?? '');
  const task = exercise ? exerciseTarget(moduleId, exercise.questions[0]) : target;
  for (const unit of unitsOf(moduleId))
    for (const section of Object.keys(unit.sections) as UnitSection[]) if (unit.sections[section].includes(task)) return { unit, section };
  return undefined;
};

const GLOSSARY_CARD = /^(.+)-g\d+$/;

/** The lesson of a built-in card: its own list for hand-written cards, the lesson of the text for the glossary ones. */
export const unitOfCard = (moduleId: string, cardId: string): CourseUnit | undefined => {
  const text = GLOSSARY_CARD.exec(cardId)?.[1];
  if (text) return unitOfTarget(moduleId, `${moduleId}/slownictwo/${text}`)?.unit;
  return unitsOf(moduleId).find((u) => u.cards.includes(cardId));
};

/** The lesson's words, in the order of its list and then of its texts. Own and teacher's cards belong to the module, not to a lesson. */
export const unitDeck = (moduleId: string, unit: CourseUnit, deck: Flashcard[]): Flashcard[] => {
  const byId = new Map(deck.map((c) => [c.id, c]));
  const texts = unit.sections.reading.map((target) => target.split('/')[2]).filter((id) => vocabularyTextsByModule[moduleId]?.some((x) => x.id === id));
  return [...unit.cards.flatMap((id) => byId.get(id) ?? []), ...texts.flatMap((id) => deck.filter((c) => GLOSSARY_CARD.exec(c.id)?.[1] === id))];
};

/**
 * The lesson page an address opens on. Undefined for the module's own pages and for what is wider than one lesson: a
 * whole old section, the whole module test, the whole deck, the cards a learner or the teacher added.
 */
export const placeOf = (r: Route): UnitPlace | undefined => {
  if (r.fromHub || !hasUnits(r.moduleId)) return undefined;
  if (r.section === 'lekcja') {
    const unit = unitsOf(r.moduleId).find((u) => u.id === r.item);
    return unit && { unit, section: r.unitSection ?? 'speaking' };
  }
  if (r.section === 'fiszki') {
    if (!r.item || r.item === TEACHER_FILTER_ITEM) return undefined;
    if (r.item.startsWith(UNIT_DECK_PREFIX)) {
      const unit = unitsOf(r.moduleId)[Number(r.item.slice(UNIT_DECK_PREFIX.length)) - 1];
      return unit && { unit, section: 'vocabulary' };
    }
    const unit = unitOfCard(r.moduleId, r.item);
    return unit && { unit, section: 'vocabulary', focus: { target: `${r.moduleId}/fiszki`, cardId: r.item } };
  }
  // A question of the examiner stands in the block of the module's own picture.
  const question = r.section === 'opis-foto' && r.item?.startsWith('pytanie-') ? r.item : undefined;
  const target = [r.moduleId, r.section, question ? undefined : r.item, r.task].filter(Boolean).join('/');
  const place = unitOfTarget(r.moduleId, target);
  return place && { ...place, focus: { target, question } };
};

/** The id of a task's block on the page of its section. */
export const blockAnchor = (target: string) => `zadanie-${target.replaceAll('/', '-')}`;

/** The parts of a tense's page: a tense without exceptions has two (§5.9). */
export const tenseParts = (tense: TenseGuide): TensePart[] => (tense.exceptions ? ['use', 'form', 'exceptions'] : ['use', 'form']);
