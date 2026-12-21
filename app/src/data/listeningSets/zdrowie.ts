import type { ListeningSet } from '../../types/index.ts';

/** Listening sets for „zdrowie” (Spec - Egzamin i luki §9, stage 5.7). Texts written for this course, not taken from CKE papers. */
export const sets: ListeningSet[] = [
  {
    id: 'zd-sl-1',
    level: 'P',
    format: 'speakers',
    title: 'Jak dbamy o zdrowie',
    instructionPl:
      'Usłyszysz dwukrotnie pięć wypowiedzi związanych ze zdrowiem. Do każdej wypowiedzi (1–5) dopasuj odpowiadające jej zdanie (A–F). Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.',
    requirements: ['II.2', 'II.3'],
    readingSeconds: 45,
    options: [
      { id: 'A', text: 'This person describes how they hurt themselves.' },
      { id: 'B', text: 'This person says that talking about their problems helped them.' },
      { id: 'C', text: 'This person did not expect a medical appointment to be so easy.' },
      { id: 'D', text: 'This person changed their diet after a visit to the doctor.' },
      { id: 'E', text: 'This person warns against using medicines without checking first.' },
      { id: 'F', text: 'This person gives advice on how to sleep better.' },
    ],
    recordings: [
      {
        id: 'zd-sl-1-r1',
        label: 'Wypowiedzi 1–5',
        lines: [
          {
            speaker: 'Speaker 1',
            voice: 'gb-f-3',
            text: 'In the spring before my final exams, I couldn’t sleep, I kept getting headaches and I was snapping at everyone. I didn’t tell anybody how I felt because I thought they’d say I was being weak. In the end my older sister noticed and made me sit down and talk. Just saying everything out loud made me feel so much lighter. She didn’t give me any magic advice, but knowing someone understood really helped me get through that time.',
          },
          {
            speaker: 'Speaker 2',
            voice: 'us-m-1',
            text: 'It happened in the last minute of a basketball game. I jumped for the ball, came down on another player’s foot and my ankle twisted under me. I heard a crack, but I thought it was just a sprain, so I kept walking on it for two days. When it got really swollen, my dad drove me to the emergency room, and the X-ray showed a broken bone. I spent six weeks on crutches, and I missed the end of the season.',
          },
          {
            speaker: 'Speaker 3',
            voice: 'gb-m-2',
            text: 'I’ve worked in a pharmacy for fifteen years, and I see the same mistakes every week. People take two different painkillers at the same time without realising they contain the same thing. Or they ask for antibiotics for a cold, which won’t help at all, because colds are caused by viruses. My message is simple: read the leaflet, and if you’re taking more than one medicine, ask a doctor or a pharmacist first. It only takes a minute, and it can save you from serious problems.',
          },
          {
            speaker: 'Speaker 4',
            voice: 'gb-f-1',
            text: 'Last winter I was tired all the time. I fell asleep on the bus and could hardly concentrate at school. My doctor did a blood test, and it turned out I didn’t have enough iron. She asked what I usually ate, and I was embarrassed to tell her: no breakfast, crisps at school and an energy drink in the afternoon. Now I have porridge every morning, I eat a lot more beans, vegetables and fish, and I’ve given up energy drinks completely. I feel like a different person.',
          },
          {
            speaker: 'Speaker 5',
            voice: 'us-f-1',
            text: 'A few weeks ago I got a strange red rash on my arms. Our family doctor couldn’t see me for ten days, so my mom suggested an online appointment. I was sure it would be useless. I mean, how can a doctor check you through a screen? But I sent some photos, talked to the doctor on a video call from my bedroom, and ten minutes later the prescription was on my phone. The cream worked in three days. I couldn’t believe how simple it was.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Wypowiedź 1',
        answer: 'B',
        evidence: 'Just saying everything out loud made me feel so much lighter.',
        explanation: {
          pl: 'Rozmowa z siostrą pomogła mówiącej poradzić sobie ze stresem przed egzaminami. Zdanie F nie pasuje: mówiąca wspomina, że nie mogła spać, ale nie daje rad, jak lepiej spać.',
          ru: 'Разговор с сестрой помог ей справиться со стрессом перед экзаменами. F не подходит: она говорит, что не могла спать, но советов, как лучше спать, не даёт.',
        },
      },
      {
        id: '2',
        prompt: 'Wypowiedź 2',
        answer: 'A',
        evidence: 'I jumped for the ball, came down on another player’s foot and my ankle twisted under me.',
        explanation: {
          pl: 'Mówiący opowiada, jak w czasie meczu koszykówki złamał kość w kostce. Był w szpitalu, ale nie mówi, że wizyta była łatwa, więc zdanie C nie pasuje.',
          ru: 'Он рассказывает, как во время баскетбольного матча сломал кость в лодыжке. В больнице он был, но не говорит, что это было просто, поэтому C не подходит.',
        },
      },
      {
        id: '3',
        prompt: 'Wypowiedź 3',
        answer: 'E',
        evidence: 'if you’re taking more than one medicine, ask a doctor or a pharmacist first',
        explanation: {
          pl: 'Farmaceuta ostrzega przed łączeniem leków i braniem antybiotyków na przeziębienie oraz radzi najpierw zapytać lekarza lub farmaceutę (II.3, intencja nadawcy).',
          ru: 'Фармацевт предупреждает, что нельзя смешивать лекарства и пить антибиотики от простуды, и советует сначала спросить врача или фармацевта.',
        },
      },
      {
        id: '4',
        prompt: 'Wypowiedź 4',
        answer: 'D',
        evidence: 'Now I have porridge every morning, I eat a lot more beans, vegetables and fish, and I’ve given up energy drinks completely.',
        explanation: {
          pl: 'Badanie krwi u lekarza wykazało brak żelaza, więc mówiąca zmieniła sposób odżywiania. Zdanie F nie pasuje: zasypiała w autobusie, ale nie mówi, jak lepiej spać.',
          ru: 'Анализ крови показал нехватку железа, и она изменила питание. F не подходит: она засыпала в автобусе, но не советует, как лучше спать.',
        },
      },
      {
        id: '5',
        prompt: 'Wypowiedź 5',
        answer: 'C',
        evidence: 'I couldn’t believe how simple it was.',
        explanation: {
          pl: 'Mówiąca była pewna, że wizyta online się nie uda, a dostała receptę po dziesięciu minutach. Zdanie D nie pasuje: dostała krem, nie zmieniła diety.',
          ru: 'Она была уверена, что онлайн-консультация бесполезна, а рецепт пришёл через десять минут. D не подходит: ей выписали крем, диету она не меняла.',
        },
      },
    ],
  },
];
