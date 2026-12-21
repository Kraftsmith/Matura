import type { ListeningSet } from '../../types/index.ts';

/** Listening sets for „praca” (Spec - Egzamin i luki §9, stage 5.7). Texts written for this course, not taken from CKE papers. */
export const sets: ListeningSet[] = [
  {
    id: 'praca-sl-1',
    level: 'P',
    format: 'open-gaps',
    title: 'Praca w hotelu nad morzem',
    instructionPl:
      'Usłyszysz dwukrotnie wystąpienie. Uzupełnij luki 1–4 w notatce zgodnie z treścią nagrania. Luki należy uzupełnić w języku angielskim.',
    requirements: ['II.5'],
    readingSeconds: 30,
    recordings: [
      {
        id: 'praca-sl-1-r1',
        label: 'Wystąpienie',
        lines: [
          {
            speaker: 'Manager',
            voice: 'gb-f-3',
            text: 'Hello, everyone, and thank you for coming to this talk. My name is Claire Benson, and I’m the manager of the Bay View Hotel in Seacliff. Every summer we employ about thirty young people, and many of them are students like you. You need to be at least seventeen to work with us, because of the late shifts. Last year we took a few sixteen-year-olds, but that caused problems with the timetable, so we’ve changed the rule.',
          },
          {
            speaker: 'Manager',
            voice: 'gb-f-3',
            text: 'This year we don’t need anyone in the kitchen – all our cooks are professionals. What we’re really looking for is people to work in the restaurant, serving breakfast and dinner. We also have two or three jobs at the swimming pool, but you need a lifeguard certificate for those. The pay is eleven pounds an hour, and you’ll work five days a week. If you live more than an hour away, we’ll give you a free room in our staff house next to the beach. Meals during your shifts are free for everyone.',
          },
          {
            speaker: 'Manager',
            voice: 'gb-f-3',
            text: 'Now, how do you apply? Please don’t write a long cover letter. Send us your CV and a short video, no longer than a minute, in which you tell us why you’d like to work in a hotel. The address is on the leaflet I’ll give you at the end. And don’t wait too long – we close applications on the thirtieth of April.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Minimum age: ___',
        answer: ['seventeen', '17', '17 years', 'seventeen years', '17 years old', 'seventeen years old', '17 years of age', 'seventeen years of age'],
        answerLanguage: 'en',
        maxWords: 4,
        strict: true,
        evidence: 'You need to be at least seventeen to work with us, because of the late shifts.',
        explanation: {
          pl: 'Szesnastolatków przyjęto w zeszłym roku, ale zasada się zmieniła: teraz trzeba mieć co najmniej 17 lat.',
          ru: 'Шестнадцатилетних брали в прошлом году, но правило изменилось: теперь нужно не меньше 17 лет.',
        },
      },
      {
        id: '2',
        prompt: 'Most staff needed to work in the ___',
        answer: ['restaurant', 'hotel restaurant'],
        answerLanguage: 'en',
        maxWords: 2,
        evidence: 'What we’re really looking for is people to work in the restaurant, serving breakfast and dinner.',
        explanation: {
          pl: 'W kuchni nikogo nie potrzebują, a przy basenie są tylko dwie albo trzy prace. Najwięcej osób szukają do restauracji.',
          ru: 'На кухню никого не берут, у бассейна всего два-три места. Больше всего людей нужно в ресторан.',
        },
      },
      {
        id: '3',
        prompt: 'Pay: £___ an hour',
        answer: ['11', 'eleven', '11.00', '£11', '£11.00', '11 pounds', 'eleven pounds'],
        answerLanguage: 'en',
        maxWords: 2,
        strict: true,
        evidence: 'The pay is eleven pounds an hour, and you’ll work five days a week.',
        explanation: {
          pl: 'Stawka to jedenaście funtów za godzinę. Pięć to liczba dni pracy w tygodniu.',
          ru: 'Ставка — одиннадцать фунтов в час. Пять — это число рабочих дней в неделю.',
        },
      },
      {
        id: '4',
        prompt: 'To apply, send your CV and a ___ (max. one minute)',
        answer: ['video', 'short video', 'video clip', 'short video clip', 'film', 'short film', 'clip', 'video recording', 'short video recording', 'one-minute video'],
        answerLanguage: 'en',
        maxWords: 3,
        evidence: 'Send us your CV and a short video, no longer than a minute',
        explanation: {
          pl: 'Zamiast listu motywacyjnego („cover letter”) trzeba wysłać krótkie wideo.',
          ru: 'Вместо сопроводительного письма («cover letter») нужно прислать короткое видео.',
        },
      },
    ],
  },
];
