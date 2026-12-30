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
        options: ['visit the gallery on a Monday.', 'buy copies of the photos in the exhibition.', 'let the gallery copy their old photos.'],
        answer: 'C',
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
        options: ['She wanted to make her brother interested in books.', 'Her English teacher gave the class a writing project.', 'She hoped to sell them to a publisher.'],
        answer: 'A',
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
        options: ['She refused to make them.', 'They made the book much longer.', 'She now thinks they improved the book.'],
        answer: 'C',
        evidence: 'That was painful, but they were right. The book is much better now.',
        explanation: {
          pl: 'Skracanie było bolesne, ale Zoe przyznaje, że wydawnictwo miało rację. Książka stała się krótsza, nie dłuższa: wycięła około pięćdziesięciu stron.',
          ru: 'Сокращать было больно, но Зои признаёт, что издательство было право. Книга стала короче, а не длиннее: она вырезала около пятидесяти страниц.',
        },
      },
    ],
  },
  {
    id: 'kul-sl-2',
    level: 'R',
    format: 'speakers',
    title: 'Książka czy film?',
    instructionPl:
      'Usłyszysz dwukrotnie pięć wypowiedzi na temat ekranizacji książek. Do każdej wypowiedzi (1–5) dopasuj odpowiadające jej zdanie (A–F). Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.',
    requirements: ['II.3', 'II.5', 'II.9'],
    readingSeconds: 60,
    options: [
      { id: 'A', text: 'The speaker preferred the film because it left out parts of the book.' },
      { id: 'B', text: 'The speaker refuses to see a film so as not to spoil their own picture of a story.' },
      { id: 'C', text: 'The speaker discovered a book only after seeing a screen version of it.' },
      { id: 'D', text: 'The speaker thinks that changing the ending of a story was the right decision.' },
      { id: 'E', text: 'The speaker was disappointed with the choice of an actor.' },
      { id: 'F', text: 'The speaker criticises film studios for adapting only bestsellers.' },
    ],
    recordings: [
      {
        id: 'kul-sl-2-r1',
        label: 'Wypowiedzi 1–5',
        lines: [
          {
            speaker: 'Speaker 1',
            voice: 'gb-f-1',
            text: 'I’d never even heard of the novel. I watched the series on a long flight to Toronto, mostly because there was nothing else on, and by the second episode I was hooked. The lead actress was perfect, by the way. When we landed, I went straight to the airport bookshop and bought the book, all six hundred pages of it. I finished it in a week. Now I’ve read everything else the author has written, and I’d never have picked up any of it without that flight.',
          },
          {
            speaker: 'Speaker 2',
            voice: 'us-m-1',
            text: 'I’ve read the trilogy three times. In the books, the hero is this huge, bear-like man with a broken nose, someone people cross the street to avoid. And who did they cast? A slim, pretty boy who looks like he’s never been in a fight in his life. I just couldn’t take him seriously. To be fair, they kept the original ending, which I really appreciated, and the scenery was stunning. But every time he came on screen, I thought: that’s not him.',
          },
          {
            speaker: 'Speaker 3',
            voice: 'gb-m-2',
            text: 'I know this is a controversial thing to say, but the book drags. There are fifty pages about the weather in the first chapter alone, and a whole section about the hero’s cousins that goes absolutely nowhere. The director cut all of that, and the result is tight and exciting from start to finish. I went in expecting to be annoyed, as I usually am with adaptations, but for once I’d say the film is better than the novel.',
          },
          {
            speaker: 'Speaker 4',
            voice: 'us-f-1',
            text: 'My friends keep telling me I have to watch it. They’ve even offered to buy me the ticket. But I’ve had these characters in my head since I was twelve – I know exactly how they talk, what their kitchen looks like, everything. I don’t want somebody else’s faces replacing them. It’s not that I’m against adaptations in general; some are brilliant. It’s just that this book is too close to my heart. So, thanks, but no thanks.',
          },
          {
            speaker: 'Speaker 5',
            voice: 'gb-f-3',
            text: 'In the novel, the younger sister dies in the last chapter. In the film, she survives. Fans of the book were furious – there were angry posts all over the internet. But the novel was written seventy years ago, in a very different world. The director said she wanted young viewers to leave the cinema with some hope, and I think she had a point. It’s still the same story about loyalty and courage, and the new ending suits it better for today’s audience.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Wypowiedź 1',
        answer: 'C',
        evidence: 'When we landed, I went straight to the airport bookshop and bought the book',
        explanation: {
          pl: 'Mówiąca nie znała powieści, kupiła ją dopiero po obejrzeniu serialu w samolocie. Zdanie E nie pasuje: główna aktorka była „perfect”.',
          ru: 'Она не знала роман и купила его только после сериала в самолёте. E не подходит: главная актриса была «perfect».',
        },
      },
      {
        id: '2',
        prompt: 'Wypowiedź 2',
        answer: 'E',
        evidence: 'And who did they cast? A slim, pretty boy who looks like he’s never been in a fight in his life. I just couldn’t take him seriously.',
        explanation: {
          pl: 'Aktor w ogóle nie przypomina bohatera z książki i mówiący jest rozczarowany obsadą. Zdanie D nie pasuje: zakończenia nie zmieniono („they kept the original ending”).',
          ru: 'Актёр совсем не похож на героя книги, и он разочарован выбором. D не подходит: концовку не меняли.',
        },
      },
      {
        id: '3',
        prompt: 'Wypowiedź 3',
        answer: 'A',
        evidence: 'The director cut all of that, and the result is tight and exciting from start to finish. I went in expecting to be annoyed, as I usually am with adaptations, but for once I’d say the film is better than the novel.',
        explanation: {
          pl: 'Reżyser wyciął nudne fragmenty powieści, dlatego mówiący woli film.',
          ru: 'Режиссёр вырезал скучные части романа, поэтому ему больше нравится фильм.',
        },
      },
      {
        id: '4',
        prompt: 'Wypowiedź 4',
        answer: 'B',
        evidence: 'I don’t want somebody else’s faces replacing them.',
        explanation: {
          pl: 'Mówiąca nie pójdzie na film, bo nie chce, żeby twarze aktorów zastąpiły jej własne wyobrażenie bohaterów (II.9, odmowa wyrażona pośrednio: „thanks, but no thanks”). Nie wspomina o bestsellerach ani o tym, jak studia wybierają książki do ekranizacji, więc F nie pasuje.',
          ru: 'Она не пойдёт на фильм, чтобы лица актёров не заменили её собственное представление о героях. Она не говорит ни о бестселлерах, ни о том, как студии выбирают книги для экранизации, поэтому F не подходит.',
        },
      },
      {
        id: '5',
        prompt: 'Wypowiedź 5',
        answer: 'D',
        evidence: 'It’s still the same story about loyalty and courage, and the new ending suits it better for today’s audience.',
        explanation: {
          pl: 'W filmie siostra przeżyła, a mówiąca uważa, że to dobra zmiana dla dzisiejszych widzów (II.3, postawa). Wściekli byli fani książki, nie ona.',
          ru: 'В фильме сестра выживает, и она считает это удачным изменением для сегодняшних зрителей. Возмущались фанаты книги, а не она.',
        },
      },
    ],
  },
];
