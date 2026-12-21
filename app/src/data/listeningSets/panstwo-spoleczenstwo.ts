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
];
