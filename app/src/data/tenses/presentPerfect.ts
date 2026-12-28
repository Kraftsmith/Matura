import type { TenseGuide } from '../../types';

const picture = (name: string) => `/images/grammar/${name}.webp`;

/** Present Perfect by the template of a tense (Spec - Lekcje w tematach §5.9), with the words of the module Miejsce zamieszkania. */
export const presentPerfect: TenseGuide = {
  uses: [
    {
      titlePl: 'Od kiedyś do teraz',
      notePl: 'Zaczęło się w przeszłości i trwa do dziś.',
      timeline: 'until-now',
      examples: [
        { en: 'We **have lived** in this house for ten years.', pl: 'Mieszkamy w tym domu od dziesięciu lat.', image: picture('pp-until-now-1'), altPl: 'Rodzina przed swoim domem' },
        { en: 'I **have known** my neighbour since primary school.', pl: 'Znam sąsiada od szkoły podstawowej.', image: picture('pp-until-now-2'), altPl: 'Dwaj koledzy rozmawiają przez płot' },
      ],
    },
    {
      titlePl: 'Doświadczenie',
      notePl: 'Zdarzyło się w życiu. Nie mówimy kiedy.',
      timeline: 'experience',
      examples: [
        { en: 'I **have slept** in a tent many times.', pl: 'Wiele razy spałam w namiocie.', image: picture('pp-experience-1'), altPl: 'Dziewczyna w namiocie nad jeziorem' },
        { en: 'He **has** never **lived** in a big city.', pl: 'On nigdy nie mieszkał w dużym mieście.', image: picture('pp-experience-2'), altPl: 'Chłopak z wiejskiego domu patrzy na miasto w oddali' },
      ],
    },
    {
      titlePl: 'Skutek teraz',
      notePl: 'Coś się stało i widać tego wynik.',
      timeline: 'result',
      examples: [
        { en: 'Dad **has painted** the door blue.', pl: 'Tata pomalował drzwi na niebiesko.', image: picture('pp-result-1'), altPl: 'Tata z pędzlem przy świeżo pomalowanych drzwiach' },
        { en: 'I **have lost** my keys.', pl: 'Zgubiłem klucze.', image: picture('pp-result-2'), altPl: 'Chłopak szuka kluczy przed drzwiami mieszkania' },
      ],
    },
    {
      titlePl: 'Przed chwilą, już, jeszcze nie',
      notePl: 'Ze słowami „just”, „already” i „yet”.',
      timeline: 'just',
      examples: [
        { en: 'We **have** just **moved** in.', pl: 'Właśnie się wprowadziliśmy.', image: picture('pp-just-1'), altPl: 'Para z kluczami w pustym mieszkaniu' },
        { en: 'She **hasn’t unpacked** yet.', pl: 'Ona jeszcze się nie rozpakowała.', image: picture('pp-just-2'), altPl: 'Dziewczyna odpoczywa wśród zamkniętych kartonów' },
      ],
    },
  ],
  signalWords: ['for ten years', 'since 2015', 'ever', 'never', 'just', 'already', 'yet', 'so far'],
  extendedNote: { word: 'as soon as', pl: 'mówisz o przyszłości:', en: 'I will call you as soon as I **have found** a flat.', translationPl: 'Zadzwonię, gdy tylko znajdę mieszkanie.' },
  auxiliaryLabel: 'have / has',
  verbLabelPl: 'III forma czasownika',
  verbEnding: 'ed',
  forms: [
    {
      kind: 'affirmative',
      parts: ['subject', 'auxiliary', 'verb', 'rest'],
      examples: [
        ['I', 'have', 'cleaned', 'the kitchen.'],
        ['She', 'has', 'moved', 'to Gdańsk.'],
        ['They', 'have', 'bought', 'a house.'],
      ],
    },
    {
      kind: 'negative',
      parts: ['subject', 'auxiliary', 'not', 'verb', 'rest'],
      examples: [
        ['We', 'have', 'not', 'paid', 'the rent.'],
        ['He', 'has', 'not', 'unpacked', 'his boxes.'],
      ],
    },
    {
      kind: 'question',
      parts: ['question-word', 'auxiliary', 'subject', 'verb', 'rest'],
      examples: [
        ['', 'Have', 'you', 'found', 'a flat?'],
        ['Where', 'have', 'they', 'moved?', ''],
        ['How long', 'has', 'he', 'lived', 'here?'],
      ],
    },
  ],
  shortAnswers: ['Yes, I have.', 'No, I haven’t.', 'Yes, she has.', 'No, she hasn’t.'],
  contractions: ['I’ve', 'he’s', 'she’s', 'they’ve', 'haven’t', 'hasn’t'],
  spelling: {
    titlePl: 'Jak tworzyć III formę',
    rows: [
      { from: 'paint', to: 'painted', notePl: 'dodajemy -ed' },
      { from: 'move', to: 'moved', notePl: 'po -e tylko -d' },
      { from: 'tidy', to: 'tidied', notePl: 'y po spółgłosce → i' },
      { from: 'stop', to: 'stopped', notePl: 'podwójne p' },
      { from: 'find', to: 'found', notePl: 'nieregularny' },
      { from: 'see', to: 'seen', notePl: 'nieregularny' },
    ],
  },
  mistake: {
    before: 'Gdy mówisz, kiedy to było (',
    word: 'yesterday, last week, in 2020',
    after: '), użyj Past Simple.',
    good: [['subject', 'We'], ['verb', 'moved'], ['rest', 'here last week.']],
    bad: [['subject', 'We'], ['auxiliary', 'have'], ['verb', 'moved'], ['rest', 'here last week.']],
  },
};
