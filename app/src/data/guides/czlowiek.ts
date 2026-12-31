import type { RuleGuide } from '../../types';

/**
 * Used to, would, be / get used to. The examples are not the sentences of the exercises on the rule (czl-used-*, test-4,
 * test-5): the rule must teach the form, not give the answers away.
 */
export const usedTo: RuleGuide = {
  introPl: '„Used to” mówi o dawnych nawykach i stanach, które już minęły: kiedyś tak było, dziś już nie. „Be used to” i „get used to” wyglądają podobnie, ale znaczą „być przyzwyczajonym” i „przyzwyczajać się”.',
  sections: [
    {
      titlePl: 'Used to: twierdzenie, przeczenie, pytanie',
      notePl: '„Used to” odmienia się jak zwykły czasownik w Past Simple. W przeczeniu dodajemy „didn’t”, w pytaniu „did”, a wtedy końcówka -d znika: „use to”. Dalej zawsze stoi bezokolicznik.',
      scheme: {
        legend: [['noun', 'kto'], ['link', 'used to, didn’t use to, did … use to'], ['clause', 'bezokolicznik'], ['rest', 'reszta zdania']],
        rows: [
          { blocks: [['noun', 'I'], ['link', 'used to'], ['clause', 'collect'], ['rest', 'stamps.']], pl: 'Twierdzenie: Kiedyś zbierałem znaczki.' },
          { blocks: [['noun', 'We'], ['link', 'didn’t use to'], ['clause', 'like'], ['rest', 'each other.']], pl: 'Przeczenie: Kiedyś się nie lubiliśmy.' },
          { blocks: [['link', 'Did'], ['noun', 'your dad'], ['link', 'use to'], ['clause', 'play'], ['rest', 'chess?']], pl: 'Pytanie: Czy twój tata grał kiedyś w szachy?' },
          { blocks: [['rest', 'Where'], ['link', 'did'], ['noun', 'they'], ['link', 'use to'], ['clause', 'live?']], pl: 'Pytanie ze słowem pytającym: Gdzie oni kiedyś mieszkali?' },
        ],
      },
    },
    {
      titlePl: 'Słowo kluczowe USE albo USED',
      notePl: 'W parafrazie nie wolno zmieniać formy podanego słowa, więc sama forma podpowiada, co napisać.',
      cards: [
        { word: 'USED', notePl: '„used to” w twierdzeniu albo „be / get used to”', en: 'He **used to be** a pilot.', pl: 'Kiedyś był pilotem.' },
        { word: 'USE', notePl: 'przeczenie albo pytanie, dodaj „didn’t” lub „did”', en: 'He **didn’t use to be** a pilot.', pl: 'Kiedyś nie był pilotem.' },
      ],
    },
    {
      titlePl: 'Would (poziom rozszerzony)',
      notePl: '„Would” + bezokolicznik opisuje tylko czynności, które się w przeszłości powtarzały. Zwykle obok stoi określenie czasu, np. „every Sunday” albo „when we were kids”. Dawnych stanów (be, have, like, live) tak nie opisujemy.',
      cards: [
        { word: 'would', notePl: 'powtarzana czynność', en: 'Every Sunday my grandfather **would take** us to the park.', pl: 'W każdą niedzielę dziadek zabierał nas do parku.' },
        { word: 'used to', notePl: 'czynność albo stan', en: 'I **used to have** long curly hair.', pl: 'Kiedyś miałem długie kręcone włosy.' },
      ],
    },
    {
      titlePl: 'Be used to i get used to',
      notePl: '„Be used to” to stan: jestem do czegoś przyzwyczajony. „Get used to” to proces: przyzwyczajam się. Zmienia się tylko „be” albo „get”, a „used” zawsze ma końcówkę -d. Dalej stoi czasownik z -ing albo rzeczownik.',
      scheme: {
        legend: [['noun', 'kto'], ['link', 'be lub get + used to'], ['clause', '-ing lub rzeczownik'], ['rest', 'reszta zdania']],
        rows: [
          { blocks: [['noun', 'I'], ['link', 'am used to'], ['clause', 'sharing'], ['rest', 'a room.']], pl: 'Jestem przyzwyczajony do dzielenia pokoju.' },
          { blocks: [['noun', 'She'], ['link', 'isn’t used to'], ['clause', 'spicy food.']], pl: 'Ona nie jest przyzwyczajona do ostrego jedzenia.' },
          { blocks: [['noun', 'We'], ['link', 'are getting used to'], ['clause', 'our new teacher.']], pl: 'Przyzwyczajamy się do nowej nauczycielki.' },
          { blocks: [['noun', 'He'], ['link', 'has got used to'], ['clause', 'wearing'], ['rest', 'a uniform.']], pl: 'Przyzwyczaił się do noszenia mundurka.' },
        ],
      },
    },
  ],
  mistakes: [
    {
      notePl: 'Po „did” i „didn’t” nie ma końcówki -d.',
      good: [['link', 'Did'], ['noun', 'she'], ['link', 'use to'], ['clause', 'wear'], ['rest', 'a hat?']],
      bad: [['link', 'Did'], ['noun', 'she'], ['link', 'used to'], ['clause', 'wear'], ['rest', 'a hat?']],
    },
    {
      notePl: 'Dawny stan opisuje „used to”, a nie „would”.',
      good: [['noun', 'My uncle'], ['link', 'used to'], ['clause', 'have'], ['rest', 'a beard.']],
      bad: [['noun', 'My uncle'], ['link', 'would'], ['clause', 'have'], ['rest', 'a beard.']],
    },
    {
      notePl: 'Po „be used to” i „get used to” czasownik ma końcówkę -ing.',
      good: [['noun', 'She'], ['link', 'is used to'], ['clause', 'working'], ['rest', 'at night.']],
      bad: [['noun', 'She'], ['link', 'is used to'], ['clause', 'work'], ['rest', 'at night.']],
    },
  ],
};
