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
        answer: ['one hour', 'an hour', '1 hour', '60 minutes', 'sixty minutes', 'one hour only', 'just one hour', 'just an hour', 'just 1 hour', 'only one hour', 'only an hour', 'only 1 hour', 'only sixty minutes', 'only 60 minutes', 'just sixty minutes', 'just 60 minutes', 'exactly one hour', 'exactly an hour', 'a full hour', 'one full hour', 'a whole hour', 'one whole hour'],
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
        answer: ['house sparrow', 'sparrow',],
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
  {
    id: 'prz-sl-2',
    level: 'R',
    format: 'multiple-choice',
    title: 'Dzika przyroda obok nas',
    instructionPl:
      'Usłyszysz dwukrotnie trzy teksty. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania. W zadaniach 1–2 zaznacz jedną z liter: A, B albo C. W zadaniach 3–6 zaznacz jedną z liter: A, B, C albo D.',
    requirements: ['II.3', 'II.4', 'II.5', 'II.8', 'II.9'],
    readingSeconds: 90,
    recordings: [
      {
        id: 'prz-sl-2-r1',
        label: 'Tekst 1',
        lines: [
          { speaker: 'Pete', voice: 'gb-m-1', text: 'Morning, Jo. Your lawn’s looking… rather wild.' },
          { speaker: 'Jo', voice: 'gb-f-2', text: 'It’s No Mow May, Pete. I’m not cutting the grass all month. The flowers give the bees and butterflies something to feed on.' },
          { speaker: 'Pete', voice: 'gb-m-1', text: 'Hmm. Well, each to their own, I suppose. I just hope nobody thinks the house is empty.' },
          { speaker: 'Jo', voice: 'gb-f-2', text: 'Actually, the council is encouraging it this year. They’ve stopped mowing the grass along Mill Road, too.' },
          { speaker: 'Pete', voice: 'gb-m-1', text: 'Oh, so that’s why it’s so overgrown. I thought they’d just run out of money.' },
          { speaker: 'Jo', voice: 'gb-f-2', text: 'You should try it. Even a small patch makes a difference.' },
          { speaker: 'Pete', voice: 'gb-m-1', text: 'I’ll think about it. Though my wife would never forgive me if the dandelions got into her flowerbeds.' },
        ],
      },
      {
        id: 'prz-sl-2-r2',
        label: 'Tekst 2',
        lines: [
          {
            speaker: 'Reporter',
            voice: 'us-f-1',
            text: 'Thirty years ago there were no wolves at all in these hills. Today, according to the latest count by the national park, at least forty live here, in six packs. For ecologists, it’s a success story. For some farmers, it’s a nightmare. I’m on Harry Wells’s farm.',
          },
          {
            speaker: 'Harry',
            voice: 'us-m-1',
            text: 'Last fall I lost eleven sheep in one night. The compensation came eventually – eight months later. Look, I’m not saying wolves shouldn’t be here. They were here before us, fair enough. But the people who decided to protect them should share the cost, not leave it all to us. If you ask me, the government only cares about animals that look good in documentaries.',
          },
        ],
      },
      {
        id: 'prz-sl-2-r3',
        label: 'Tekst 3',
        lines: [
          {
            speaker: 'Guide',
            voice: 'gb-m-2',
            text: 'OK, everyone, gather round for a moment. You might notice that the path we’ve been following isn’t where the map at the entrance shows it. That’s because of the beavers. Two years ago they built a dam just upstream, and the whole meadow you can see over there flooded. Some visitors complain that it’s spoiled the walk. Personally, I’d say the beavers have done in two years what we couldn’t do in twenty: we’ve got kingfishers back, and three kinds of dragonfly that had never been recorded here before. Now, please keep your voices down as we cross the wooden boardwalk, and if you’ve got a dog, keep it on the lead – the otters have young at the moment. Oh, and that sign that says “No swimming”? That’s not a suggestion.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        recordingId: 'prz-sl-2-r1',
        prompt: 'What is Pete’s attitude to Jo’s uncut lawn?',
        options: ['He is enthusiastic and wants to do the same.', 'He is doubtful but polite about it.', 'He is annoyed and asks her to cut it.'],
        answer: 'B',
        evidence: 'Hmm. Well, each to their own, I suppose.',
        explanation: {
          pl: '„Each to their own” to grzeczny sposób, by okazać brak przekonania (II.3, nastawienie). Pete nie prosi o skoszenie trawy, a na koniec tylko „pomyśli o tym”.',
          ru: '«Each to their own» — вежливый способ показать, что он не убеждён. Пит не просит косить траву, а в конце лишь «подумает».',
        },
      },
      {
        id: '2',
        recordingId: 'prz-sl-2-r1',
        prompt: 'What does Pete find out from Jo?',
        options: ['The council has stopped cutting the grass along a road on purpose.', 'The council has no money left for parks.', 'Some of the houses in the street are empty.'],
        answer: 'A',
        evidence: 'Actually, the council is encouraging it this year. They’ve stopped mowing the grass along Mill Road, too.',
        explanation: {
          pl: 'Rada miasta celowo nie kosi trawy przy Mill Road. Brak pieniędzy to tylko błędne przypuszczenie Pete’a.',
          ru: 'Город намеренно не косит траву на Милл-роуд. Нехватка денег — лишь ошибочная догадка Пита.',
        },
      },
      {
        id: '3',
        recordingId: 'prz-sl-2-r2',
        prompt: 'Which of the following is stated as a fact, not an opinion?',
        options: [
          'The return of the wolves is a success.',
          'At least forty wolves now live in the area.',
          'The government only cares about attractive animals.',
          'Wolves have the right to live in the hills.',
        ],
        answer: 'B',
        evidence: 'according to the latest count by the national park, at least forty live here, in six packs',
        explanation: {
          pl: 'Liczba wilków pochodzi z oficjalnego liczenia, to fakt (II.8). A to ocena ekologów, C i D to opinie Harry’ego („If you ask me…”, „fair enough”).',
          ru: 'Число волков взято из официального подсчёта — это факт. A — оценка экологов, C и D — мнения Гарри.',
        },
      },
      {
        id: '4',
        recordingId: 'prz-sl-2-r2',
        prompt: 'What is Harry’s attitude towards the wolves?',
        options: [
          'He wants them to be removed from the area.',
          'He is not worried because he gets compensation.',
          'He thinks they are less dangerous than people say.',
          'He accepts them but feels the costs are unfairly shared.',
        ],
        answer: 'D',
        evidence: 'But the people who decided to protect them should share the cost, not leave it all to us.',
        explanation: {
          pl: 'Harry nie chce pozbyć się wilków („I’m not saying wolves shouldn’t be here”), ale uważa, że koszty ponoszą tylko rolnicy (II.3). Odszkodowanie przyszło po ośmiu miesiącach, więc B nie pasuje.',
          ru: 'Гарри не против волков, но считает, что расплачиваются только фермеры. Компенсация пришла через восемь месяцев, поэтому B не подходит.',
        },
      },
      {
        id: '5',
        recordingId: 'prz-sl-2-r3',
        prompt: 'Where is the guide speaking?',
        options: [
          'On a path in the reserve, during a walk.',
          'At the entrance to the reserve, before the walk.',
          'In a visitor centre, in front of a map.',
          'On a boat, during a river trip.',
        ],
        answer: 'A',
        evidence: 'You might notice that the path we’ve been following isn’t where the map at the entrance shows it.',
        explanation: {
          pl: 'Grupa jest już na ścieżce, a za chwilę przejdzie przez kładkę (II.4, miejsce). Mapa przy wejściu jest tylko wspomniana.',
          ru: 'Группа уже на тропе и скоро пойдёт по деревянному настилу. Карта у входа только упомянута.',
        },
      },
      {
        id: '6',
        recordingId: 'prz-sl-2-r3',
        prompt: 'What does the guide suggest about the “No swimming” sign?',
        options: ['Swimming is allowed in some parts of the reserve.', 'The sign was put up by mistake.', 'Visitors must obey the rule.', 'The water is too cold for swimming.'],
        answer: 'C',
        evidence: 'That’s not a suggestion.',
        explanation: {
          pl: '„That’s not a suggestion” znaczy, że to nie prośba, tylko zakaz, którego trzeba przestrzegać (II.9, informacja wyrażona pośrednio).',
          ru: '«That’s not a suggestion» значит, что это не просьба, а запрет, который нужно соблюдать.',
        },
      },
    ],
  },
];
