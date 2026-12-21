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
  {
    id: 'pan-czyt-3',
    level: 'R',
    format: 'gapped-text',
    title: 'Wylosowani obywatele',
    instructionPl:
      'Przeczytaj tekst, z którego usunięto pięć zdań. Wpisz w każdą lukę (1–5) literę, którą oznaczono brakujące zdanie (A–F), tak aby otrzymać spójny i logiczny tekst. Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej luki.',
    requirements: ['III.5'],
    texts: [
      {
        title: 'Fifty strangers and a difficult question',
        body: [
          'Last spring, a letter landed on the doormats of ten thousand randomly chosen households in the city of Northbridge. It invited one person from each home to apply for a place on a citizens’ assembly that would spend four weekends deciding how traffic in the city centre could be reduced. Around six hundred people replied. [[1]] The result was a group of fifty residents that looked remarkably like the city itself: young and old, rich and poor, drivers and cyclists, people who had voted in every election and people who had never voted at all.',
          'The idea behind citizens’ assemblies is not new. In ancient Athens, many public officials were chosen by lot rather than elected, on the grounds that elections favour the rich and the well-connected. In recent decades, countries such as Ireland have used assemblies of ordinary people to prepare decisions on some of their most divisive issues. [[2]] Supporters believe this makes them far less likely to think about the next election and far more likely to think about the next generation.',
          'For the first two weekends, the Northbridge assembly did little but listen. Traffic engineers, shop owners, doctors and environmental campaigners took turns to present evidence and answer questions. [[3]] One of them was Dorota, a 58-year-old taxi driver who admits she came along mainly to defend her right to drive wherever she liked. ‘I was ready for a fight,’ she says. ‘But when a doctor showed us how many children in our area have asthma, I went home and couldn’t sleep.’',
          'The final two weekends were spent arguing, voting and arguing again. Not only did members have to agree on what to recommend, but they also had to find a way of paying for it. [[4]] Among the assembly’s recommendations were a ban on through traffic in the old town, cheaper night buses and free car parks on the edge of the centre, an idea put forward by Dorota herself. Only one proposal, a charge for all cars entering the city, failed to win enough support.',
          'Critics are not convinced. Some councillors argue that fifty people chosen by chance have no democratic mandate, and that decisions should be made by those who can be voted out if they get things wrong. [[5]] Northbridge’s council has promised to respond to every recommendation within six months, explaining which it will adopt and why it has rejected the others. Whether it keeps that promise will show if the assembly was democracy in action or just an expensive public relations exercise.',
        ].join('\n\n'),
      },
    ],
    options: [
      { id: 'A', text: 'Others fear that politicians will simply ignore any recommendations they find inconvenient.' },
      { id: 'B', text: 'Unlike politicians, the members of such assemblies do not need to win votes to keep their seats.' },
      { id: 'C', text: 'Most of them, however, refused to change their minds, whatever the experts said.' },
      { id: 'D', text: 'From this pool, the final members were drawn by lot, with quotas for age, gender, education and district.' },
      { id: 'E', text: 'In the end, they agreed on twelve proposals, most of them by a large majority.' },
      { id: 'F', text: 'Some members found that what they heard made them question opinions they had held for years.' },
    ],
    items: [
      {
        id: '1',
        answer: 'D',
        evidence: 'The result was a group of fifty residents that looked remarkably like the city itself',
        explanation: {
          pl: 'Z sześciuset chętnych („this pool”) wylosowano członków z uwzględnieniem wieku, płci, wykształcenia i dzielnicy (zdanie D). Dlatego następne zdanie może mówić o wyniku: grupie, która przypomina całe miasto.',
          ru: 'Из шестисот желающих («this pool») участников выбрали жребием с квотами по возрасту, полу, образованию и району (предложение D). Поэтому следующее предложение может говорить о результате: группе, похожей на весь город.',
        },
      },
      {
        id: '2',
        answer: 'B',
        evidence: 'Supporters believe this makes them far less likely to think about the next election',
        explanation: {
          pl: 'Zdanie B mówi, że członkowie zgromadzeń nie muszą zdobywać głosów, by zachować miejsce. Do tego odnosi się „this” po luce, a „them” to członkowie zgromadzeń: dlatego nie myślą o następnych wyborach.',
          ru: 'B говорит, что членам собраний не нужно завоёвывать голоса, чтобы сохранить место. К этому относится «this» после пропуска, а «them» — это члены собраний: поэтому они не думают о следующих выборах.',
        },
      },
      {
        id: '3',
        answer: 'F',
        evidence: 'One of them was Dorota, a 58-year-old taxi driver',
        explanation: {
          pl: '„One of them” wymaga wcześniej grupy osób; w zdaniu F są to członkowie, którzy pod wpływem ekspertów zaczęli wątpić w swoje poglądy. Dorota jest przykładem: przyszła bronić swojego prawa do jazdy, a po wykładzie lekarza nie mogła spać. Zdanie C mówi coś odwrotnego (nikt nie zmienił zdania), więc do historii Doroty nie pasuje.',
          ru: '«One of them» требует, чтобы раньше была названа группа людей; в F это участники, которые под влиянием экспертов засомневались в своих взглядах. Дорота — пример: пришла защищать своё право ездить, а после доклада врача не могла уснуть. C говорит обратное (никто не передумал), поэтому к истории Дороты не подходит.',
        },
      },
      {
        id: '4',
        answer: 'E',
        evidence: 'Among the assembly’s recommendations were a ban on through traffic in the old town',
        explanation: {
          pl: 'Po kłótniach i głosowaniach zdanie E podaje wynik: dwanaście propozycji. Następne zdanie wymienia niektóre z nich („Among the assembly’s recommendations…”), a na końcu tę jedną, która przepadła.',
          ru: 'После споров и голосований E сообщает итог: двенадцать предложений. Следующее предложение перечисляет некоторые из них («Among the assembly’s recommendations…»), а в конце — одно, которое не прошло.',
        },
      },
      {
        id: '5',
        answer: 'A',
        evidence: 'Northbridge’s council has promised to respond to every recommendation within six months',
        explanation: {
          pl: 'Akapit wylicza zarzuty krytyków; „Others fear” w zdaniu A dodaje drugi: politycy mogą zignorować niewygodne zalecenia. Obietnica rady po luce jest odpowiedzią właśnie na tę obawę.',
          ru: 'Абзац перечисляет возражения критиков; «Others fear» в A добавляет второе: политики могут проигнорировать неудобные рекомендации. Обещание совета после пропуска — ответ именно на это опасение.',
        },
      },
    ],
  },
];
