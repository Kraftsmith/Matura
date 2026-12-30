import type { ReadingSet } from '../../types/index.ts';

/** Reading sets for „sport” (Spec - Egzamin i luki §8, stage 4.7). Texts written for this course, not taken from CKE papers. */
export const sets: ReadingSet[] = [
  {
    id: 'sp-czyt-1',
    level: 'P',
    format: 'open-gaps',
    title: 'Sobotni bieg w parku',
    instructionPl:
      'Przeczytaj tekst. Uzupełnij luki 1–5 w notatce zgodnie z treścią tekstu. Luki należy uzupełnić w języku polskim. Każdą lukę możesz uzupełnić maksymalnie czterema wyrazami.',
    requirements: ['III.4'],
    texts: [
      {
        title: 'Free 5K every Saturday',
        body: [
          'Every Saturday at 9 a.m., around two hundred people meet by the lake in Riverside Park for a free five-kilometre run. The event started three years ago with just twelve runners, and it is now one of the most popular things to do in our town at the weekend. It doesn’t matter if it’s raining or snowing: the run takes place every week of the year.',
          'You don’t have to be fast to take part. Some people run the whole distance in under twenty minutes, while others walk with their dogs or push their children in buggies. Our oldest regular runner is eighty-one, and the youngest is just eleven. The only rule is that nobody finishes last: a volunteer called the ‘tail walker’ always stays at the back.',
          'Before your first run, you need to register on our website. It takes five minutes and it is completely free. You will then get a personal barcode. Print it out or keep it on your phone, because without it your time will not be recorded.',
          'The run is organised entirely by volunteers. They mark the route, stand at the corners to show runners the way and scan the barcodes at the finish. If you can’t run because of an injury, why not help us instead? Many of our volunteers say that it is just as much fun as running.',
          'After the run, most people go to the café near the playground for a hot drink and a chat. It’s the perfect way to meet new people and start the weekend.',
        ].join('\n\n'),
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Na samym końcu stawki zawsze idzie: ___',
        answer: ['wolontariusz', 'wolontariuszka', 'jeden z wolontariuszy', 'wolontariusz zamykający bieg'],
        answerLanguage: 'pl',
        maxWords: 4,
        evidence: 'a volunteer called the ‘tail walker’ always stays at the back',
        explanation: {
          pl: 'Nikt nie kończy biegu jako ostatni, bo na końcu zawsze idzie wolontariusz („tail walker”). Odpowiedź po angielsku nie byłaby uznana, bo luki uzupełniamy po polsku.',
          ru: 'Никто не финиширует последним: в конце всегда идёт волонтёр («tail walker»). Ответ по-английски не засчитали бы: пропуски заполняются по-польски.',
        },
      },
      {
        id: '2',
        prompt: 'Rejestracja na stronie internetowej: bezpłatna, trwa ___',
        answer: ['pięć minut', '5 minut', '5 min', '5 min.'],
        answerLanguage: 'pl',
        maxWords: 4,
        strict: true,
        evidence: 'It takes five minutes and it is completely free.',
        explanation: {
          pl: 'Rejestracja zajmuje pięć minut („It takes five minutes”). Liczby „twenty” i „two hundred” dotyczą czasu biegu i liczby uczestników.',
          ru: 'Регистрация занимает пять минут. Числа «twenty» и «two hundred» относятся ко времени забега и числу участников.',
        },
      },
      {
        id: '3',
        prompt: 'Bez kodu kreskowego nie zostanie zapisany ___ biegacza',
        answer: ['czas', 'wynik', 'uzyskany czas'],
        answerLanguage: 'pl',
        maxWords: 4,
        evidence: 'without it your time will not be recorded',
        explanation: {
          pl: 'Bez kodu kreskowego czas uczestnika nie zostanie zapisany („your time will not be recorded”).',
          ru: 'Без штрихкода время участника не будет записано.',
        },
      },
      {
        id: '4',
        prompt: 'Osoby z kontuzją mogą zamiast biegać ___',
        answer: [
          'pomagać',
          'pomóc',
          'pomagać przy biegu',
          'pomóc przy biegu',
          'pomagać jako wolontariusze',
          'pomóc jako wolontariusze',
          'zostać wolontariuszami',
          'być wolontariuszami',
          'zostać wolontariuszem',
          'być wolontariuszem',
          'pracować jako wolontariusze',
          'działać jako wolontariusze',
          'pomagać organizatorom',
          'pomóc organizatorom',
          'pomagać w organizacji',
          'pomóc w organizacji',
          'pomagać przy organizacji',
          'pomóc przy organizacji',
          'pomagać w organizacji biegu',
          'pomóc w organizacji biegu',
          'pomagać przy organizacji biegu',
          'pomóc przy organizacji biegu',
        ],
        answerLanguage: 'pl',
        maxWords: 4,
        evidence: 'If you can’t run because of an injury, why not help us instead?',
        explanation: {
          pl: 'Organizatorzy proponują osobom z kontuzją pomoc przy biegu jako wolontariusze („why not help us instead?”).',
          ru: 'Организаторы предлагают тем, у кого травма, помочь с забегом в качестве волонтёров.',
        },
      },
      {
        id: '5',
        prompt: 'Po biegu większość uczestników idzie na ciepły napój do ___',
        answer: ['kawiarni', 'kawiarni przy placu zabaw', 'kawiarni obok placu zabaw', 'kawiarni koło placu zabaw', 'kawiarni niedaleko placu zabaw', 'kawiarni blisko placu zabaw'],
        answerLanguage: 'pl',
        maxWords: 4,
        evidence: 'most people go to the café near the playground for a hot drink and a chat',
        explanation: {
          pl: 'Po biegu większość osób idzie do kawiarni przy placu zabaw. Plac zabaw to tylko punkt orientacyjny, więc sama odpowiedź „plac zabaw” byłaby błędna.',
          ru: 'После забега большинство идёт в кафе у детской площадки. Площадка — лишь ориентир, поэтому ответ «plac zabaw» был бы неверным.',
        },
      },
    ],
  },
  {
    id: 'sp-czyt-2',
    level: 'P',
    format: 'matching',
    title: 'Mój sport',
    instructionPl:
      'Przeczytaj wypowiedzi czterech osób (1–4) na temat sportu, który uprawiają, oraz zdania (A–E). Do każdej wypowiedzi dobierz właściwe zdanie. Wpisz odpowiednią literę obok numeru wypowiedzi. Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.',
    requirements: ['III.1', 'III.4'],
    texts: [
      {
        title: '1. Kacper',
        body: 'I’ve played basketball for six years, and my team is like a second family to me. We train together three times a week and travel to matches all over the region. Last season I broke my finger in a match and couldn’t play for two months. It was terrible, but I still went to every game and sat on the bench to support the others. I didn’t want to stay at home alone.',
      },
      {
        title: '2. Lena',
        body: 'I’m a swimmer, and I love the fact that in the pool everything depends on me, not on other people. My coach keeps telling me that I could compete at national level if I trained harder. But I’m not sure I want that. For me, swimming is a way to relax after a long day at school. I don’t need medals to enjoy it.',
      },
      {
        title: '3. Oskar',
        body: 'When I was younger, I tried football, tennis and judo, but every time I got bored after a few months. Then, two years ago, a friend took me to a climbing wall, and I knew immediately that this was it. Climbing is like solving a puzzle with your body. Now I go three times a week, and this summer I’m going to climb outdoors in the mountains for the first time.',
      },
      {
        title: '4. Maja',
        body: 'I used to hate PE lessons, especially running. But last year I decided to get fit, so I asked my dad if I could join him on his morning runs. At first I could only run for five minutes without stopping. Now we run five kilometres together three times a week, and I’ve just signed up for my first half marathon in April. I’m a bit nervous, but my dad says I’m ready.',
      },
    ],
    options: [
      { id: 'A', text: 'It took me some time to find a sport I really enjoy.' },
      { id: 'B', text: 'Someone in my family made me start doing sport.' },
      { id: 'C', text: 'Even when I was injured, I stayed close to my team.' },
      { id: 'D', text: 'I do sport to relax, not to win prizes.' },
      { id: 'E', text: 'I am preparing for an important race.' },
    ],
    items: [
      {
        id: '1',
        prompt: 'Wypowiedź 1 (Kacper)',
        answer: 'C',
        evidence: 'Last season I broke my finger in a match and couldn’t play for two months. It was terrible, but I still went to every game and sat on the bench to support the others.',
        explanation: {
          pl: 'Kacper złamał palec, ale i tak chodził na każdy mecz, żeby wspierać drużynę.',
          ru: 'Кацпер сломал палец, но всё равно ходил на каждый матч, чтобы поддержать команду.',
        },
      },
      {
        id: '2',
        prompt: 'Wypowiedź 2 (Lena)',
        answer: 'D',
        evidence: 'For me, swimming is a way to relax after a long day at school. I don’t need medals to enjoy it.',
        explanation: {
          pl: 'Lena pływa dla odprężenia i nie potrzebuje medali, choć trener namawia ją do startów.',
          ru: 'Лена плавает, чтобы расслабиться, и медали ей не нужны, хотя тренер уговаривает её соревноваться.',
        },
      },
      {
        id: '3',
        prompt: 'Wypowiedź 3 (Oskar)',
        answer: 'A',
        evidence: 'When I was younger, I tried football, tennis and judo, but every time I got bored after a few months. Then, two years ago, a friend took me to a climbing wall, and I knew immediately that this was it.',
        explanation: {
          pl: 'Oskar próbował kilku dyscyplin, zanim odkrył wspinaczkę, która naprawdę go wciągnęła.',
          ru: 'Оскар перепробовал несколько видов спорта, пока не открыл скалолазание, которое его по-настоящему увлекло.',
        },
      },
      {
        id: '4',
        prompt: 'Wypowiedź 4 (Maja)',
        answer: 'E',
        evidence: 'I’ve just signed up for my first half marathon in April',
        explanation: {
          pl: 'Maja zapisała się na swój pierwszy półmaraton. Zdanie B kusi, bo biega z tatą, ale to ona sama poprosiła go o wspólne treningi („I asked my dad if I could join him”).',
          ru: 'Майя записалась на свой первый полумарафон. B соблазняет, ведь она бегает с папой, но это она сама попросилась бегать с ним.',
        },
      },
    ],
  },
  {
    id: 'sp-czyt-3',
    level: 'R',
    format: 'matching',
    title: 'Sędzia na boisku',
    instructionPl:
      'Przeczytaj tekst, który został podzielony na cztery części (A–D), oraz pytania go dotyczące (1–5). Do każdego pytania dopasuj właściwą część tekstu. Wpisz odpowiednią literę obok numeru pytania. Uwaga: w jednej części tekstu znajdują się odpowiedzi na dwa pytania.',
    requirements: ['III.4', 'III.7', 'III.9'],
    texts: [
      {
        title: 'The loneliest person on the pitch',
        body: [
          'A – When Natalia Wróbel blew her whistle for the first time, she was sixteen and terrified. The match was between two under-twelve teams on a muddy pitch behind a village school, and she had spent the night before reading the rulebook under her duvet. ‘I thought the hardest part would be knowing the rules,’ she laughs. ‘It turned out the hardest part was the adults.’ Within ten minutes, a father on the touchline was shouting that she needed glasses. By half-time, two more had joined in. She went home, cried, and told her mother she would never do it again.',
          'B – Her experience is far from unusual. Referees’ associations in several countries say that large numbers of new officials give up every season, many within their first year, and abuse from spectators is the reason they mention most often. The irony is that the worst behaviour rarely comes from the players. Children, coaches say, quickly forget a bad decision; it is the parents who keep arguing long after the final whistle. Some local leagues have responded with so-called ‘silent weekends’, when spectators may clap but not shout instructions or comments.',
          'C – Natalia did, of course, go back, partly because she hates to lose and partly because an experienced referee from her club offered to watch her matches and give her feedback. ‘He told me to stop trying to be liked,’ she says. ‘A referee who wants everyone to be happy is in the wrong job.’ He also taught her a few tricks: to stand where she can see the whole penalty area, to explain decisions calmly rather than argue, and never, ever to look at the stands. Three years on, she referees adult matches in the regional league and hopes to qualify for national level.',
          'D – Asked whether the job is worth the stress, she hesitates. Refereeing pays little, and her weekends are spent driving to small towns she would never otherwise visit. Yet it has given her things no classroom could: the ability to make a decision in a split second and stick to it, and a thick skin that has proved surprisingly useful at university. ‘Last month a player I’d sent off came up to me after the game and shook my hand,’ she says. ‘He said I’d got it right. Moments like that make up for a lot of shouting.’',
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
        prompt: 'In which paragraph are we told how some competitions try to make matches less stressful for referees?',
        answer: 'B',
        evidence: 'Some local leagues have responded with so-called ‘silent weekends’, when spectators may clap but not shout instructions or comments.',
        explanation: {
          pl: 'W akapicie B czytamy o „silent weekends”: kibice mogą klaskać, ale nie wolno im krzyczeć. To sposób lig na ograniczenie presji na sędziów. W akapicie C też jest mowa o pomocy, ale udziela jej jedna osoba z klubu, a nie rozgrywki.',
          ru: 'В абзаце B говорится о «silent weekends»: зрители могут хлопать, но не кричать. Так лиги снижают давление на судей. В абзаце C тоже есть помощь, но её оказывает один человек из клуба, а не соревнования.',
        },
      },
      {
        id: '2',
        prompt: 'In which paragraph does the writer suggest that young players are more forgiving than adults?',
        answer: 'B',
        evidence: 'Children, coaches say, quickly forget a bad decision; it is the parents who keep arguing long after the final whistle.',
        explanation: {
          pl: 'Dzieci szybko zapominają złą decyzję sędziego, a rodzice kłócą się jeszcze długo po meczu. Akapit A mówi o krzyczących ojcach, ale nic nie mówi o tym, jak reagują dzieci, więc porównania tam nie ma.',
          ru: 'Дети быстро забывают плохое решение судьи, а родители спорят ещё долго после матча. В абзаце A есть кричащие отцы, но ничего не сказано о реакции детей, так что сравнения там нет.',
        },
      },
      {
        id: '3',
        prompt: 'In which paragraph do we learn why Natalia did not give up refereeing?',
        answer: 'C',
        evidence: 'partly because she hates to lose and partly because an experienced referee from her club offered to watch her matches',
        explanation: {
          pl: 'Akapit C podaje dwa powody powrotu: Natalia nie lubi przegrywać, a doświadczony sędzia zaproponował jej pomoc. Słowa „give up” stoją w akapicie B, ale tam chodzi o innych sędziów, którzy rezygnują.',
          ru: 'Абзац C называет две причины, по которым Наталья вернулась: она не любит проигрывать, а опытный судья предложил ей помощь. Слова «give up» стоят в абзаце B, но там речь о других судьях, которые бросают это дело.',
        },
      },
      {
        id: '4',
        prompt: 'In which paragraph does Natalia admit that she was wrong about what the job would be like?',
        answer: 'A',
        evidence: '‘I thought the hardest part would be knowing the rules,’ she laughs. ‘It turned out the hardest part was the adults.’',
        explanation: {
          pl: 'Natalia myślała, że najtrudniejsza będzie znajomość przepisów, a okazało się, że najtrudniejsi są dorośli. Tak przyznaje, że się pomyliła. W akapicie D waha się, czy praca jest warta stresu, ale nie mówi o błędnych oczekiwaniach.',
          ru: 'Наталья думала, что самое трудное — знать правила, а оказалось, что самое трудное — взрослые. Так она признаёт свою ошибку. В абзаце D она колеблется, стоит ли работа стресса, но о неверных ожиданиях не говорит.',
        },
      },
      {
        id: '5',
        prompt: 'In which paragraph is it suggested that refereeing has helped Natalia in areas of her life outside sport?',
        answer: 'D',
        evidence: 'a thick skin that has proved surprisingly useful at university',
        explanation: {
          pl: '„A thick skin” (dosłownie „gruba skóra”) to odporność na krytykę; Natalia mówi, że przydaje się jej na studiach. Akapit A wspomina szkołę, ale tylko jako miejsce meczu.',
          ru: '«A thick skin» (букв. «толстая кожа») — устойчивость к критике; Наталья говорит, что это пригодилось ей в университете. В абзаце A упоминается школа, но лишь как место матча.',
        },
      },
    ],
  },
];
