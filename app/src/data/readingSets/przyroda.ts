import type { ReadingSet } from '../../types/index.ts';

/** Reading sets for „przyroda” (Spec - Egzamin i luki §8, stage 4.7). Texts written for this course, not taken from CKE papers. */
export const sets: ReadingSet[] = [
  {
    id: 'prz-czyt-1',
    level: 'P',
    format: 'open-gaps',
    title: 'Autostrada dla jeży',
    instructionPl:
      'Przeczytaj tekst. Uzupełnij luki 1–5 w notatce zgodnie z treścią tekstu. Luki należy uzupełnić w języku polskim. W każdą lukę możesz wpisać maksymalnie sześć wyrazów.',
    requirements: ['III.4'],
    texts: [
      {
        title: 'Small holes, big difference',
        body: [
          'Thirty years ago, hedgehogs were a common sight in British gardens. Today, scientists believe their number has fallen by more than half. Busy roads and the use of chemicals in gardens are part of the problem, but experts say the biggest danger is much simpler: walls and fences. A hedgehog needs to walk up to two kilometres every night to find enough food, such as insects and worms. When gardens are closed on all sides, the animals cannot move from one to another.',
          'That is why a group of neighbours in the town of Hartley decided to start a ‘hedgehog highway’. The idea is easy. Each family cuts a small hole, about 13 centimetres wide, at the bottom of their garden fence. It is too small for most cats and dogs, but big enough for a hedgehog. ‘It took me ten minutes and cost nothing,’ says Martin Hale, who made the first hole in his street last spring.',
          'So far, more than 150 gardens in Hartley have joined the project. The neighbours also leave shallow dishes of water outside in hot weather and keep a corner of the garden wild, with leaves and old wood where hedgehogs can sleep during the winter.',
          'Volunteers count the animals with special cameras which take photos at night. Last summer, the cameras recorded hedgehogs in 40 gardens, compared to only 12 two years earlier. Now the local school wants to help too. Students are going to make wooden hedgehog houses in their technology lessons and sell them at the town’s spring fair. The money will go to a local animal hospital.',
        ].join('\n\n'),
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Według ekspertów największym zagrożeniem dla jeży są ___.',
        answer: [
          'mury i płoty',
          'płoty i mury',
          'mury i ogrodzenia',
          'ogrodzenia i mury',
          'ściany i płoty',
          'ściany i ogrodzenia',
          'murki i płoty',
          'ogrodzenia',
        ],
        answerLanguage: 'pl',
        maxWords: 6,
        evidence: 'experts say the biggest danger is much simpler: walls and fences',
        explanation: {
          pl: 'Eksperci wskazują jako największe zagrożenie mury i płoty („walls and fences”). Ruchliwe drogi i chemikalia też są wymienione, ale tylko jako „part of the problem”.',
          ru: 'Эксперты называют главной опасностью стены и заборы («walls and fences»). Дороги и химикаты тоже упомянуты, но лишь как «part of the problem».',
        },
      },
      {
        id: '2',
        prompt: 'Otwór w płocie jest za mały dla większości ___.',
        answer: ['kotów i psów', 'psów i kotów', 'kotów oraz psów', 'psów oraz kotów'],
        answerLanguage: 'pl',
        maxWords: 6,
        evidence: 'It is too small for most cats and dogs, but big enough for a hedgehog.',
        explanation: {
          pl: 'Otwór ma około 13 cm, więc przejdzie przez niego jeż, ale nie większość kotów i psów.',
          ru: 'Отверстие около 13 см: ёж пролезет, а большинство кошек и собак — нет.',
        },
      },
      {
        id: '3',
        prompt: 'Zimą jeże mogą spać w dzikim zakątku ogrodu wśród ___.',
        answer: [
          'liści i starego drewna',
          'liści i drewna',
          'starego drewna i liści',
          'drewna i liści',
          'liści i starych kawałków drewna',
          'liści oraz starego drewna',
        ],
        answerLanguage: 'pl',
        maxWords: 6,
        evidence: 'keep a corner of the garden wild, with leaves and old wood where hedgehogs can sleep during the winter',
        explanation: {
          pl: 'W tekście: „leaves and old wood”, czyli liście i stare drewno. Miski z wodą (dishes of water) są przeznaczone na upały, nie służą do spania.',
          ru: 'В тексте: «leaves and old wood» — листья и старые деревяшки. Миски с водой нужны в жару, а не для сна.',
        },
      },
      {
        id: '4',
        prompt: 'Liczba ogrodów, w których kamery nagrały jeże: 12 dwa lata wcześniej, ___ zeszłego lata.',
        answer: ['40', 'czterdzieści', '40 ogrodów', 'czterdzieści ogrodów', 'w 40', 'w 40 ogrodach', 'w czterdziestu ogrodach'],
        answerLanguage: 'pl',
        maxWords: 6,
        strict: true,
        evidence: 'Last summer, the cameras recorded hedgehogs in 40 gardens, compared to only 12 two years earlier.',
        explanation: {
          pl: 'Zeszłego lata kamery nagrały jeże w 40 ogrodach. Liczba 150 dotyczy ogrodów, które przyłączyły się do projektu, a nie tych, w których widziano jeże.',
          ru: 'Прошлым летом камеры засняли ежей в 40 садах. Число 150 — это сады, присоединившиеся к проекту, а не те, где видели ежей.',
        },
      },
      {
        id: '5',
        prompt: 'Pieniądze ze sprzedaży drewnianych domków dla jeży trafią do ___.',
        answer: [
          'lokalnego szpitala dla zwierząt',
          'miejscowego szpitala dla zwierząt',
          'szpitala dla zwierząt',
          'lokalnej lecznicy dla zwierząt',
          'miejscowej lecznicy dla zwierząt',
          'lecznicy dla zwierząt',
          'szpitala weterynaryjnego',
          'lokalnego szpitala weterynaryjnego',
        ],
        answerLanguage: 'pl',
        maxWords: 6,
        evidence: 'The money will go to a local animal hospital.',
        explanation: {
          pl: 'Uczniowie sprzedadzą domki na wiosennym jarmarku, ale pieniądze trafią do lokalnego szpitala dla zwierząt. Jarmark to miejsce sprzedaży, nie odbiorca pieniędzy.',
          ru: 'Домики продадут на весенней ярмарке, но деньги получит местная больница для животных. Ярмарка — место продажи, а не получатель денег.',
        },
      },
    ],
  },
  {
    id: 'prz-czyt-2',
    level: 'P',
    format: 'gapped-text',
    title: 'Las na boisku',
    instructionPl:
      'Przeczytaj tekst, z którego usunięto cztery zdania. Wpisz w każdą lukę (1–4) literę, którą oznaczono brakujące zdanie (A–E), tak aby otrzymać logiczny i spójny tekst. Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej luki.',
    requirements: ['III.5'],
    texts: [
      {
        title: 'A forest the size of a tennis court',
        body: [
          'When the students of Oakfield High School came back to school last September, part of their old football pitch had disappeared. In its place there were 600 young trees, planted so close together that you could hardly walk between them. [[1]] Forests like this are called ‘tiny forests’, and there are already more than 200 of them in Britain.',
          'The method comes from Japan. Instead of planting a few big trees far apart, people plant many small ones of different kinds, about three in every square metre. The young trees compete for light, so they grow up quickly. [[2]] After only three years, a tiny forest can look like a wood that is twenty years old.',
          'Tiny forests are much more than a nice view. Scientists who studied them in the Netherlands found hundreds of kinds of insects and plants there in the first year. The trees also help on very hot days. [[3]] Inside the forest, the temperature can be several degrees lower than in the street outside.',
          'For the students, the forest has become an outdoor classroom. Every month, a group measures the trees and records which birds and insects they can see. [[4]] ‘At first I thought it was a waste of a good pitch,’ admits sixteen-year-old Jamie. ‘Now I go there every lunch break. It’s the quietest place in the school.’',
        ].join('\n\n'),
      },
    ],
    options: [
      { id: 'A', text: 'Their results are sent to scientists who compare tiny forests all over the country.' },
      { id: 'B', text: 'Some of them are now more than a hundred years old.' },
      { id: 'C', text: 'The school had not made a mistake: it had decided to grow a forest.' },
      { id: 'D', text: 'Their leaves give shade and keep the ground cool.' },
      { id: 'E', text: 'In fact, they can grow up to ten times faster than trees in an ordinary park.' },
    ],
    items: [
      {
        id: '1',
        answer: 'C',
        evidence: 'planted so close together that you could hardly walk between them',
        explanation: {
          pl: 'Zdanie C tłumaczy, dlaczego drzewa posadzono tak gęsto: to nie pomyłka, tylko zaplanowany las. Następne zdanie („Forests like this…”) nawiązuje właśnie do tego lasu.',
          ru: 'Предложение C объясняет, почему деревья посажены так густо: это не ошибка, а задуманный лес. Следующее предложение («Forests like this…») продолжает именно эту мысль.',
        },
      },
      {
        id: '2',
        answer: 'E',
        evidence: 'The young trees compete for light, so they grow up quickly.',
        explanation: {
          pl: 'Zaimek „they” w zdaniu E odnosi się do „the young trees”, a „In fact” rozwija informację o szybkim wzroście. Zdanie B też ma „them”, ale stuletnie drzewa nie pasują do młodych sadzonek.',
          ru: 'Местоимение «they» в E относится к «the young trees», а «In fact» развивает мысль о быстром росте. В B тоже есть «them», но столетние деревья не вяжутся с молодыми саженцами.',
        },
      },
      {
        id: '3',
        answer: 'D',
        evidence: 'The trees also help on very hot days.',
        explanation: {
          pl: 'Zdanie D wyjaśnia, jak drzewa pomagają w upały (dają cień), a następne zdanie mówi o niższej temperaturze w lesie.',
          ru: 'Предложение D объясняет, как деревья помогают в жару (дают тень), а следующее говорит о более низкой температуре в лесу.',
        },
      },
      {
        id: '4',
        answer: 'A',
        evidence: 'Every month, a group measures the trees and records which birds and insects they can see.',
        explanation: {
          pl: '„Their results” to wyniki pomiarów i obserwacji grupy uczniów z poprzedniego zdania. Zdanie B nie pasuje: ptaki i owady nie mają stu lat.',
          ru: '«Their results» — это результаты измерений и наблюдений группы учеников из предыдущего предложения. B не подходит: птицам и насекомым не по сто лет.',
        },
      },
    ],
  },
];
