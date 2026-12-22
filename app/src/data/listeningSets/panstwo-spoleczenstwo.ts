import type { ListeningSet } from '../../types/index.ts';

/** Listening sets for „panstwo-spoleczenstwo” (Spec - Egzamin i luki §9, stage 5.7). Texts written for this course, not taken from CKE papers. */
export const sets: ListeningSet[] = [
  {
    id: 'pan-sl-1',
    level: 'P',
    format: 'speakers',
    title: 'Razem dla innych',
    instructionPl:
      'Usłyszysz dwukrotnie pięć wypowiedzi związanych z życiem społecznym. Do każdej wypowiedzi (1–5) dopasuj odpowiadające jej zdanie (A–F). Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.',
    requirements: ['II.2'],
    readingSeconds: 45,
    options: [
      { id: 'A', text: 'This person started helping others because of a family experience.' },
      { id: 'B', text: 'This person explains why people of their age should vote.' },
      { id: 'C', text: 'This person describes a successful action by local residents.' },
      { id: 'D', text: 'This person describes the difficulties of settling in a new country.' },
      { id: 'E', text: 'This person is disappointed that the authorities ignored people’s requests.' },
      { id: 'F', text: 'This person believes that small donations can make a big difference.' },
    ],
    recordings: [
      {
        id: 'pan-sl-1-r1',
        label: 'Wypowiedzi 1–5',
        lines: [
          {
            speaker: 'Speaker 1',
            voice: 'gb-m-1',
            text: 'I turned eighteen in March, just before the local elections. Lots of my friends didn’t bother to vote. They said it’s pointless because politicians never listen to young people. But I think it’s the other way round: politicians don’t listen to us because so few of us vote. If more people my age turned up at the polling station, they’d have to take our ideas seriously. So I went, and I’ll go every time.',
          },
          {
            speaker: 'Speaker 2',
            voice: 'us-f-1',
            text: 'When we moved here for my husband’s job three years ago, I didn’t speak a word of the language. Simple things were a nightmare: filling in forms at the town hall, talking to the kids’ teachers, even buying medicine. I felt like a child again. It’s much better now. I go to evening classes twice a week and I’ve made some local friends, but I still sometimes feel like a guest rather than someone who really belongs here.',
          },
          {
            speaker: 'Speaker 3',
            voice: 'gb-f-2',
            text: 'When my grandmother was in hospital after her operation, she was often lonely, because we could only visit at weekends. But every afternoon a volunteer came to her ward to chat and read the newspaper to her. Grandma talked about her all the time. After Grandma came home, I decided I wanted to do the same for someone else. Now I spend every Saturday morning at the hospital, playing cards and chatting with patients who don’t get many visitors.',
          },
          {
            speaker: 'Speaker 4',
            voice: 'gb-m-2',
            text: 'For almost a year the street lights in our road didn’t work, and it was really dark and dangerous in winter. People had called the council many times, but nothing happened. So one evening a few of us knocked on every door and collected signatures from over sixty families. We took the petition to a council meeting, and three of us spoke there. Two weeks later, workers came and fixed the lights. It showed me what neighbours can achieve together.',
          },
          {
            speaker: 'Speaker 5',
            voice: 'us-m-1',
            text: 'Many people think charity is only for the rich. I don’t agree. Last winter a family in our town lost everything in a fire. At school we decided that each student would give just the price of a coffee, which isn’t much at all. But there are eight hundred of us, so in one week we had enough to buy them beds, a fridge and warm clothes. Never think that the little you can give doesn’t matter.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Wypowiedź 1',
        answer: 'B',
        evidence: 'If more people my age turned up at the polling station, they’d have to take our ideas seriously.',
        explanation: {
          pl: 'Mówiący przekonuje, że młodzi powinni chodzić na wybory, bo wtedy politycy zaczną ich słuchać. Zdanie E nie pasuje: to koledzy narzekają, że politycy nie słuchają, a on się z nimi nie zgadza.',
          ru: 'Он убеждает, что молодым нужно ходить на выборы, тогда политики начнут их слушать. E не подходит: жалуются его друзья, а он с ними не согласен.',
        },
      },
      {
        id: '2',
        prompt: 'Wypowiedź 2',
        answer: 'D',
        evidence: 'Simple things were a nightmare: filling in forms at the town hall, talking to the kids’ teachers, even buying medicine.',
        explanation: {
          pl: 'Mówiąca przeprowadziła się do innego kraju i nie znała języka, dlatego proste sprawy były dla niej bardzo trudne.',
          ru: 'Она переехала в другую страну, не зная языка, и даже простые дела давались ей очень тяжело.',
        },
      },
      {
        id: '3',
        prompt: 'Wypowiedź 3',
        answer: 'A',
        evidence: 'After Grandma came home, I decided I wanted to do the same for someone else.',
        explanation: {
          pl: 'Wolontariuszka odwiedzała babcię w szpitalu, więc mówiąca postanowiła sama zostać wolontariuszką. Powodem jest doświadczenie rodziny, a nie pieniądze, więc zdanie F nie pasuje.',
          ru: 'Волонтёр навещала бабушку в больнице, и она решила сама стать волонтёром. Причина — семейный опыт, а не деньги, поэтому F не подходит.',
        },
      },
      {
        id: '4',
        prompt: 'Wypowiedź 4',
        answer: 'C',
        evidence: 'Two weeks later, workers came and fixed the lights. It showed me what neighbours can achieve together.',
        explanation: {
          pl: 'Sąsiedzi zebrali podpisy pod petycją i latarnie naprawiono, czyli akcja się udała. Zdanie E pasuje tylko do początku: urząd długo nie reagował, ale w końcu spełnił prośbę mieszkańców.',
          ru: 'Соседи собрали подписи, и фонари починили, то есть акция удалась. E подходит только к началу: власти долго не реагировали, но в итоге выполнили просьбу.',
        },
      },
      {
        id: '5',
        prompt: 'Wypowiedź 5',
        answer: 'F',
        evidence: 'Never think that the little you can give doesn’t matter.',
        explanation: {
          pl: 'Każdy uczeń dał niewiele, ale razem kupili rodzinie łóżka, lodówkę i ubrania. Mówiący nie zaczął pomagać z powodu przeżyć rodziny, więc zdanie A nie pasuje.',
          ru: 'Каждый ученик дал совсем немного, но вместе они купили семье кровати, холодильник и одежду. A не подходит: семейного опыта здесь нет.',
        },
      },
    ],
  },
  {
    id: 'pan-sl-2',
    level: 'R',
    format: 'sentence-completion',
    title: 'Młodzieżowa rada miasta',
    instructionPl:
      'Usłyszysz dwukrotnie rozmowę z przewodniczącym młodzieżowej rady miasta. Na podstawie informacji zawartych w nagraniu uzupełnij luki w zdaniach 1–4, tak aby jak najbardziej precyzyjnie oddać sens wysłuchanego tekstu. Luki należy uzupełnić w języku angielskim.',
    requirements: ['II.5', 'II.7'],
    readingSeconds: 45,
    recordings: [
      {
        id: 'pan-sl-2-r1',
        label: 'Rozmowa',
        lines: [
          {
            speaker: 'Interviewer',
            voice: 'gb-f-1',
            text: 'Last month our town council gave its youth council something it had never had before: real money. Fifty thousand pounds, to be spent on projects chosen by young people. Leo Marsh, who’s seventeen, chairs the youth council. Leo, how did you persuade the adults?',
          },
          {
            speaker: 'Leo',
            voice: 'gb-m-2',
            text: 'Honestly, it took two years. At first, the councillors would listen to us politely and then do absolutely nothing. What changed things was a survey we organised ourselves. We asked over two thousand teenagers what they needed, and once we put the results in front of the council, they couldn’t really ignore us any more.',
          },
          { speaker: 'Interviewer', voice: 'gb-f-1', text: 'And what did the teenagers ask for?' },
          {
            speaker: 'Leo',
            voice: 'gb-m-2',
            text: 'Everyone expected a skatepark. That actually came third. Number one was somewhere warm and free to spend time after school – a place where you don’t have to buy a coffee to be allowed to stay. Number two was better lighting on the path to the station.',
          },
          { speaker: 'Interviewer', voice: 'gb-f-1', text: 'So what’s happening with the money?' },
          {
            speaker: 'Leo',
            voice: 'gb-m-2',
            text: 'We’re turning the basement of the old library into a youth centre. And young people are deciding everything, from the furniture to the opening hours. We vote online, and anyone between thirteen and nineteen who lives in the town can take part.',
          },
          { speaker: 'Interviewer', voice: 'gb-f-1', text: 'When will it open?' },
          {
            speaker: 'Leo',
            voice: 'gb-m-2',
            text: 'If the builders keep to the schedule, in September, just after the summer holidays. We wanted it ready for the summer, but the basement needed new windows, and the fire inspector insisted on a second exit. The hardest part, though, has been getting people my age to vote. Only about four hundred took part in the first vote, on the name of the centre. Since then we’ve been going round schools at lunchtime with tablets, and the last vote got almost two thousand.',
          },
          { speaker: 'Interviewer', voice: 'gb-f-1', text: 'Some people say teenagers aren’t responsible enough to manage public money.' },
          {
            speaker: 'Leo',
            voice: 'gb-m-2',
            text: 'I understand that. But we’re not doing it on our own. A council officer checks every single payment before it goes out. And frankly, if you want young people to vote when they turn eighteen, you have to show them that their voice counts before that.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'It was ___ that finally made the councillors take the youth council seriously.',
        answer: [
          'a survey',
          'the survey',
          'their survey',
          'their own survey',
          'the results of a survey',
          'the results of the survey',
          'the results of their survey',
          'the survey results',
          'a survey of teenagers',
          'a survey of over two thousand teenagers',
          'a survey of over 2000 teenagers',
          'a survey they organised themselves',
          'a survey they organized themselves',
          'the results of a survey of teenagers',
          'organising a survey',
          'organizing a survey',
          'doing a survey',
          'conducting a survey',
          'running a survey',
          'a survey of over 2,000 teenagers',
          'a survey among teenagers',
        ],
        answerLanguage: 'en',
        evidence: 'What changed things was a survey we organised ourselves.',
        explanation: {
          pl: 'Przełomem była ankieta wśród ponad dwóch tysięcy nastolatków, której wyników rada nie mogła zignorować. Wcześniej radni tylko grzecznie słuchali.',
          ru: 'Переломом стал опрос более двух тысяч подростков: его результаты совет не мог проигнорировать. До этого депутаты лишь вежливо слушали.',
        },
      },
      {
        id: '2',
        prompt: 'The most popular request was for a warm place where young people could stay after school without having to ___.',
        answer: ['buy anything', 'buy something', 'buy a coffee', 'buy coffee', 'pay', 'pay anything', 'pay for anything', 'spend money', 'spend any money', 'pay for a coffee', 'order anything', 'order a coffee', 'order coffee', 'spend anything', 'pay to stay'],
        answerLanguage: 'en',
        evidence: 'a place where you don’t have to buy a coffee to be allowed to stay',
        explanation: {
          pl: 'Na pierwszym miejscu było darmowe, ciepłe miejsce, gdzie nie trzeba nic kupować, żeby zostać. Skatepark był dopiero trzeci, a oświetlenie drugie.',
          ru: 'На первом месте — тёплое бесплатное место, где не нужно ничего покупать, чтобы остаться. Скейтпарк был третьим, освещение — вторым.',
        },
      },
      {
        id: '3',
        prompt: 'Every payment from the youth budget is ___ by a council officer.',
        answer: ['checked', 'approved', 'controlled', 'verified', 'monitored', 'supervised', 'checked and approved', 'inspected', 'checked first', 'checked beforehand', 'checked before it goes out', 'checked before going out'],
        answerLanguage: 'en',
        evidence: 'A council officer checks every single payment before it goes out.',
        explanation: {
          pl: 'Urzędnik sprawdza każdą płatność. Zdanie wymaga strony biernej: „is checked by”.',
          ru: 'Чиновник проверяет каждый платёж. Нужен пассив: «is checked by».',
        },
      },
      {
        id: '4',
        prompt: 'Leo believes that if teenagers see that their opinion matters, they are more likely to ___.',
        answer: [
          'vote when they turn eighteen',
          'vote when they turn 18',
          'vote once they turn eighteen',
          'vote once they turn 18',
          'vote when they are eighteen',
          'vote when they are 18',
          'vote at eighteen',
          'vote at 18',
          'vote at the age of eighteen',
          'vote at the age of 18',
          'vote in elections',
          'vote in elections when they turn eighteen',
          'vote in elections when they turn 18',
          'take part in elections',
          'vote when they become adults',
          'vote as adults',
          'vote when they grow up',
          'vote later in life',
        ],
        answerLanguage: 'en',
        evidence: 'if you want young people to vote when they turn eighteen, you have to show them that their voice counts before that',
        explanation: {
          pl: 'Leo uważa, że młodzi, którzy wcześnie zobaczą, że ich głos się liczy, chętniej pójdą głosować jako osiemnastolatkowie (II.7, wniosek).',
          ru: 'Лео считает, что подростки, рано увидевшие, что их голос важен, охотнее пойдут голосовать в восемнадцать.',
        },
      },
    ],
  },
];
