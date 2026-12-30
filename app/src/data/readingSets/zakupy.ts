import type { ReadingSet } from '../../types/index.ts';

/** Reading sets for „zakupy” (Spec - Egzamin i luki §8, stage 4.7). Texts written for this course, not taken from CKE papers. */
export const sets: ReadingSet[] = [
  {
    id: 'zak-czyt-1',
    level: 'P',
    format: 'matching',
    title: 'Jak robimy zakupy',
    instructionPl:
      'Przeczytaj wypowiedzi czterech osób (1–4) na temat robienia zakupów. Do każdej wypowiedzi dobierz zdanie (A–E), które jej dotyczy. Wpisz odpowiednią literę obok numeru wypowiedzi. Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.',
    requirements: ['III.4'],
    texts: [
      {
        title: 'Ola',
        body: 'I buy almost everything online, mostly because I hate crowds. But I’ve learned to be careful. Last year I ordered a jacket from a website that looked great, but the jacket never arrived, and the company stopped answering my e-mails. Now I only use shops that I know, and I always read other customers’ reviews first. I also never pay by bank transfer – only by card, so I can get my money back if something goes wrong.',
      },
      {
        title: 'Kuba',
        body: 'My parents give me pocket money, but it’s never enough, so I’ve become an expert at finding bargains. I wait for sales, compare prices on different websites and use discount codes. Last month I bought headphones for half the normal price. My friends laugh at me because I spend hours looking for the best offer, but I think it’s worth it. Why pay more for exactly the same thing?',
      },
      {
        title: 'Natalia',
        body: 'I prefer real shops. I want to touch the material and try clothes on before I buy them. Online, the size is often wrong, and sending things back takes ages. Last week I bought a pair of jeans in town and found a hole in them at home. I took them back the next day with my receipt, and the shop assistant gave me a new pair immediately. Online, that would take two weeks.',
      },
      {
        title: 'Bartek',
        body: 'I hardly ever buy new things. Most of my clothes come from second-hand shops and apps where people sell things they don’t need any more. It’s cheaper, and it’s better for the planet, because making new clothes uses a lot of water and energy. Sometimes I sell things too. Last month I sold my old games console, and with the money I bought a bike from a man in my street.',
      },
    ],
    options: [
      { id: 'A', text: 'This person complains that returning things bought online takes a long time.' },
      { id: 'B', text: 'This person has a part-time job to pay for the things they buy.' },
      { id: 'C', text: 'This person explains how they protect themselves when they shop online.' },
      { id: 'D', text: 'This person gives an environmental reason for the way they shop.' },
      { id: 'E', text: 'This person doesn’t mind spending a lot of time to save money.' },
    ],
    items: [
      {
        id: '1',
        prompt: 'Ola',
        answer: 'C',
        evidence: 'I also never pay by bank transfer – only by card, so I can get my money back if something goes wrong',
        explanation: {
          pl: 'Po złym doświadczeniu Ola kupuje tylko w znanych sklepach, czyta opinie i płaci kartą, żeby móc odzyskać pieniądze. Natalia też wspomina o kupowaniu w sieci, ale nie mówi, jak się chroni.',
          ru: 'После неудачного опыта Оля покупает только в знакомых магазинах, читает отзывы и платит картой, чтобы можно было вернуть деньги. Наталья тоже говорит о покупках в интернете, но не о том, как себя защитить.',
        },
      },
      {
        id: '2',
        prompt: 'Kuba',
        answer: 'E',
        evidence: 'I spend hours looking for the best offer, but I think it’s worth it',
        explanation: {
          pl: 'Kuba spędza godziny na szukaniu najlepszej oferty i uważa, że warto. Zdanie B nie pasuje: Kuba dostaje kieszonkowe od rodziców, nie mówi o pracy.',
          ru: 'Куба часами ищет лучшее предложение и считает, что оно того стоит. B не подходит: Куба получает карманные деньги от родителей, о работе он не говорит.',
        },
      },
      {
        id: '3',
        prompt: 'Natalia',
        answer: 'A',
        evidence: 'Online, the size is often wrong, and sending things back takes ages.',
        explanation: {
          pl: 'Natalia narzeka, że odsyłanie rzeczy kupionych w sieci trwa bardzo długo („takes ages”, „would take two weeks”), a w sklepie wymieniono jej dżinsy od razu.',
          ru: 'Наталья жалуется, что возврат вещей, купленных в интернете, длится очень долго («takes ages», «would take two weeks»), а в магазине джинсы ей поменяли сразу.',
        },
      },
      {
        id: '4',
        prompt: 'Bartek',
        answer: 'D',
        evidence: 'it’s better for the planet, because making new clothes uses a lot of water and energy',
        explanation: {
          pl: 'Bartek kupuje używane rzeczy, bo to lepsze dla planety: produkcja nowych ubrań zużywa dużo wody i energii. Sprzedaż konsoli nie oznacza pracy dorywczej ani na część etatu (B).',
          ru: 'Бартек покупает подержанные вещи, потому что это лучше для планеты: производство новой одежды требует много воды и энергии. Продажа приставки — не подработка (B).',
        },
      },
    ],
  },
  {
    id: 'zak-czyt-2',
    level: 'P',
    format: 'open-gaps',
    title: 'Kawiarnia naprawcza',
    instructionPl:
      'Przeczytaj tekst. Uzupełnij luki 1–4 w notatce zgodnie z treścią tekstu. Luki należy uzupełnić w języku angielskim. W każdą lukę możesz wpisać maksymalnie cztery wyrazy.',
    requirements: ['III.4'],
    texts: [
      {
        title: 'Don’t throw it away – fix it!',
        body: [
          'On the first Saturday of every month, the community centre in Oak Street turns into a very unusual workshop. People arrive carrying broken lamps, toasters, bikes and torn jeans. This is the town’s Repair Café, and everything here is repaired for free.',
          'The idea came from Maria Jones, a retired science teacher. ‘Two years ago my hairdryer stopped working,’ she explains. ‘The shop told me that a repair would cost more than a new one. That made me angry, because I knew the problem was probably very small.’ She found the problem herself in ten minutes: a loose wire. A few weeks later, she opened the first Repair Café with three friends.',
          'Today twenty volunteers help at each event. Some of them are electricians or tailors, others are just good with their hands. Visitors don’t have to pay, but there is a box for donations, and the money is used to buy tools. There is one important rule: you can’t just leave your things and come back later. You have to stay and watch, so that next time you can do the repair yourself.',
          'Not everything can be saved. Last month a man brought a laptop that had fallen into the bath, and the volunteers could do nothing. But about seven out of ten items leave the café working again. ‘People are surprised how often a simple repair is enough,’ says Maria. ‘They save money, and less rubbish ends up in the bin.’',
          'The next Repair Café is on Saturday, 4 March, from 10 a.m. to 2 p.m. You don’t need to book, but come early – the queue is often long.',
        ].join('\n\n'),
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'The Repair Café was started by a former ___',
        answer: ['science teacher', 'teacher', 'teacher of science'],
        answerLanguage: 'en',
        maxWords: 4,
        evidence: 'The idea came from Maria Jones, a retired science teacher.',
        explanation: {
          pl: 'Pomysł miała Maria Jones, emerytowana nauczycielka przedmiotów przyrodniczych („a retired science teacher”). „Former” w notatce odpowiada słowu „retired”, więc nie powtarzamy go w luce.',
          ru: 'Идея принадлежит Марии Джонс, учительнице естественных наук на пенсии («a retired science teacher»). «Former» в заметке соответствует слову «retired», поэтому в пропуске его не повторяем.',
        },
      },
      {
        id: '2',
        prompt: 'Money from the donation box is spent on ___',
        answer: ['tools', 'buying tools', 'new tools', 'buying new tools', 'purchasing tools', 'purchasing new tools', 'the purchase of tools', 'the tools', 'some tools', 'more tools', 'buying some tools', 'buying more tools', 'repair tools', 'tools for repairs'],
        answerLanguage: 'en',
        maxWords: 4,
        evidence: 'there is a box for donations, and the money is used to buy tools',
        explanation: {
          pl: 'Pieniądze z datków są przeznaczane na zakup narzędzi („to buy tools”). Same naprawy są darmowe.',
          ru: 'Деньги из ящика для пожертвований идут на покупку инструментов («to buy tools»). Сам ремонт бесплатный.',
        },
      },
      {
        id: '3',
        prompt: 'The volunteers could not repair a laptop that had fallen into ___',
        answer: ['the bath', 'a bath', 'his bath', 'the bathtub', 'a bathtub', 'his bathtub', 'water', 'the water', 'bath water', 'the bath water', 'bathwater', 'the bathwater', 'the tub', 'a tub', 'his tub'],
        answerLanguage: 'en',
        maxWords: 4,
        evidence: 'a laptop that had fallen into the bath, and the volunteers could do nothing',
        explanation: {
          pl: 'Laptop wpadł do wanny („into the bath”) i wolontariusze nie mogli nic zrobić.',
          ru: 'Ноутбук упал в ванну («into the bath»), и волонтёры ничего не смогли сделать.',
        },
      },
      {
        id: '4',
        prompt: 'Items that work again after a visit: about ___ out of ten',
        answer: ['seven', '7', 'seven items', '7 items', 'seven things', '7 things'],
        answerLanguage: 'en',
        maxWords: 4,
        strict: true,
        evidence: 'about seven out of ten items leave the café working again',
        explanation: {
          pl: 'Około siedmiu z dziesięciu przedmiotów wychodzi z kawiarni sprawnych. Liczba dwadzieścia dotyczy wolontariuszy, a nie naprawionych rzeczy.',
          ru: 'Примерно семь из десяти вещей уходят из кафе исправными. Число двадцать относится к волонтёрам, а не к починенным вещам.',
        },
      },
    ],
  },
  {
    id: 'zak-czyt-3',
    level: 'R',
    format: 'matching',
    title: 'Pułapki supermarketu',
    instructionPl:
      'Przeczytaj tekst, który został podzielony na cztery części (A–D), oraz pytania go dotyczące (1–5). Do każdego pytania dopasuj właściwą część tekstu. Wpisz odpowiednią literę obok numeru pytania. Uwaga: w jednej części tekstu znajdują się odpowiedzi na dwa pytania.',
    requirements: ['III.4', 'III.7', 'III.9'],
    texts: [
      {
        title: 'Why you never leave with just the milk',
        body: [
          'A – Most of us have done it: popped into the supermarket for a carton of milk and walked out twenty minutes later with a bag full of things we had no intention of buying. It is tempting to blame our own lack of willpower, but retail experts say that is only half the story. Very little in a modern supermarket is left to chance. From the width of the aisles to the height of the shelves, almost every detail has been carefully planned with two aims in mind: to keep us in the shop for as long as possible and to persuade us to spend more while we are there.',
          'B – The journey usually begins at the entrance, where shoppers are greeted by colourful displays of fresh fruit, vegetables and flowers. These create an impression of freshness and quality that puts customers in a good mood and slows them down from the moment they walk in. Everyday essentials such as milk, eggs and bread, on the other hand, tend to be placed at the far end of the shop. That way, anyone who needs them has to walk past hundreds of other products first, and few people manage to resist all of them.',
          'C – Where a product sits on the shelf matters, too. The most expensive brands are often placed at eye level, while cheaper alternatives are hidden near the floor, where fewer shoppers bother to look. Sweets and brightly coloured cereals, meanwhile, are frequently displayed lower down, exactly where small children can see them and grab them. And not every special offer is quite as special as it seems. A ‘three for two’ deal on yoghurts is only a bargain if you were going to eat three yoghurts before they go off; otherwise, you have simply paid for something you will end up throwing away.',
          'D – Supermarkets also appeal to our senses. Many shops play slow, relaxing music in the belief that it makes customers walk more slowly, and the smell of bread baking in an in-store bakery can make even someone who has just had lunch feel peckish. So how can we fight back? The advice is old-fashioned but effective: write a list and stick to it, never go shopping on an empty stomach, and pick up a basket rather than a trolley. After all, a trolley that looks half empty is a very persuasive argument for filling it up.',
        ].join('\n\n'),
      },
    ],
    options: [
      { id: 'A', text: 'Akapit A' },
      { id: 'B', text: 'Akapit B' },
      { id: 'C', text: 'Akapit C' },
      { id: 'D', text: 'Akapit D' },
    ],
    items: [
      {
        id: '1',
        prompt: 'In which paragraph does the author warn that a promotion may not be good value?',
        answer: 'C',
        evidence: 'not every special offer is quite as special as it seems',
        explanation: {
          pl: 'Promocja „trzy w cenie dwóch” to okazja tylko wtedy, gdy zjesz wszystkie jogurty przed upływem terminu; inaczej płacisz za coś, co wyrzucisz. Akapit A mówi o wydawaniu większych pieniędzy, ale nie o promocjach.',
          ru: 'Акция «три по цене двух» выгодна, только если ты съешь все йогурты до того, как они испортятся; иначе платишь за то, что выбросишь. В абзаце A говорится о лишних тратах, но не об акциях.',
        },
      },
      {
        id: '2',
        prompt: 'In which paragraph does the author explain why some basic products are placed far from the entrance?',
        answer: 'B',
        evidence: 'That way, anyone who needs them has to walk past hundreds of other products first',
        explanation: {
          pl: 'Mleko, jajka i chleb stoją w głębi sklepu, żeby klient musiał przejść obok setek innych produktów. Akapit C też mówi o rozmieszczeniu towarów, ale na półkach (wysokość), a nie w sklepie.',
          ru: 'Молоко, яйца и хлеб стоят в глубине магазина, чтобы покупатель прошёл мимо сотен других товаров. Абзац C тоже о расположении товаров, но на полках (по высоте), а не в магазине.',
        },
      },
      {
        id: '3',
        prompt: 'In which paragraph does the author explain how a shop can make even customers who are not hungry feel like eating?',
        answer: 'D',
        evidence: 'the smell of bread baking in an in-store bakery can make even someone who has just had lunch feel peckish',
        explanation: {
          pl: 'Zapach pieczonego chleba sprawia, że nawet ktoś tuż po obiedzie robi się głodny („peckish”). Akapit B wspomina chleb i dobry nastrój przy wejściu, ale nie zapach ani głód.',
          ru: 'Запах свежего хлеба вызывает лёгкий голод («peckish») даже у того, кто только что пообедал. В абзаце B упоминаются хлеб и хорошее настроение у входа, но не запах и не голод.',
        },
      },
      {
        id: '4',
        prompt: 'In which paragraph does the author suggest that shoppers are not entirely to blame for buying too much?',
        answer: 'A',
        evidence: 'It is tempting to blame our own lack of willpower, but retail experts say that is only half the story.',
        explanation: {
          pl: '„Only half the story” znaczy, że brak silnej woli to tylko część wyjaśnienia; resztę robi starannie zaplanowany sklep. Akapit D daje rady, jak się bronić, ale nie mówi, kto jest winny.',
          ru: '«Only half the story» значит, что слабая воля — лишь часть объяснения; остальное делает тщательно спланированный магазин. Абзац D даёт советы, как защититься, но не говорит, кто виноват.',
        },
      },
      {
        id: '5',
        prompt: 'In which paragraph does the author give practical tips on how to avoid unplanned purchases?',
        answer: 'D',
        evidence: 'write a list and stick to it, never go shopping on an empty stomach, and pick up a basket rather than a trolley',
        explanation: {
          pl: 'Rady: lista zakupów, nie robić zakupów na głodno, brać koszyk zamiast wózka. Akapit C ostrzega przed promocjami, ale nie mówi, co robić.',
          ru: 'Советы: список покупок, не ходить в магазин голодным, брать корзинку вместо тележки. Абзац C предостерегает от акций, но не говорит, что делать.',
        },
      },
    ],
  },
];
