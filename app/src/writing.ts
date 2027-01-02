import type { WritingPrompt, WritingPromptP, WritingPromptR } from './types/index.ts';
import type { ModuleProgress, EssayWork } from './progress-context.ts';
import { writingPromptsByModule } from './data/writingPrompts.ts';

/**
 * Words as the CKE counts them: separated by spaces; a contraction, a hyphenated word, an address or a number is one
 * word (Zasady oceniania PP 2026, s. 36). A dash standing between spaces is punctuation, not a word. The signature and
 * a given opening do not count: the learner leaves them out.
 */
export const countWords = (text: string): number => text.split(/\s+/).filter((w) => w && !/^[-‐‑‒–—―]+$/.test(w)).length;

/** The length the instruction asks for (Informator 2024/2025, s. 17). */
export const writingLimits = { P: { min: 100, max: 150 }, R: { min: 200, max: 250 } } as const;

/** Below this the text is scored for content only (P: Informator 2024/2025, s. 25; R: Zasady oceniania PR 2026, s. 41–42). */
export const contentOnlyBelow = { P: 80, R: 160 } as const;

/** At R the length point needs 180–280 words (Zasady oceniania PR 2026, s. 28). */
export const lengthPointRange = { min: 180, max: 280 } as const;

export type WordHintKey =
  | 'write.hintEmpty'
  | 'write.hintContentOnlyP'
  | 'write.hintShort'
  | 'write.hintShortOne'
  | 'write.hintIn'
  | 'write.hintOverP'
  | 'write.hintContentOnlyR'
  | 'write.hintLengthLost'
  | 'write.hintLengthKept';

export interface WordHint {
  key: WordHintKey;
  tone: 'neutral' | 'success' | 'warning' | 'error';
  /** Words still missing to the limit, for "Do limitu brakuje N słów". */
  missing?: number;
}

/** What the counter says at each length (Spec - Egzamin i luki §11.2). */
export const wordHint = (level: 'P' | 'R', n: number): WordHint => {
  const { min, max } = writingLimits[level];
  if (n === 0) return { key: 'write.hintEmpty', tone: 'neutral' };
  if (level === 'P') {
    if (n < contentOnlyBelow.P) return { key: 'write.hintContentOnlyP', tone: 'error' };
    if (n < min) return { key: min - n === 1 ? 'write.hintShortOne' : 'write.hintShort', tone: 'warning', missing: min - n };
    if (n <= max) return { key: 'write.hintIn', tone: 'success' };
    return { key: 'write.hintOverP', tone: 'warning' };
  }
  if (n < contentOnlyBelow.R) return { key: 'write.hintContentOnlyR', tone: 'error' };
  if (n < lengthPointRange.min || n > lengthPointRange.max) return { key: 'write.hintLengthLost', tone: 'error' };
  if (n < min || n > max) return { key: 'write.hintLengthKept', tone: 'warning' };
  return { key: 'write.hintIn', tone: 'success' };
};

/* ---------- Self-check against the CKE criteria (§11.3) ---------- */

/** A bullet at P: not addressed, addressed, developed. */
export type BulletMark = 0 | 1 | 2;

/**
 * Treść at P from how many bullets were addressed and how many of them developed (Zasady oceniania PP 2026, s. 23).
 * Rows: addressed (developed ones included); columns: developed.
 */
const TRESC_P: Record<number, Record<number, number>> = {
  4: { 4: 5, 3: 4, 2: 3, 1: 2, 0: 2 },
  3: { 3: 3, 2: 3, 1: 2, 0: 1 },
  2: { 2: 2, 1: 1, 0: 1 },
  1: { 1: 1, 0: 0 },
  0: { 0: 0 },
};

export const trescP = (bullets: BulletMark[]): number => {
  const addressed = bullets.filter((b) => b >= 1).length;
  const developed = bullets.filter((b) => b === 2).length;
  return TRESC_P[addressed]?.[developed] ?? 0;
};

/** Zgodność z poleceniem at R: content points 0–10 and form points 0–4 into 0–5 (Zasady oceniania PR 2026, s. 28). */
export const zgodnoscR = (contentPoints: number, formPoints: number): number => {
  const col = formPoints >= 3 ? 0 : formPoints >= 1 ? 1 : 2;
  const rows: [number, [number, number, number]][] = [
    [10, [5, 4, 3]],
    [8, [4, 3, 2]],
    [6, [3, 2, 1]],
    [4, [2, 1, 0]],
    [2, [1, 0, 0]],
    [0, [0, 0, 0]],
  ];
  return rows.find(([from]) => contentPoints >= from)![1][col];
};

export interface SelfCheckP {
  bullets: BulletMark[];
  spojnosc: number;
  zakres: number;
  poprawnosc: number;
}

export interface SelfCheckR {
  /** Introduction, element 1, element 2, conclusion, nothing off the topic: each 0–2. */
  content: number[];
  /** Features of the type, composition, paragraphs, length 180–280: each 0–1. */
  form: number[];
  spojnosc: number;
  zakres: number;
  poprawnosc: number;
}

export const maxScore = { P: 12, R: 13 } as const;

/**
 * The CKE caps too: below the content-only length only treść / zgodność counts; treść or zgodność 0 means 0 in
 * everything; 1 means at most 1 in every other criterion (Zasady oceniania PP 2026, s. 35–36; PR 2026, s. 41–42).
 */
const capOthers = (first: number, others: number[], contentOnly: boolean): number => {
  if (first === 0 || contentOnly) return first;
  return first + others.reduce((sum, v) => sum + (first === 1 ? Math.min(v, 1) : v), 0);
};

/** No text in the box (written on paper): the length is unknown, so no content-only cap. */
const contentOnly = (level: 'P' | 'R', words: number): boolean => words > 0 && words < contentOnlyBelow[level];

/** The points given by the teacher, criterion by criterion, under the same caps. */
export const totalWithCaps = (first: number, others: number[], level: 'P' | 'R', words: number): number => capOthers(first, others, contentOnly(level, words));

export const scoreP = (c: SelfCheckP, words: number): number => capOthers(trescP(c.bullets), [c.spojnosc, c.zakres, c.poprawnosc], contentOnly('P', words));

/** The form marks at R; with text in the box the length point comes from the counter, not from the learner. */
export const formMarksR = (c: SelfCheckR, words: number): number[] =>
  words > 0 ? c.form.map((v, i) => (i === 3 ? (words >= lengthPointRange.min && words <= lengthPointRange.max ? 1 : 0) : v)) : c.form;

export const scoreR = (c: SelfCheckR, words: number): number => {
  const z = zgodnoscR(c.content.reduce((a, b) => a + b, 0), formMarksR(c, words).reduce((a, b) => a + b, 0));
  return capOthers(z, [c.spojnosc, c.zakres, c.poprawnosc], contentOnly('R', words));
};

export const emptySelfCheckP = (): SelfCheckP => ({ bullets: [0, 0, 0, 0], spojnosc: 0, zakres: 0, poprawnosc: 0 });
export const emptySelfCheckR = (): SelfCheckR => ({ content: [0, 0, 0, 0, 0], form: [0, 0, 0, 0], spojnosc: 0, zakres: 0, poprawnosc: 0 });

/* ---------- Saved essays ---------- */

/** Topics whose single old task was at P; in every other topic it was at R (the data before 21.12.2026). */
const LEGACY_P = new Set(['miejsce-zamieszkania', 'zycie-prywatne', 'zywienie', 'zakupy']);

/**
 * Where the old single `essay` of a topic belongs now: the task of the level it was written for, or, while the topic
 * has no task of that level yet (R comes topic by topic), the topic's other task, so the text stays in view.
 */
export const legacyPromptId = (moduleId: string, prompts: WritingPrompt[] = writingPromptsByModule[moduleId] ?? []): string => {
  const own = `${moduleId}-${LEGACY_P.has(moduleId) ? 'p' : 'r'}`;
  return prompts.some((p) => p.id === own) || !prompts.length ? own : prompts[0].id;
};

/** The learner's essays by task id, the old single essay included under its task (§11.1). */
export const essaysOf = (m: ModuleProgress | undefined, moduleId: string): Record<string, EssayWork> => {
  const essays = { ...m?.essays };
  const legacy = legacyPromptId(moduleId);
  if (m?.essay && !essays[legacy]) essays[legacy] = { text: m.essay.text, at: m.essay.at };
  return essays;
};

/** Saves one essay; the old single field is folded into `essays` on the first write. */
export const withEssay = (m: ModuleProgress, moduleId: string, promptId: string, patch: Partial<EssayWork> | undefined): ModuleProgress => {
  const essays = essaysOf(m, moduleId);
  const current = essays[promptId];
  // The time is when the text was written: marking the self-check or picking a topic does not make an old text new.
  const at = current && (patch?.text === undefined || patch.text === current.text) ? current.at : new Date().toISOString();
  const next = patch === undefined ? undefined : { ...(current ?? { text: '' }), ...patch, at };
  if (next && next.text === '' && !next.selfCheck && next.topicIndex === undefined) delete essays[promptId];
  else if (next) essays[promptId] = next;
  else delete essays[promptId];
  const { essay: _old, ...rest } = m;
  return { ...rest, essays };
};

export const promptLimits = (p: WritingPrompt) => writingLimits[p.level];

/** An essay counts as written once it reaches the lower limit of its level. */
export const essayDone = (p: WritingPrompt, e: EssayWork | undefined): boolean => countWords(e?.text ?? '') >= promptLimits(p).min;

/** The model answer to show: P has one, R one per topic. */
export const modelOf = (p: WritingPromptP | WritingPromptR, topicIndex = 0): string => (p.level === 'P' ? p.modelAnswer : p.topics[topicIndex]?.modelAnswer ?? '');

/* ---------- Data check, run by the build ---------- */

export const validateWritingPrompts = (byModule: Record<string, WritingPrompt[]>, moduleIds: string[]): string[] => {
  const errors: string[] = [];
  const ids = new Set<string>();
  for (const [moduleId, prompts] of Object.entries(byModule)) {
    if (!moduleIds.includes(moduleId)) errors.push(`${moduleId}: no such topic`);
    for (const p of prompts) {
      const where = `${moduleId}/${p.id}`;
      if (ids.has(p.id)) errors.push(`${where}: duplicate id`);
      ids.add(p.id);
      // The tasks of the later lessons are numbered: czlowiek-p, czlowiek-p-2, czlowiek-p-3.
      const own = `${moduleId}-${p.level.toLowerCase()}`;
      if (p.id !== own && !/^-[2-9]$/.test(p.id.startsWith(own) ? p.id.slice(own.length) : '')) errors.push(`${where}: id must be ${own}`);
      if (!p.taskPrompt.trim()) errors.push(`${where}: empty task prompt`);
      const { min, max } = writingLimits[p.level];
      if (p.level === 'P') {
        if (p.bulletPoints.length !== 4) errors.push(`${where}: ${p.bulletPoints.length} bullets, the exam gives 4`);
        if (p.bulletPoints.some((b) => !b.trim())) errors.push(`${where}: empty bullet`);
        const n = countWords(p.modelAnswer);
        if (n < min || n > max) errors.push(`${where}: model answer has ${n} words, needs ${min}–${max}`);
      } else {
        if (p.topics.length !== 2) errors.push(`${where}: ${p.topics.length} topics, the exam gives 2`);
        p.topics.forEach((t, i) => {
          if (!t.title.trim()) errors.push(`${where}: topic ${i + 1} has no title`);
          if (t.elements.length !== 2 || t.elements.some((e) => !e.trim())) errors.push(`${where}: topic ${i + 1} needs two elements`);
          const n = countWords(t.modelAnswer);
          if (n < min || n > max) errors.push(`${where}: topic ${i + 1} model answer has ${n} words, needs ${min}–${max}`);
        });
      }
    }
  }
  for (const id of moduleIds) if (!byModule[id]?.some((p) => p.level === 'P')) errors.push(`${id}: no P writing task`);
  return errors;
};

/**
 * The essay a homework target points at. `<topic>/pisanie/<id>` is one task; the old `<topic>/pisanie` from before
 * tasks per level takes whichever of the topic's essays is longest (§15).
 */
export const essayForTarget = (
  prompts: WritingPrompt[],
  m: ModuleProgress | undefined,
  moduleId: string,
  item: string | undefined,
): { prompt: WritingPrompt; essay: EssayWork | undefined } | undefined => {
  const essays = essaysOf(m, moduleId);
  if (item) {
    const prompt = prompts.find((p) => p.id === item);
    return prompt && { prompt, essay: essays[prompt.id] };
  }
  const written = prompts.map((prompt) => ({ prompt, essay: essays[prompt.id] })).sort((a, b) => countWords(b.essay?.text ?? '') - countWords(a.essay?.text ?? ''));
  return written[0];
};
