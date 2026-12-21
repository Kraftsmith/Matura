import type { ListeningSet } from '../../types/index.ts';

/** Listening sets for „zywienie” (Spec - Egzamin i luki §9, stage 5.7). Texts written for this course, not taken from CKE papers. */
export const sets: ListeningSet[] = [
  {
    id: 'zyw-sl-1',
    level: 'P',
    format: 'speakers',
    title: 'Przy stole',
    instructionPl:
      'Usłyszysz dwukrotnie pięć wypowiedzi związanych z jedzeniem. Do każdej wypowiedzi (1–5) dopasuj odpowiadające jej zdanie (A–F). Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.',
    requirements: ['II.2'],
    readingSeconds: 45,
    options: [
      { id: 'A', text: 'This person found a change much easier than they had expected.' },
      { id: 'B', text: 'This person was given something for free after reporting a problem.' },
      { id: 'C', text: 'This person prepares their meals several days in advance.' },
      { id: 'D', text: 'This person was taught how to make something by a relative.' },
      { id: 'E', text: 'This person explains why their family changed the way they eat together.' },
      { id: 'F', text: 'This person stopped eating a certain food because a doctor told them to.' },
    ],
    recordings: [
      {
        id: 'zyw-sl-1-r1',
        label: 'Wypowiedzi 1–5',
        lines: [
          {
            speaker: 'Speaker 1',
            voice: 'gb-m-1',
            text: 'In January my sister challenged me to stop eating meat for a month. I agreed, but I was sure I’d give up after a week – I used to have chicken or sausages almost every day. To my surprise, it was no problem at all. I discovered lots of tasty dishes with beans and lentils, and I didn’t miss meat even once. The month finished ages ago, but I still haven’t gone back to eating it.',
          },
          {
            speaker: 'Speaker 2',
            voice: 'us-f-1',
            text: 'Last weekend I went to a new pizza place with my boyfriend for his birthday. It looked great, but we waited almost an hour for our food, and when the pizzas finally came, they were cold. I don’t usually complain, but this time I asked to see the manager. She was really apologetic. She took the pizzas back, brought us hot ones and gave us two desserts on the house. So in the end, the evening wasn’t so bad.',
          },
          {
            speaker: 'Speaker 3',
            voice: 'gb-f-1',
            text: 'I’m a student, and I don’t have much money or much time. So every Sunday afternoon I cook for the whole week. I make a big pot of soup, some rice and a vegetable curry, and I put everything into boxes in the fridge. Then from Monday to Friday I just take a box to university. It saves me a fortune, because I never buy expensive sandwiches on campus, and I don’t have to think about what to eat every day.',
          },
          {
            speaker: 'Speaker 4',
            voice: 'us-m-1',
            text: 'My grandma makes the best apple pie in the world. She lives in another country, so last year I asked her to teach me online. Every Sunday we had a video call: she cooked in her kitchen and I copied everything in mine. My first pies were a disaster, honestly. But she was very patient, and now my family says mine taste almost like hers. Next month I’m going to try her chocolate cake.',
          },
          {
            speaker: 'Speaker 5',
            voice: 'gb-f-2',
            text: 'In our house we used to eat dinner in front of the TV, or everyone was looking at their phone. Then my mum read an article which said that people who eat in front of a screen eat more and enjoy their food less. So now there’s one rule: no phones and no TV during dinner. To be honest, I hated it at the beginning, because I was bored. But now we actually talk to each other, and dinner has become my favourite part of the day.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Wypowiedź 1',
        answer: 'A',
        evidence: 'To my surprise, it was no problem at all.',
        explanation: {
          pl: 'Mówiący był pewien, że zrezygnuje po tygodniu, a okazało się to łatwe. Zdanie F nie pasuje: przestał jeść mięso, bo siostra rzuciła mu wyzwanie, nie z polecenia lekarza.',
          ru: 'Он был уверен, что сдастся через неделю, а оказалось легко. F не подходит: мясо он бросил на спор с сестрой, а не по совету врача.',
        },
      },
      {
        id: '2',
        prompt: 'Wypowiedź 2',
        answer: 'B',
        evidence: 'gave us two desserts on the house',
        explanation: {
          pl: '„On the house” znaczy „na koszt lokalu”, czyli za darmo. Mówiąca dostała desery po skardze na zimną pizzę.',
          ru: '«On the house» значит «за счёт заведения», то есть бесплатно. Десерты дали после жалобы на холодную пиццу.',
        },
      },
      {
        id: '3',
        prompt: 'Wypowiedź 3',
        answer: 'C',
        evidence: 'So every Sunday afternoon I cook for the whole week.',
        explanation: {
          pl: 'W niedzielę mówiąca gotuje na cały tydzień i pakuje jedzenie do pudełek.',
          ru: 'В воскресенье она готовит на всю неделю и раскладывает еду по контейнерам.',
        },
      },
      {
        id: '4',
        prompt: 'Wypowiedź 4',
        answer: 'D',
        evidence: 'My grandma makes the best apple pie in the world. She lives in another country, so last year I asked her to teach me online. Every Sunday we had a video call: she cooked in her kitchen and I copied everything in mine.',
        explanation: {
          pl: 'Babcia uczyła mówiącego piec szarlotkę przez rozmowy wideo. Zdanie A nie pasuje: pierwsze ciasta były „a disaster”, więc nie było łatwo.',
          ru: 'Бабушка учила его печь яблочный пирог по видеосвязи. A не подходит: первые пироги были «a disaster», легко не было.',
        },
      },
      {
        id: '5',
        prompt: 'Wypowiedź 5',
        answer: 'E',
        evidence: 'Then my mum read an article which said that people who eat in front of a screen eat more and enjoy their food less. So now there’s one rule: no phones and no TV during dinner.',
        explanation: {
          pl: 'Rodzina wprowadziła zasadę „bez telefonów i telewizora przy kolacji”, bo mama przeczytała artykuł. Zdanie A nie pasuje: na początku mówiąca tego nienawidziła.',
          ru: 'Семья ввела правило «без телефонов и телевизора за ужином», потому что мама прочитала статью. A не подходит: сначала ей это очень не нравилось.',
        },
      },
    ],
  },
];
