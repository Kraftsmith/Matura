import { afterEach, describe, expect, it, vi } from 'vitest';
import { resultsOf } from '../../api/_lib/admin/results.js';
import { allModules } from '../data/modulesData';
import { courseTasks, moduleTaskCount } from '../maturaCoverage';
import type { ModuleProgress } from '../progress-context';
import { dayText, momentText, rowsOf, textOfPerson, type PersonRow, type SortKey } from './people';
import { nextSort, searchRows, sortRows as sortBy, type Sort } from './table';
import type { AdminPerson } from './types';

const person = (p: Partial<AdminPerson> = {}): AdminPerson => ({ id: 'a', name: 'Ola', email: 'ola@x.pl', role: 'student', signedUp: '2027-02-10T10:00:00.000Z', lastActive: null, exams: 0, modules: {}, ...p });
const row = (id: string, p: Partial<PersonRow> = {}): PersonRow => ({ id, name: id, email: `${id}@x.pl`, role: 'student', signedUp: '2027-02-10T10:00:00.000Z', lastActive: null, exams: 0, exercises: 0, ...p });
const NEWEST_FIRST: Sort<SortKey> = { key: 'signedUp', up: false };
const sortRows = (rows: PersonRow[], sort: Sort<SortKey>) => sortBy(rows, sort, 'signedUp');
const ids = (rows: PersonRow[]) => rows.map((r) => r.id).join(' ');

describe('exercises done', () => {
  const at = '2027-01-01T10:00:00.000Z';
  /** Everything a module has, done or nearly done. */
  const work = (m: (typeof allModules)[number], words: number, best: number): ModuleProgress => {
    const targets = courseTasks(m, undefined, 'rozszerzona').map((t) => t.target);
    const idsOf = (section: string) => targets.filter((t) => t.startsWith(`${m.id}/${section}/`)).map((t) => t.split('/')[2]);
    const results = (section: string) => Object.fromEntries(idsOf(section).map((id) => [id, { best, last: 0, attempts: 2, lastAt: at }]));
    return {
      mastered: [],
      review: [],
      testTasks: Object.fromEntries(m.testQuestions.map((q, i) => [q.id, { answer: 'x', correct: best > 80 || i % 2 === 0, attempts: 1, lastAt: at }])),
      listening: results('sluchanie'),
      reading: results('czytanie'),
      exercises: results('srodki'),
      essays: Object.fromEntries(idsOf('pisanie').map((id) => [id, { text: 'word - '.repeat(words), at }])),
      speaking: { opis: { marks: ['none', 'addressed', 'developed', 'none'], at }, rola: { marks: ['none', 'addressed', 'developed'], at } },
    };
  };

  it.each(['podstawowa', 'rozszerzona', undefined] as const)('are the number of the teacher’s page, level %s', (level) => {
    for (const [words, best] of [
      [250, 100],
      [120, 60],
      [99, 10],
    ]) {
      const modules = Object.fromEntries(allModules.map((m) => [m.id, work(m, words, best)]));
      const teacher = allModules.reduce((sum, m) => sum + moduleTaskCount(m, { version: 1, modules }, level).done, 0);
      const sent = JSON.parse(JSON.stringify(Object.fromEntries(Object.entries(modules).map(([id, p]) => [id, resultsOf(p as unknown as Record<string, unknown>)]))));
      expect(rowsOf([person({ level, modules: sent })])[0].exercises).toBe(teacher);
      expect(teacher).toBeGreaterThan(0);
    }
  });
  it('count the old results too: the whole test and the single essay', () => {
    const m = allModules[0];
    const old: ModuleProgress = { mastered: [], review: [], test: { best: 90, last: 90, attempts: 1, lastAt: at }, essay: { text: 'word '.repeat(200), at } };
    const count = moduleTaskCount(m, { version: 1, modules: { [m.id]: old } }, 'rozszerzona').done;
    expect(count).toBe(2);
    expect(rowsOf([person({ level: 'rozszerzona', modules: { [m.id]: resultsOf(old as unknown as Record<string, unknown>) } })])[0].exercises).toBe(count);
  });
  it('are 0 for whoever has no work', () => {
    expect(rowsOf([person()])[0].exercises).toBe(0);
  });
});

describe('the order', () => {
  it('starts with the newest', () => {
    expect(ids(sortRows([row('old', { signedUp: '2027-01-01T00:00:00.000Z' }), row('new', { signedUp: '2027-02-01T00:00:00.000Z' })], NEWEST_FIRST))).toBe('new old');
  });
  it('turns round at the second press, a new column starts from its useful end', () => {
    const once = nextSort(NEWEST_FIRST, 'exercises', false);
    expect(once).toEqual({ key: 'exercises', up: false });
    expect(nextSort(once, 'exercises', false)).toEqual({ key: 'exercises', up: true });
    expect(nextSort(once, 'name', true)).toEqual({ key: 'name', up: true });
  });
  it('sorts numbers as numbers, names by the Polish alphabet, never as the earliest', () => {
    const rows = [row('a', { exercises: 9, name: 'Żak', lastActive: null }), row('b', { exercises: 10, name: 'Łoś', lastActive: '2027-02-01T00:00:00.000Z' }), row('c', { exercises: 1, name: 'Lis', lastActive: '2027-02-03T00:00:00.000Z' })];
    expect(ids(sortRows(rows, { key: 'exercises', up: false }))).toBe('b a c');
    expect(ids(sortRows(rows, { key: 'name', up: true }))).toBe('c b a');
    expect(ids(sortRows(rows, { key: 'lastActive', up: true }))).toBe('a b c');
  });
  it('keeps the newest first among equal ones, in both directions', () => {
    const rows = [row('old', { signedUp: '2027-01-01T00:00:00.000Z' }), row('new')];
    for (const up of [true, false]) expect(ids(sortRows(rows, { key: 'exams', up }))).toBe('new old');
  });
});

describe('the search', () => {
  const rows = [row('1', { name: 'Aleksandra Zając', email: 'ola@example.com' }), row('2', { name: 'Łukasz Żak', email: 'l.zak@example.com' })];
  it('finds a part of the name or of the address, without Polish letters and in any case', () => {
    expect([ids(searchRows(rows, 'zajac', textOfPerson)), ids(searchRows(rows, 'LUKASZ', textOfPerson)), ids(searchRows(rows, 'ola@ex', textOfPerson)), ids(searchRows(rows, 'example', textOfPerson)), ids(searchRows(rows, 'nikt', textOfPerson)), ids(searchRows(rows, '  ', textOfPerson))]).toEqual(['1', '2', '1', '1 2', '', '1 2']);
  });
});

describe('dates', () => {
  afterEach(() => vi.useRealTimers());
  it('names today and yesterday by the day in Warsaw', () => {
    vi.useFakeTimers({ now: new Date('2027-02-14T22:30:00Z') });
    expect(momentText('2027-02-14T13:20:00Z')).toBe('today, 14:20');
    expect(momentText('2027-02-13T23:10:00Z')).toBe('today, 00:10');
    expect(momentText('2027-02-13T20:44:00Z')).toBe('yesterday, 21:44');
    expect(momentText('2027-02-12T17:20:00Z')).toBe('12 Feb 2027, 18:20');
    expect(momentText(null)).toBe('never');
    expect(dayText('2026-09-01T10:00:00Z')).toBe('1 Sep 2026');
  });
});
