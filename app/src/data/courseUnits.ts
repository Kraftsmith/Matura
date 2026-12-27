/**
 * The three lessons of a module (Spec - Lekcje w tematach §4, §6). In the code a lesson is a "unit": `lesson` is taken
 * by the calendar. A unit points at the module's tasks by their homework addresses and copies nothing, so results,
 * homework and links keep working. validateUnits (unitsCheck.ts) stops the build when a task is missing or doubled.
 */
export type UnitSection = 'speaking' | 'grammar' | 'vocabulary' | 'use-of-english' | 'reading' | 'listening' | 'writing';

/** The sections of every lesson, in the order of the tabs. */
export const UNIT_SECTIONS: UnitSection[] = ['speaking', 'grammar', 'vocabulary', 'use-of-english', 'reading', 'listening', 'writing'];

export interface CourseUnit {
  /** '<module prefix>-l<n>'. */
  id: string;
  titlePl: string;
  /** What the learner can do after the lesson, one sentence in Polish. */
  goalPl: string;
  /** The picture of the lesson's card, from the texts of the lesson. */
  image: { src: string; altPl: string };
  /**
   * Addresses of the tasks (`parseTarget`), in the order of the page. A question of the module test stands in
   * `grammar` when it checks a rule of the lesson, else in `use-of-english`. `vocabulary` stays empty: its words are
   * `cards` and the glossaries of the lesson's texts.
   */
  sections: Record<UnitSection, string[]>;
  /** Hand-written flashcards of the lesson; cards built from the glossaries follow their text. */
  cards: string[];
}

const test = (moduleId: string, ...ids: string[]) => ids.map((id) => `${moduleId}/gramatyka/test/${id}`);
const numbered = (prefix: string, ...ns: number[]) => ns.map((n) => `${prefix}-${n}`);

export const unitsByModule: Record<string, CourseUnit[]> = {
  czlowiek: [
    {
      id: 'czl-l1',
      titlePl: 'Wygląd i pierwsze wrażenie',
      goalPl: 'Opiszesz wygląd, ubiór i rzeczy osobiste i wyjaśnisz, dlaczego pierwsze wrażenie bywa mylne.',
      image: { src: '/images/vocab/czlowiek-1-appearance.webp', altPl: 'Dwoje przyjaciół spotyka się na dworcu' },
      sections: {
        speaking: ['czlowiek/opis-foto/czl-foto-2', 'czlowiek/rola'],
        grammar: ['czlowiek/gramatyka/gram-3', ...test('czlowiek', 'czl-adj-1', 'czl-adj-2', 'czl-adj-3', 'czl-adj-4', 'test-8', 'czl-adj-5', 'czl-adj-6')],
        vocabulary: [],
        'use-of-english': ['czlowiek/srodki/czl-sj-3', 'czlowiek/srodki/czl-sj-1', ...test('czlowiek', 'test-19', 'test-20', 'test-21', 'test-12', 'czl-l1-1', 'czl-l1-2', 'czl-r4', 'czl-r5', 'czl-r6')],
        reading: ['czlowiek/slownictwo/czl-txt-1', 'czlowiek/czytanie/czl-czyt-4', 'czlowiek/slownictwo/czl-txt-6'],
        listening: ['czlowiek/sluchanie/czl-sl-1'],
        writing: ['czlowiek/pisanie/czlowiek-p'],
      },
      cards: numbered('czl', 26, 27, 28, 29, 30, 6, 9, 11, 13, 14, 16, 17, 18),
    },
    {
      id: 'czl-l2',
      titlePl: 'Etapy życia i emocje',
      goalPl: 'Opowiesz o etapach życia, porównasz „kiedyś” i „teraz” i nazwiesz emocje.',
      image: { src: '/images/vocab/czlowiek-4-stages.webp', altPl: 'Kolejne etapy życia w jednej rodzinie' },
      sections: {
        speaking: ['czlowiek/opis-foto'],
        grammar: ['czlowiek/gramatyka/gram-2', ...test('czlowiek', 'test-4', 'czl-used-2', 'czl-used-3', 'test-18', 'czl-used-1', 'test-5', 'czl-r2')],
        vocabulary: [],
        'use-of-english': ['czlowiek/srodki/czl-sj-2', ...test('czlowiek', 'test-22', 'test-23', 'test-24', 'test-17', 'czl-l2-1', 'czl-l2-2', 'test-14', 'czl-r9', 'czl-r10', 'test-15', 'czl-r7', 'czl-r8')],
        reading: ['czlowiek/slownictwo/czl-txt-4', 'czlowiek/czytanie/czl-czyt-2', 'czlowiek/slownictwo/czl-txt-3'],
        listening: ['czlowiek/sluchanie/czl-sl-2'],
        writing: ['czlowiek/pisanie/czlowiek-p-2'],
      },
      cards: numbered('czl', 31, 32, 33, 34, 7, 8, 15, 20, 21, 24, 25),
    },
    {
      id: 'czl-l3',
      titlePl: 'Charakter i wartości',
      goalPl: 'Opiszesz charakter, umiejętności i zainteresowania i powiesz, kogo podziwiasz.',
      image: { src: '/images/vocab/czlowiek-5-role-models.webp', altPl: 'Dziewczyna buduje robota przy warsztacie' },
      sections: {
        speaking: ['czlowiek/opis-foto/czl-foto-3', 'czlowiek/material'],
        grammar: [
          'czlowiek/gramatyka/gram-1',
          ...test('czlowiek', 'czl-pc-1', 'czl-pc-2', 'czl-pc-3', 'czl-pc-4', 'czl-pc-5', 'czl-pc-6', 'czl-pc-7', 'czl-pc-8', 'test-6', 'czl-pc-9', 'czl-pc-10', 'czl-pc-11', 'czl-pc-12', 'czl-pc-13'),
          'czlowiek/gramatyka/gram-4',
          ...test('czlowiek', 'czl-cleft-1', 'czl-cleft-2', 'czl-cleft-3', 'test-11', 'czl-r3'),
        ],
        vocabulary: [],
        'use-of-english': ['czlowiek/srodki/czl-sj-4', ...test('czlowiek', 'test-16', 'czl-l3-3', 'czl-l3-4', 'test-13', 'czl-l3-1', 'czl-l3-2', 'test-1', 'czl-r11', 'czl-r12', 'test-2', 'test-3', 'test-9', 'test-7', 'czl-r1')],
        reading: ['czlowiek/slownictwo/czl-txt-5', 'czlowiek/czytanie/czl-czyt-1', 'czlowiek/slownictwo/czl-txt-2', 'czlowiek/czytanie/czl-czyt-3'],
        listening: ['czlowiek/sluchanie/czl-sl-3', 'czlowiek/sluchanie/czl-sl-4'],
        writing: ['czlowiek/pisanie/czlowiek-p-3', 'czlowiek/pisanie/czlowiek-r'],
      },
      cards: numbered('czl', 35, 36, 37, 38, 39, 1, 2, 3, 4, 5, 10, 12, 19, 22, 23),
    },
  ],
};

/**
 * Learners see the lessons once stage 2 of the spec fills the empty sections (§8). Until then only the teacher and the
 * local dev server do; a learner's module looks as before.
 */
export const UNITS_LIVE: boolean = false;

/** Modules whose lessons have all their content: from then on a section without a basic-level task stops the build. */
export const unitsComplete: string[] = ['czlowiek'];
