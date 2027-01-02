import { describe, expect, it } from 'vitest';
import { handbookCatalogue } from './data/handbookCatalogue';
import { allModules } from './data/modulesData';
import { entriesOf, entryBySlug, exerciseKind, exercisesOf, filterHandbook, handbook, handbookEntries, searchHandbook, validateHandbook } from './grammarHandbook';
import { dictionaries } from './i18n';

describe('the grammar handbook', () => {
  it('lists every rule of every module once', () => {
    expect(validateHandbook()).toEqual([]);
    expect(handbookEntries).toHaveLength(allModules.reduce((n, m) => n + m.grammarRules.length, 0));
  });

  it('stands in the groups, names and levels of the spec', () => {
    const shown = handbook.map((column) => column.map((g) => [g.title, ...g.parts.map((p) => [p.title ?? '', ...p.entries.map((e) => `${e.title} | ${e.level}`)])]));
    expect(shown).toEqual([
      [
        ['Czasy', ['Present', 'Present Continuous | P/R', 'Present Perfect | P/R'], ['Past', 'Past Perfect | P/R'], ['Future', 'Future Perfect i Future Continuous | R']],
        [
          'Czasowniki',
          ['Formy i konstrukcje', 'Gerund czy bezokolicznik: enjoy doing, decide to do | P/R'],
          ['Modalne i used to', 'Must, have to, mustn’t, don’t have to | P', 'Modals in the Past | R', 'Used to, would, be / get used to | P/R'],
        ],
        [
          'Zdania warunkowe i życzenia',
          ['Zdania warunkowe', 'First Conditional | P', 'Mixed Conditionals | R'],
          ['Życzenia i preferencje', 'Wish i if only | P/R', 'It is (high) time + Past Simple | R'],
        ],
        [
          'Budowa zdania',
          [
            'Zdania i szyk',
            'There is / there are | P/R',
            'Relative Clauses | P/R',
            'Cleft sentences | R',
            'Inwersja: No sooner, Hardly | R',
            'Inwersja: Not only, Seldom, Under no circumstances | R',
          ],
        ],
      ],
      [
        ['Strona bierna i mowa zależna', ['Strona bierna', 'Konstrukcje bezosobowe w Passive Voice | R'], ['Mowa zależna', 'Reporting Verbs | P/R']],
        ['Przymiotniki', ['', 'The more… the more… | R', 'Kolejność przymiotników | P/R']],
        ['Zaimki i ilość', ['', 'Much, many, a few, a little | P']],
      ],
    ]);
  });

  it('stops the build on a rule that is missing, doubled or gone', () => {
    const [first] = handbookCatalogue[0];
    const catalogue = [[{ ...first, parts: [{ rules: [first.parts[0].rules[0], first.parts[0].rules[0], { ...first.parts[0].rules[1], ref: 'czlowiek/gram-99' }] }] }]];
    const modules = allModules.filter((m) => m.id === 'czlowiek');
    expect(validateHandbook(catalogue, modules)).toEqual([
      'czlowiek/gram-2 is not in the list',
      'czlowiek/gram-3 is not in the list',
      'czlowiek/gram-4 is not in the list',
      'czlowiek/gram-99 does not exist',
      'czlowiek/gram-1 stands twice',
    ]);
  });

  it('stops the build on an address that is doubled or cannot stand in a link', () => {
    const rules = handbookCatalogue[0][0].parts[0].rules;
    const catalogue = (slugs: string[]) => [[{ title: 'x', parts: [{ rules: rules.map((r, i) => ({ ...r, slug: slugs[i] })) }] }]];
    expect(validateHandbook(catalogue(['a-1', 'a-1']), [])).toContain('the address "a-1" stands twice');
    expect(validateHandbook(catalogue(['a/b', 'Życie']), [])).toEqual(expect.arrayContaining(['"a/b" is not an address', '"Życie" is not an address']));
  });

  it('keeps the addresses people may have saved, whatever module a rule is in', () => {
    expect(handbookEntries.map((e) => e.slug)).toEqual([
      'present-continuous', 'present-perfect', 'past-perfect', 'future-perfect-continuous', 'gerund-infinitive', 'must-have-to', 'modals-in-the-past', 'used-to',
      'first-conditional', 'mixed-conditionals', 'wish-if-only', 'its-high-time', 'there-is-there-are', 'relative-clauses', 'cleft-sentences',
      'inversion-no-sooner-hardly', 'inversion-not-only-seldom', 'impersonal-passive', 'reporting-verbs', 'the-more-the-more', 'adjective-order', 'much-many-few-little',
    ]);
  });

  it('lists the exercises on a rule, also those inside a text with gaps, each with what one does in it', () => {
    const list = (slug: string) => exercisesOf(entryBySlug(slug)!).map((e) => [e.level, dictionaries.pl[exerciseKind(e)], e.questions.length]);
    expect(list('present-continuous')).toEqual([['P', 'Wybór wielokrotny', 5], ['P', 'Wybór wielokrotny', 5], ['P', 'Wybór wielokrotny', 5], ['R', 'Wybór wielokrotny', 5]]);
    expect(list('gerund-infinitive')).toEqual([['P', 'Wybór wielokrotny', 5], ['P', 'wpisywanie odpowiedzi', 5]]);
    expect(list('used-to')[0]).toEqual(['P', 'wybór odpowiedzi', 5]);
    expect(list('past-perfect')[3]).toEqual(['P', 'Luka otwarta w tekście', 3]);
    expect(handbookEntries.filter((e) => exercisesOf(e).some((x) => x.passage)).map((e) => e.slug)).toEqual([
      'past-perfect', 'future-perfect-continuous', 'inversion-no-sooner-hardly', 'inversion-not-only-seldom', 'reporting-verbs', 'the-more-the-more', 'much-many-few-little',
    ]);
  });

  it('leaves out no question on a rule', () => {
    for (const e of handbookEntries) {
      const listed = exercisesOf(e).flatMap((x) => x.questions);
      expect(e.tasks.filter((q) => !listed.includes(q))).toEqual([]);
      expect(new Set(listed).size).toBe(listed.length);
    }
  });

  it('has an exercise for every rule', () => {
    expect(handbookEntries.filter((e) => e.tasks.length === 0).map((e) => `${e.module.id}/${e.rule.id}`)).toEqual([]);
  });

  it('links tasks only to rules of their own module', () => {
    const dangling = allModules.flatMap((m) =>
      m.testQuestions.filter((q) => q.grammarRef?.ruleId && !m.grammarRules.some((r) => r.id === q.grammarRef?.ruleId)).map((q) => `${m.id}/${q.id}`),
    );
    expect(dangling).toEqual([]);
  });

  it('finds a rule by its titles, structure, other names or Polish typed without its letters, not by its module', () => {
    const ids = (query: string) => searchHandbook(query).map((e) => e.rule.id);
    expect(ids('')).toHaveLength(handbookEntries.length);
    expect(ids('  ')).toHaveLength(handbookEntries.length);
    expect(ids('used to')).toEqual(['gram-2']);
    expect(ids('inversion')).toEqual(['pod-g1', 'pan-g1']);
    expect(ids('mowa zalezna')).toEqual(['praca-g1']);
    expect(ids('OSASCOMP')).toEqual(['gram-3']);
    for (const q of ['gerund', 'Gerundium', 'forma -ing']) expect(ids(q)).toEqual(['edu-g4']);
    expect(ids('przyimki miejsca')).toEqual(['dom-g3']);
    expect(ids('the more the more')).toEqual(['sp-g1']);
    expect(ids('will have')).toContain('nt-g1');
    // Each of these stands in one place only: the list's name, the rule's title, its structure, its summary, an example.
    expect(ids('enjoy doing')).toEqual(['edu-g4']);
    expect(ids('uprzedniość czasowa')).toEqual(['zp-g1']);
    expect(ids('it is said that + clause')).toEqual(['kul-g1']);
    expect(ids('dyskursie formalnym')).toEqual(['kul-g1']);
    expect(ids('solar power')).toEqual(['prz-g1']);
    expect(ids('INWERSJA')).toEqual(['prz-g1', 'pod-g1', 'pan-g1']);
    expect(ids('edukacja')).toEqual([]);
    expect(ids('xyzzy')).toEqual([]);
  });

  it('narrows to a level, with a rule of both on each, and to a query at once', () => {
    const levels = (level: 'P' | 'R') => entriesOf(filterHandbook('', level)).map((e) => e.level);
    expect(levels('P')).toHaveLength(13);
    expect(levels('P')).not.toContain('R');
    expect(levels('R')).toHaveLength(19);
    expect(levels('R')).not.toContain('P');
    expect(entriesOf(filterHandbook('conditional', 'P')).map((e) => e.title)).toEqual(['First Conditional']);
  });

  it('drops the groups and parts without a hit and keeps the columns', () => {
    const names = (query: string) => filterHandbook(query).map((c) => c.map((g) => [g.title, ...g.parts.map((p) => p.title)]));
    expect(names('uprzedniość')).toEqual([[['Czasy', 'Past']], []]);
    expect(names('reporting verbs')).toEqual([[], [['Strona bierna i mowa zależna', 'Mowa zależna']]]);
    expect(filterHandbook('osascomp').map((c) => c.map((g) => g.title))).toEqual([[], ['Przymiotniki']]);
    expect(filterHandbook('xyzzy')).toEqual([[], []]);
  });
});
