import type { ListeningSet } from '../../types/index.ts';

/** Listening sets for „zycie-prywatne” (Spec - Egzamin i luki §9, stage 5.7). Texts written for this course, not taken from CKE papers. */
export const sets: ListeningSet[] = [
  {
    id: 'zp-sl-1',
    level: 'P',
    format: 'open-gaps',
    title: 'Klub wnuków i dziadków',
    instructionPl:
      'Usłyszysz dwukrotnie rozmowę. Uzupełnij luki 1–4 w notatce zgodnie z treścią nagrania. Luki należy uzupełnić w języku angielskim.',
    requirements: ['II.5'],
    readingSeconds: 30,
    recordings: [
      {
        id: 'zp-sl-1-r1',
        label: 'Rozmowa',
        lines: [
          { speaker: 'Presenter', voice: 'gb-f-1', text: 'Welcome back to Life in Our Town. My guest today is Peter Evans, who runs a rather unusual club at the town library. Peter, tell us about it.' },
          {
            speaker: 'Peter',
            voice: 'gb-m-2',
            text: 'Thanks for having me. It’s called Generations, and it’s a club for teenagers and their grandparents. They come together, as a pair, and spend the afternoon doing things with other families. We started two years ago with just six pairs, and now we have almost forty.',
          },
          { speaker: 'Presenter', voice: 'gb-f-1', text: 'When do you meet?' },
          {
            speaker: 'Peter',
            voice: 'gb-m-2',
            text: 'At first we met on Friday evenings, but lots of grandparents didn’t like going home in the dark, so now it’s every Saturday, from two till five.',
          },
          { speaker: 'Presenter', voice: 'gb-f-1', text: 'And what do you actually do?' },
          {
            speaker: 'Peter',
            voice: 'gb-m-2',
            text: 'All sorts of things. We’ve tried gardening, chess and film afternoons, but what people love most is cooking. The grandparents bring old family recipes – dumplings, apple cake, soups – and teach the young ones how to make them.',
          },
          { speaker: 'Presenter', voice: 'gb-f-1', text: 'So the older generation does the teaching?' },
          {
            speaker: 'Peter',
            voice: 'gb-m-2',
            text: 'Not only! After the cooking, the teenagers become the teachers. They show their grandparents how to use their smartphones – how to send photos, make video calls, that kind of thing. One grandmother now sends me messages full of emojis!',
          },
          { speaker: 'Presenter', voice: 'gb-f-1', text: 'Wonderful. Is anything special coming up?' },
          {
            speaker: 'Peter',
            voice: 'gb-m-2',
            text: 'Yes. Last month we had a quiz night, which was great fun, and on the twelfth of June we’re having a picnic in Riverside Park. Everyone’s welcome, even if you’re not a member yet.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Meetings: every ___, 2–5 p.m.',
        answer: ['Saturday', 'Saturdays', 'Saturday afternoon', 'Saturday afternoons'],
        answerLanguage: 'en',
        maxWords: 2,
        strict: true,
        evidence: 'so now it’s every Saturday, from two till five',
        explanation: {
          pl: 'Piątkowe wieczory to przeszłość („At first we met on Friday evenings”). Teraz spotkania są w soboty.',
          ru: 'Пятничные вечера — в прошлом. Теперь встречи по субботам.',
        },
      },
      {
        id: '2',
        prompt: 'Most popular activity: ___',
        answer: ['cooking', 'cooking together', 'cooking family recipes', 'cooking old family recipes', 'cooking old recipes'],
        answerLanguage: 'en',
        maxWords: 4,
        evidence: 'We’ve tried gardening, chess and film afternoons, but what people love most is cooking.',
        explanation: {
          pl: 'Ogrodnictwo, szachy i filmy też były, ale najbardziej lubiane jest gotowanie: „what people love most is cooking”.',
          ru: 'Были и сад, и шахматы, и кино, но больше всего любят готовить.',
        },
      },
      {
        id: '3',
        prompt: 'Teenagers show grandparents how to use their ___',
        answer: ['smartphones', 'smartphone', 'phones', 'phone', 'mobile phones', 'mobile phone', 'mobiles', 'mobile', 'cell phones', 'cell phone', 'cellphones', 'cellphone'],
        answerLanguage: 'en',
        maxWords: 2,
        evidence: 'They show their grandparents how to use their smartphones',
        explanation: {
          pl: 'Nastolatki uczą dziadków obsługi smartfonów: wysyłania zdjęć i rozmów wideo.',
          ru: 'Подростки учат бабушек и дедушек пользоваться смартфонами: отправлять фото и звонить по видео.',
        },
      },
      {
        id: '4',
        prompt: '12 June: a ___ in Riverside Park',
        answer: ['picnic', 'family picnic'],
        answerLanguage: 'en',
        maxWords: 2,
        evidence: 'on the twelfth of June we’re having a picnic in Riverside Park',
        explanation: {
          pl: 'Wieczór quizowy był w zeszłym miesiącu. 12 czerwca będzie piknik.',
          ru: 'Вечер викторин был в прошлом месяце. 12 июня будет пикник.',
        },
      },
    ],
  },
];
