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
  {
    id: 'zyw-sl-2',
    level: 'R',
    format: 'sentence-completion',
    title: 'Restauracja bez odpadów',
    instructionPl:
      'Usłyszysz dwukrotnie rozmowę z właścicielką restauracji. Na podstawie informacji zawartych w nagraniu uzupełnij luki w zdaniach 1–4, tak aby jak najbardziej precyzyjnie oddać sens wysłuchanego tekstu. Luki należy uzupełnić w języku angielskim.',
    requirements: ['II.3', 'II.5', 'II.7'],
    readingSeconds: 45,
    recordings: [
      {
        id: 'zyw-sl-2-r1',
        label: 'Rozmowa',
        lines: [
          { speaker: 'Interviewer', voice: 'gb-m-2', text: 'My guest today is Nadia Brooks, whose restaurant in Bristol throws away almost nothing. Nadia, how did it all start?' },
          {
            speaker: 'Nadia',
            voice: 'gb-f-1',
            text: 'Out of embarrassment, really. Years ago I worked in a big hotel kitchen, and at the end of every night we’d fill five or six bin bags with perfectly good food. Nobody seemed to care. The worst night was after a wedding, when we threw away a whole three-tier cake that nobody had even touched. I used to go home feeling ashamed of myself. So when I opened my own place, I promised myself it would be different.',
          },
          { speaker: 'Interviewer', voice: 'gb-m-2', text: 'So how does it work in practice?' },
          {
            speaker: 'Nadia',
            voice: 'gb-f-1',
            text: 'The menu changes every day, depending on what wasn’t used the day before. So yesterday’s bread becomes today’s pudding, and vegetable peelings go into the soup stock. The only thing we can’t really use is coffee grounds, and those go to a local gardener for compost.',
          },
          { speaker: 'Interviewer', voice: 'gb-m-2', text: 'Doesn’t all that extra work make your food more expensive?' },
          {
            speaker: 'Nadia',
            voice: 'gb-f-1',
            text: 'You’d think so, but it’s the other way round. Because we use everything, we buy less, and our food bills are about a third lower than when we opened. We also buy “ugly” vegetables straight from farmers – carrots with two legs, bent courgettes – the ones supermarkets refuse to sell. They taste exactly the same, and the farmers are glad they don’t have to throw them away.',
          },
          { speaker: 'Interviewer', voice: 'gb-m-2', text: 'Don’t customers find a menu that changes every day a bit frustrating?' },
          {
            speaker: 'Nadia',
            voice: 'gb-f-1',
            text: 'Some did at the start. We had a few regulars who wanted to order their favourite dish every Friday, and they weren’t happy when it disappeared. But now most people say the surprise is the main reason they come back. They never know what they’re going to get.',
          },
          { speaker: 'Interviewer', voice: 'gb-m-2', text: 'Any tips for listeners at home?' },
          {
            speaker: 'Nadia',
            voice: 'gb-f-1',
            text: 'Before you go shopping, take a photo of the inside of your fridge. It sounds silly, but it stops you buying a third bag of carrots when you’ve already got two at home. And trust your nose, not just the date on the packet. “Best before” isn’t the same as “use by”. A yoghurt a day past its best-before date is usually perfectly fine.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Nadia opened a zero-waste restaurant because she felt ___ about the food thrown away in the hotel kitchen.',
        answer: ['embarrassed', 'ashamed', 'very embarrassed', 'really embarrassed', 'so embarrassed', 'deeply embarrassed', 'very ashamed', 'really ashamed', 'so ashamed', 'deeply ashamed', 'ashamed of herself', 'embarrassed and ashamed', 'guilty', 'embarrassment', 'shame'],
        answerLanguage: 'en',
        evidence: 'Out of embarrassment, really. Years ago I worked in a big hotel kitchen, and at the end of every night we’d fill five or six bin bags with perfectly good food.',
        explanation: {
          pl: 'Nadia mówi o wstydzie: „Out of embarrassment” i „I used to go home feeling ashamed of myself” (II.3, uczucia nadawcy). Pasuje każde słowo o tym znaczeniu.',
          ru: 'Надя говорит о стыде: «Out of embarrassment» и «feeling ashamed of myself». Подходит любое слово с этим значением.',
        },
      },
      {
        id: '2',
        prompt: 'The dishes served each day depend on the food that ___ the day before.',
        answer: ['wasn’t used', 'was not used', 'had not been used', 'hadn’t been used', 'wasn’t used up', 'was not used up', 'hadn’t been used up', 'had not been used up', 'was left over', 'was left', 'was left over from', 'was left unused', 'remained', 'was unused', 'they didn’t use', 'they did not use', 'they hadn’t used', 'they had not used', 'the kitchen didn’t use', 'the kitchen did not use', 'the restaurant didn’t use', 'the restaurant did not use'],
        answerLanguage: 'en',
        evidence: 'The menu changes every day, depending on what wasn’t used the day before.',
        explanation: {
          pl: 'Menu zależy od tego, czego nie zużyto poprzedniego dnia: chleb staje się deserem, obierki trafiają do bulionu.',
          ru: 'Меню зависит от того, что не использовали накануне: хлеб становится десертом, очистки идут в бульон.',
        },
      },
      {
        id: '3',
        prompt: 'At first, some regular customers were unhappy because they could no longer ___ every Friday.',
        answer: ['order their favourite dish', 'have their favourite dish', 'eat their favourite dish', 'get their favourite dish', 'order their favorite dish', 'have their favorite dish', 'eat their favorite dish', 'get their favorite dish', 'order the same dish', 'have the same dish', 'eat the same dish', 'order the same thing', 'have the same meal', 'order the same meal', 'eat the same meal', 'get the same meal', 'get the same dish', 'order their favourite meal', 'have their favourite meal', 'eat their favourite meal', 'get their favourite meal', 'order their favorite meal', 'have their favorite meal', 'eat their favorite meal', 'get their favorite meal'],
        answerLanguage: 'en',
        evidence: 'We had a few regulars who wanted to order their favourite dish every Friday, and they weren’t happy when it disappeared.',
        explanation: {
          pl: 'Stali goście chcieli co piątek zamawiać ulubione danie, a ono zniknęło z karty (II.7, wniosek). Teraz większości gości niespodzianka się podoba, więc niezadowolenie dotyczy tylko początku.',
          ru: 'Постоянные гости хотели каждую пятницу заказывать любимое блюдо, а оно исчезло из меню. Теперь сюрприз нравится большинству.',
        },
      },
      {
        id: '4',
        prompt: 'Nadia suggests taking a photo of your fridge so that you don’t ___.',
        answer: [
          'buy things you already have',
          'buy food you already have',
          'buy what you already have',
          'buy products you already have',
          'buy something you already have',
          'buy things you already have at home',
          'buy food you already have at home',
          'buy what you already have at home',
          'buy products you already have at home',
          'buy something you already have at home',
          'buy things you’ve already got',
          'buy food you’ve already got',
          'buy what you’ve already got',
          'buy something you’ve already got',
          'buy things you’ve already got at home',
          'buy food you’ve already got at home',
          'buy the same things twice',
          'buy the same food twice',
          'buy food twice',
          'buy duplicates',
        ],
        answerLanguage: 'en',
        evidence: 'it stops you buying a third bag of carrots when you’ve already got two at home',
        explanation: {
          pl: 'Zdjęcie lodówki chroni przed kupowaniem tego, co już masz w domu. Marchewki to tylko przykład, więc odpowiedź „buy carrots” jest za wąska.',
          ru: 'Фото холодильника не даёт покупать то, что уже есть дома. Морковь — лишь пример, поэтому ответ «buy carrots» слишком узкий.',
        },
      },
    ],
  },
];
