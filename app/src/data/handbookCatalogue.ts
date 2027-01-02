import type { GrammarRule } from '../types';

/** One row of the handbook. */
export interface CatalogueRule {
  /** Where the rule lives: '<module>/<rule>'. */
  ref: string;
  /** The last part of its address, #repetytorium/<slug>. It names no module, and links to it are kept by people: never change one. */
  slug: string;
  /** Its name in the list: shorter than the title of the rule itself. */
  title: string;
  /**
   * The level of the whole rule by the list of the exam (Informator CKE 2024/2025, s. 35–44). The rule's own `level` says
   * what its text and exercises cover so far, and may be narrower.
   */
  level: GrammarRule['level'];
  /** Other names and words a learner may look for. */
  also: string;
}

export interface CatalogueGroup {
  title: string;
  /** A group without subheadings has one part without a title. */
  parts: { title?: string; rules: CatalogueRule[] }[];
}

/**
 * The list of the grammar handbook: groups, names and levels of Spec "Справочник по грамматике", GB-8.0–8.2 and GB-32.
 * Two columns of a desktop page, in the order a phone shows them one under the other. Only rules the app has stand
 * here; a new one gets its row together with its text, or the build stops (validateHandbook).
 */
export const handbookCatalogue: CatalogueGroup[][] = [
  [
    {
      title: 'Czasy',
      parts: [
        {
          title: 'Present',
          rules: [
            { ref: 'czlowiek/gram-1', slug: 'present-continuous', title: 'Present Continuous', level: 'P/R', also: 'am is are -ing teraz' },
            { ref: 'miejsce-zamieszkania/dom-g2', slug: 'present-perfect', title: 'Present Perfect', level: 'P/R', also: 'have has since for just yet' },
          ],
        },
        { title: 'Past', rules: [{ ref: 'zycie-prywatne/zp-g1', slug: 'past-perfect', title: 'Past Perfect', level: 'P/R', also: 'past perfect continuous had been -ing uprzedniość zaprzeszły' }] },
        { title: 'Future', rules: [{ ref: 'nauka-technika/nt-g1', slug: 'future-perfect-continuous', title: 'Future Perfect i Future Continuous', level: 'R', also: 'will have will be przyszły' }] },
      ],
    },
    {
      title: 'Czasowniki',
      parts: [
        {
          title: 'Formy i konstrukcje',
          rules: [
            {
              ref: 'edukacja/edu-g4',
              slug: 'gerund-infinitive',
              title: 'Gerund czy bezokolicznik: enjoy doing, decide to do',
              level: 'P/R',
              also: 'gerundium gerundy infinitive forma -ing rzeczownik odczasownikowy',
            },
          ],
        },
        {
          title: 'Modalne i used to',
          rules: [
            { ref: 'edukacja/edu-g2', slug: 'must-have-to', title: 'Must, have to, mustn’t, don’t have to', level: 'P', also: 'modal modalne musieć obowiązek zakaz' },
            { ref: 'edukacja/edu-g1', slug: 'modals-in-the-past', title: 'Modals in the Past', level: 'R', also: 'must have should have could have przeszłość' },
            { ref: 'czlowiek/gram-2', slug: 'used-to', title: 'Used to, would, be / get used to', level: 'P/R', also: 'przeszłe nawyki zwyczaj' },
          ],
        },
      ],
    },
    {
      title: 'Zdania warunkowe i życzenia',
      parts: [
        {
          title: 'Zdania warunkowe',
          rules: [
            { ref: 'edukacja/edu-g3', slug: 'first-conditional', title: 'First Conditional', level: 'P', also: 'if will okres warunkowy typ 1' },
            { ref: 'przyroda/prz-g1', slug: 'mixed-conditionals', title: 'Mixed Conditionals', level: 'R', also: 'if would mieszane okresy warunkowe' },
          ],
        },
        {
          title: 'Życzenia i preferencje',
          rules: [
            { ref: 'zakupy/zak-g1', slug: 'wish-if-only', title: 'Wish i if only', level: 'P/R', also: 'życzenia żal' },
            { ref: 'zdrowie/zd-g1', slug: 'its-high-time', title: 'It is (high) time + Past Simple', level: 'R', also: 'it’s time it’s high time najwyższy czas' },
          ],
        },
      ],
    },
    {
      title: 'Budowa zdania',
      parts: [
        {
          title: 'Zdania i szyk',
          rules: [
            { ref: 'miejsce-zamieszkania/dom-g3', slug: 'there-is-there-are', title: 'There is / there are', level: 'P/R', also: 'jest są znajduje się prepositions przyimek przyimki miejsca in on at under next to between behind' },
            { ref: 'miejsce-zamieszkania/dom-g1', slug: 'relative-clauses', title: 'Relative Clauses', level: 'P/R', also: 'who which that where zdania przydawkowe względne' },
            { ref: 'czlowiek/gram-4', slug: 'cleft-sentences', title: 'Cleft sentences', level: 'R', also: 'it was who what zdania rozszczepione' },
            { ref: 'podroze/pod-g1', slug: 'inversion-no-sooner-hardly', title: 'Inwersja: No sooner, Hardly', level: 'R', also: 'inversion than when' },
            { ref: 'panstwo-spoleczenstwo/pan-g1', slug: 'inversion-not-only-seldom', title: 'Inwersja: Not only, Seldom, Under no circumstances', level: 'R', also: 'inversion but also' },
          ],
        },
      ],
    },
  ],
  [
    {
      title: 'Strona bierna i mowa zależna',
      parts: [
        { title: 'Strona bierna', rules: [{ ref: 'kultura/kul-g1', slug: 'impersonal-passive', title: 'Konstrukcje bezosobowe w Passive Voice', level: 'R', also: 'it is said strona bierna' }] },
        { title: 'Mowa zależna', rules: [{ ref: 'praca/praca-g1', slug: 'reporting-verbs', title: 'Reporting Verbs', level: 'P/R', also: 'reported speech said told mowa zależna czasowniki wprowadzające' }] },
      ],
    },
    {
      title: 'Przymiotniki',
      parts: [
        {
          rules: [
            { ref: 'sport/sp-g1', slug: 'the-more-the-more', title: 'The more… the more…', level: 'R', also: 'the more the more the sooner the better im tym stopniowanie' },
            { ref: 'czlowiek/gram-3', slug: 'adjective-order', title: 'Kolejność przymiotników', level: 'P/R', also: 'osascomp opinia rozmiar kolor' },
          ],
        },
      ],
    },
    { title: 'Zaimki i ilość', parts: [{ rules: [{ ref: 'zywienie/zyw-g1', slug: 'much-many-few-little', title: 'Much, many, a few, a little', level: 'P', also: 'quantifiers dużo mało' }] }] },
  ],
];
