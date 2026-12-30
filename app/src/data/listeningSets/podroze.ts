import type { ListeningSet } from '../../types/index.ts';

/** Listening sets for „podroze” (Spec - Egzamin i luki §9, stage 5.7). Texts written for this course, not taken from CKE papers. */
export const sets: ListeningSet[] = [
  {
    id: 'pod-sl-1',
    level: 'P',
    format: 'speakers',
    title: 'Wspomnienia z podróży',
    instructionPl:
      'Usłyszysz dwukrotnie pięć wypowiedzi związanych z podróżowaniem. Do każdej wypowiedzi (1–5) dopasuj odpowiadające jej zdanie (A–F). Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.',
    requirements: ['II.2', 'II.3'],
    readingSeconds: 45,
    options: [
      { id: 'A', text: 'This person is sorry that they travelled without insurance.' },
      { id: 'B', text: 'This person was disappointed with their accommodation.' },
      { id: 'C', text: 'This person prefers not to plan their trips in detail.' },
      { id: 'D', text: 'This person missed a connection because of a delay.' },
      { id: 'E', text: 'This person advises visiting popular places outside the main tourist season.' },
      { id: 'F', text: 'This person has changed the way they usually travel.' },
    ],
    recordings: [
      {
        id: 'pod-sl-1-r1',
        label: 'Wypowiedzi 1–5',
        lines: [
          {
            speaker: 'Speaker 1',
            voice: 'gb-m-1',
            text: 'Last summer my brother and I went to Italy by train. Everything was planned to the minute. But our first train left Kraków forty minutes late because of a problem with the signals, and we arrived in Vienna ten minutes after our connecting train to Italy had left. There wasn’t another one until the next morning, so we spent the night in a cheap hotel near the station. We didn’t have travel insurance, but luckily the railway company paid for the room, so it didn’t cost us anything.',
          },
          {
            speaker: 'Speaker 2',
            voice: 'gb-f-3',
            text: 'I booked a room in a small hotel by the sea for our wedding anniversary. On the website there were photos of a bright room with a balcony and a view of the beach. In reality, our window looked out onto a car park, the shower was either freezing or boiling, and there was loud music from the bar downstairs until two in the morning. For the price we paid, I expected much more. Next time I’ll read the guests’ reviews, not just look at the pictures.',
          },
          {
            speaker: 'Speaker 3',
            voice: 'gb-f-2',
            text: 'I’d always dreamt of seeing Rome, so I finally went there in August. Big mistake. I queued for two hours in the heat to get into the Colosseum, and at the Trevi Fountain there were so many people that I couldn’t even get close enough to take a photo. Rome is beautiful, but if you want to enjoy its famous sights, go in November or February, when it’s much quieter. In the summer, it’s better to choose a smaller town that isn’t in every guidebook.',
          },
          {
            speaker: 'Speaker 4',
            voice: 'us-m-1',
            text: 'My friends book every hostel months in advance and have a timetable for every single day. That’s not for me. I usually buy a one-way ticket and decide where to go next when I get there. I ask local people for tips, and that’s how I found a tiny fishing village in Portugal where I spent the best week of my life. Sure, sometimes I end up sleeping somewhere awful because everything else is full, but I’d never swap that freedom for a fixed plan.',
          },
          {
            speaker: 'Speaker 5',
            voice: 'gb-f-1',
            text: 'For years I flew everywhere, even to visit my aunt in Edinburgh, which is only a few hours away. Then last spring all the flights were cancelled because of a strike, so I had to take the train. I was surprised how much I enjoyed it: I read a whole novel, watched the countryside go by and arrived right in the city centre, with no security queues. Since then I’ve gone by train whenever I can. It takes a bit longer, but it’s much more relaxing.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Wypowiedź 1',
        answer: 'D',
        evidence: 'we arrived in Vienna ten minutes after our connecting train to Italy had left',
        explanation: {
          pl: 'Pierwszy pociąg się spóźnił, więc mówiący nie zdążył na przesiadkę do Włoch. Zdanie A nie pasuje: nie miał ubezpieczenia, ale niczego nie żałuje, bo za hotel zapłaciła kolej („luckily… it didn’t cost us anything”).',
          ru: 'Первый поезд опоздал, и он не успел на пересадку. A не подходит: страховки не было, но он ни о чём не жалеет, потому что за гостиницу заплатила железная дорога.',
        },
      },
      {
        id: '2',
        prompt: 'Wypowiedź 2',
        answer: 'B',
        evidence: 'In reality, our window looked out onto a car park, the shower was either freezing or boiling, and there was loud music from the bar downstairs until two in the morning. For the price we paid, I expected much more.',
        explanation: {
          pl: 'Pokój wyglądał zupełnie inaczej niż na zdjęciach: widok na parking, zepsuty prysznic, hałas z baru. Mówiąca oczekiwała dużo więcej za tę cenę, czyli była rozczarowana noclegiem.',
          ru: 'Номер оказался совсем не таким, как на фото: вид на парковку, плохой душ, шум из бара. За такие деньги она ждала большего, то есть жильё её разочаровало.',
        },
      },
      {
        id: '3',
        prompt: 'Wypowiedź 3',
        answer: 'E',
        evidence: 'if you want to enjoy its famous sights, go in November or February, when it’s much quieter',
        explanation: {
          pl: 'W sierpniu w Rzymie były tłumy i kolejki, dlatego mówiąca radzi zwiedzać słynne miejsca w listopadzie lub lutym. Zdanie C nie pasuje: mowa o porze roku, a nie o planowaniu podróży.',
          ru: 'В августе в Риме толпы и очереди, поэтому она советует ехать к знаменитым местам в ноябре или феврале. C не подходит: речь о сезоне, а не о планировании поездки.',
        },
      },
      {
        id: '4',
        prompt: 'Wypowiedź 4',
        answer: 'C',
        evidence: 'I usually buy a one-way ticket and decide where to go next when I get there.',
        explanation: {
          pl: 'Mówiący nie rezerwuje noclegów z góry i decyduje o trasie na miejscu. Wspomina, że czasem śpi w okropnym miejscu, ale to nie jest główna myśl, więc zdanie B nie pasuje.',
          ru: 'Он не бронирует жильё заранее и решает, куда ехать, на месте. Он упоминает, что иногда ночует в ужасных местах, но это не главная мысль, поэтому B не подходит.',
        },
      },
      {
        id: '5',
        prompt: 'Wypowiedź 5',
        answer: 'F',
        evidence: 'Since then I’ve gone by train whenever I can.',
        explanation: {
          pl: 'Kiedyś mówiąca wszędzie latała samolotem, a teraz jeździ pociągiem, kiedy tylko może. Zdanie D nie pasuje: loty odwołano z powodu strajku, ale nie spóźniła się na żadną przesiadkę.',
          ru: 'Раньше она везде летала, а теперь, когда может, ездит поездом. D не подходит: рейсы отменили из-за забастовки, но ни на какую пересадку она не опоздала.',
        },
      },
    ],
  },
  {
    id: 'pod-sl-2',
    level: 'R',
    format: 'sentence-completion',
    title: 'Do Singapuru bez samolotu',
    instructionPl:
      'Usłyszysz dwukrotnie rozmowę z podróżniczką. Na podstawie informacji zawartych w nagraniu uzupełnij luki w zdaniach 1–4, tak aby jak najbardziej precyzyjnie oddać sens wysłuchanego tekstu. Luki należy uzupełnić w języku angielskim.',
    requirements: ['II.5', 'II.7'],
    readingSeconds: 45,
    recordings: [
      {
        id: 'pod-sl-2-r1',
        label: 'Rozmowa',
        lines: [
          { speaker: 'Interviewer', voice: 'us-m-1', text: 'Freya Hollis has just got back from a rather long journey: London to Singapore without getting on a plane once. Freya, why put yourself through that?' },
          {
            speaker: 'Freya',
            voice: 'gb-f-2',
            text: 'Everyone asks me that. Partly for environmental reasons, obviously, although I’m not against flying – I flew to Lisbon for a wedding last year. But to be honest, it all began as a bet. A friend of mine bet me fifty pounds that I couldn’t get as far as Istanbul without flying. I got there in four days and thought, well, why stop now?',
          },
          { speaker: 'Interviewer', voice: 'us-m-1', text: 'How long did the whole trip take?' },
          {
            speaker: 'Freya',
            voice: 'gb-f-2',
            text: 'Nine weeks, door to door. Mostly trains, quite a few long-distance buses, and one ferry across the Caspian Sea, which was supposed to take one day and took three, because the ship doesn’t leave the port until it’s full.',
          },
          { speaker: 'Interviewer', voice: 'us-m-1', text: 'Three days! You must have been furious.' },
          {
            speaker: 'Freya',
            voice: 'gb-f-2',
            text: 'At first, yes. But you can’t argue with a ship. In the end I spent those days playing cards with lorry drivers, and I learnt more Russian on that boat than in a whole year of evening classes.',
          },
          { speaker: 'Interviewer', voice: 'us-m-1', text: 'Was it more expensive than flying?' },
          {
            speaker: 'Freya',
            voice: 'gb-f-2',
            text: 'Much more, if you count everything – about three times the price of a plane ticket, mostly because of hotels and visas. I was lucky: my employer let me work remotely for most of the trip, so I was answering emails on trains across Kazakhstan. And I travelled light, just one small backpack. I wore the same three T-shirts for nine weeks, and my mum refused to hug me when I got home until I’d had a shower.',
          },
          { speaker: 'Interviewer', voice: 'us-m-1', text: 'Was there a low point?' },
          {
            speaker: 'Freya',
            voice: 'gb-f-2',
            text: 'Definitely. Someone stole my passport from my bag in a café in Almaty. The embassy staff were brilliant, but getting a new passport and a new visa for China held me up for ten days.',
          },
          { speaker: 'Interviewer', voice: 'us-m-1', text: 'Would you recommend travelling like this?' },
          {
            speaker: 'Freya',
            voice: 'gb-f-2',
            text: 'Not if you’re in a hurry. But if you’ve got the time, travelling overland means you actually see the landscape, the food and the languages change, little by little. When you fly, you skip all of that.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Freya’s journey started as a result of a ___ with a friend.',
        answer: ['bet', 'wager', 'dare', 'challenge', '50-pound bet', 'fifty-pound bet', 'fifty pound bet', 'bet of fifty pounds', 'bet of £50', '£50 bet'],
        answerLanguage: 'en',
        evidence: 'But to be honest, it all began as a bet.',
        explanation: {
          pl: 'Podróż zaczęła się od zakładu o 50 funtów. Ochrona środowiska to tylko część powodów („partly”) i nie ma związku ze znajomym.',
          ru: 'Поездка началась с пари на 50 фунтов. Экология — лишь «partly» и с другом не связана.',
        },
      },
      {
        id: '2',
        prompt: 'The ferry journey took longer than planned because the ship only leaves when ___.',
        answer: ['it is full', 'it’s full', 'it is completely full', 'it’s completely full', 'the ship is full', 'the ferry is full', 'the boat is full', 'it fills up', 'it gets full', 'it has filled up', 'it is full up', 'it’s full up', 'all the places are taken', 'all the space is taken', 'it is fully loaded', 'it’s fully loaded', 'full', 'completely full', 'fully loaded', 'the ship’s full', 'the ferry’s full', 'the boat’s full', 'it’s filled up', 'it has been filled', 'it is at full capacity', 'it reaches full capacity', 'all the spaces are taken'],
        answerLanguage: 'en',
        evidence: 'because the ship doesn’t leave the port until it’s full',
        explanation: {
          pl: '„Doesn’t leave until it’s full” = odpływa dopiero wtedy, gdy jest pełny (II.7). Trzeba przekształcić przeczenie z „until” na zdanie twierdzące.',
          ru: '«Doesn’t leave until it’s full» = отплывает, только когда заполнен. Отрицание с «until» нужно превратить в утверждение.',
        },
      },
      {
        id: '3',
        prompt: 'While she was on the ferry, Freya improved her ___.',
        answer: ['Russian', 'knowledge of Russian','Russian language skills', 'Russian skills', 'command of Russian', 'ability to speak Russian', 'spoken Russian', 'Russian a lot', 'fluency in Russian', 'proficiency in Russian', 'understanding of Russian', 'knowledge of the Russian language', 'command of the Russian language'],
        answerLanguage: 'en',
        evidence: 'I learnt more Russian on that boat than in a whole year of evening classes',
        explanation: {
          pl: 'Na promie nauczyła się więcej rosyjskiego niż przez rok kursu. Gra w karty z kierowcami to sposób, nie to, co poprawiła.',
          ru: 'На пароме она выучила больше русского, чем за год курсов. Игра в карты — способ, а не то, что она улучшила.',
        },
      },
      {
        id: '4',
        prompt: 'Getting new documents after the theft delayed Freya by ___ days.',
        answer: ['ten', '10', 'ten days', '10 days'],
        answerLanguage: 'en',
        strict: true,
        evidence: 'getting a new passport and a new visa for China held me up for ten days',
        explanation: {
          pl: '„Held me up for ten days” = opóźniło mnie o dziesięć dni. Dziewięć tygodni to czas całej podróży, a trzy dni dotyczą promu.',
          ru: '«Held me up for ten days» = задержало на десять дней. Девять недель — вся поездка, три дня — паром.',
        },
      },
    ],
  },
];
