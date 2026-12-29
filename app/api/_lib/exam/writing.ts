import type { ExamLevel, WritingCheck, WritingPoints } from '../../../src/exam/types.js';

// Marks into points, as in src/writing.ts (Zasady oceniania PP 2026, s. 22–36; PR 2026, s. 28, 41–42).
// The functions do not load the app's sources; src/exam/parity.test.ts keeps the two equal.

const CONTENT_ONLY_BELOW: Record<ExamLevel, number> = { P: 80, R: 160 };
const LENGTH_POINT = { min: 180, max: 280 };

/** Rows: bullets addressed; columns: how many of them developed. */
const TRESC_P: Record<number, readonly number[]> = { 4: [2, 2, 3, 4, 5], 3: [1, 2, 3, 3], 2: [1, 1, 2], 1: [0, 1], 0: [0] };

/** Rows: content points from; columns: form points 3–4, 1–2, 0. */
const ZGODNOSC_R: readonly (readonly [number, readonly number[]])[] = [
  [10, [5, 4, 3]],
  [8, [4, 3, 2]],
  [6, [3, 2, 1]],
  [4, [2, 1, 0]],
  [2, [1, 0, 0]],
  [0, [0, 0, 0]],
];

const sum = (list: readonly number[]) => list.reduce((a, b) => a + b, 0);

const contentPoints = (c: WritingCheck, words: number): number => {
  if (c.level === 'P') return TRESC_P[c.bullets.filter((b) => b >= 1).length][c.bullets.filter((b) => b === 2).length];
  const inRange = words >= LENGTH_POINT.min && words <= LENGTH_POINT.max ? 1 : 0;
  const form = sum(c.form.map((v, i) => (i === 3 ? inRange : v)));
  const row = ZGODNOSC_R.find(([from]) => sum(c.content) >= from) ?? ZGODNOSC_R[ZGODNOSC_R.length - 1];
  return row[1][form >= 3 ? 0 : form >= 1 ? 1 : 2];
};

/** The CKE caps, whoever gives the marks: a short text counts for its content only; content 0 or 1 limits the rest. */
export const capPoints = (p: WritingPoints, level: ExamLevel, words: number): WritingPoints => {
  const tresc = words === 0 ? 0 : p.tresc;
  const cap = tresc === 0 || words < CONTENT_ONLY_BELOW[level] ? 0 : tresc === 1 ? 1 : Infinity;
  return { tresc, spojnosc: Math.min(p.spojnosc, cap), zakres: Math.min(p.zakres, cap), poprawnosc: Math.min(p.poprawnosc, cap) };
};

export const pointsOfCheck = (c: WritingCheck, words: number): WritingPoints =>
  capPoints({ tresc: contentPoints(c, words), spojnosc: c.spojnosc, zakres: c.zakres, poprawnosc: c.poprawnosc }, c.level, words);

/** The most a text of this length can get. */
export const reachableFor = (level: ExamLevel, words: number): number => totalOf(capPoints(CRITERIA_MAX[level], level, words));

export const totalOf = (p: WritingPoints): number => p.tresc + p.spojnosc + p.zakres + p.poprawnosc;

/** Maximum of each criterion (P 12 points, R 13). */
export const CRITERIA_MAX: Record<ExamLevel, WritingPoints> = {
  P: { tresc: 5, spojnosc: 2, zakres: 3, poprawnosc: 2 },
  R: { tresc: 5, spojnosc: 2, zakres: 3, poprawnosc: 3 },
};

const whole = (v: unknown, max: number): v is number => typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= max;
const marks = (v: unknown, length: number, max: number): boolean => Array.isArray(v) && v.length === length && v.every((x) => whole(x, max));

export const validPoints = (v: unknown, level: ExamLevel): v is WritingPoints => {
  if (!v || typeof v !== 'object') return false;
  const p = v as Record<string, unknown>;
  const max = CRITERIA_MAX[level];
  return whole(p.tresc, max.tresc) && whole(p.spojnosc, max.spojnosc) && whole(p.zakres, max.zakres) && whole(p.poprawnosc, max.poprawnosc);
};

/** Only the marks themselves are stored, whatever else came with them. */
export const cleanCheck = (c: WritingCheck): WritingCheck => {
  const { spojnosc, zakres, poprawnosc } = c;
  return c.level === 'P' ? { level: 'P', bullets: c.bullets, spojnosc, zakres, poprawnosc } : { level: 'R', content: c.content, form: c.form, spojnosc, zakres, poprawnosc };
};

export const validCheck = (v: unknown, level: ExamLevel): v is WritingCheck => {
  if (!v || typeof v !== 'object') return false;
  const c = v as Record<string, unknown>;
  const max = CRITERIA_MAX[level];
  if (c.level !== level || !whole(c.spojnosc, max.spojnosc) || !whole(c.zakres, max.zakres) || !whole(c.poprawnosc, max.poprawnosc)) return false;
  return level === 'P' ? marks(c.bullets, 4, 2) : marks(c.content, 5, 2) && marks(c.form, 4, 1);
};
