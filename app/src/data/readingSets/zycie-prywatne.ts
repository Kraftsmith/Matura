import type { ReadingSet } from '../../types/index.ts';

/** Reading sets for „zycie-prywatne” (Spec - Egzamin i luki §8, stage 4.7). Texts written for this course, not taken from CKE papers. */
export const sets: ReadingSet[] = [
  {
    id: 'zp-czyt-1',
    level: 'P',
    format: 'gapped-text',
    title: 'Przyjęcie niespodzianka',
    instructionPl:
      'Przeczytaj tekst, z którego usunięto cztery zdania. Wpisz w luki 1–4 litery, którymi oznaczono brakujące zdania (A–E), tak aby otrzymać logiczny i spójny tekst. Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej luki.',
    requirements: ['III.5'],
    texts: [
      {
        title: 'Fifty years of love',
        body: [
          'Last spring my grandparents celebrated their golden wedding anniversary. Fifty years together is a long time, so my cousins and I decided to organise a surprise party for them. It sounded easy at first. [[1]] We needed a place, food, music, decorations and, most importantly, a list of guests that our grandparents would not find out about.',
          'The biggest problem was keeping it a secret. Grandma notices everything, and Grandpa asks a lot of questions. We created a group chat called ‘Homework Club’ so that nobody would get suspicious if they saw it on our phones. [[2]] My cousin Ola, who is only twelve, almost ruined everything when she asked Grandma at Sunday lunch what kind of cake she wanted for the party. Luckily, Grandma thought Ola was talking about her own birthday.',
          'We also needed somewhere to hold the party. Our flats are too small for forty people, and restaurants were too expensive. In the end our neighbour, Mr Nowak, offered us his big garden. [[3]] We spent the whole Saturday morning there, putting up tables, lights and a banner with the words ‘50 years together’.',
          'At six o’clock my dad brought my grandparents to the garden. He had told them they were going to look at Mr Nowak’s new apple trees. When they walked in and forty people shouted ‘Surprise!’, Grandma burst into tears. [[4]] Later, Grandpa gave a short speech. He said that the secret of a happy marriage is simple: you have to laugh together every day, especially when things go wrong. Then he asked Grandma to dance, and for a moment they looked like the young couple in their wedding photo.',
        ].join('\n\n'),
      },
    ],
    options: [
      { id: 'A', text: 'However, we soon realised that it meant thinking about a hundred small things.' },
      { id: 'B', text: 'Even with this clever name, there were a few moments when our plan nearly failed.' },
      { id: 'C', text: 'He has known my grandparents for over thirty years, so he was happy to help.' },
      { id: 'D', text: 'For a moment I was worried, but then I saw that she was laughing and crying at the same time.' },
      { id: 'E', text: 'That is why we booked a table at their favourite restaurant.' },
    ],
    items: [
      {
        id: '1',
        prompt: 'Luka 1',
        answer: 'A',
        evidence: 'It sounded easy at first.',
        explanation: {
          pl: 'Zdanie A zaczyna się od „However” i przeciwstawia się temu, że na początku wszystko wydawało się łatwe („easy at first”). Dalej tekst wylicza te „drobne sprawy”: miejsce, jedzenie, muzykę, gości.',
          ru: 'Предложение A начинается с «However» и противопоставляется тому, что сначала всё казалось лёгким («easy at first»). Дальше текст перечисляет эти «мелочи»: место, еду, музыку, гостей.',
        },
      },
      {
        id: '2',
        prompt: 'Luka 2',
        answer: 'B',
        evidence: 'We created a group chat called ‘Homework Club’ so that nobody would get suspicious',
        explanation: {
          pl: '„This clever name” odnosi się do nazwy czatu „Homework Club” z poprzedniego zdania, a „our plan nearly failed” zapowiada historię Oli, która „almost ruined everything”.',
          ru: '«This clever name» отсылает к названию чата «Homework Club» из предыдущего предложения, а «our plan nearly failed» подводит к истории Оли, которая «almost ruined everything».',
        },
      },
      {
        id: '3',
        prompt: 'Luka 3',
        answer: 'C',
        evidence: 'In the end our neighbour, Mr Nowak, offered us his big garden.',
        explanation: {
          pl: 'Zaimek „He” w zdaniu C to sąsiad, pan Nowak, który zaproponował swój ogród. Zdanie E nie pasuje: tekst mówi, że restauracje były za drogie, a przyjęcie odbyło się w ogrodzie.',
          ru: 'Местоимение «He» в предложении C — это сосед, пан Новак, который предложил свой сад. E не подходит: в тексте сказано, что рестораны были слишком дорогими, а праздник прошёл в саду.',
        },
      },
      {
        id: '4',
        prompt: 'Luka 4',
        answer: 'D',
        evidence: 'Grandma burst into tears.',
        explanation: {
          pl: 'Babcia wybuchnęła płaczem, więc narrator przez chwilę się martwił („she” to babcia), ale okazało się, że płakała ze szczęścia, śmiejąc się jednocześnie.',
          ru: 'Бабушка расплакалась, поэтому рассказчик на минуту встревожился («she» — бабушка), но оказалось, что она плакала от счастья и одновременно смеялась.',
        },
      },
    ],
  },
  {
    id: 'zp-czyt-2',
    level: 'P',
    format: 'open-gaps',
    title: 'Piątkowa zasada',
    instructionPl:
      'Przeczytaj tekst. Uzupełnij luki 1–4 w notatce zgodnie z treścią tekstu. Luki należy uzupełnić w języku angielskim. W każdą lukę możesz wpisać maksymalnie cztery wyrazy.',
    requirements: ['III.4'],
    texts: [
      {
        title: 'Our Friday rule',
        body: [
          'Two years ago, my family had a problem. We lived in the same flat, but we hardly ever talked. My dad worked late, my mum was always busy with her online course, and my brother and I spent every evening in our rooms, playing games or chatting with friends. We only met in the kitchen, and even then everyone was looking at a screen.',
          'Everything changed after my grandmother’s seventieth birthday. During the party she said something that made us all think: ‘You are a family of strangers.’ My parents decided that something had to change, and they introduced what we now call the Friday rule.',
          'The rule is simple. Every Friday from six to nine, all phones go into a basket in the hall. Then we cook dinner together. Each week a different person chooses the recipe, and the others have to help, even if they hate the dish. My brother once made us eat a very spicy Indian curry, and my dad had to drink three glasses of milk!',
          'After dinner we play board games. At first my brother and I complained that it was boring, but now it is the best part of the week. Our favourite game is one in which you have to draw words while the others guess. My mum is terrible at drawing, which makes everyone laugh.',
          'The rule is not perfect. Sometimes we argue about who cheated, and last month we missed one Friday because of my cousin’s wedding. But I really think it has made us closer. I have even told my best friend about it, and her family is going to try it next month.',
        ].join('\n\n'),
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Phones on Friday evenings: in a ___ in the hall',
        answer: ['basket'],
        answerLanguage: 'en',
        maxWords: 4,
        evidence: 'all phones go into a basket in the hall',
        explanation: {
          pl: 'W tekście: „all phones go into a basket in the hall”, czyli telefony trafiają do koszyka w przedpokoju.',
          ru: 'В тексте: «all phones go into a basket in the hall» — телефоны складывают в корзину в прихожей.',
        },
      },
      {
        id: '2',
        prompt: 'The recipe is chosen by ___ every week',
        answer: [
          'a different person',
          'someone different',
          'somebody different',
          'someone else',
          'somebody else',
          'another person',
          'a different family member',
          'another family member',
        ],
        answerLanguage: 'en',
        maxWords: 4,
        evidence: 'Each week a different person chooses the recipe',
        explanation: {
          pl: 'Co tydzień przepis wybiera inna osoba („a different person”), a reszta rodziny musi pomagać.',
          ru: 'Каждую неделю рецепт выбирает другой человек («a different person»), а остальные должны помогать.',
        },
      },
      {
        id: '3',
        prompt: 'Dad needed three glasses of milk because the curry was ___',
        answer: ['very spicy', 'spicy', 'too spicy', 'so spicy', 'really spicy', 'very hot', 'too hot', 'hot', 'really hot', 'so hot'],
        answerLanguage: 'en',
        maxWords: 4,
        evidence: 'a very spicy Indian curry, and my dad had to drink three glasses of milk',
        explanation: {
          pl: 'Curry, które wybrał brat, było bardzo ostre („very spicy”), dlatego tata pił mleko.',
          ru: 'Карри, которое выбрал брат, было очень острым («very spicy»), поэтому папа пил молоко.',
        },
      },
      {
        id: '4',
        prompt: 'The family did not keep the rule one Friday because of a ___',
        answer: ['cousin’s wedding', 'wedding', 'family wedding', 'cousin’s wedding party', 'wedding party'],
        answerLanguage: 'en',
        maxWords: 4,
        evidence: 'last month we missed one Friday because of my cousin’s wedding',
        explanation: {
          pl: 'Jeden piątek rodzina opuściła z powodu wesela kuzyna lub kuzynki („my cousin’s wedding”). Kłótnie o oszukiwanie w grach nie przerwały zasady.',
          ru: 'Одну пятницу семья пропустила из-за свадьбы двоюродного брата или сестры («my cousin’s wedding»). Споры о жульничестве в играх правило не прерывали.',
        },
      },
    ],
  },
];
