import type { ReadingSet } from '../../types/index.ts';

/** Reading sets for „zywienie” (Spec - Egzamin i luki §8, stage 4.7). Texts written for this course, not taken from CKE papers. */
export const sets: ReadingSet[] = [
  {
    id: 'zyw-czyt-1',
    level: 'P',
    format: 'headings',
    title: 'Szkolna kawiarnia',
    instructionPl:
      'Przeczytaj tekst, z którego usunięto nagłówki akapitów. Dobierz właściwy nagłówek (A–F) do każdego akapitu (1–4). Wpisz odpowiednią literę obok numeru akapitu. Uwaga: dwa nagłówki zostały podane dodatkowo i nie pasują do żadnego akapitu.',
    requirements: ['III.1'],
    texts: [
      {
        title: 'The café where students are the chefs',
        body: [
          'Two years ago, the only food you could buy at Westfield High School came from two vending machines in the main hall. They sold crisps, chocolate bars and sweet fizzy drinks. ‘By eleven o’clock I was hungry and in a bad mood, and the only choice was another bag of crisps,’ remembers sixteen-year-old Ella. So when the head teacher asked students for ideas to improve the school, Ella and her friends suggested something unusual: a café run by the students themselves.',
          'The first challenge was the menu. The students wanted the food to be healthy, but they knew that nobody would buy it if it looked like hospital food. A local chef and a dietitian helped them. Together they created simple, colourful dishes: chicken and vegetable wraps, fruit salads, soups and homemade muesli bars with very little sugar. ‘We tested every recipe on our classmates first,’ says Ella. ‘If they didn’t finish it, it didn’t go on the menu.’',
          'The opening day, however, was a disaster. The students had prepared far too few sandwiches, the queue reached the end of the corridor, and the coffee machine broke after twenty minutes. Some customers left without buying anything. That evening the team met and made a list of everything that had gone wrong. After that, they started preparing food the evening before, organised two separate queues and asked a parent to repair the machine.',
          'Today the café serves about two hundred students a day, and the vending machines are gone. The café makes a small profit, which pays for school trips, but for the students the money is not the most important thing. ‘I can cook now, I know how to work in a team, and I’m not afraid of talking to strangers,’ says Ella. ‘You can’t learn that from a textbook.’',
        ].join('\n\n'),
      },
    ],
    options: [
      { id: 'A', text: 'A famous chef opens a school restaurant' },
      { id: 'B', text: 'Nothing good to eat at break time' },
      { id: 'C', text: 'Earning money for school trips' },
      { id: 'D', text: 'Healthy, but still tasty' },
      { id: 'E', text: 'More than just a way to make money' },
      { id: 'F', text: 'Mistakes that taught them a lesson' },
    ],
    items: [
      {
        id: '1',
        prompt: 'Akapit 1',
        answer: 'B',
        evidence: 'the only food you could buy at Westfield High School came from two vending machines in the main hall. They sold crisps, chocolate bars and sweet fizzy drinks. ‘By eleven o’clock I was hungry and in a bad mood, and the only choice was another bag of crisps,’ remembers sixteen-year-old Ella.',
        explanation: {
          pl: 'Akapit opisuje problem: w szkole można było kupić tylko chipsy, batony i słodkie napoje z automatów, więc uczniowie byli głodni.',
          ru: 'Абзац описывает проблему: в школе можно было купить только чипсы, шоколадки и сладкие напитки из автоматов, поэтому ученики ходили голодными.',
        },
      },
      {
        id: '2',
        prompt: 'Akapit 2',
        answer: 'D',
        evidence: 'The students wanted the food to be healthy, but they knew that nobody would buy it if it looked like hospital food.',
        explanation: {
          pl: 'Uczniowie chcieli, żeby jedzenie było zdrowe, ale też smaczne i atrakcyjne, i testowali przepisy na kolegach. Nagłówek A nie pasuje: lokalny kucharz tylko pomagał, nie otworzył restauracji.',
          ru: 'Ученики хотели, чтобы еда была полезной, но и вкусной, и проверяли рецепты на одноклассниках. A не подходит: местный повар только помогал, ресторан он не открывал.',
        },
      },
      {
        id: '3',
        prompt: 'Akapit 3',
        answer: 'F',
        evidence: 'That evening the team met and made a list of everything that had gone wrong. After that, they started preparing food the evening before, organised two separate queues and asked a parent to repair the machine.',
        explanation: {
          pl: 'Pierwszy dzień był katastrofą, ale zespół spisał błędy i wprowadził zmiany, czyli wyciągnął z nich naukę.',
          ru: 'Первый день был катастрофой, но команда записала ошибки и внесла изменения, то есть извлекла из них урок.',
        },
      },
      {
        id: '4',
        prompt: 'Akapit 4',
        answer: 'E',
        evidence: 'for the students the money is not the most important thing',
        explanation: {
          pl: 'Główna myśl: kawiarnia daje uczniom więcej niż pieniądze, bo uczą się gotować, pracować w zespole i rozmawiać z obcymi. Nagłówek C to tylko szczegół akapitu, a tekst wprost mówi, że pieniądze nie są najważniejsze.',
          ru: 'Главная мысль: кафе даёт ученикам больше, чем деньги: они учатся готовить, работать в команде и говорить с незнакомыми. C — лишь деталь абзаца, а в тексте прямо сказано, что деньги не главное.',
        },
      },
    ],
  },
  {
    id: 'zyw-czyt-2',
    level: 'P',
    format: 'multiple-choice',
    title: 'Zeszyt z przepisami',
    instructionPl: 'Przeczytaj tekst. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią tekstu. Zakreśl literę A, B, C albo D.',
    requirements: ['III.2', 'III.4', 'III.7'],
    texts: [
      {
        title: 'Gran’s Notebook',
        literary: true,
        body: [
          'The notebook was older than my mum. Its cover was held together with tape, and the pages had spots of oil and something that looked like beetroot juice. On the first page, in Gran’s careful handwriting, it said: Recipes – do not lend to anyone!',
          '‘You can borrow it, Tom,’ Gran had said on the phone, ‘but only because it’s for a good cause.’ The good cause was Mum’s fortieth birthday. Dad was taking her to the cinema, and I had three hours to prepare a surprise dinner: Gran’s famous mushroom soup and an apple cake.',
          'I opened the notebook and my confidence disappeared. Flour – as much as it needs. Salt – not too much. Bake until it smells right. There were no numbers anywhere. I phoned Gran, but she didn’t answer. She was probably at her Tuesday dance class.',
          'So I guessed. The cake went into the oven, and I started on the soup. Forty minutes later the kitchen was full of smoke. The cake was black at the edges, and the soup was so salty that I had to drink a whole glass of water after one spoonful.',
          'At that moment the doorbell rang. It was Gran, still in her dancing shoes. She looked at the smoke, then at me, and laughed until she had to sit down.',
          '‘Did you taste it while you were cooking?’ she asked. I shook my head. ‘That’s the only secret,’ she said. ‘The notebook can’t taste for you.’',
          'Together we added potatoes and water to the soup and cut the burnt edges off the cake. When Mum came home, she said it was the best birthday dinner she had ever had. Gran winked at me. Later, while we were washing up, she told me that her own first mushroom soup had been so bad that even the dog refused to eat it.',
        ].join('\n\n'),
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Why did the narrator lose confidence when he opened the notebook?',
        options: [
          'The pages were too dirty to read.',
          'The recipes did not give exact amounts.',
          'Gran had told him not to lend it to anyone.',
          'He could not understand Gran’s handwriting.',
        ],
        answer: 'B',
        evidence: 'There were no numbers anywhere.',
        explanation: {
          pl: 'W przepisach były tylko określenia typu „not too much” i nie było żadnych liczb. Odpowiedź D nie pasuje: pismo babci było staranne („careful handwriting”), a plamy (A) nie przeszkadzały w czytaniu.',
          ru: 'В рецептах были только указания вроде «not too much» и ни одной цифры. D не подходит: почерк у бабушки аккуратный («careful handwriting»), а пятна (A) читать не мешали.',
        },
      },
      {
        id: '2',
        prompt: 'What did the narrator think Gran was doing when she did not answer the phone?',
        options: [
          'Driving to his house.',
          'Taking part in a dance lesson.',
          'Watching a film at the cinema.',
          'Cooking dinner for herself.',
        ],
        answer: 'B',
        evidence: 'She was probably at her Tuesday dance class.',
        explanation: {
          pl: 'Narrator przypuszcza, że babcia jest na wtorkowych zajęciach tańca, co potwierdzają później jej buty do tańca. Do kina (C) poszli rodzice.',
          ru: 'Рассказчик предполагает, что бабушка на вторничном занятии танцами, и это потом подтверждают её танцевальные туфли. В кино (C) пошли родители.',
        },
      },
      {
        id: '3',
        prompt: 'How did Gran react when she saw the kitchen?',
        options: [
          'She was angry that he had used her notebook.',
          'She was worried that there had been a fire.',
          'She found the situation very funny.',
          'She was disappointed with his cooking.',
        ],
        answer: 'C',
        evidence: 'She looked at the smoke, then at me, and laughed until she had to sit down.',
        explanation: {
          pl: 'Babcia śmiała się tak bardzo, że musiała usiąść, więc sytuacja ją rozbawiła. Dym w kuchni może sugerować strach przed pożarem (B), ale tekst o tym nie mówi.',
          ru: 'Бабушка смеялась так, что ей пришлось сесть, значит, ситуация её рассмешила. Дым может навести на мысль о страхе пожара (B), но в тексте этого нет.',
        },
      },
      {
        id: '4',
        prompt: 'What does Gran mean when she says ‘The notebook can’t taste for you’?',
        options: [
          'Her recipes are not very good.',
          'A cook has to check the food while preparing it.',
          'The narrator should buy a better cookbook.',
          'Some dishes are impossible to make without help.',
        ],
        answer: 'B',
        evidence: '‘Did you taste it while you were cooking?’ she asked.',
        explanation: {
          pl: 'Babcia pyta, czy wnuk próbował potraw w trakcie gotowania, i mówi, że to jedyny sekret: żaden przepis nie zastąpi próbowania. Nie twierdzi, że jej przepisy są złe (A).',
          ru: 'Бабушка спрашивает, пробовал ли внук еду во время готовки, и говорит, что это единственный секрет: никакой рецепт не заменит пробы. Она не говорит, что её рецепты плохие (A).',
        },
      },
      {
        id: '5',
        prompt: 'Why did Gran tell the narrator about her first mushroom soup?',
        options: [
          'To show him that everyone makes mistakes at the beginning.',
          'To explain why she never cooks for her dog.',
          'To warn him not to give the soup to the dog.',
          'To prove that her recipe has changed over the years.',
        ],
        answer: 'A',
        evidence: 'her own first mushroom soup had been so bad that even the dog refused to eat it',
        explanation: {
          pl: 'Babcia, dziś znana z tej zupy, przyznaje, że jej pierwsza próba też się nie udała. Chce pocieszyć wnuka: każdy na początku popełnia błędy. Pies (B, C) to tylko zabawny szczegół historii.',
          ru: 'Бабушка, которая теперь славится этим супом, признаётся, что её первая попытка тоже не удалась. Она хочет утешить внука: все поначалу ошибаются. Собака (B, C) — лишь забавная деталь истории.',
        },
      },
    ],
  },
];
