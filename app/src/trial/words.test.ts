import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanAnswers, scoreTrial, TRIAL_ITEMS } from '../../api/_lib/trial/score';
import { trial } from '../../api/_lib/trial/content';
import { dictionaries } from '../i18n';
import { takeLink } from './link';
import { emailProblem, isNewTrial, lineKey, NEW_TRIAL, numberList, offerKeys, ownResult, ownResultLink, resultLink } from './words';

/** The result with these questions left out. */
const without = (...blank: number[]) =>
  scoreTrial(cleanAnswers(Object.fromEntries(TRIAL_ITEMS.map(({ item: { id } }, i) => [id, blank.includes(i + 1) ? '' : trial.keys[id].answer]))));
const line = (...blank: number[]) => dictionaries.pl[lineKey(without(...blank))];

describe('the line under the percent', () => {
  it('names the weakest part, in the words of the band', () => {
    expect(line(1, 2)).toBe('Najwięcej punktów uciekło Ci w słuchaniu. To da się wyćwiczyć.');
    expect(line(6, 7, 11)).toBe('Najwięcej punktów uciekło Ci w czytaniu. To da się wyćwiczyć.');
    expect(line(9, 11, 15)).toBe('Najwięcej punktów uciekło Ci w gramatyce. To da się szybko poprawić.');
    expect(line(1, 2, 3, 4, 6)).toBe('Kilka dobrych odpowiedzi więcej i masz zapas. Zacznij od słuchania.');
    expect(line(11, 12, 13, 14, 6)).toBe('Kilka dobrych odpowiedzi więcej i masz zapas. Zacznij od środków językowych.');
  });
  it('names none when parts are equally weak', () => {
    expect(line(1, 6, 11)).toBe('Błędy rozłożyły się równo. Zacznij od pierwszego działu poniżej.');
    expect(line(1, 6)).toBe('Zacznij od pierwszego działu poniżej.');
    expect(line(1, 2, 6, 7, 11, 12)).toBe('Kilka dobrych odpowiedzi więcej i masz zapas. Zacznij od pierwszego działu poniżej.');
  });
  it('points a low result at one section, a perfect one at the rest of the exam', () => {
    expect(line(1, 2, 3, 4, 5, 6, 7, 8, 9)).toBe('Zacznij od jednego działu. Pierwszy masz za darmo.');
    expect(line()).toBe('Wszystkie odpowiedzi poprawne. Teraz sprawdź pisanie i część ustną.');
  });
  it('never points at a section below when there is none', () => {
    for (let a = 1; a <= 15; a++) for (let b = a; b <= 15; b++) {
      const r = without(a, b);
      if (/poniżej/.test(dictionaries.pl[lineKey(r)])) expect([a, b, r.advice.length > 0]).toEqual([a, b, true]);
    }
  });
  it('promises a free first section only when the first is free', () => {
    const r = without(...TRIAL_ITEMS.map((_, i) => i + 1));
    expect(r.advice[0].free).toBe(true);
  });
});

describe('the offer', () => {
  it('fits the band and the weakest part', () => {
    const title = (...b: number[]) => dictionaries.pl[offerKeys(without(...b)).title];
    expect([title(1), title(6), title(11), title(1, 6), title()]).toEqual(['Popraw słuchanie przed maturą', 'Popraw czytanie przed maturą', 'Popraw gramatykę przed maturą', 'Przejdź próg z zapasem', 'Przejdź próg z zapasem']);
    expect(title(1, 2, 3, 4, 6)).toBe('Przejdź próg z zapasem');
    expect(title(1, 2, 3, 4, 5, 6, 7, 8, 9)).toBe('Ucz się po kolei, od podstaw');
    expect(offerKeys(without(1, 6)).help).toBeUndefined();
  });
});

it('lists the numbers of questions', () => {
  expect([[4], [14, 15], [7, 9, 11]].map((l) => numberList(l, 'i'))).toEqual(['4', '14 i 15', '7, 9 i 11']);
});

describe('an address', () => {
  it('is checked before it is sent', () => {
    expect(dictionaries.pl[emailProblem('ola.example.com')!]).toBe('W adresie brakuje znaku @.');
    expect([' ', 'ola@', 'ola@x', 'o la@x.pl', ' ola@x.pl '].map(emailProblem)).toEqual(['trial.email.empty', 'trial.email.bad', 'trial.email.bad', 'trial.email.bad', undefined]);
  });
});

describe('the link from the mail', () => {
  it('is told from the exam itself', () => {
    expect(resultLink('#probna-matura')).toBeUndefined();
    expect(resultLink('#probna-matura/wynik')).toEqual({ token: undefined });
    expect(resultLink('#probna-matura/wynik/abc')).toEqual({ token: 'abc' });
  });
});

describe('the token of the link', () => {
  afterEach(() => vi.unstubAllGlobals());
  it('leaves the address and stays in the tab', () => {
    const kept = new Map<string, string>();
    const replaceState = vi.fn();
    vi.stubGlobal('window', { sessionStorage: { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => kept.set(k, v) }, history: { state: null, replaceState } });
    expect(takeLink()).toBeUndefined();
    expect(takeLink('abc')).toBe('abc');
    expect(replaceState).toHaveBeenCalledWith(null, '', '#probna-matura/wynik');
    expect(takeLink()).toBe('abc');
  });
  it('works where nothing can be stored', () => {
    vi.stubGlobal('window', { get sessionStorage(): never { throw new Error('blocked'); } });
    expect(takeLink('abc')).toBe('abc');
    expect(takeLink()).toBeUndefined();
  });
});

describe('the address of a result of the account', () => {
  it('is read back, and is not the link of the mail', () => {
    const id = '11111111-1111-4111-8111-111111111111';
    expect(ownResult(ownResultLink(id))).toBe(id);
    expect(resultLink(ownResultLink(id))).toBeUndefined();
    expect(ownResult('#probna-matura/wynik/abc')).toBeUndefined();
    expect([isNewTrial(NEW_TRIAL), isNewTrial('#probna-matura'), isNewTrial(ownResultLink(id))]).toEqual([true, false, false]);
    expect([ownResult(NEW_TRIAL), resultLink(NEW_TRIAL)]).toEqual([undefined, undefined]);
  });
});
