import type { ListeningSet } from '../../types/index.ts';

/** Listening sets for „miejsce-zamieszkania” (Spec - Egzamin i luki §9, stage 5.7). Texts written for this course, not taken from CKE papers. */
export const sets: ListeningSet[] = [
  {
    id: 'dom-sl-1',
    level: 'P',
    format: 'speakers',
    title: 'Gdzie mieszkam',
    instructionPl:
      'Usłyszysz dwukrotnie pięć wypowiedzi związanych z miejscem zamieszkania. Do każdej wypowiedzi (1–5) dopasuj odpowiadające jej zdanie (A–F). Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.',
    requirements: ['II.2'],
    readingSeconds: 45,
    options: [
      { id: 'A', text: 'This person accepts a disadvantage of their home because of where it is.' },
      { id: 'B', text: 'This person describes how a problem with household chores was solved.' },
      { id: 'C', text: 'This person helped to improve their home with their own hands.' },
      { id: 'D', text: 'This person intends to move away from the place where they live.' },
      { id: 'E', text: 'This person had a disagreement with the owner of their home.' },
      { id: 'F', text: 'This person regrets choosing the home they live in now.' },
    ],
    recordings: [
      {
        id: 'dom-sl-1-r1',
        label: 'Wypowiedzi 1–5',
        lines: [
          {
            speaker: 'Speaker 1',
            voice: 'gb-f-1',
            text: 'My flat is right in the city centre, on the second floor above a little café. On Friday and Saturday nights it gets really noisy outside, with people laughing and shouting until two in the morning. I’ve bought some good earplugs, though, and I sleep fine. The thing is, I can walk to work in ten minutes, the cinema is round the corner and I don’t need a car at all. For that, I can live with a bit of noise. I wouldn’t swap it for a quiet house in the suburbs.',
          },
          {
            speaker: 'Speaker 2',
            voice: 'us-m-1',
            text: 'I share an apartment with three other students. At the beginning, it was a disaster. Nobody took out the trash, the dishes stayed in the sink for days and we argued about it all the time. In the end, we sat down together and made a list of jobs on the fridge. Every week each of us has different tasks, like vacuuming or cleaning the bathroom. It sounds boring, but it really works. The kitchen’s actually clean now, and we haven’t had an argument for months.',
          },
          {
            speaker: 'Speaker 3',
            voice: 'gb-m-1',
            text: 'Last year my parents bought an old house on the edge of town. It was in a terrible state: the walls were dark brown and the kitchen was from the nineteen-seventies. A builder told us it would cost a fortune to repair everything, so we decided to do most of it ourselves. I spent the whole summer holiday painting walls and fixing the floor in my room with my dad. It was hard work, but now when I look at my bedroom I feel proud.',
          },
          {
            speaker: 'Speaker 4',
            voice: 'us-f-1',
            text: 'I live in a tiny village in the mountains. It’s beautiful, and I had a great childhood here, climbing trees and swimming in the lake. But now I’m seventeen and, honestly, there’s nothing to do. The bus to town only goes twice a day, and the last one leaves at six. All my friends from school live far away. As soon as I finish school, I’m going to rent a room in the city and study there. I’ll miss the views, but I need more life around me.',
          },
          {
            speaker: 'Speaker 5',
            voice: 'gb-f-2',
            text: 'I rent a small flat from an older man who lives downstairs. In November the heating stopped working, and I rang him at least five times. He kept saying he’d send someone, but nobody came. I was wearing two jumpers and a hat indoors! In the end I told him I wouldn’t pay the rent until it was fixed. He was furious, and we had a big argument on the stairs. The heating was repaired the next day, but we still don’t really speak to each other.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Wypowiedź 1',
        answer: 'A',
        evidence: 'The thing is, I can walk to work in ten minutes, the cinema is round the corner and I don’t need a car at all. For that, I can live with a bit of noise.',
        explanation: {
          pl: 'Hałas to wada mieszkania, ale mówiąca go akceptuje, bo wszędzie ma blisko: „For that, I can live with a bit of noise”. Zdanie F nie pasuje: nie zamieniłaby mieszkania na dom na przedmieściach.',
          ru: 'Шум — минус квартиры, но она с ним мирится, потому что всё рядом. F не подходит: она не променяла бы квартиру на дом в пригороде.',
        },
      },
      {
        id: '2',
        prompt: 'Wypowiedź 2',
        answer: 'B',
        evidence: 'In the end, we sat down together and made a list of jobs on the fridge. Every week each of us has different tasks, like vacuuming or cleaning the bathroom. It sounds boring, but it really works.',
        explanation: {
          pl: 'Współlokatorzy kłócili się o sprzątanie, a potem ustalili listę obowiązków i problem zniknął. Zdanie E nie pasuje: kłótnie były ze współlokatorami, nie z właścicielem.',
          ru: 'Соседи ссорились из-за уборки, потом составили список обязанностей, и проблема ушла. E не подходит: ссорились с соседями, а не с хозяином.',
        },
      },
      {
        id: '3',
        prompt: 'Wypowiedź 3',
        answer: 'C',
        evidence: 'I spent the whole summer holiday painting walls and fixing the floor in my room with my dad.',
        explanation: {
          pl: 'Mówiący sam malował ściany i naprawiał podłogę. Zdanie F nie pasuje: dom był w złym stanie, ale chłopak nie żałuje, jest dumny ze swojego pokoju.',
          ru: 'Он сам красил стены и чинил пол. F не подходит: дом был в плохом состоянии, но он не жалеет, а гордится своей комнатой.',
        },
      },
      {
        id: '4',
        prompt: 'Wypowiedź 4',
        answer: 'D',
        evidence: 'As soon as I finish school, I’m going to rent a room in the city and study there.',
        explanation: {
          pl: 'Po szkole mówiąca wyprowadzi się do miasta. Zdanie F nie pasuje: miała we wsi szczęśliwe dzieciństwo i nie żałuje, że tam mieszka.',
          ru: 'После школы она переедет в город. F не подходит: детство в деревне было счастливым, о жизни там она не жалеет.',
        },
      },
      {
        id: '5',
        prompt: 'Wypowiedź 5',
        answer: 'E',
        evidence: 'He was furious, and we had a big argument on the stairs.',
        explanation: {
          pl: '„A big argument” to kłótnia z właścicielem mieszkania, od którego mówiąca je wynajmuje. Zdanie B nie pasuje: problemem było ogrzewanie, nie obowiązki domowe.',
          ru: '«A big argument» — ссора с хозяином квартиры, которую она снимает. B не подходит: проблема была с отоплением, а не с домашними делами.',
        },
      },
    ],
  },
];
