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
  {
    id: 'zp-sl-2',
    level: 'R',
    format: 'multiple-choice',
    title: 'Rodzina i przyjaciele',
    instructionPl:
      'Usłyszysz dwukrotnie trzy teksty. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania. W zadaniach 1–2 zaznacz jedną z liter: A, B albo C. W zadaniach 3–6 zaznacz jedną z liter: A, B, C albo D.',
    requirements: ['II.3', 'II.4', 'II.5', 'II.8', 'II.9'],
    readingSeconds: 90,
    recordings: [
      {
        id: 'zp-sl-2-r1',
        label: 'Tekst 1',
        lines: [
          { speaker: 'Lucy', voice: 'gb-f-1', text: 'Tom, it’s me. About Mum and Dad’s anniversary. I know we said a surprise party at the restaurant, but I’ve been thinking. Dad hates surprises. Remember his sixtieth? He spent the whole evening looking like a rabbit in the headlights.' },
          { speaker: 'Tom', voice: 'gb-m-1', text: 'Ha, true. So what, we call the whole thing off?' },
          { speaker: 'Lucy', voice: 'gb-f-1', text: 'No, no. What if we just tell them it’s a family dinner, but don’t say who’s coming? Aunt Rosa flying in from Madrid could still be a surprise. Just one, not twenty people jumping out from behind the curtains.' },
          { speaker: 'Tom', voice: 'gb-m-1', text: 'Fine by me. Though Rosa’s flight lands at six, and the table’s booked for seven.' },
          { speaker: 'Lucy', voice: 'gb-f-1', text: 'It’s tight, but it’s doable. I’ll pick her up from the airport, and you keep them busy with drinks.' },
        ],
      },
      {
        id: 'zp-sl-2-r2',
        label: 'Tekst 2',
        lines: [
          { speaker: 'Presenter', voice: 'gb-m-2', text: 'Why is it so hard to make friends as an adult? My guest is psychologist Dr Amira Shah. Amira, is it really that hard?' },
          {
            speaker: 'Dr Shah',
            voice: 'us-f-1',
            text: 'For many people, yes. In a survey we ran last year, one in five adults said they hadn’t made a single new friend in the past five years. I’d argue that’s a much bigger problem than most people realise, because loneliness affects our health as much as smoking. And honestly, I think social media makes it worse: it gives us the feeling of contact without the real thing.',
          },
          { speaker: 'Presenter', voice: 'gb-m-2', text: 'The usual advice is: just join a club.' },
          {
            speaker: 'Dr Shah',
            voice: 'us-f-1',
            text: 'It’s not bad advice exactly, but it misses half the point. Going once or twice won’t do it. Friendship needs time – lots of hours spent together. So the trick is to keep turning up, week after week, even on the evenings when you’d much rather stay at home on the sofa.',
          },
        ],
      },
      {
        id: 'zp-sl-2-r3',
        label: 'Tekst 3',
        lines: [
          {
            speaker: 'Ben',
            voice: 'us-m-1',
            text: 'Good evening, everyone. For those who don’t know me, I’m Ben, and I’ve had the questionable honour of being Jake’s friend since we were seven. Jake’s dad told me to keep this short, and Emma’s brother has promised to cut the microphone if I mention a certain holiday in Spain, so I’ll do my best. When Jake first told me about Emma, I’ll be honest: I gave it three weeks. Jake had had a long series of what we’ll politely call short-lived romances. But then he cancelled our fishing trip for her. In twenty years, he had never once cancelled our fishing trip. That’s when I knew this was serious. So please raise your glasses to Jake and Emma.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        recordingId: 'zp-sl-2-r1',
        prompt: 'Why does Lucy want to change the plan for the anniversary?',
        options: ['The restaurant has cancelled their booking.', 'She thinks their father would not enjoy a big surprise.', 'Their aunt will not be able to come.'],
        answer: 'B',
        evidence: 'Dad hates surprises.',
        explanation: {
          pl: 'Tata nie lubi niespodzianek, co Lucy pamięta z jego sześćdziesiątych urodzin. Ciocia Rosa przyjeżdża, więc C nie pasuje.',
          ru: 'Папа не любит сюрпризы — Люси помнит его шестидесятилетие. Тётя Роза приезжает, поэтому C не подходит.',
        },
      },
      {
        id: '2',
        recordingId: 'zp-sl-2-r1',
        prompt: 'What do Lucy and Tom finally decide?',
        options: ['To cancel the celebration.', 'To keep one guest’s arrival secret.', 'To book the table for a later time.'],
        answer: 'B',
        evidence: 'Aunt Rosa flying in from Madrid could still be a surprise.',
        explanation: {
          pl: 'Zostaje kolacja rodzinna z jedną niespodzianką: przyjazdem cioci. Godzina jest „tight, but doable”, więc rezerwacji nie przesuwają. Odwołanie odrzucają: „No, no”.',
          ru: 'Остаётся семейный ужин с одним сюрпризом — приездом тёти. Время «tight, but doable», бронь не переносят. Отмену отвергают: «No, no».',
        },
      },
      {
        id: '3',
        recordingId: 'zp-sl-2-r2',
        prompt: 'Which of the following is stated as a fact, not an opinion?',
        options: [
          'Loneliness among adults is a bigger problem than people think.',
          'Social media makes it harder for adults to form real friendships.',
          'In a survey, a fifth of adults had made no new friends for five years.',
          'Joining a club is the best way to make new friends.',
        ],
        answer: 'C',
        evidence: 'In a survey we ran last year, one in five adults said they hadn’t made a single new friend in the past five years.',
        explanation: {
          pl: 'Wynik ankiety to fakt (II.8). A i B to opinie Dr Shah: „I’d argue…”, „I think…”. D nie pada w nagraniu.',
          ru: 'Результат опроса — факт. A и B — мнения доктора Шах: «I’d argue…», «I think…». D в записи не звучит.',
        },
      },
      {
        id: '4',
        recordingId: 'zp-sl-2-r2',
        prompt: 'What is Dr Shah’s attitude to the advice to join a club?',
        options: ['She thinks it is completely useless.', 'She thinks it is only part of the answer.', 'She supports it without reservation.', 'She thinks it suits only young people.'],
        answer: 'B',
        evidence: 'It’s not bad advice exactly, but it misses half the point.',
        explanation: {
          pl: 'Rada „nie jest zła”, ale niepełna: trzeba też regularnie przychodzić (II.3, nastawienie). Dlatego ani A, ani C.',
          ru: 'Совет «неплохой», но неполный: нужно ещё регулярно приходить. Поэтому ни A, ни C.',
        },
      },
      {
        id: '5',
        recordingId: 'zp-sl-2-r3',
        prompt: 'The speaker is',
        options: ['the groom’s father.', 'the bride’s brother.', 'the groom’s best friend.', 'the organiser of the wedding.'],
        answer: 'C',
        evidence: 'I’m Ben, and I’ve had the questionable honour of being Jake’s friend since we were seven.',
        explanation: {
          pl: 'Ben jest przyjacielem pana młodego od dzieciństwa i wygłasza toast (II.4, uczestnicy). Ojciec Jake’a i brat Emmy są tylko wspomniani.',
          ru: 'Бен — друг жениха с детства и произносит тост. Отец Джейка и брат Эммы только упомянуты.',
        },
      },
      {
        id: '6',
        recordingId: 'zp-sl-2-r3',
        prompt: 'What does Ben suggest about Jake’s past?',
        options: ['He did not like going on holiday.', 'His earlier relationships did not last long.', 'He met Emma on a fishing trip.', 'He found it hard to make friends.'],
        answer: 'B',
        evidence: 'Jake had had a long series of what we’ll politely call short-lived romances.',
        explanation: {
          pl: '„Short-lived romances” i „I gave it three weeks” sugerują, że wcześniejsze związki Jake’a szybko się kończyły (II.9). Wyprawę na ryby Jake odwołał dla Emmy, a nie tam ją poznał.',
          ru: '«Short-lived romances» и «I gave it three weeks» намекают, что прежние отношения Джейка быстро заканчивались. Рыбалку он отменил ради Эммы, а не там её встретил.',
        },
      },
    ],
  },
];
