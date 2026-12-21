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
  {
    id: 'zyw-czyt-3',
    level: 'R',
    format: 'gapped-text',
    title: 'Kuchnia bez odpadków',
    instructionPl:
      'Przeczytaj tekst, z którego usunięto pięć zdań. Wpisz w każdą lukę (1–5) literę, którą oznaczono brakujące zdanie (A–F), tak aby otrzymać spójny i logiczny tekst. Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej luki.',
    requirements: ['III.5'],
    texts: [
      {
        title: 'The chef who never throws anything away',
        body: [
          'When Lena Novak opened her restaurant in a former bakery in the centre of Harlow Bridge, she made a promise that most chefs would consider commercial suicide: nothing that came into her kitchen would end up in the bin. [[1]] Three years later, the restaurant is fully booked most weekends, and Lena has become something of a local celebrity.',
          'Her approach starts long before the cooking. Instead of ordering from large wholesalers, she buys directly from farmers in the area, often taking the vegetables that supermarkets refuse to sell. [[2]] ‘A carrot with two legs tastes exactly the same as a straight one,’ she points out. ‘It just doesn’t look as pretty in a plastic bag.’',
          'In the kitchen, every part of every ingredient is used. Broccoli stalks, which most of us throw away, are sliced thinly and pickled. Stale bread becomes crispy croutons or a thick tomato soup. [[3]] Even the coffee grounds have a second life: Lena gives them to a community garden down the road, where they are dug into the soil to help the plants grow.',
          'The menu changes daily, depending on what is available. That can be frustrating for diners who come back hoping to order a dish they enjoyed the week before. [[4]] Lena insists, however, that the unpredictability is part of the appeal. ‘People don’t come here for the same old thing,’ she says. ‘They come to be surprised.’',
          'Not everyone is convinced that the idea could work on a larger scale. Big restaurant chains need menus that look and taste the same in every branch, and that is hard to achieve if you depend on whatever the local farmer happens to bring. [[5]] If every kitchen wasted even a little less, she argues, the difference would be enormous.',
        ].join('\n\n'),
      },
    ],
    options: [
      { id: 'A', text: 'These are perfectly good to eat, but they are the wrong shape or size to be put on the shelves.' },
      { id: 'B', text: 'Lena accepts that, but she believes that big restaurants could still learn a lot from her.' },
      { id: 'C', text: 'Friends warned her that customers would never pay restaurant prices for what they saw as leftovers.' },
      { id: 'D', text: 'Supermarkets, on the other hand, have recently started selling such vegetables at lower prices.' },
      { id: 'E', text: 'Some have even posted disappointed reviews online because their favourite dessert had disappeared.' },
      { id: 'F', text: 'Vegetable peelings, meanwhile, are boiled for hours to make the stock that forms the base of almost every sauce.' },
    ],
    items: [
      {
        id: '1',
        answer: 'C',
        evidence: 'Three years later, the restaurant is fully booked most weekends',
        explanation: {
          pl: 'Ostrzeżenia przyjaciół rozwijają myśl o „komercyjnym samobójstwie”, a następne zdanie pokazuje, że się mylili: po trzech latach restauracja jest pełna. Zdanie D nie pasuje tu, bo o supermarketach mowa dopiero w akapicie 2.',
          ru: 'Предупреждения друзей развивают мысль о «коммерческом самоубийстве», а следующее предложение показывает, что они ошиблись: через три года ресторан полон. D сюда не подходит: о супермаркетах речь идёт только во втором абзаце.',
        },
      },
      {
        id: '2',
        answer: 'A',
        evidence: 'A carrot with two legs tastes exactly the same as a straight one',
        explanation: {
          pl: '„These” to warzywa, których supermarkety nie chcą sprzedawać: są dobre, ale mają zły kształt, co ilustruje marchewka „z dwiema nogami”. Zdanie D kusi słowem „supermarkets”, ale przeczy tekstowi: supermarkety odmawiają sprzedaży takich warzyw.',
          ru: '«These» — овощи, которые супермаркеты отказываются продавать: они хорошие, но неправильной формы, что иллюстрирует морковка «с двумя ногами». D соблазняет словом «supermarkets», но противоречит тексту: супермаркеты такие овощи продавать отказываются.',
        },
      },
      {
        id: '3',
        answer: 'F',
        evidence: 'Even the coffee grounds have a second life',
        explanation: {
          pl: 'Akapit wylicza części produktów, które zwykle się wyrzuca (łodygi brokułów, czerstwy chleb); obierki („meanwhile”) przedłużają tę listę, a „Even the coffee grounds” ją zamyka najbardziej zaskakującym przykładem.',
          ru: 'Абзац перечисляет то, что обычно выбрасывают (стебли брокколи, чёрствый хлеб); очистки («meanwhile») продолжают список, а «Even the coffee grounds» завершает его самым неожиданным примером.',
        },
      },
      {
        id: '4',
        answer: 'E',
        evidence: 'Lena insists, however, that the unpredictability is part of the appeal.',
        explanation: {
          pl: '„Some” to goście, którzy wracają po ulubione danie; rozczarowane opinie w sieci to przykład tej frustracji, a „however” w następnym zdaniu wprowadza odpowiedź Leny.',
          ru: '«Some» — это гости, которые возвращаются за любимым блюдом; разочарованные отзывы в интернете — пример этой досады, а «however» в следующем предложении вводит ответ Лены.',
        },
      },
      {
        id: '5',
        answer: 'B',
        evidence: 'If every kitchen wasted even a little less, she argues, the difference would be enormous.',
        explanation: {
          pl: '„That” w zdaniu B to trudność wielkich sieci z poprzedniego zdania; Lena ją przyznaje, ale uważa, że mogą się od niej uczyć, i dalej („she argues”) podaje argument.',
          ru: '«That» в предложении B — трудность больших сетей из предыдущего предложения; Лена её признаёт, но считает, что они могут у неё поучиться, и дальше («she argues») приводит довод.',
        },
      },
    ],
  },
];
