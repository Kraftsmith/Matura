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
];
