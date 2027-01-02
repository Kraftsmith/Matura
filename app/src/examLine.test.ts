import { describe, expect, it } from 'vitest';
import { examLine } from './examLine';
import { dictionaries, format, type I18nKey, type UiLang } from './i18n';

const tr = (lang: UiLang) => (key: I18nKey, vars?: Record<string, string | number>) => format(dictionaries[lang][key], vars);
const pl = tr('pl');
const en = tr('en');
const at = (iso: string) => new Date(iso).getTime();
const now = at('2027-01-01T12:00:00Z');

describe('the line under the dashboard title', () => {
  it('names level, goal and days to the date in the profile, in this order', () => {
    expect(examLine({ level: 'rozszerzona', goal: '80%', examDate: '2027-05-12' }, pl, now)).toBe('poziom rozszerzony · cel 80% · do matury 131 dni');
    expect(examLine({ level: 'rozszerzona', goal: '80%', examDate: '2027-05-12' }, en, now)).toBe('extended level · goal 80% · 131 days to the exam');
  });

  it('without a date counts to the written basic exam and names its year', () => {
    expect(examLine({}, pl, now)).toBe('do matury 2027: 125 dni');
    expect(examLine({ level: 'podstawowa' }, en, now)).toBe('basic level · 125 days to the 2027 exam');
  });

  it('counts to another year when the profile says so', () => {
    expect(examLine({ examDate: '2028-05-05' }, pl, now)).toBe('do matury 490 dni');
  });

  it('puts "cel" only before a number', () => {
    expect(examLine({ goal: ' zdać maturę ', examDate: '2027-05-12' }, pl, now)).toBe('zdać maturę · do matury 131 dni');
    expect(examLine({ goal: '   ', examDate: '2027-05-12' }, pl, now)).toBe('do matury 131 dni');
  });

  it('says one day, and nothing from the exam day on', () => {
    expect(examLine({ examDate: '2027-01-02' }, pl, now)).toBe('do matury 1 dzień');
    expect(examLine({ examDate: '2027-01-01' }, pl, now)).toBe('');
    expect(examLine({ level: 'podstawowa', examDate: '2026-05-06' }, pl, now)).toBe('poziom podstawowy');
    expect(examLine({}, pl, at('2027-05-07T10:00:00Z'))).toBe('');
  });

  it('changes the day at midnight in Warsaw', () => {
    expect(examLine({ examDate: '2027-01-03' }, pl, at('2027-01-01T22:59:00Z'))).toBe('do matury 2 dni');
    expect(examLine({ examDate: '2027-01-03' }, pl, at('2027-01-01T23:01:00Z'))).toBe('do matury 1 dzień');
  });
});
