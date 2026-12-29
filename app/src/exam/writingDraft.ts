import { scoreP, scoreR, type BulletMark } from '../writing';
import type { WritingCheck } from './types';

export type Mark = number | undefined;

/** The marks of a text while they are being chosen; undefined: not chosen yet. */
export interface Draft {
  /** The four bullets at P; introduction, two elements, conclusion, nothing off the topic at R. */
  content: Mark[];
  /** At R the features of the type, composition and paragraphs; the length is counted. */
  form: Mark[];
  spojnosc: Mark;
  zakres: Mark;
  poprawnosc: Mark;
}

export const LANGUAGE = ['spojnosc', 'zakres', 'poprawnosc'] as const;

const blank = (n: number): Mark[] => Array.from({ length: n }, () => undefined);
const nums = (list: Mark[]) => list.map((v) => v ?? 0);

export const draftOf = (level: 'P' | 'R', c: WritingCheck | null): Draft => {
  if (!c) return { content: blank(level === 'P' ? 4 : 5), form: blank(level === 'P' ? 0 : 3), spojnosc: undefined, zakres: undefined, poprawnosc: undefined };
  const { spojnosc, zakres, poprawnosc } = c;
  return c.level === 'P' ? { content: c.bullets, form: [], spojnosc, zakres, poprawnosc } : { content: c.content, form: c.form.slice(0, 3), spojnosc, zakres, poprawnosc };
};

/** `contentOnly`: too short a text, whose language is not marked. */
export const isFull = (d: Draft, contentOnly: boolean): boolean => [...d.content, ...d.form, ...(contentOnly ? [] : LANGUAGE.map((k) => d[k]))].every((v) => v !== undefined);

export const checkOf = (level: 'P' | 'R', d: Draft, contentOnly: boolean): WritingCheck => {
  const [spojnosc, zakres, poprawnosc] = contentOnly ? [0, 0, 0] : nums(LANGUAGE.map((k) => d[k]));
  const language = { spojnosc, zakres, poprawnosc };
  return level === 'P' ? { level, bullets: nums(d.content), ...language } : { level, content: nums(d.content), form: [...nums(d.form), 0], ...language };
};

/** The learner's own marks of a text as points. */
export const ownPoints = (check: WritingCheck, words: number): number => (check.level === 'P' ? scoreP({ ...check, bullets: check.bullets as BulletMark[] }, words) : scoreR(check, words));
