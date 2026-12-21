import type { ListeningSet } from '../../types/index.ts';

/** Listening sets for „sport” (Spec - Egzamin i luki §9, stage 5.7). Texts written for this course, not taken from CKE papers. */
export const sets: ListeningSet[] = [
  {
    id: 'sp-sl-1',
    level: 'P',
    format: 'open-gaps',
    title: 'Bieg charytatywny',
    instructionPl:
      'Usłyszysz dwukrotnie komunikat. Uzupełnij luki 1–4 w notatce zgodnie z treścią nagrania. Luki należy uzupełnić w języku angielskim.',
    requirements: ['II.5'],
    readingSeconds: 30,
    recordings: [
      {
        id: 'sp-sl-1-r1',
        label: 'Komunikat',
        lines: [
          {
            speaker: 'Organiser',
            voice: 'gb-f-1',
            text: 'Hello, everyone, and thank you for signing up for this year’s Greenfield Park Run for charity. Here’s some important information before the big day. The race starts on Sunday at a quarter to ten, at the main gate of the park, but please get there at least half an hour earlier to warm up. You’ll need to collect your race number from the sports hall on Saturday afternoon, between four and seven. We won’t be handing out numbers on Sunday morning, so please don’t forget! The route is five kilometres long, that’s two laps around the lake, and if you’d rather walk than run, that’s absolutely fine. There’s a water station halfway round, right next to the café, and every runner who crosses the finish line will get a medal and a free T-shirt. Please don’t come by car, because there’s nowhere to park near the gate. The best way to get there is the number twelve bus, which will be free for all runners on the day. Don’t take the number five, though. It doesn’t stop near the park on Sundays. And remember, all the money from the entry fees goes to the children’s hospital, so thank you for running, and see you on Sunday!',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Start of the race: Sunday, ___',
        answer: ['a quarter to ten', 'quarter to ten', 'a quarter to 10', 'quarter to 10', 'at a quarter to ten', 'at quarter to ten', 'at a quarter to 10', 'at quarter to 10', '9:45', '9.45', '09:45', '09.45', '9:45 am', '9.45 am', '09:45 am', '09.45 am', '9:45am', '9.45am', '09:45am', '09.45am', '9:45 a.m.', '9.45 a.m.', '09:45 a.m.', '09.45 a.m.', 'nine forty-five', 'at nine forty-five', 'at 9:45', 'at 9.45', 'at 09:45', 'at 09.45', '9:45 in the morning', '9.45 in the morning'],
        answerLanguage: 'en',
        maxWords: 5,
        strict: true,
        evidence: 'The race starts on Sunday at a quarter to ten',
        explanation: {
          pl: 'Bieg zaczyna się za kwadrans dziesiąta. Pół godziny wcześniej trzeba tylko przyjść na rozgrzewkę, a godziny 4–7 dotyczą odbioru numerów w sobotę.',
          ru: 'Старт без четверти десять. На полчаса раньше нужно лишь прийти на разминку, а 4–7 часов — это выдача номеров в субботу.',
        },
      },
      {
        id: '2',
        prompt: 'Collect your ___ from the sports hall on Saturday afternoon.',
        answer: ['race number', 'number', 'runner number', 'runner’s number', 'running number', 'start number', 'starting number', 'bib', 'race bib', 'bib number'],
        answerLanguage: 'en',
        maxWords: 2,
        evidence: 'You’ll need to collect your race number from the sports hall on Saturday afternoon',
        explanation: {
          pl: 'W sobotę w hali sportowej odbiera się numer startowy. Medal i koszulkę dostaje się dopiero na mecie.',
          ru: 'В субботу в спортзале выдают стартовый номер. Медаль и футболку дают только на финише.',
        },
      },
      {
        id: '3',
        prompt: 'Water station: halfway round, next to the ___',
        answer: ['café', 'cafe', 'the café', 'the cafe'],
        answerLanguage: 'en',
        maxWords: 2,
        evidence: 'There’s a water station halfway round, right next to the café',
        explanation: {
          pl: 'Punkt z wodą stoi obok kawiarni. Brama to miejsce startu, a jezioro okrąża się dwa razy.',
          ru: 'Пункт с водой стоит рядом с кафе. У ворот старт, а озеро обегают два раза.',
        },
      },
      {
        id: '4',
        prompt: 'Getting there: bus number ___ (free for runners)',
        answer: ['12', 'twelve', 'number 12', 'number twelve'],
        answerLanguage: 'en',
        maxWords: 2,
        strict: true,
        evidence: 'The best way to get there is the number twelve bus, which will be free for all runners on the day.',
        explanation: {
          pl: 'Bezpłatny dla biegaczy jest autobus numer 12. Autobus numer 5 w niedziele nie zatrzymuje się przy parku.',
          ru: 'Бесплатный для бегунов — автобус номер 12. Пятый автобус по воскресеньям у парка не останавливается.',
        },
      },
    ],
  },
];
