import type { ReadingSet } from '../../types/index.ts';

/** Reading sets for „podroze” (Spec - Egzamin i luki §8, stage 4.7). Texts written for this course, not taken from CKE papers. */
export const sets: ReadingSet[] = [
  {
    id: 'pod-czyt-1',
    level: 'P',
    format: 'gapped-text',
    title: 'Nocnym pociągiem przez Europę',
    instructionPl:
      'Przeczytaj tekst, z którego usunięto cztery zdania. Wpisz w każdą lukę (1–4) literę, którą oznaczono brakujące zdanie (A–E), tak aby otrzymać logiczny i spójny tekst. Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej luki.',
    requirements: ['III.5'],
    texts: [
      {
        title: 'Sleeping your way across Europe',
        body: [
          'Ten years ago, night trains in Europe seemed to have no future. Cheap flights were faster, and many railway companies stopped their overnight services. Today, however, sleeper trains are back. [[1]] As a result, new routes have opened between cities such as Vienna, Amsterdam, Brussels and Prague, and tickets for summer weekends often sell out months in advance.',
          'So what is it like to spend a night on a train? It depends on your ticket. The cheapest option is a seat, which is fine for a short journey but not for ten hours. [[2]] A couchette compartment has six narrow beds, three on each side, and you usually share it with strangers. If you want more privacy, you can pay extra for a sleeper cabin with a proper bed, a small washbasin and sometimes even your own shower.',
          'Many people worry that they will not be able to sleep on a moving train. Marta, a student from Kraków who travelled to Amsterdam last summer, felt the same. ‘I was sure I would stay awake all night,’ she says. [[3]] ‘When I opened my eyes, we were already in Germany and the conductor was bringing breakfast.’',
          'Night trains are not perfect, of course. They are often slower than planes, and delays are quite common, especially on long international routes. [[4]] On the other hand, you save the cost of one night in a hotel, and you arrive in the city centre, not at an airport an hour away. For many travellers, that makes the journey part of the holiday, not just a way to get there.',
        ].join('\n\n'),
      },
    ],
    options: [
      { id: 'A', text: 'In fact, the gentle movement of the train sent her to sleep almost immediately.' },
      { id: 'B', text: 'That is why many railway companies are now closing their night services.' },
      { id: 'C', text: 'More and more travellers want to avoid flying because of its effect on the climate.' },
      { id: 'D', text: 'A ticket can also cost more than a cheap flight if you do not book early.' },
      { id: 'E', text: 'Most young travellers choose a couchette instead, which is more comfortable but still cheap.' },
    ],
    items: [
      {
        id: '1',
        answer: 'C',
        evidence: 'As a result, new routes have opened between cities such as Vienna, Amsterdam, Brussels and Prague',
        explanation: {
          pl: 'Zdanie C podaje przyczynę powrotu nocnych pociągów, a „As a result” po luce mówi o jej skutku: nowych połączeniach. Zdanie B przeczy tekstowi, bo pociągi wracają, a nie znikają.',
          ru: 'Предложение C называет причину возвращения ночных поездов, а «As a result» после пропуска — следствие: новые маршруты. B противоречит тексту: поезда возвращаются, а не исчезают.',
        },
      },
      {
        id: '2',
        answer: 'E',
        evidence: 'The cheapest option is a seat, which is fine for a short journey but not for ten hours.',
        explanation: {
          pl: 'Przed luką autor mówi, że miejsce siedzące nie nadaje się na dziesięć godzin; „instead” w zdaniu E wprowadza lepszą opcję, kuszetkę, którą opisuje następne zdanie („A couchette compartment…”).',
          ru: 'Перед пропуском сказано, что сидячее место не годится на десять часов; «instead» в E вводит лучший вариант — спальную полку в купе («couchette»), и следующее предложение описывает такое купе.',
        },
      },
      {
        id: '3',
        answer: 'A',
        evidence: '‘When I opened my eyes, we were already in Germany and the conductor was bringing breakfast.’',
        explanation: {
          pl: 'Marta była pewna, że nie zaśnie; „In fact” w zdaniu A wprowadza zaskakujące przeciwieństwo, a następne zdanie („When I opened my eyes…”) potwierdza, że spała.',
          ru: 'Марта была уверена, что не уснёт; «In fact» в A вводит неожиданную противоположность, а следующая фраза («When I opened my eyes…») подтверждает, что она спала.',
        },
      },
      {
        id: '4',
        answer: 'D',
        evidence: 'On the other hand, you save the cost of one night in a hotel',
        explanation: {
          pl: 'Akapit wylicza wady nocnych pociągów; zdanie D dodaje kolejną („also”), związaną z ceną, a „On the other hand” po luce przechodzi do oszczędności na hotelu.',
          ru: 'Абзац перечисляет недостатки ночных поездов; D добавляет ещё один («also») — цену, а «On the other hand» после пропуска переходит к экономии на гостинице.',
        },
      },
    ],
  },
  {
    id: 'pod-czyt-2',
    level: 'P',
    format: 'multiple-choice',
    title: 'Gdzie jest moja walizka?',
    instructionPl: 'Przeczytaj tekst. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią tekstu. Zakreśl literę A, B, C albo D.',
    requirements: ['III.2', 'III.4', 'III.7'],
    texts: [
      {
        title: 'Where is my suitcase?',
        body: [
          'Last July I flew from Warsaw to Barcelona with a change in Munich. My first flight was forty minutes late, so I had to run across the airport to catch the second one. I made it just before the gate closed. My suitcase, unfortunately, did not. In Barcelona I stood by the baggage belt for half an hour, watching other passengers pick up their bags, until I was the only person left.',
          'At the lost luggage desk, a tired man asked me to fill in a form and gave me a reference number. ‘Most missing bags arrive within two days,’ he said. ‘And keep all your receipts.’ He explained that the airline would pay for the basic things I needed until my suitcase came back, such as a toothbrush, a T-shirt and underwear.',
          'The next morning I checked the airline’s website. According to the tracking system, my suitcase was in Lisbon! I spent my first day in Barcelona shopping for clothes instead of visiting the Sagrada Família, as I had planned. I was angry, but I tried to see the funny side: at least I had a good reason to buy a new swimsuit.',
          'My suitcase finally arrived at my hostel three days later. The airline paid back most of my money, but not all of it, because I had also bought a pair of expensive sunglasses, which they did not accept as ‘basic’. Luckily, my travel insurance covered the rest.',
          'So here is my advice. Always pack one set of clean clothes and anything you can’t live without, like medicine or a phone charger, in your hand luggage. Take a photo of your suitcase before you check it in, because it helps the staff to find it. And never buy designer sunglasses with the airline’s money!',
        ].join('\n\n'),
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Why didn’t the writer’s suitcase arrive in Barcelona with her?',
        options: [
          'She checked it in too late in Warsaw.',
          'Her first flight was cancelled.',
          'There was very little time to change planes.',
          'Someone took it from the baggage belt by mistake.',
        ],
        answer: 'C',
        evidence: 'My first flight was forty minutes late, so I had to run across the airport to catch the second one. I made it just before the gate closed. My suitcase, unfortunately, did not.',
        explanation: {
          pl: 'Pierwszy lot się spóźnił i autorka ledwo zdążyła na przesiadkę, a walizka już nie. Odpowiedź B nie pasuje: lot był opóźniony („forty minutes late”), a nie odwołany.',
          ru: 'Первый рейс опоздал, автор еле успела на пересадку, а чемодан — нет. B не подходит: рейс задержался («forty minutes late»), а не был отменён.',
        },
      },
      {
        id: '2',
        prompt: 'The man at the lost luggage desk told the writer to keep her receipts because',
        options: [
          'she would need them to get some money back.',
          'she had to show them when she collected her suitcase.',
          'the hostel would ask to see them.',
          'they were necessary to fill in the form.',
        ],
        answer: 'A',
        evidence: 'He explained that the airline would pay for the basic things I needed until my suitcase came back',
        explanation: {
          pl: 'Linia lotnicza zwraca koszty podstawowych zakupów, a do tego potrzebne są paragony. Formularz (D) autorka wypełniła od razu, bez żadnych paragonów.',
          ru: 'Авиакомпания возмещает расходы на самое необходимое, а для этого нужны чеки. Форму (D) автор заполнила сразу, никаких чеков для неё не требовалось.',
        },
      },
      {
        id: '3',
        prompt: 'How did the writer feel on her first day in Barcelona?',
        options: [
          'She was too upset to leave the hostel.',
          'She was annoyed but tried to stay positive.',
          'She was happy because she loves shopping.',
          'She was worried that she would never see her suitcase again.',
        ],
        answer: 'B',
        evidence: 'I was angry, but I tried to see the funny side',
        explanation: {
          pl: 'Autorka była zła, ale starała się dostrzec zabawną stronę sytuacji. Odpowiedź C nie pasuje: autorka nie pisze, że uwielbia zakupy. Dostrzegła tylko plus w tym, że kupi nowy strój.',
          ru: 'Автор злилась, но старалась увидеть смешную сторону. Ответ C не подходит: автор не пишет, что обожает покупки. Она лишь увидела плюс в том, что купит новый купальник.',
        },
      },
      {
        id: '4',
        prompt: 'Why didn’t the airline pay back all the money?',
        options: [
          'The writer had lost some of her receipts.',
          'The suitcase arrived after more than three days.',
          'Her travel insurance had already paid for everything.',
          'One of the things she bought was not considered necessary.',
        ],
        answer: 'D',
        evidence: 'because I had also bought a pair of expensive sunglasses, which they did not accept as ‘basic’',
        explanation: {
          pl: 'Linia nie uznała drogich okularów przeciwsłonecznych za rzecz podstawową. Ubezpieczenie (C) pokryło tylko resztę, czyli to, czego linia nie zwróciła.',
          ru: 'Авиакомпания не признала дорогие солнцезащитные очки предметом первой необходимости. Страховка (C) покрыла лишь остаток.',
        },
      },
      {
        id: '5',
        prompt: 'The main purpose of the last paragraph is to',
        options: [
          'complain about the airline’s service.',
          'give readers practical tips for their own trips.',
          'describe the writer’s plans for her next holiday.',
          'persuade readers to buy travel insurance.',
        ],
        answer: 'B',
        evidence: 'So here is my advice. Always pack one set of clean clothes and anything you can’t live without',
        explanation: {
          pl: 'Ostatni akapit zaczyna się od „here is my advice” i zawiera rady na przyszłe podróże. Ubezpieczenie (D) pojawia się tylko w poprzednim akapicie i autorka nikogo nie namawia do jego kupna.',
          ru: 'Последний абзац начинается с «here is my advice» и содержит советы для будущих поездок. Страховка (D) упоминается лишь в предыдущем абзаце, и автор никого не уговаривает её покупать.',
        },
      },
    ],
  },
  {
    id: 'pod-czyt-3',
    level: 'R',
    format: 'gapped-text',
    title: 'Wioska pełna turystów',
    instructionPl:
      'Przeczytaj tekst, z którego usunięto pięć zdań. Wpisz w każdą lukę (1–5) literę, którą oznaczono brakujące zdanie (A–F), tak aby otrzymać spójny i logiczny tekst. Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej luki.',
    requirements: ['III.5'],
    texts: [
      {
        title: 'When the visitors outnumber the locals',
        body: [
          'Every summer morning at half past nine, the first coach pulls into the car park above Marenna, a fishing village of barely nine hundred people on a rocky stretch of coast. By eleven there are usually fifteen of them, and the narrow lanes leading down to the harbour are so packed that residents carrying their shopping have to squeeze past selfie sticks and souvenir stalls. [[1]] Five years ago, it was a place most travel guides did not even mention.',
          'What changed everything was a single photograph. A travel blogger posted a picture of the harbour at sunset, with its pastel houses reflected in the water, and within a week it had been shared hundreds of thousands of times. [[2]] Local café owner Lucia Ferri remembers that first summer well. ‘We ran out of bread by noon every day,’ she says. ‘At first it felt like winning the lottery.’',
          'The lottery feeling did not last. Rents rose as more and more flats were turned into holiday lets, and young families who had lived in the village for generations could no longer afford to stay. The primary school lost a third of its pupils in three years. [[3]] Instead, they sell ice cream, fridge magnets and plastic sunglasses, most of which are made on the other side of the world.',
          'Last year the village council finally decided it had had enough. Coaches now have to book a parking slot in advance, and no more than six are allowed in at any one time. [[4]] The money goes towards repairing the harbour wall and keeping rents down for families with young children. No sooner had the new rules come into force, however, than the complaints started. Some souvenir sellers claim that their income has fallen by half, and a few tour operators have simply dropped Marenna from their programmes.',
          'So is there a better way to visit places like Marenna? Experts on sustainable tourism believe there is. Rather than turning up for two hours at midday, they suggest staying for at least one night, eating in family-run restaurants and travelling outside the peak season. [[5]] ‘A tourist who sleeps here, eats here and talks to us is a guest,’ says Lucia. ‘A tourist who takes a photo and leaves is just traffic.’',
        ].join('\n\n'),
      },
    ],
    options: [
      { id: 'A', text: 'Shops that used to sell bread, fish and tools to local people have been taken over by businesses with no interest in serving them.' },
      { id: 'B', text: 'That way, more of the money visitors spend stays in the village, and they actually get to know the place.' },
      { id: 'C', text: 'It is hard to believe that the village was once a well-kept secret.' },
      { id: 'D', text: 'As a result, the number of visitors has fallen to the level it was at before the photograph appeared.' },
      { id: 'E', text: 'Before long, tour operators had added Marenna to their itineraries, and the crowds began to arrive.' },
      { id: 'F', text: 'In addition, day visitors are now asked to pay a small fee at the entrance to the old town.' },
    ],
    items: [
      {
        id: '1',
        answer: 'C',
        evidence: 'Five years ago, it was a place most travel guides did not even mention.',
        explanation: {
          pl: 'Przed luką autor opisuje dzisiejsze tłumy, a po niej mówi, że pięć lat temu przewodniki w ogóle nie wspominały o wiosce. Zdanie C („was once a well-kept secret”) łączy te dwa obrazy. Zdanie E opisuje przyjazd tłumów, czyli coś, co stało się dopiero po zdjęciu z akapitu 2.',
          ru: 'Перед пропуском описана сегодняшняя толпа, после него сказано, что пять лет назад путеводители о деревне даже не упоминали. Предложение C («was once a well-kept secret») связывает эти две картины. E описывает приезд толп, а это случилось только после фотографии из второго абзаца.',
        },
      },
      {
        id: '2',
        answer: 'E',
        evidence: 'Local café owner Lucia Ferri remembers that first summer well.',
        explanation: {
          pl: 'Zdjęcie obiegło internet, a zdanie E mówi o skutku: biura podróży dodały wioskę do programów i przyjechały tłumy. Dopiero wtedy ma sens „that first summer” i brak chleba w kawiarni. Zdanie D mówi o spadku liczby turystów, co przeczy całemu akapitowi.',
          ru: 'Фото разошлось по интернету, а E говорит о следствии: турфирмы включили деревню в маршруты, приехали толпы. Только после этого понятны «that first summer» и нехватка хлеба в кафе. D говорит о спаде числа туристов, что противоречит всему абзацу.',
        },
      },
      {
        id: '3',
        answer: 'A',
        evidence: 'Instead, they sell ice cream, fridge magnets and plastic sunglasses',
        explanation: {
          pl: 'Po luce stoi „Instead, they sell…”: zaimek „they” musi odnosić się do sklepów, a „instead” do tego, co sprzedawały wcześniej. Zdanie A podaje jedno i drugie: dawne sklepy z chlebem, rybami i narzędziami przejęły firmy, które nie obsługują mieszkańców. Żadne inne zdanie nie mówi o sklepach.',
          ru: 'После пропуска стоит «Instead, they sell…»: местоимение «they» должно относиться к магазинам, а «instead» — к тому, что продавали раньше. Предложение A даёт и то и другое: прежние магазины хлеба, рыбы и инструментов заняли фирмы, которым жители не нужны. Ни одно другое предложение о магазинах не говорит.',
        },
      },
      {
        id: '4',
        answer: 'F',
        evidence: 'The money goes towards repairing the harbour wall',
        explanation: {
          pl: 'Akapit wylicza nowe zasady rady wioski; „In addition” w zdaniu F dodaje kolejną, czyli opłatę od turystów jednodniowych. Zdanie po luce („The money goes towards…”) mówi, na co idą te pieniądze, więc wcześniej musi paść informacja o opłacie. Zdanie D nie pasuje: dalej czytamy o skargach sprzedawców, a nie o powrocie do stanu sprzed zdjęcia.',
          ru: 'Абзац перечисляет новые правила совета деревни; «In addition» в F добавляет ещё одно — плату с однодневных туристов. Следующее предложение («The money goes towards…») говорит, на что идут эти деньги, значит, перед ним должна быть речь о плате. D не подходит: дальше идут жалобы продавцов, а не возвращение к прежнему числу туристов.',
        },
      },
      {
        id: '5',
        answer: 'B',
        evidence: '‘A tourist who sleeps here, eats here and talks to us is a guest,’',
        explanation: {
          pl: 'Eksperci radzą zostać na noc i jeść w rodzinnych restauracjach; „That way” w zdaniu B wyjaśnia, co to daje: pieniądze zostają w wiosce, a turysta poznaje miejsce. Wypowiedź Lucii o turyście, który „sleeps here, eats here and talks to us”, rozwija tę myśl.',
          ru: 'Эксперты советуют остаться на ночь и есть в семейных ресторанах; «That way» в B объясняет, что это даёт: деньги остаются в деревне, а турист узнаёт место. Слова Лючии о туристе, который «sleeps here, eats here and talks to us», развивают эту мысль.',
        },
      },
    ],
  },
];
