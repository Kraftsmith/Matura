import { isModuleId } from './notes.js';

const ITEM_ID = /^[a-z0-9-]{1,60}$/;
/** The same as `moduleSections` in src/routing.ts. */
const SECTIONS = ['opis-foto', 'rola', 'material', 'gramatyka', 'slownictwo', 'srodki', 'czytanie', 'sluchanie', 'pisanie', 'fiszki'];
/** The words of one lesson: "czlowiek/fiszki/lekcja-2". */
const UNIT_DECK = /^lekcja-[1-9]$/;
/** A mock exam: a paper, or the oral one. */
const EXAM = /^([pr][1-9]|ustny)$/;

export interface Target {
  moduleId: string;
  section: string;
  item?: string;
  /** One task of the grammar test. */
  task?: string;
}

/**
 * The route of a course page: "czlowiek/slownictwo/czl-txt-2", "czlowiek/gramatyka/test/test-4", "czlowiek/pisanie", "fiszki/czlowiek", "egzamin/p1".
 * Only the shape is checked here; the module data is too heavy for a function, and the client offers real pages only.
 */
export const parseTarget = (v: unknown): Target | null => {
  if (typeof v !== 'string' || v.length > 120) return null;
  const [a, b, c, d, e] = v.split('/');
  if (e !== undefined) return null;
  if (a === 'fiszki') return b && isModuleId(b) && c === undefined ? { moduleId: b, section: 'fiszki' } : null;
  if (a === 'egzamin') return b && EXAM.test(b) && c === undefined ? { moduleId: a, section: 'egzamin', item: b } : null;
  if (!isModuleId(a) || !b || !SECTIONS.includes(b)) return null;
  if (b === 'fiszki' && !(c && UNIT_DECK.test(c))) return null;
  if (c !== undefined && !ITEM_ID.test(c)) return null;
  if (d === undefined) return { moduleId: a, section: b, item: c };
  // Only a task of the grammar test has a fourth part.
  return b === 'gramatyka' && c === 'test' && ITEM_ID.test(d) ? { moduleId: a, section: b, item: c, task: d } : null;
};

/** The same rule as autoCounted in src/courseTargets.ts: these pages the site checks off by itself, so a learner cannot tick them. */
export const autoCounted = (t: Target): boolean =>
  t.section === 'egzamin' || (t.section === 'slownictwo' && !!t.item) || (['srodki', 'czytanie', 'sluchanie'].includes(t.section) && !!t.item) || (t.section === 'gramatyka' && t.item === 'test') || t.section === 'pisanie';
