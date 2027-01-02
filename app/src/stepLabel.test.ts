import { describe, expect, it } from 'vitest';
import type { TFunction } from './components/schedule/scheduleFormat';
import { dictionaries, format, type UiLang } from './i18n';
import { offeredSteps } from './nextStep';
import { stepLabel } from './stepLabel';

const tr = (lang: UiLang): TFunction => (key, vars) => format(dictionaries[lang][key], vars);
const steps = offeredSteps('rozszerzona', () => true);
const nameOf = (target: string, lang: UiLang = 'pl') => stepLabel(tr(lang), steps.find((s) => s.target === target)!);

describe('the name of a task in "Co dalej"', () => {
  it('exists for every task of the course in both languages', () => {
    for (const lang of ['pl', 'en'] as const)
      for (const step of steps) {
        const label = stepLabel(tr(lang), step);
        expect(label?.name, step.target).toMatch(/^\S.*: \S/);
        expect(label?.name, step.target).not.toMatch(/undefined|\{|^(.+): \1(:|$)/);
        // The module, and the lesson where learners see lessons.
        expect(label?.place.includes(' · '), step.target).toBe(!!step.unit);
      }
  });

  it('calls a speaking task by its kind, not by its picture', () => {
    expect(nameOf('czlowiek/opis-foto/czl-foto-2')).toEqual({ place: 'Człowiek · Wygląd i pierwsze wrażenie', name: 'Mówienie: Opis ilustracji' });
    expect(nameOf('czlowiek/opis-foto/czl-foto-2', 'en')?.name).toBe('Speaking: Picture description');
    expect(nameOf('praca/opis-foto')).toEqual({ place: 'Praca', name: 'Mówienie: Opis ilustracji' });
  });

  it('calls the others by their section and title', () => {
    expect(nameOf('czlowiek/srodki/czl-sj-3')?.name).toBe('Środki językowe: Reakcje i opinie o ludziach');
    // In a lesson the text stands in the reading section, elsewhere in the vocabulary tab.
    expect(nameOf('czlowiek/slownictwo/czl-txt-1')?.name).toBe('Czytanie: First impressions');
    expect(nameOf('praca/slownictwo/praca-txt-1')?.name).toBe('Słownictwo: The interview');
    expect(nameOf('praca/pisanie/praca-r')?.name).toBe('Wypowiedź pisemna: poziom rozszerzony');
    expect(nameOf('praca/sluchanie/praca-sl-1')?.name).toBe('Słuchanie: Praca w hotelu nad morzem');
    expect(nameOf('czlowiek/gramatyka/test/cw-gram-3-p-wybor')?.name).toBe('Gramatyka: Kolejność przymiotników');
    expect(nameOf('czlowiek/gramatyka/test/cw-gram-3-r-wybor')?.name).toBe('Gramatyka: Kolejność przymiotników (rozszerzony)');
  });
});
