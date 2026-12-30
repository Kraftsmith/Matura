import type { RuleGuide } from '../../types';

/** The rules of Edukacja, after the owner's document (tabs Życie szkoły, Egzaminy i oceny, Jak się uczyć). */

export const obligation: RuleGuide = {
  introPl: 'Po must, have to, mustn’t i don’t have to stoi czasownik w formie podstawowej. „Must” i „have to” znaczą prawie to samo, ale „mustn’t” i „don’t have to” to dwie różne rzeczy.',
  sections: [
    {
      titlePl: 'Jak budujemy',
      scheme: {
        legend: [['noun', 'kto'], ['link', 'czasownik modalny'], ['clause', 'forma podstawowa'], ['rest', 'reszta zdania']],
        rows: [
          { blocks: [['noun', 'I'], ['link', 'must'], ['clause', 'tidy'], ['rest', 'my locker.']], pl: 'Muszę posprzątać szafkę.' },
          { blocks: [['noun', 'She'], ['link', 'has to'], ['clause', 'wear'], ['rest', 'a uniform.']], pl: 'Ona musi nosić mundurek.' },
          { blocks: [['noun', 'You'], ['link', 'mustn’t'], ['clause', 'use'], ['rest', 'your phone in class.']], pl: 'Na lekcji nie wolno używać telefonu.' },
          { blocks: [['noun', 'She'], ['link', 'doesn’t have to'], ['clause', 'come'], ['rest', 'on Monday.']], pl: 'Ona nie musi przychodzić w poniedziałek.' },
          { blocks: [['link', 'Do'], ['noun', 'we'], ['link', 'have to'], ['clause', 'bring'], ['rest', 'our own books?']], pl: 'Czy musimy przynieść własne książki?' },
        ],
      },
    },
    {
      titlePl: 'Mustn’t to zakaz, don’t have to to brak obowiązku',
      cards: [
        { word: 'must', notePl: 'muszę, sam tak uważam', en: 'I **must** revise tonight.', pl: 'Muszę dziś wieczorem powtórzyć materiał.' },
        { word: 'have to', notePl: 'muszę, taka jest zasada', en: 'We **have to** wear a uniform.', pl: 'Musimy nosić mundurki.' },
        { word: 'mustn’t', notePl: 'nie wolno', en: 'You **mustn’t** run in the corridor.', pl: 'Nie wolno biegać po korytarzu.' },
        { word: 'don’t have to', notePl: 'nie trzeba, ale można', en: 'You **don’t have to** join a club.', pl: 'Nie musisz zapisywać się do kółka.' },
      ],
    },
    {
      titlePl: 'Przeszłość i przyszłość',
      notePl: '„Must” w znaczeniu obowiązku nie ma formy przeszłej: mówimy „had to”. O przyszłości najczęściej mówimy „will have to”.',
      cards: [
        { word: 'had to', notePl: 'musiałem, musieliśmy', en: 'We **had to** stay after school.', pl: 'Musieliśmy zostać po lekcjach.' },
        { word: 'didn’t have to', notePl: 'nie musiałem, nie musieliśmy', en: 'We **didn’t have to** take a test.', pl: 'Nie musieliśmy pisać sprawdzianu.' },
        { word: 'will have to', notePl: 'będę musiał, będziesz musiał', en: 'You **will have to** retake the test.', pl: 'Będziesz musiał poprawić sprawdzian.' },
      ],
    },
  ],
  mistakes: [
    {
      notePl: 'Po „must” nie ma „to”.',
      good: [['noun', 'You'], ['link', 'must'], ['clause', 'hand in'], ['rest', 'the project today.']],
      bad: [['noun', 'You'], ['link', 'must to'], ['clause', 'hand in'], ['rest', 'the project today.']],
    },
    {
      notePl: 'Nie trzeba, ale można: to „don’t have to”, a nie „mustn’t”.',
      good: [['noun', 'We'], ['link', 'don’t have to'], ['clause', 'wear'], ['rest', 'a uniform, but we can.']],
      bad: [['noun', 'We'], ['link', 'mustn’t'], ['clause', 'wear'], ['rest', 'a uniform, but we can.']],
    },
    {
      notePl: 'Przeczenie z „have to” tworzymy z „don’t”, „doesn’t” albo „didn’t”.',
      good: [['noun', 'She'], ['link', 'doesn’t have to'], ['clause', 'come'], ['rest', 'on Monday.']],
      bad: [['noun', 'She'], ['link', 'hasn’t to'], ['clause', 'come'], ['rest', 'on Monday.']],
    },
  ],
};

export const firstConditional: RuleGuide = {
  introPl: 'Pierwszy okres warunkowy mówi o tym, co naprawdę może się wydarzyć w przyszłości, jeśli spełni się warunek.',
  sections: [
    {
      titlePl: 'Jak budujemy',
      notePl: 'Po „if” stoi Present Simple, a nie „will”. Przecinek stawiamy tylko wtedy, gdy zdanie zaczyna się od „if”.',
      scheme: {
        legend: [['link', 'if'], ['clause', 'warunek: Present Simple'], ['noun', 'skutek: will + czasownik']],
        rows: [
          { blocks: [['link', 'If'], ['clause', 'you revise every day,'], ['noun', 'you will pass.']], pl: 'Jeśli będziesz codziennie powtarzać materiał, zdasz.' },
          { blocks: [['noun', 'You won’t pass'], ['link', 'if'], ['clause', 'you don’t revise.']], pl: 'Nie zdasz, jeśli nie będziesz powtarzać materiału.' },
          { blocks: [['noun', 'What will you do'], ['link', 'if'], ['clause', 'you fail?']], pl: 'Co zrobisz, jeśli nie zdasz?' },
        ],
      },
    },
    {
      titlePl: 'Co jeszcze może stać w drugiej części',
      cards: [
        { word: 'rozkaz', notePl: 'rada lub polecenie', en: 'If you feel nervous, **take** a deep breath.', pl: 'Jeśli się denerwujesz, weź głęboki oddech.' },
        { word: 'can', notePl: 'możliwość', en: 'If you fail, you **can** retake the exam.', pl: 'Jeśli nie zdasz, możesz podejść do egzaminu jeszcze raz.' },
        { word: 'may, might', notePl: 'coś jest możliwe, ale niepewne', en: 'If you ask her, she **might** help you.', pl: 'Jeśli ją poprosisz, może ci pomoże.' },
        { word: 'should', notePl: 'rada', en: 'If you don’t understand, you **should** ask.', pl: 'Jeśli nie rozumiesz, powinieneś zapytać.' },
      ],
    },
  ],
  mistakes: [
    {
      notePl: 'Po polsku mówimy „jeśli zdam”, w czasie przyszłym. Po angielsku po „if” nie ma „will”.',
      good: [['link', 'If'], ['clause', 'I pass,'], ['noun', 'I will be happy.']],
      bad: [['link', 'If'], ['clause', 'I will pass,'], ['noun', 'I will be happy.']],
    },
    {
      notePl: 'Skutek dotyczy jutra, więc potrzebne jest „will”.',
      good: [['link', 'If'], ['clause', 'she doesn’t revise,'], ['noun', 'she will fail the exam tomorrow.']],
      bad: [['link', 'If'], ['clause', 'she doesn’t revise,'], ['noun', 'she fails the exam tomorrow.']],
    },
  ],
};

export const modalsInThePast: RuleGuide = {
  introPl: 'Tak oceniamy to, co już się stało i czego nie można zmienić: coś było błędem albo było niepotrzebne.',
  sections: [
    {
      titlePl: 'Jak budujemy',
      scheme: {
        legend: [['noun', 'kto'], ['link', 'czasownik modalny + have'], ['clause', 'III forma'], ['rest', 'reszta zdania']],
        rows: [
          { blocks: [['noun', 'You'], ['link', 'should have'], ['clause', 'started'], ['rest', 'earlier.']], pl: 'Trzeba było zacząć wcześniej.' },
          { blocks: [['noun', 'I'], ['link', 'shouldn’t have'], ['clause', 'gone'], ['rest', 'to bed so late.']], pl: 'Nie powinienem był kłaść się tak późno.' },
          { blocks: [['noun', 'She'], ['link', 'needn’t have'], ['clause', 'learnt'], ['rest', 'it by heart.']], pl: 'Niepotrzebnie uczyła się tego na pamięć.' },
        ],
      },
    },
    {
      titlePl: 'Co było naprawdę',
      cards: [
        { word: 'should have', notePl: 'nie zrobił, a szkoda', en: 'He **should have asked** for help.', pl: 'Powinien był poprosić o pomoc.' },
        { word: 'shouldn’t have', notePl: 'zrobił, a szkoda', en: 'We **shouldn’t have copied** the answers.', pl: 'Nie powinniśmy byli ściągać odpowiedzi.' },
        { word: 'needn’t have', notePl: 'zrobił niepotrzebnie', en: 'You **needn’t have printed** it.', pl: 'Niepotrzebnie to wydrukowałeś.' },
        { word: 'could have', notePl: 'mógł, ale nie zrobił', en: 'You **could have told** me!', pl: 'Mogłeś mi powiedzieć!' },
      ],
    },
    {
      titlePl: 'Needn’t have czy didn’t need to',
      cards: [
        { word: 'needn’t have', notePl: 'kupiłem, ale niepotrzebnie', en: 'I **needn’t have bought** the book.', pl: 'Niepotrzebnie kupiłem tę książkę.' },
        { word: 'didn’t need to', notePl: 'nie było potrzeby, zwykle znaczy to, że nie kupiłem', en: 'I **didn’t need to buy** the book.', pl: 'Nie musiałem kupować tej książki.' },
      ],
    },
  ],
  mistakes: [
    {
      notePl: 'Po „have” stoi III forma czasownika.',
      good: [['noun', 'You'], ['link', 'should have'], ['clause', 'started'], ['rest', 'earlier.']],
      bad: [['noun', 'You'], ['link', 'should have'], ['clause', 'start'], ['rest', 'earlier.']],
    },
    {
      notePl: 'Nie pomijaj „have”.',
      good: [['noun', 'You'], ['link', 'should have'], ['clause', 'started'], ['rest', 'earlier.']],
      bad: [['noun', 'You'], ['link', 'should'], ['clause', 'started'], ['rest', 'earlier.']],
    },
  ],
};

export const ingOrTo: RuleGuide = {
  introPl: 'O formie drugiego czasownika decyduje to, co stoi przed nim. Listy trzeba zapamiętać.',
  sections: [
    {
      titlePl: 'Jak budujemy',
      scheme: {
        legend: [['noun', 'kto'], ['link', 'co decyduje'], ['clause', 'drugi czasownik'], ['rest', 'reszta zdania']],
        rows: [
          { blocks: [['noun', 'I'], ['link', 'enjoy'], ['clause', 'studying'], ['rest', 'with music on.']], pl: 'Lubię uczyć się przy muzyce.' },
          { blocks: [['noun', 'I'], ['link', 'decided'], ['clause', 'to make'], ['rest', 'a study plan.']], pl: 'Postanowiłem zrobić plan nauki.' },
          { blocks: [['noun', 'She’s'], ['link', 'good at'], ['clause', 'remembering'], ['rest', 'dates.']], pl: 'Dobrze zapamiętuje daty.' },
          { blocks: [['noun', 'It’s'], ['link', 'easy'], ['clause', 'to forget'], ['rest', 'new words.']], pl: 'Łatwo zapomnieć nowe słowa.' },
        ],
      },
    },
    {
      titlePl: 'Po czym która forma',
      cards: [
        { word: 'czasownik + -ing', notePl: 'enjoy, avoid, finish, practise, suggest, don’t mind, can’t stand', en: 'I **can’t stand learning** things by heart.', pl: 'Nie znoszę uczyć się na pamięć.' },
        { word: 'przyimek + -ing', notePl: 'good at, interested in, instead of', en: 'He watched TV **instead of revising**.', pl: 'Oglądał telewizję, zamiast powtarzać materiał.' },
        { word: 'czasownik + to', notePl: 'decide, want, hope, plan, learn, promise, agree, manage', en: 'We **managed to finish** on time.', pl: 'Udało nam się skończyć na czas.' },
        { word: 'przymiotnik + to', notePl: 'easy, difficult, important', en: 'It’s **important to sleep** well.', pl: 'Ważne jest, żeby dobrze spać.' },
      ],
    },
    {
      titlePl: 'Obie formy, podobne znaczenie',
      notePl: 'Po like, love, hate, start, begin i continue zwykle możesz użyć obu form, a różnica w znaczeniu jest niewielka: I like reading. / I like to read.',
    },
    {
      titlePl: 'Obie formy, inne znaczenie',
      cards: [
        { word: 'remember + -ing', notePl: 'pamiętam, że robiłem', en: 'I **remember doing** this task.', pl: 'Pamiętam, że robiłem to zadanie.' },
        { word: 'remember + to', notePl: 'nie zapomnij zrobić', en: '**Remember to do** this task!', pl: 'Pamiętaj, żeby zrobić to zadanie!' },
        { word: 'stop + -ing', notePl: 'przestań to robić', en: '**Stop talking**, please.', pl: 'Przestańcie rozmawiać.' },
        { word: 'stop + to', notePl: 'zatrzymać się, żeby coś zrobić', en: 'We **stopped to talk**.', pl: 'Zatrzymaliśmy się, żeby porozmawiać.' },
        { word: 'try + -ing', notePl: 'spróbuj, może pomoże', en: '**Try sleeping** more.', pl: 'Spróbuj więcej spać.' },
        { word: 'try + to', notePl: 'starać się', en: 'I **tried to sleep**, but I couldn’t.', pl: 'Starałem się zasnąć, ale nie mogłem.' },
      ],
    },
  ],
  mistakes: [
    {
      notePl: 'Po „enjoy” stoi forma z -ing.',
      good: [['noun', 'I'], ['link', 'enjoy'], ['clause', 'reading'], ['rest', 'in English.']],
      bad: [['noun', 'I'], ['link', 'enjoy'], ['clause', 'to read'], ['rest', 'in English.']],
    },
    {
      notePl: 'Po „decide” stoi „to” i czasownik.',
      good: [['noun', 'She'], ['link', 'decided'], ['clause', 'to go'], ['rest', 'to university.']],
      bad: [['noun', 'She'], ['link', 'decided'], ['clause', 'going'], ['rest', 'to university.']],
    },
    {
      notePl: 'Po przyimku zawsze stoi forma z -ing.',
      good: [['noun', 'I’m'], ['link', 'interested in'], ['clause', 'learning'], ['rest', 'languages.']],
      bad: [['noun', 'I’m'], ['link', 'interested in'], ['clause', 'learn'], ['rest', 'languages.']],
    },
  ],
};
