import type { ReadingSet } from '../../types/index.ts';

/** Reading sets for „panstwo-spoleczenstwo” (Spec - Egzamin i luki §8, stage 4.7). Texts written for this course, not taken from CKE papers. */
export const sets: ReadingSet[] = [
  {
    id: 'pan-czyt-1',
    level: 'P',
    format: 'headings',
    title: 'Młodzieżowa rada miasta',
    instructionPl:
      'Przeczytaj tekst, z którego usunięto nagłówki akapitów. Dobierz właściwy nagłówek (A–F) do każdego akapitu (1–4). Wpisz odpowiednią literę obok numeru akapitu. Uwaga: dwa nagłówki zostały podane dodatkowo i nie pasują do żadnego akapitu.',
    requirements: ['III.1'],
    texts: [
      {
        title: 'When teenagers have a say',
        body: [
          'In many European towns, young people now have their own small parliament. In Greenford, the youth council has twenty members aged between fourteen and nineteen. Every two years, students from all the local secondary schools vote for them in a real election, with ballot papers and ballot boxes. Candidates make posters, give speeches during lunch breaks and answer questions from other students, just like adult politicians.',
          'The council is not just for show. Last year, its members asked young people what bothered them most about the town. The answer was clear: the buses stopped running at nine in the evening, so teenagers could not get home safely from sports clubs or part-time jobs. The council presented the results to the mayor, and six months later, a new late-night bus route was introduced.',
          'However, the work is not always easy. ‘Some adults smile when we speak at meetings and treat us like children playing a game,’ says seventeen-year-old Nadia, the council’s chairperson. Many of the official documents are long and difficult to understand, and members have to find time for meetings after school, when they also have homework and exams to prepare for.',
          'Despite these difficulties, most members say the experience has changed them. They have learnt how to speak in public, how to work in a team and how to disagree politely. Several former members now study law or politics at university. ‘Before I joined, I thought politics was boring and had nothing to do with me,’ Nadia says. ‘Now I can’t wait until I’m old enough to vote in a national election.’',
        ].join('\n\n'),
      },
    ],
    options: [
      { id: 'A', text: 'Why the mayor said no' },
      { id: 'B', text: 'What the members have gained' },
      { id: 'C', text: 'Teenagers elect their own representatives' },
      { id: 'D', text: 'Campaigning on social media' },
      { id: 'E', text: 'Problems that young councillors face' },
      { id: 'F', text: 'Listening to young people brings results' },
    ],
    items: [
      {
        id: '1',
        prompt: 'Akapit 1',
        answer: 'C',
        evidence: 'Every two years, students from all the local secondary schools vote for them in a real election, with ballot papers and ballot boxes.',
        explanation: {
          pl: 'Akapit opisuje, jak uczniowie wybierają członków rady w prawdziwych wyborach. Nagłówek D nie pasuje: kandydaci robią plakaty i przemawiają na przerwach, o mediach społecznościowych nie ma mowy.',
          ru: 'Абзац о том, как ученики выбирают членов совета на настоящих выборах. D не подходит: кандидаты делают плакаты и выступают на переменах, о соцсетях речи нет.',
        },
      },
      {
        id: '2',
        prompt: 'Akapit 2',
        answer: 'F',
        evidence: 'The council presented the results to the mayor, and six months later, a new late-night bus route was introduced.',
        explanation: {
          pl: 'Rada zapytała młodzież o problemy i dzięki temu uruchomiono nocną linię autobusową. Nagłówek A kusi słowem „mayor”, ale burmistrz się zgodził, a nie odmówił.',
          ru: 'Совет опросил молодёжь, и в результате запустили ночной автобусный маршрут. A соблазняет словом «mayor», но мэр согласился, а не отказал.',
        },
      },
      {
        id: '3',
        prompt: 'Akapit 3',
        answer: 'E',
        evidence: 'Many of the official documents are long and difficult to understand, and members have to find time for meetings after school, when they also have homework and exams to prepare for.',
        explanation: {
          pl: 'Akapit wylicza trudności: dorośli nie traktują radnych poważnie, dokumenty są trudne, brakuje czasu.',
          ru: 'Абзац перечисляет трудности: взрослые не воспринимают членов совета всерьёз, документы сложные, не хватает времени.',
        },
      },
      {
        id: '4',
        prompt: 'Akapit 4',
        answer: 'B',
        evidence: 'They have learnt how to speak in public, how to work in a team and how to disagree politely.',
        explanation: {
          pl: 'Akapit mówi, czego członkowie nauczyli się w radzie i jak ich to zmieniło. Trudności są tu wspomniane tylko na początku („Despite these difficulties”), więc nagłówek E pasuje do akapitu 3, nie 4.',
          ru: 'Абзац о том, чему члены совета научились и как это их изменило. Трудности упомянуты лишь в начале («Despite these difficulties»), поэтому E подходит к абзацу 3, а не 4.',
        },
      },
    ],
  },
  {
    id: 'pan-czyt-2',
    level: 'P',
    format: 'multiple-choice',
    title: 'Wspólna lodówka',
    instructionPl: 'Przeczytaj tekst. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią tekstu. Zakreśl literę A, B, C albo D.',
    requirements: ['III.1', 'III.4', 'III.7'],
    texts: [
      {
        title: 'The fridge that feeds a street',
        body: [
          'There is an ordinary white fridge outside a small library in the centre of Bristol. It doesn’t belong to anyone, and that is exactly the point. Anyone can put food in it, and anyone can take food out, no questions asked. The idea came from Leah Morgan, a 24-year-old student, who was shocked to learn how much food local shops and cafés throw away every evening.',
          '‘I thought the fridge would mainly stop good food from ending up in the bin,’ Leah explains. ‘But I soon realised it does a second job: it helps families who are struggling to pay their bills.’ Today, three bakeries and a supermarket bring their unsold bread, fruit and vegetables every day, and local residents add home-made meals and food they have bought but cannot eat before it goes off.',
          'Of course, a project like this needs rules. Raw meat, fish and alcohol are not allowed, and every home-made dish must have a label with the date it was cooked. A team of fifteen volunteers checks the fridge twice a day and removes anything that is no longer safe to eat. ‘People sometimes ask if anyone takes everything at once,’ says Leah. ‘It happens, but very rarely. Most people take only what they need.’',
          'The fridge has also changed the street in an unexpected way. Neighbours who passed each other for years without saying hello now stop and chat while they are putting food in or looking inside. A retired teacher has started leaving recipe cards next to the fridge, and a local café gives free coffee to the volunteers. ‘We wanted to share food,’ says Leah, ‘but in the end we are sharing much more than that.’',
        ].join('\n\n'),
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Leah got the idea for the fridge when she',
        options: [
          'could not afford to buy enough food herself.',
          'found out how much food was wasted in her area.',
          'was working in a café that threw away food.',
          'was asked by the library to organise a charity event.',
        ],
        answer: 'B',
        evidence: 'who was shocked to learn how much food local shops and cafés throw away every evening',
        explanation: {
          pl: 'Leah była zszokowana, ile jedzenia sklepy i kawiarnie wyrzucają co wieczór. Odpowiedź C kusi słowem „cafés”, ale tekst nie mówi, że Leah pracowała w kawiarni.',
          ru: 'Лию поразило, сколько еды магазины и кафе выбрасывают каждый вечер. C соблазняет словом «cafés», но в тексте не сказано, что Лия работала в кафе.',
        },
      },
      {
        id: '2',
        prompt: 'In the second paragraph, Leah says that the fridge',
        options: [
          'is used mainly by families with no money.',
          'is difficult to keep full every day.',
          'has turned out to be useful in more ways than she expected.',
          'is more popular with shops than with local residents.',
        ],
        answer: 'C',
        evidence: 'But I soon realised it does a second job: it helps families who are struggling to pay their bills.',
        explanation: {
          pl: 'Leah myślała, że lodówka będzie głównie ograniczać marnowanie jedzenia, a okazało się, że pomaga też rodzinom w trudnej sytuacji. Odpowiedź A przesadza: tekst nie mówi, że korzystają z niej głównie biedne rodziny.',
          ru: 'Лия думала, что холодильник будет в основном спасать еду от выбрасывания, а оказалось, что он ещё и помогает нуждающимся семьям. A преувеличивает: в тексте не сказано, что им пользуются в основном бедные семьи.',
        },
      },
      {
        id: '3',
        prompt: 'Which of the following is true about the rules of the fridge?',
        options: [
          'Volunteers check the food only once a day.',
          'Each person may take only one item.',
          'Only volunteers are allowed to put food inside.',
          'Home-made food must show when it was prepared.',
        ],
        answer: 'D',
        evidence: 'every home-made dish must have a label with the date it was cooked',
        explanation: {
          pl: 'Domowe dania muszą mieć etykietę z datą przygotowania. Wolontariusze sprawdzają lodówkę dwa razy dziennie (nie raz), a jedzenie może wkładać każdy, nie tylko wolontariusze.',
          ru: 'На домашних блюдах должна быть этикетка с датой приготовления. Волонтёры проверяют холодильник два раза в день (не один), а класть еду может любой, не только волонтёры.',
        },
      },
      {
        id: '4',
        prompt: 'What does Leah suggest about the people who take food from the fridge?',
        options: [
          'Most of them are fair and do not take too much.',
          'Many of them do not follow the rules.',
          'Some of them feel ashamed when people see them there.',
          'Few of them know that the food is free.',
        ],
        answer: 'A',
        evidence: 'It happens, but very rarely. Most people take only what they need.',
        explanation: {
          pl: 'Leah mówi, że zabieranie wszystkiego naraz zdarza się bardzo rzadko, a większość bierze tylko tyle, ile potrzebuje. Odpowiedź B przeczy tym słowom.',
          ru: 'Лия говорит, что забрать всё сразу бывает очень редко, большинство берёт только то, что нужно. B противоречит её словам.',
        },
      },
      {
        id: '5',
        prompt: 'The main idea of the last paragraph is that the fridge has',
        options: [
          'helped local businesses to earn more money.',
          'brought the people in the street closer together.',
          'made the library more popular with readers.',
          'given the volunteers a reason to meet in a café.',
        ],
        answer: 'B',
        evidence: 'Neighbours who passed each other for years without saying hello now stop and chat while they are putting food in or looking inside.',
        explanation: {
          pl: 'Sąsiedzi, którzy wcześniej się nie znali, teraz rozmawiają przy lodówce, a Leah podsumowuje, że dzielą się czymś więcej niż jedzeniem. Darmowa kawa dla wolontariuszy (D) to tylko jeden przykład, nie główna myśl.',
          ru: 'Соседи, которые раньше даже не здоровались, теперь болтают у холодильника, а Лия подводит итог: делятся не только едой. Бесплатный кофе для волонтёров (D) — лишь пример, а не главная мысль.',
        },
      },
    ],
  },
];
