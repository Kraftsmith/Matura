import type { ReadingFormat, ReadingSet } from './types/index.ts';
import { readingRequirements, readingSetsByModule } from './data/reading.ts';
import { normalise } from './text.ts';

const FORMATS: ReadingFormat[] = ['headings', 'matching', 'multiple-choice', 'gapped-text', 'open-gaps'];

/** How many options a set gives beyond its items, as in the paper (PP 2026: headings two extra, gapped text one). */
const EXTRA_OPTIONS: Partial<Record<ReadingFormat, number>> = { headings: 2, 'gapped-text': 1 };

/** Topics whose reading is finished: from then on the build checks the minimum of §5 for them (2 P sets, 1 R set). */
export const readingCoverageComplete: string[] = [];

const letter = (i: number) => String.fromCharCode(65 + i);

/** A gap in a gapped text: `[[3]]` stands where item 3's sentence was removed. */
export const GAP = /\[\[([^\]]+)\]\]/g;

/** The words of a set's texts, gaps left out, for finding the evidence. */
const plainText = (set: ReadingSet) => set.texts.map((t) => `${t.title ?? ''} ${t.body.replace(GAP, ' ')}`).join(' ');

/** Stops the build on a broken key, missing evidence or a set off the paper's format (Spec - Egzamin i luki §8.1). */
export const validateReadingSets = (sets: Record<string, ReadingSet[]> = readingSetsByModule): string[] => {
  const problems: string[] = [];
  const ids = new Set<string>();
  for (const [moduleId, list] of Object.entries(sets)) {
    for (const set of list) {
      const where = `${moduleId}/${set.id}`;
      if (ids.has(set.id)) problems.push(`${where}: the id is used twice`);
      ids.add(set.id);
      if (!FORMATS.includes(set.format)) problems.push(`${where}: unknown format ${set.format}`);
      if (!set.texts.length || set.texts.some((t) => !t.body.trim())) problems.push(`${where}: no text`);
      if (!set.requirements.length || set.requirements.some((r) => !readingRequirements[r])) problems.push(`${where}: unknown or missing requirement`);
      const text = normalise(plainText(set));
      for (const item of set.items) {
        const at = `${where} item ${item.id}`;
        const letters = (item.options ?? set.options ?? []).map((_, i) => letter(i));
        if (letters.length) {
          if (typeof item.answer !== 'string' || !letters.includes(item.answer)) problems.push(`${at}: the answer is not one of the letters ${letters.join('')}`);
          if (set.format === 'multiple-choice' && item.options && item.options.length < 3) problems.push(`${at}: multiple choice needs at least three options`);
        } else {
          if (!Array.isArray(item.answer) || !item.answer.length || item.answer.some((a) => !a.trim())) problems.push(`${at}: an open item needs a list of accepted answers`);
          if (!item.answerLanguage) problems.push(`${at}: an open item needs the language of the answer`);
          if (!item.maxWords) problems.push(`${at}: an open item needs a word limit`);
        }
        if (!item.evidence.trim() || !text.includes(normalise(item.evidence))) problems.push(`${at}: the evidence is not in the text`);
      }
      const extra = EXTRA_OPTIONS[set.format];
      if (extra !== undefined && (set.options?.length ?? 0) !== set.items.length + extra) problems.push(`${where}: ${set.format} needs ${set.items.length + extra} options (${extra} extra)`);
      if (set.format === 'matching' && (set.options?.length ?? 0) < set.items.length) problems.push(`${where}: fewer options than items`);
      if (set.format === 'gapped-text') {
        const gaps = set.texts.flatMap((t) => [...t.body.matchAll(GAP)].map((m) => m[1]));
        if (gaps.join() !== set.items.map((i) => i.id).join()) problems.push(`${where}: the gaps [[n]] do not match the items in order`);
      }
    }
  }
  for (const moduleId of readingCoverageComplete) {
    const list = sets[moduleId] ?? [];
    if (list.filter((s) => s.level === 'P').length < 2 || list.filter((s) => s.level === 'R').length < 1) problems.push(`${moduleId}: needs 2 P and 1 R reading sets`);
  }
  return problems;
};
