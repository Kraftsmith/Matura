import type { ListeningSet } from '../../types/index.ts';

/** Listening sets for „kultura” (Spec - Egzamin i luki §9, stage 5.7). Texts written for this course, not taken from CKE papers. */
export const sets: ListeningSet[] = [
  {
    id: 'kul-sl-1',
    level: 'P',
    format: 'multiple-choice',
    title: 'Teatr, galeria, książka',
    instructionPl:
      'Usłyszysz dwukrotnie trzy teksty. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania. Zaznacz literę A, B albo C.',
    requirements: ['II.3', 'II.5'],
    readingSeconds: 60,
    recordings: [
      {
        id: 'kul-sl-1-r1',
        label: 'Tekst 1',
        lines: [
          { speaker: 'Emma', voice: 'gb-f-1', text: 'Sam, have you got the tickets for Saturday’s concert yet?' },
          {
            speaker: 'Sam',
            voice: 'gb-m-1',
            text: 'Bad news, I’m afraid. I went online at nine this morning, but they were all gone in about ten minutes. There are some on other websites, but they cost three times as much.',
          },
          {
            speaker: 'Emma',
            voice: 'gb-f-1',
            text: 'Oh no. Well, we’re not paying that. What about the new musical at the Grand Theatre? My cousin saw it last week and said the dancing was amazing.',
          },
          { speaker: 'Sam', voice: 'gb-m-1', text: 'A musical? Hmm, I’m not sure it’s my thing. But OK, I’ll give it a try. Are there any seats left?' },
          {
            speaker: 'Emma',
            voice: 'gb-f-1',
            text: 'Let me check… Yes, there are a few on Saturday evening, but only in the back row. Or there are much better seats on Sunday afternoon.',
          },
          { speaker: 'Sam', voice: 'gb-m-1', text: 'I’ve got football practice on Sunday. Let’s take the back row. The theatre isn’t that big anyway.' },
          { speaker: 'Emma', voice: 'gb-f-1', text: 'Great, I’ll book them now.' },
        ],
      },
      {
        id: 'kul-sl-1-r2',
        label: 'Tekst 2',
        lines: [
          {
            speaker: 'Presenter',
            voice: 'gb-f-2',
            text: 'And now our weekly look at what’s on in town. If you haven’t been to the Riverside Gallery yet, this is the month to go. Its new exhibition, Our Street, doesn’t have a single picture by a professional photographer. Every one of the two hundred photos was taken by people who live here, from the nineteen-fifties until today: weddings, shop windows, the old tram, kids playing in the snow. Entry is free, and the gallery is open every day except Monday. And here’s the best part: the exhibition is still growing. If you have old family photos of the town at home, the gallery wants to see them. Bring them in any Saturday morning, the staff will scan them and give them straight back to you, and the best ones will go on the walls in the spring. So go through those old albums. Your grandparents’ pictures could be the next stars of the show.',
          },
        ],
      },
      {
        id: 'kul-sl-1-r3',
        label: 'Tekst 3',
        lines: [
          { speaker: 'Interviewer', voice: 'gb-m-2', text: 'Zoe, you’re only seventeen and your first novel is already in the bookshops. How did it all start?' },
          {
            speaker: 'Zoe',
            voice: 'gb-f-3',
            text: 'Honestly, it started as a joke. My little brother refused to read anything, so I began writing short funny stories about a dragon who’s scared of fire, and I read him one chapter every night. After a few months I had nearly two hundred pages. My English teacher read them and said I should send them to a publisher.',
          },
          { speaker: 'Interviewer', voice: 'gb-m-2', text: 'And the publisher said yes straight away?' },
          {
            speaker: 'Zoe',
            voice: 'gb-f-3',
            text: 'Oh no! Three publishers said no. The fourth one liked it, but they asked me to cut about fifty pages and make the ending happier. That was painful, but they were right. The book is much better now.',
          },
          { speaker: 'Interviewer', voice: 'gb-m-2', text: 'Are you writing a second one?' },
          { speaker: 'Zoe', voice: 'gb-f-3', text: 'I am, but slowly. I’ve got my final exams this year, so I only write at weekends.' },
        ],
      },
    ],
    items: [
      {
        id: '1',
        recordingId: 'kul-sl-1-r1',
        prompt: 'Why won’t Emma and Sam go to the concert?',
        options: ['Sam has football practice that day.', 'They can’t get tickets at a normal price.', 'Emma’s cousin told them it wasn’t good.'],
        answer: 'B',
        evidence: 'they were all gone in about ten minutes. There are some on other websites, but they cost three times as much.',
        explanation: {
          pl: 'Bilety wyprzedano, a na innych stronach kosztują trzy razy więcej. Trening Sam ma w niedzielę, a kuzynka chwaliła musical, nie koncert.',
          ru: 'Билеты раскупили, а на других сайтах они втрое дороже. Тренировка у Сэма в воскресенье, а кузина хвалила мюзикл, а не концерт.',
        },
      },
      {
        id: '2',
        recordingId: 'kul-sl-1-r1',
        prompt: 'Which tickets will Emma book?',
        options: ['Seats at the back of the theatre on Saturday.', 'Good seats for Sunday afternoon.', 'More expensive tickets for the concert.'],
        answer: 'A',
        evidence: 'I’ve got football practice on Sunday. Let’s take the back row.',
        explanation: {
          pl: 'W sobotę zostały tylko miejsca w ostatnim rzędzie, a lepsze są w niedzielę, ale Sam ma wtedy trening, więc wybierają ostatni rząd w sobotę.',
          ru: 'В субботу остались только места в последнем ряду, лучшие — в воскресенье, но у Сэма тренировка, поэтому берут последний ряд в субботу.',
        },
      },
      {
        id: '3',
        recordingId: 'kul-sl-1-r2',
        prompt: 'What is true about the photos in the exhibition?',
        options: ['They were taken by a well-known local photographer.', 'They were taken by people from the town.', 'They show only how the town looks today.'],
        answer: 'B',
        evidence: 'Every one of the two hundred photos was taken by people who live here',
        explanation: {
          pl: 'Zdjęcia zrobili mieszkańcy miasta. Na wystawie nie ma ani jednej fotografii zawodowca, a zdjęcia pochodzą z różnych lat, od lat pięćdziesiątych do dziś.',
          ru: 'Снимки сделали жители города. Ни одной работы профессионала нет, а фото охватывают годы с пятидесятых до сегодняшнего дня.',
        },
      },
      {
        id: '4',
        recordingId: 'kul-sl-1-r2',
        prompt: 'The speaker wants listeners to',
        options: ['visit the gallery on a Monday.', 'let the gallery copy their old photos.', 'buy copies of the photos in the exhibition.'],
        answer: 'B',
        evidence: 'If you have old family photos of the town at home, the gallery wants to see them. Bring them in any Saturday morning, the staff will scan them and give them straight back to you',
        explanation: {
          pl: 'Prowadząca zachęca, żeby przynieść stare zdjęcia: galeria je zeskanuje i od razu odda (II.3, intencja nadawcy). W poniedziałki galeria jest zamknięta.',
          ru: 'Ведущая призывает принести старые фото: галерея их отсканирует и сразу вернёт. По понедельникам галерея закрыта.',
        },
      },
      {
        id: '5',
        recordingId: 'kul-sl-1-r3',
        prompt: 'Why did Zoe start writing stories?',
        options: ['Her English teacher gave the class a writing project.', 'She wanted to make her brother interested in books.', 'She hoped to sell them to a publisher.'],
        answer: 'B',
        evidence: 'My little brother refused to read anything, so I began writing short funny stories',
        explanation: {
          pl: 'Brat nie chciał niczego czytać, więc Zoe pisała dla niego zabawne opowiadania. Nauczycielka przeczytała je dopiero później i poradziła wysłać je do wydawnictwa.',
          ru: 'Брат ничего не хотел читать, и Зои писала для него смешные рассказы. Учительница прочитала их позже и посоветовала отправить в издательство.',
        },
      },
      {
        id: '6',
        recordingId: 'kul-sl-1-r3',
        prompt: 'What does Zoe say about the changes the publisher asked for?',
        options: ['She refused to make them.', 'She now thinks they improved the book.', 'They made the book much longer.'],
        answer: 'B',
        evidence: 'That was painful, but they were right. The book is much better now.',
        explanation: {
          pl: 'Skracanie było bolesne, ale Zoe przyznaje, że wydawnictwo miało rację. Książka stała się krótsza, nie dłuższa: wycięła około pięćdziesięciu stron.',
          ru: 'Сокращать было больно, но Зои признаёт, что издательство было право. Книга стала короче, а не длиннее: она вырезала около пятидесяти страниц.',
        },
      },
    ],
  },
];
