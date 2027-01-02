import { itemText, type TFunction } from './components/schedule/scheduleFormat';
import { describeTarget, parseTarget, sectionKey } from './courseTargets';
import type { CourseStep } from './nextStep';
import { isSpeakingSection } from './routing';

/**
 * "Człowiek · Wygląd i pierwsze wrażenie" and "Mówienie: Opis ilustracji". Without a lesson the first line is only the
 * module; a speaking task is named by its kind, not by its picture. "Wypowiedź pisemna: poziom rozszerzony" says its
 * section itself.
 */
export const stepLabel = (t: TFunction, { target, unit, section }: CourseStep): { place: string; name: string } | undefined => {
  const parsed = parseTarget(target);
  const label = parsed && describeTarget(parsed);
  if (!label) return undefined;
  const speaking = isSpeakingSection(parsed.section);
  const where = t(section ? `unit.section.${section}` : speaking ? 'unit.section.speaking' : sectionKey[parsed.section]);
  const title = speaking || !label.item ? t(label.section) : itemText(t, label.item);
  return { place: [label.topic, unit?.titlePl].filter(Boolean).join(' · '), name: title.startsWith(`${where}:`) ? title : `${where}: ${title}` };
};
