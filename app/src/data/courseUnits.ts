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
const span = (stem: string, from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => `${stem}${from + i}`);
const range = (prefix: string, from: number, to: number) => span(`${prefix}-`, from, to);

export const unitsByModule: Record<string, CourseUnit[]> = {
  czlowiek: [
    {
      id: 'czl-l1',
      titlePl: 'Wygląd i pierwsze wrażenie',
      goalPl: 'Opiszesz wygląd, ubiór i rzeczy osobiste i wyjaśnisz, dlaczego pierwsze wrażenie bywa mylne.',
      image: { src: '/images/vocab/czlowiek-1-appearance.webp', altPl: 'Dwoje przyjaciół spotyka się na dworcu' },
      sections: {
        speaking: ['czlowiek/opis-foto/czl-foto-2', 'czlowiek/rola'],
        grammar: ['czlowiek/gramatyka/gram-3', ...test('czlowiek', 'czl-adj-1', 'czl-adj-2', 'czl-adj-3', 'czl-adj-4', 'czl-adj-7', 'test-8', 'czl-adj-5', 'czl-adj-6', 'czl-adj-8', 'czl-adj-9')],
        vocabulary: [],
        'use-of-english': ['czlowiek/srodki/czl-sj-3', 'czlowiek/srodki/czl-sj-1', ...test('czlowiek', 'test-19', 'test-20', 'test-21', 'czl-bank-1', 'czl-bank-2', 'test-12', 'czl-l1-1', 'czl-l1-2', 'czl-l1-3', 'czl-l1-4', 'czl-r4', 'czl-r5', 'czl-r6', 'czl-r13', 'czl-r14')],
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
        grammar: ['czlowiek/gramatyka/gram-2', ...test('czlowiek', 'test-4', 'czl-used-2', 'czl-used-3', 'czl-used-7', 'czl-used-8', 'test-18', 'czl-used-1', 'czl-used-4', 'czl-used-5', 'czl-used-6', 'test-5', 'czl-r2', 'czl-used-9', 'czl-used-10', 'czl-used-11')],
        vocabulary: [],
        'use-of-english': ['czlowiek/srodki/czl-sj-2', ...test('czlowiek', 'test-22', 'test-23', 'test-24', 'czl-cloze-1', 'czl-cloze-2', 'test-17', 'czl-l2-1', 'czl-l2-2', 'czl-l2-3', 'czl-l2-4', 'test-14', 'czl-r9', 'czl-r10', 'czl-r15', 'czl-r16', 'test-15', 'czl-r7', 'czl-r8', 'czl-r17', 'czl-r18')],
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
          ...test('czlowiek', 'czl-pc-1', 'czl-pc-2', 'czl-pc-3', 'czl-pc-4', 'czl-pc-14', 'czl-pc-5', 'czl-pc-6', 'czl-pc-7', 'czl-pc-8', 'czl-pc-15', 'test-6', 'czl-pc-9', 'czl-pc-10', 'czl-pc-16', 'czl-pc-17', 'czl-pc-11', 'czl-pc-12', 'czl-pc-13', 'czl-pc-18', 'czl-pc-19'),
          'czlowiek/gramatyka/gram-4',
          ...test('czlowiek', 'czl-cleft-1', 'czl-cleft-2', 'czl-cleft-4', 'czl-cleft-5', 'czl-cleft-6', 'czl-cleft-3', 'test-11', 'czl-r3', 'czl-cleft-7', 'czl-cleft-8'),
        ],
        vocabulary: [],
        'use-of-english': ['czlowiek/srodki/czl-sj-4', ...test('czlowiek', 'test-16', 'czl-l3-3', 'czl-l3-4', 'czl-l3-5', 'czl-l3-6', 'test-13', 'czl-l3-1', 'czl-l3-2', 'czl-l3-7', 'czl-l3-8', 'test-1', 'czl-r11', 'czl-r12', 'czl-r19', 'czl-r20', 'test-2', 'test-3', 'test-9', 'test-7', 'czl-r1')],
        reading: ['czlowiek/slownictwo/czl-txt-5', 'czlowiek/czytanie/czl-czyt-1', 'czlowiek/slownictwo/czl-txt-2', 'czlowiek/czytanie/czl-czyt-3'],
        listening: ['czlowiek/sluchanie/czl-sl-3', 'czlowiek/sluchanie/czl-sl-4'],
        writing: ['czlowiek/pisanie/czlowiek-p-3', 'czlowiek/pisanie/czlowiek-r'],
      },
      cards: numbered('czl', 35, 36, 37, 38, 39, 1, 2, 3, 4, 5, 10, 12, 19, 22, 23),
    },
  ],
  'miejsce-zamieszkania': [
    {
      id: 'dom-l1',
      titlePl: 'Dom i okolica',
      goalPl: 'Opiszesz dom i okolicę i porównasz życie w mieście i na wsi.',
      image: { src: '/images/vocab/miejsce-zamieszkania-2-street.webp', altPl: 'Ulica w małym mieście z domami różnych typów' },
      sections: {
        speaking: ['miejsce-zamieszkania/opis-foto/dom-foto-2'],
        grammar: ['miejsce-zamieszkania/gramatyka/dom-g1', ...test('miejsce-zamieszkania', 'dom-rel-1', 'dom-t3', 'dom-rel-7', 'dom-rel-8', 'dom-rel-9', 'dom-rel-2', 'dom-p10', 'dom-rel-10', 'dom-rel-11', 'dom-rel-12', 'dom-rel-3', 'dom-r9', 'dom-rel-4', 'dom-rel-5', 'dom-rel-6')],
        vocabulary: [],
        'use-of-english': ['miejsce-zamieszkania/srodki/dom-sj-3', ...test('miejsce-zamieszkania', 'dom-r1', 'dom-r2', 'dom-r3', 'dom-r4', 'dom-r14', 'dom-t1', 'dom-p7', ...span('dom-p', 14, 16), 'dom-r6', 'dom-r7', 'dom-r8', 'dom-r15', 'dom-r16', 'dom-r11')],
        reading: ['miejsce-zamieszkania/slownictwo/dom-txt-2', 'miejsce-zamieszkania/czytanie/dom-czyt-2'],
        listening: ['miejsce-zamieszkania/sluchanie/dom-sl-1'],
        writing: ['miejsce-zamieszkania/pisanie/miejsce-zamieszkania-p-2', 'miejsce-zamieszkania/pisanie/miejsce-zamieszkania-r'],
      },
      cards: ['dom-3', ...range('dom', 6, 22)],
    },
    {
      id: 'dom-l2',
      titlePl: 'Wynajem i przeprowadzka',
      goalPl: 'Znajdziesz mieszkanie do wynajęcia, zgłosisz usterkę i opowiesz o przeprowadzce.',
      image: { src: '/images/vocab/miejsce-zamieszkania-1-flat.webp', altPl: 'Młoda kobieta wnosi karton do mieszkania na poddaszu' },
      sections: {
        speaking: ['miejsce-zamieszkania/opis-foto/dom-foto-3', 'miejsce-zamieszkania/material'],
        grammar: ['miejsce-zamieszkania/gramatyka/dom-g2', ...test('miejsce-zamieszkania', 'dom-pp-1', 'dom-pp-2', 'dom-p8', 'dom-pp-3', ...range('dom-pp', 4, 19))],
        vocabulary: [],
        'use-of-english': ['miejsce-zamieszkania/srodki/dom-sj-2', 'miejsce-zamieszkania/srodki/dom-sj-4', ...test('miejsce-zamieszkania', 'dom-p1', ...span('dom-p', 17, 20), 'dom-l2-1', 'dom-p2', 'dom-p11', ...span('dom-p', 21, 23), 'dom-r10', 'dom-r12', 'dom-r17', 'dom-r18', 'dom-r13')],
        reading: ['miejsce-zamieszkania/slownictwo/dom-txt-1', 'miejsce-zamieszkania/czytanie/dom-czyt-1'],
        listening: ['miejsce-zamieszkania/sluchanie/dom-sl-3', 'miejsce-zamieszkania/sluchanie/dom-sl-2'],
        writing: ['miejsce-zamieszkania/pisanie/miejsce-zamieszkania-p'],
      },
      cards: ['dom-4', ...range('dom', 23, 40)],
    },
    {
      id: 'dom-l3',
      titlePl: 'Wnętrza i obowiązki domowe',
      goalPl: 'Opiszesz pokoje i ich wyposażenie i ustalisz podział obowiązków.',
      image: { src: '/images/vocab/miejsce-zamieszkania-3-chores.webp', altPl: 'Rodzina dzieli się obowiązkami w domu' },
      sections: {
        speaking: ['miejsce-zamieszkania/opis-foto', 'miejsce-zamieszkania/rola'],
        grammar: ['miejsce-zamieszkania/gramatyka/dom-g3', ...test('miejsce-zamieszkania', ...range('dom-there', 1, 10))],
        vocabulary: [],
        'use-of-english': ['miejsce-zamieszkania/srodki/dom-sj-1', ...test('miejsce-zamieszkania', 'dom-p4', 'dom-p5', 'dom-p6', 'dom-p12', 'dom-p13', 'dom-p3', 'dom-p9', ...span('dom-p', 24, 26), 'dom-t2', 'dom-r5', 'dom-r19', 'dom-r20', 'dom-r21')],
        reading: ['miejsce-zamieszkania/slownictwo/dom-txt-3', 'miejsce-zamieszkania/czytanie/dom-czyt-3'],
        listening: ['miejsce-zamieszkania/sluchanie/dom-sl-4'],
        writing: ['miejsce-zamieszkania/pisanie/miejsce-zamieszkania-p-3'],
      },
      cards: ['dom-1', 'dom-2', 'dom-5', ...range('dom', 41, 55)],
    },
  ],
  edukacja: [
    {
      id: 'edu-l1',
      titlePl: 'Życie szkoły',
      goalPl: 'Opowiesz o swojej szkole, jej zasadach i zajęciach pozalekcyjnych.',
      image: { src: '/images/vocab/edukacja-2-robotics.webp', altPl: 'Uczniowie budują robota w szkolnej pracowni' },
      sections: {
        speaking: ['edukacja/opis-foto/edu-foto-2', 'edukacja/material'],
        grammar: ['edukacja/gramatyka/edu-g2', ...test('edukacja', ...range('edu-mod', 1, 5), 'edu-p10', ...range('edu-mod', 6, 9))],
        vocabulary: [],
        'use-of-english': ['edukacja/srodki/edu-sj-1', ...test('edukacja', ...span('edu-p', 6, 8), 'edu-p14', 'edu-p15', 'edu-p5', 'edu-p9', 'edu-p16', 'edu-p17', 'edu-p13', 'edu-r6', 'edu-r8', 'edu-r17', 'edu-r11', 'edu-r18')],
        reading: ['edukacja/slownictwo/edu-txt-2', 'edukacja/czytanie/edu-czyt-1'],
        listening: ['edukacja/sluchanie/edu-sl-1'],
        writing: ['edukacja/pisanie/edukacja-p'],
      },
      cards: range('edu', 4, 21),
    },
    {
      id: 'edu-l2',
      titlePl: 'Egzaminy i oceny',
      goalPl: 'Opowiesz o przygotowaniach do egzaminu, ocenach, sukcesach i porażkach.',
      image: { src: '/images/vocab/edukacja-1-exams.webp', altPl: 'Uczniowie powtarzają materiał w bibliotece' },
      sections: {
        speaking: ['edukacja/opis-foto/edu-foto-3', 'edukacja/rola'],
        grammar: ['edukacja/gramatyka/edu-g3', ...test('edukacja', ...range('edu-if', 1, 5), 'edu-p12', ...range('edu-if', 6, 9)), 'edukacja/gramatyka/edu-g1', ...test('edukacja', 'edu-t1', 'edu-r15', 'edu-r7', 'edu-r14', 'edu-r9')],
        vocabulary: [],
        'use-of-english': ['edukacja/srodki/edu-sj-3', 'edukacja/srodki/edu-sj-4', ...test('edukacja', ...span('edu-p', 1, 3), 'edu-p18', 'edu-p19', 'edu-p4', 'edu-p21', 'edu-p23', 'edu-p20', 'edu-p22', 'edu-r5', ...span('edu-r', 19, 22))],
        reading: ['edukacja/slownictwo/edu-txt-1', 'edukacja/czytanie/edu-czyt-2'],
        listening: ['edukacja/sluchanie/edu-sl-3', 'edukacja/sluchanie/edu-sl-2'],
        writing: ['edukacja/pisanie/edukacja-p-2', 'edukacja/pisanie/edukacja-r'],
      },
      cards: [...range('edu', 1, 3), ...range('edu', 22, 36)],
    },
    {
      id: 'edu-l3',
      titlePl: 'Jak się uczyć',
      goalPl: 'Opowiesz, jak się uczysz, porównasz sposoby nauki i powiesz, dlaczego warto uczyć się przez całe życie.',
      image: { src: '/images/vocab/edukacja-3-grandma.webp', altPl: 'Babcia uczy się hiszpańskiego z fiszek' },
      sections: {
        speaking: ['edukacja/opis-foto'],
        grammar: ['edukacja/gramatyka/edu-g4', ...test('edukacja', ...range('edu-ger', 1, 10))],
        vocabulary: [],
        'use-of-english': ['edukacja/srodki/edu-sj-2', ...test('edukacja', ...span('edu-r', 1, 4), 'edu-r16', 'edu-p11', 'edu-p27', 'edu-p24', 'edu-p26', 'edu-p25', 'edu-r12', 'edu-r10', 'edu-r23', 'edu-r24', 'edu-r13')],
        reading: ['edukacja/slownictwo/edu-txt-3', 'edukacja/czytanie/edu-czyt-3'],
        listening: ['edukacja/sluchanie/edu-sl-4'],
        writing: ['edukacja/pisanie/edukacja-p-3'],
      },
      cards: range('edu', 37, 54),
    },
  ],
};

/**
 * Learners see the lessons (open since 2026-12-27). With false only the teacher and the local dev server do, and a
 * learner's module looks as before. Module by module they open with `unitsComplete`.
 */
export const UNITS_LIVE: boolean = true;

/** Modules whose lessons have all their content: from then on a section without a basic-level task or an exercise with fewer than five questions stops the build. */
export const unitsComplete: string[] = ['czlowiek', 'miejsce-zamieszkania', 'edukacja'];

/** Whether learners see the lessons of a module. The teacher sees those of every module. */
export const learnersHaveUnits = (moduleId: string): boolean => UNITS_LIVE && unitsComplete.includes(moduleId);

/** Where "Zacznij naukę" on the public site leads: the first task of the first free lesson (Spec "Работа без аккаунта", "Одна система"). */
export const START_HASH = 'czlowiek/lekcja/czl-l1/srodki';
