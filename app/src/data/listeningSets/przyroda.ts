import type { ListeningSet } from '../../types/index.ts';

/** Listening sets for „przyroda” (Spec - Egzamin i luki §9, stage 5.7). Texts written for this course, not taken from CKE papers. */
export const sets: ListeningSet[] = [
  {
    id: 'prz-sl-1',
    level: 'P',
    format: 'open-gaps',
    title: 'Liczymy ptaki',
    instructionPl:
      'Usłyszysz dwukrotnie rozmowę. Uzupełnij luki 1–4 w notatce zgodnie z treścią nagrania. Luki należy uzupełnić w języku angielskim.',
    requirements: ['II.5'],
    readingSeconds: 30,
    recordings: [
      {
        id: 'prz-sl-1-r1',
        label: 'Rozmowa',
        lines: [
          {
            speaker: 'Presenter',
            voice: 'us-m-1',
            text: 'Welcome back to Weekend Outdoors. This Saturday and Sunday, the Green Valley Wildlife Group wants all of us to become scientists for a while. Hannah, tell us about the Bird Watch Weekend.',
          },
          {
            speaker: 'Hannah',
            voice: 'gb-f-2',
            text: 'Thanks. It’s really simple. Choose a place, like your garden, a local park or even a balcony, and watch the birds there for one hour. Not all day, just one hour, at any time over the weekend. Then write down how many birds of each kind you see.',
          },
          { speaker: 'Presenter', voice: 'us-m-1', text: 'What about birds that just fly past?' },
          {
            speaker: 'Hannah',
            voice: 'gb-f-2',
            text: 'Good question. Only count the birds that land in your garden or park. If a bird flies over without stopping, don’t write it down, or we’d count the same birds many times.',
          },
          { speaker: 'Presenter', voice: 'us-m-1', text: 'And what do people do with their results?' },
          {
            speaker: 'Hannah',
            voice: 'gb-f-2',
            text: 'You can fill in a form on our website, or bring a paper form to the town library. Either way, we need them by Monday evening, because the results go to scientists at the university that week.',
          },
          { speaker: 'Presenter', voice: 'us-m-1', text: 'What did you find out last year?' },
          {
            speaker: 'Hannah',
            voice: 'gb-f-2',
            text: 'The most common bird in our count was the house sparrow, which was great news, because in some towns there are fewer and fewer of them. Blackbirds came second. About three hundred families took part, and we hope even more will join in this year.',
          },
          { speaker: 'Presenter', voice: 'us-m-1', text: 'Do people need any special equipment?' },
          { speaker: 'Hannah', voice: 'gb-f-2', text: 'Not really. Binoculars help, but they’re not necessary. A cup of tea and a bit of patience are enough!' },
        ],
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Watch the birds for ___ at any time during the weekend.',
        answer: ['one hour', 'an hour', '1 hour', '60 minutes', 'sixty minutes', 'one hour only', 'just one hour', 'just an hour', 'just 1 hour', 'only one hour', 'only an hour', 'only 1 hour'],
        answerLanguage: 'en',
        maxWords: 3,
        strict: true,
        evidence: 'watch the birds there for one hour. Not all day, just one hour, at any time over the weekend.',
        explanation: {
          pl: 'Ptaki obserwuje się przez godzinę, nie przez cały dzień: „Not all day, just one hour”.',
          ru: 'Наблюдать нужно один час, а не весь день: «Not all day, just one hour».',
        },
      },
      {
        id: '2',
        prompt: 'Count only the birds that ___ in your garden or park.',
        answer: ['land', 'land there', 'stop', 'stop there'],
        answerLanguage: 'en',
        maxWords: 2,
        evidence: 'Only count the birds that land in your garden or park.',
        explanation: {
          pl: 'Liczy się tylko ptaki, które lądują w ogrodzie lub parku. Ptaków przelatujących nad głową się nie zapisuje.',
          ru: 'Считают только птиц, которые садятся в саду или парке. Пролетающих мимо не записывают.',
        },
      },
      {
        id: '3',
        prompt: 'Send your results by ___ evening.',
        answer: ['Monday'],
        answerLanguage: 'en',
        maxWords: 1,
        strict: true,
        evidence: 'we need them by Monday evening',
        explanation: {
          pl: 'Wyniki trzeba przesłać do poniedziałku wieczorem. Sobota i niedziela to dni samego liczenia.',
          ru: 'Результаты нужны к вечеру понедельника. Суббота и воскресенье — дни самого подсчёта.',
        },
      },
      {
        id: '4',
        prompt: 'The most common bird last year: the ___',
        answer: ['house sparrow', 'sparrow', 'house sparrows', 'sparrows'],
        answerLanguage: 'en',
        maxWords: 2,
        evidence: 'The most common bird in our count was the house sparrow',
        explanation: {
          pl: 'Najczęściej liczono wróble. Kosy były na drugim miejscu.',
          ru: 'Чаще всего встречался домовый воробей. Чёрные дрозды — на втором месте.',
        },
      },
    ],
  },
];
