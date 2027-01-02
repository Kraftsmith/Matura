import { describe, expect, it } from 'vitest';
import { dictionaries, format, pluralForm, type I18nKey } from './i18n';
import { wordHint } from './writing';

const pl = (key: I18nKey, vars: Record<string, string | number>) => format(dictionaries.pl[key], vars);
const NUMBERS = [1, 2, 5, 12, 21, 22];

describe('Polish forms after a number', () => {
  it('picks one, few or many', () => {
    expect(NUMBERS.map(pluralForm)).toEqual(['One', 'Few', 'Many', 'Many', 'Many', 'Few']);
  });

  it.each<[string, (n: number) => string, string[]]>([
    ['own cards in the deck', (n) => pl(`dash.ownInDeck${pluralForm(n)}`, { n }), ['+1 twoja', '+2 twoje', '+5 twoich', '+12 twoich', '+21 twoich', '+22 twoje']],
    ['own cards in Fiszki', (n) => pl(`fiszki.own${pluralForm(n)}`, { n }), ['1 twoja', '2 twoje', '5 twoich', '12 twoich', '21 twoich', '22 twoje']],
    ['Fiszki header, own cards', (n) => pl(`fiszki.metaOwn${pluralForm(n)}`, {}), ['twoja', 'twoje', 'twoich', 'twoich', 'twoich', 'twoje']],
    ['Fiszki header, mastered', (n) => pl(`fiszki.metaMastered${pluralForm(n)}`, {}), ['opanowana', 'opanowane', 'opanowanych', 'opanowanych', 'opanowanych', 'opanowane']],
    ['attempts', (n) => pl(`dash.attempt${pluralForm(n)}`, { n }), ['1 próba', '2 próby', '5 prób', '12 prób', '21 prób', '22 próby']],
    [
      'mastered cards',
      (n) => pl(`fiszki.stats${pluralForm(n)}`, { m: n, r: 3 }),
      ['1 opanowana', '2 opanowane', '5 opanowanych', '12 opanowanych', '21 opanowanych', '22 opanowane'].map((s) => `${s} · 3 do powtórki`),
    ],
    [
      'unread notifications',
      (n) => pl(`ntf.bell${pluralForm(n)}`, { n }),
      ['1 nieprzeczytane', '2 nieprzeczytane', '5 nieprzeczytanych', '12 nieprzeczytanych', '21 nieprzeczytanych', '22 nieprzeczytane'].map((s) => `Powiadomienia, ${s}`),
    ],
    ['tasks of a paper', (n) => `${n} ${pl(`plural.task${pluralForm(n)}`, {})}`, ['1 zadanie', '2 zadania', '5 zadań', '12 zadań', '21 zadań', '22 zadania']],
    ['words of a text', (n) => pl(`work.words${pluralForm(n)}`, { n }), ['1 słowo', '2 słowa', '5 słów', '12 słów', '21 słów', '22 słowa']],
  ])('%s', (_, text, expected) => {
    expect(NUMBERS.map(text)).toEqual(expected);
  });

  it('the count of a test and of a model text take the same forms', () => {
    expect(pl('test.count', { n: 92, word: pl(`plural.task${pluralForm(92)}`, {}) })).toMatch(/^92 zadania \(/);
    expect(pl('write.modelNote', { words: pl(`work.words${pluralForm(122)}`, { n: 122 }) })).toContain('nie przez CKE: 122 słowa.');
  });

  it('one day is "dzień"', () => {
    expect(pl('dash.day', { n: 1 })).toBe('1 dzień');
    expect(pl('dash.days', { n: 2 })).toBe('2 dni');
    expect(pl('matura.dayLeft', { n: 1 })).toBe('za 1 dzień');
    expect(pl('matura.daysLeft', { n: 21 })).toBe('za 21 dni');
  });

  it('one missing word is "słowa", any other number "słów"', () => {
    const hint = (words: number) => {
      const h = wordHint('P', words);
      return pl(h.key, { n: h.missing ?? 0 });
    };
    expect(hint(99)).toBe('Do limitu brakuje 1 słowa.');
    expect(hint(98)).toBe('Do limitu brakuje 2 słów.');
    expect(hint(88)).toBe('Do limitu brakuje 12 słów.');
  });
});
