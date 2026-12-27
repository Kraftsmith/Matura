import type { TenseGuide } from '../../types';

const picture = (name: string) => `/images/grammar/${name}.webp`;

/** Present Continuous by the template of a tense (Spec - Lekcje w tematach §5.9): from the owner's notes. */
export const presentContinuous: TenseGuide = {
  uses: [
    {
      titlePl: 'Teraz',
      notePl: 'Dzieje się w chwili, gdy mówimy.',
      timeline: 'now',
      examples: [
        { en: 'I **am reading** a book now.', pl: 'Czytam teraz książkę.', image: picture('pc-now-1'), altPl: 'Chłopiec czyta książkę na kanapie' },
        { en: 'She **is talking** on the phone right now.', pl: 'Ona właśnie rozmawia przez telefon.', image: picture('pc-now-2'), altPl: 'Dziewczyna rozmawia przez telefon' },
      ],
    },
    {
      titlePl: 'Po „Look!” i „Listen!”',
      notePl: 'Zwracamy uwagę na to, co się dzieje.',
      timeline: 'after-signal',
      examples: [
        { en: 'Look! The dog **is running**.', pl: 'Patrz! Pies biegnie.', image: picture('pc-look-1'), altPl: 'Pies biegnie po trawie' },
        { en: 'Listen! The bird **is singing**.', pl: 'Słuchaj! Ptak śpiewa.', image: picture('pc-look-2'), altPl: 'Ptak śpiewa na gałęzi' },
      ],
    },
    {
      titlePl: 'Tymczasowo',
      notePl: 'W tym okresie, ale nie na stałe.',
      timeline: 'temporary',
      examples: [
        { en: 'Dad **is building** a house this month.', pl: 'W tym miesiącu tata buduje dom.', image: picture('pc-temp-1'), altPl: 'Tata buduje dom' },
        { en: 'My brother **is learning** to swim this summer.', pl: 'Tego lata mój brat uczy się pływać.', image: picture('pc-temp-2'), altPl: 'Chłopiec uczy się pływać' },
      ],
    },
    {
      titlePl: 'Plany',
      notePl: 'Już ustalone, wiadomo kiedy.',
      timeline: 'plan',
      examples: [
        { en: 'I **am visiting** my grandma next week.', pl: 'W przyszłym tygodniu odwiedzam babcię.', image: picture('pc-plan-1'), altPl: 'Wizyta u babci' },
        { en: 'We **are going** to the zoo on Saturday.', pl: 'W sobotę idziemy do zoo.', image: picture('pc-plan-2'), altPl: 'Rodzina w zoo' },
      ],
    },
    {
      titlePl: 'Zmiany',
      notePl: 'Coś stopniowo się zmienia.',
      timeline: 'change',
      examples: [
        { en: 'It **is getting** dark.', pl: 'Robi się ciemno.', image: picture('pc-change-1'), altPl: 'Zapada zmrok' },
        { en: 'My little sister **is growing** fast.', pl: 'Moja młodsza siostra szybko rośnie.', image: picture('pc-change-2'), altPl: 'Chłopak zaznacza wzrost siostry na framudze drzwi' },
      ],
    },
  ],
  signalWords: ['now', 'right now', 'at the moment', 'Look!', 'Listen!', 'today', 'this week', 'these days'],
  extendedNote: { word: 'always', pl: 'pokazujesz irytację:', en: 'My sister **is always taking** my phone!', translationPl: 'Siostra ciągle zabiera mi telefon!' },
  auxiliaryLabel: 'am / is / are',
  verbLabelPl: 'czasownik + -ing',
  verbEnding: 'ing',
  forms: [
    {
      kind: 'affirmative',
      parts: ['subject', 'auxiliary', 'verb', 'rest'],
      examples: [
        ['I', 'am', 'reading', 'a book.'],
        ['He', 'is', 'playing', 'football.'],
        ['They', 'are', 'watching', 'TV.'],
      ],
    },
    {
      kind: 'negative',
      parts: ['subject', 'auxiliary', 'not', 'verb', 'rest'],
      examples: [
        ['I', 'am', 'not', 'sleeping', 'now.'],
        ['She', 'is', 'not', 'watching', 'TV.'],
      ],
    },
    {
      kind: 'question',
      parts: ['question-word', 'auxiliary', 'subject', 'verb', 'rest'],
      examples: [
        ['', 'Are', 'you', 'playing', 'a game?'],
        ['What', 'are', 'you', 'doing?', ''],
        ['Where', 'is', 'Emma', 'going?', ''],
      ],
    },
  ],
  shortAnswers: ['Yes, I am.', 'No, I’m not.', 'Yes, she is.', 'No, she isn’t.'],
  contractions: ['I’m', 'he’s', 'she’s', 'they’re', 'isn’t', 'aren’t'],
  spelling: {
    titlePl: 'Jak dodać -ing',
    rows: [
      { from: 'play', to: 'playing', notePl: 'bez zmian' },
      { from: 'make', to: 'making', notePl: 'znika -e' },
      { from: 'swim', to: 'swimming', notePl: 'podwójne m' },
      { from: 'run', to: 'running', notePl: 'podwójne n' },
      { from: 'lie', to: 'lying', notePl: 'ie zmienia się w y' },
    ],
  },
  mistake: {
    before: 'Nie zapomnij o ',
    word: 'am, is, are',
    after: '.',
    good: [['subject', 'She'], ['auxiliary', 'is'], ['verb', 'working'], ['rest', 'now.']],
    bad: [['subject', 'She'], ['verb', 'working'], ['rest', 'now.']],
  },
  exceptions: {
    titlePl: 'Czasowniki bez Continuous',
    notePl: 'Czasowniki stanu mówią, co ktoś czuje, wie albo czego chce. Zwykle używamy ich w Present Simple.',
    verbs: ['like', 'love', 'know', 'want', 'understand'],
    twoMeanings: {
      titlePl: 'Jeden czasownik, dwa znaczenia',
      statePl: 'stan: Present Simple',
      actionPl: 'czynność: Present Continuous',
      rows: [
        {
          verb: 'think',
          state: { en: 'I **think** you are right.', pl: 'Sądzę, że masz rację.' },
          action: { en: 'I **am thinking** about moving abroad.', pl: 'Zastanawiam się nad przeprowadzką za granicę.' },
        },
        {
          verb: 'taste',
          state: { en: 'This soup **tastes** delicious.', pl: 'Ta zupa smakuje wyśmienicie.' },
          action: { en: 'The chef **is tasting** the soup.', pl: 'Szef kuchni próbuje zupy.' },
        },
        {
          verb: 'look',
          state: { en: 'You **look** tired.', pl: 'Wyglądasz na zmęczonego.' },
          action: { en: 'Why **are** you **looking** at me?', pl: 'Dlaczego na mnie patrzysz?' },
        },
      ],
    },
    mistake: {
      before: '',
      word: 'Know',
      after: ' to stan, więc bez -ing.',
      good: [['subject', 'I'], ['verb', 'know'], ['rest', 'the answer.']],
      bad: [['subject', 'I'], ['auxiliary', 'am'], ['verb', 'knowing'], ['rest', 'the answer.']],
    },
  },
};
