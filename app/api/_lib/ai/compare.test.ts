import { describe, expect, it } from 'vitest';
import type { WritingPoints } from '../../../src/exam/types.js';
import { validPoints } from '../exam/writing.js';

interface Row { file: string; teacher: WritingPoints; first?: WritingPoints; second?: WritingPoints; error?: string }
interface Work { file: string; task: string; text: string; teacher: WritingPoints }
interface Script {
  readWorks: (csv: string, readText: (f: string) => string | undefined, taskOf: (id: string) => string | undefined, valid: (p: unknown) => boolean) => Work[];
  compareWorks: (works: Work[], mark: (task: string, text: string) => Promise<WritingPoints>) => Promise<Row[]>;
  summaryOf: (rows: Row[]) => { close: number; share: number; failed: number; mostApart: number; mostAgain: number; againFar: number; lean: WritingPoints; passed: boolean };
  csvOf: (rows: Row[]) => string;
}
const path = '../../../scripts/ai-compare.mjs';
const { readWorks, compareWorks, summaryOf, csvOf } = (await import(path)) as Script;

const points = (tresc: number, zakres = 2): WritingPoints => ({ tresc, spojnosc: 2, zakres, poprawnosc: 1 });
const HEAD = 'plik;zadanie;tresc;spojnosc;zakres;poprawnosc';
const read = (csv: string) => readWorks(csv, (f) => (f === 'brak.txt' ? undefined : `text of ${f}`), (id) => (id === 'p1' ? 'task' : undefined), (p) => validPoints(p, 'P'));
const rowsOf = (n: number, first: (i: number) => WritingPoints, second = first): Row[] => Array.from({ length: n }, (_, i) => ({ file: `${i}.txt`, teacher: points(4), first: first(i), second: second(i) }));

describe('the works', () => {
  it('are read with their texts', () => {
    expect(read(`\uFEFF${HEAD}\r\na.txt;p1;4;2;2;1\r\n`)).toEqual([{ file: 'a.txt', task: 'task', text: 'text of a.txt', teacher: points(4) }]);
  });
  it.each([
    ['another heading', 'plik;punkty\na;1', 'begin with'],
    ['no works', HEAD, 'no works'],
    ['a missing text', `${HEAD}\nbrak.txt;p1;4;2;2;1`, 'no such text'],
    ['an unknown task', `${HEAD}\na.txt;r1;4;2;2;1`, 'no writing task'],
    ['points out of the scale', `${HEAD}\na.txt;p1;6;2;2;1`, 'scale'],
    ['a point left out', `${HEAD}\na.txt;p1;4;;2;1`, 'scale'],
    ['a work twice', `${HEAD}\na.txt;p1;4;2;2;1\na.txt;p1;4;2;2;1`, 'twice'],
  ])('are refused with %s', (_, csv, words) => {
    expect(() => read(csv)).toThrow(words);
  });
});

describe('the comparison', () => {
  it('marks each work twice and keeps an error with its work', async () => {
    const works = ['a', 'b', 'c', 'd', 'e', 'f'].map((file) => ({ file, task: 't', text: file, teacher: points(4) }));
    const asked: string[] = [];
    const rows = await compareWorks(works, async (_, text) => {
      asked.push(text);
      if (text === 'c') throw new Error('down');
      return points(asked.filter((x) => x === text).length);
    });
    expect(rows.map((r) => r.file).join('')).toBe('abcdef');
    expect(rows[2]).toEqual({ file: 'c', teacher: points(4), error: 'down' });
    expect(rows[5]).toMatchObject({ first: points(1), second: points(2) });
  });
  it('passes at 80% within a point, on 30 works', () => {
    const far = (n: number) => (i: number) => (i < n ? points(1) : points(3));
    expect(summaryOf(rowsOf(30, far(6)))).toMatchObject({ close: 24, share: 0.8, mostApart: 3, mostAgain: 0, passed: true });
    expect(summaryOf(rowsOf(30, far(7))).passed).toBe(false);
    expect(summaryOf(rowsOf(29, far(0))).passed).toBe(false);
  });
  it('does not pass when a text marked again is two points away, or has no marks', () => {
    const rows = rowsOf(30, () => points(4));
    expect(summaryOf([...rows.slice(1), { ...rows[0], second: points(2) }])).toMatchObject({ againFar: 1, mostAgain: 2, passed: false });
    expect(summaryOf([...rows, { file: 'x', teacher: points(4), error: 'down' }])).toMatchObject({ failed: 1, passed: false });
  });
  it('says which way the AI leans, and writes the table', () => {
    const rows = rowsOf(2, (i) => points(5, i ? 1 : 2));
    expect(summaryOf(rows).lean).toEqual({ tresc: 1, spojnosc: 0, zakres: -0.5, poprawnosc: 0 });
    expect(csvOf([rows[0], { file: 'x', teacher: points(4), error: 'a;b' }]).split('\r\n').slice(1)).toEqual(['0.txt;4;2;2;1;9;5;2;2;1;10;5;2;2;1;10;', 'x;4;2;2;1;9;;;;;;;;;;;a b']);
  });
});
