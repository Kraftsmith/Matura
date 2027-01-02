import { describe, expect, it } from 'vitest';
import { allModules, countsOf, plural, totals } from './content';

const NUMBERS = [1, 2, 5, 12, 21, 22];

describe('plural', () => {
  it.each([
    [['słowo', 'słowa', 'słów'], ['1 słowo', '2 słowa', '5 słów', '12 słów', '21 słów', '22 słowa']],
    [['punkt', 'punkty', 'punktów'], ['1 punkt', '2 punkty', '5 punktów', '12 punktów', '21 punktów', '22 punkty']],
    [
      ['przydatny zwrot', 'przydatne zwroty', 'przydatnych zwrotów'],
      ['1 przydatny zwrot', '2 przydatne zwroty', '5 przydatnych zwrotów', '12 przydatnych zwrotów', '21 przydatnych zwrotów', '22 przydatne zwroty'],
    ],
  ])('%s', ([one, few, many], expected) => {
    expect(NUMBERS.map((n) => plural(n, one!, few!, many!))).toEqual(expected);
  });
});

describe('words of a module', () => {
  it('are its flashcards, the list the site shows', () => {
    for (const m of allModules) expect(countsOf(m).words).toBe(m.flashcards.length);
    expect(totals.words).toBe(totals.cards);
  });
});
