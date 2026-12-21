import type { ReadingFormat, ReadingSet } from './types/index.ts';
import { readingRequirementsOf, readingSetsByModule } from './data/reading.ts';
import { wordCount } from './text.ts';

const FORMATS: ReadingFormat[] = ['headings', 'matching', 'multiple-choice', 'gapped-text', 'open-gaps'];

/** How many options a set gives beyond its items, as in the paper (PP 2026: headings two extra, gapped text one). */
const EXTRA_OPTIONS: Partial<Record<ReadingFormat, number>> = { headings: 2, 'gapped-text': 1 };

const letter = (i: number) => String.fromCharCode(65 + i);

/** A gap in a gapped text: `[[3]]` stands where item 3's sentence was removed. */
export const GAP = /\[\[([^\]]+)\]\]/g;

/** The paragraphs of a text, as the screen shows them (the headings format numbers them). */
export const paragraphsOf = (body: string) => body.split(/\n\s*\n/);

/**
 * The runs of text the screen marks the evidence in: each title, and each paragraph cut at its gaps. The evidence has
 * to stand verbatim in one of them, once, or `marked` would not find it (Spec - Egzamin i luki §8.2).
 */
const markableRuns = (set: ReadingSet) => set.texts.flatMap((t) => [t.title ?? '', ...paragraphsOf(t.body).flatMap((p) => p.trim().split(GAP).filter((_, i) => i % 2 === 0))]);

const occurrences = (text: string, phrase: string) => text.split(phrase).length - 1;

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
      if (!set.requirements.length || set.requirements.some((r) => !readingRequirementsOf(set.level)[r])) problems.push(`${where}: unknown or missing requirement`);
      if (!set.items.length) problems.push(`${where}: no items`);
      if (new Set(set.items.map((i) => i.id)).size !== set.items.length) problems.push(`${where}: an item id is used twice`);
      if (set.format === 'headings') {
        const paragraphs = set.texts.reduce((n, t) => n + paragraphsOf(t.body.trim()).length, 0);
        if (paragraphs !== set.items.length) problems.push(`${where}: headings needs one paragraph per item, has ${paragraphs} for ${set.items.length}`);
      }
      const runs = markableRuns(set);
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
          // The screen marks an answer over the limit as too long before it looks at the key, so such a key never scores.
          else if (Array.isArray(item.answer)) for (const a of item.answer) if (wordCount(a) > item.maxWords) problems.push(`${at}: the accepted answer "${a}" is longer than ${item.maxWords} words`);
        }
        const found = item.evidence.trim() ? runs.reduce((n, run) => n + occurrences(run, item.evidence), 0) : 0;
        if (found === 0) problems.push(`${at}: the evidence is not in the text (verbatim, within one paragraph, outside the gaps)`);
        else if (found > 1) problems.push(`${at}: the evidence stands in the text ${found} times, so the screen may mark the wrong one`);
      }
      const extra = EXTRA_OPTIONS[set.format];
      if (extra !== undefined && (set.options?.length ?? 0) !== set.items.length + extra) problems.push(`${where}: ${set.format} needs ${set.items.length + extra} options (${extra} extra)`);
      // PR matches questions to paragraphs and one paragraph serves two questions (arkusz PR 2026, zadanie 4), so R may have fewer.
      if (set.format === 'matching' && set.level === 'P' && (set.options?.length ?? 0) < set.items.length) problems.push(`${where}: fewer options than items`);
      if (set.format === 'matching' && !set.options?.length) problems.push(`${where}: matching needs options`);
      if (set.format === 'gapped-text') {
        const gaps = set.texts.flatMap((t) => [...t.body.matchAll(GAP)].map((m) => m[1]));
        if (gaps.join() !== set.items.map((i) => i.id).join()) problems.push(`${where}: the gaps [[n]] do not match the items in order`);
      }
    }
  }
  return problems;
};
