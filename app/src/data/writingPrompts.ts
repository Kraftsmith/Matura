import type { WritingPrompt } from '../types/index.ts';

/** Writing tasks per topic (Spec - Egzamin i luki §11). P for every topic now; R after the 2027 exam, Człowiek first. */
export const writingPromptsByModule: Record<string, WritingPrompt[]> = {
  czlowiek: [
    {
      id: 'czlowiek-p',
      level: 'P',
      type: 'E-mail',
      title: 'Nowy wygląd',
      taskPrompt:
        'Niedawno całkowicie zmieniłeś/zmieniłaś swój wygląd. Napisz e-mail do kolegi z Anglii, Jacka, w którym opowiesz mu o tej zmianie. W swoim e-mailu:',
      bulletPoints: [
        'opisz, jak zmienił się twój wygląd i jak przebiegła ta zmiana,',
        'wyjaśnij, dlaczego zdecydowałeś się/zdecydowałaś się na taką zmianę,',
        'przedstaw reakcję twoich bliskich lub znajomych,',
        'poproś Jacka o radę w sprawie stroju na zbliżającą się studniówkę.',
      ],
      usefulPhrases: [
        'Guess what? I\'ve completely changed my look!',
        'I had my hair cut really short.',
        'I was bored with seeing the same person in the mirror.',
        'At first they were shocked, but…',
        'I\'ve got no idea what to wear.',
        'What do you think? Should I…?',
      ],
      samplePlan: [
        'Powitanie i punkt 1: zapowiedź nowiny, wizyta u fryzjera i nowe ubrania (czas przeszły).',
        'Punkt 2: dwa powody zmiany (nuda, zbliżające się studia).',
        'Punkt 3: reakcja mamy i znajomych.',
        'Punkt 4: studniówka w styczniu, dwie możliwości stroju, prośba o radę.',
        'Zakończenie: formuła pożegnalna i imię.',
      ],
      modelAnswer: `Hi Jack,

Guess what? I've completely changed my look! Last Saturday I went to the hairdresser's and had my long hair cut really short. Then I bought some new clothes, so now I wear jeans and smart shirts instead of hoodies.

I decided to do it because I was bored with seeing the same person in the mirror. Also, I'm going to university next year, so it's time for a change.

Everyone was shocked. My mum didn't recognise me when I came home, but then she said I looked more grown-up. My friends laughed a bit, but now they like it.

By the way, our school prom is in January and I've got no idea what to wear. Should I choose a classic dark suit or something more colourful? What do you think?

Best wishes,
Kuba`,
    },
    {
      id: 'czlowiek-r',
      level: 'R',
      title: 'Wypowiedź pisemna: poziom rozszerzony',
      taskPrompt:
        'Wybierz jeden z dwóch tematów i napisz wypowiedź pisemną w języku angielskim. Wypowiedź powinna zawierać od 200 do 250 wyrazów.',
      usefulPhrases: [
        'It is widely believed that…',
        'On the one hand, … On the other hand, …',
        'A major drawback of … is that…',
        'Have you ever wondered why…?',
        'It turned out that…',
        'All things considered, I am convinced that…',
      ],
      topics: [
        {
          type: 'Rozprawka',
          title:
            'Coraz więcej nastolatków uważa influencerów za swoje autorytety. Napisz rozprawkę, w której przedstawisz zalety i wady takiego wyboru.',
          elements: [
            'zalety uznawania influencerów za autorytety',
            'wady uznawania influencerów za autorytety',
          ],
          samplePlan: [
            'Introduction (35-45 słów): Teza wprowadzająca zarysowująca obecność influencerów w życiu młodzieży i zapowiedź omówienia zalet i wad.',
            'Body Paragraph 1 (70-80 słów): Zalety — motywacja, rozwijanie pasji, dostępność wzorców.',
            'Body Paragraph 2 (70-80 słów): Wady — fałszywy obraz rzeczywistości, manipulacja komercyjna, presja rówieśnicza.',
            'Conclusion (35-45 słów): Wyważona synteza z podsumowaniem konieczności krytycznego myślenia.',
          ],
          modelAnswer: `In today's digital era, the nature of role models has undergone a profound transformation. While previous generations looked up to historical figures, scientists, or parents, contemporary teenagers increasingly draw inspiration from social media influencers. This choice has both clear advantages and serious disadvantages.

On the one hand, influential online creators can serve as powerful sources of motivation. Many modern influencers actively promote physical fitness, entrepreneurial mindsets, and charity initiatives. Unlike distant historical figures, their relatability makes self-improvement appear accessible to ordinary adolescents. For instance, watching a young programmer document their journey into software engineering can inspire students to pursue ambitious educational paths.

On the other hand, the superficial nature of much online content poses genuine psychological hazards. Internet personalities frequently present carefully curated, unrealistic lifestyles that lead to unhealthy comparisons and low self-esteem among impressionable followers. Moreover, the commercial side of social media often turns influencers into disguised advertisers promoting unnecessary consumerism. Consequently, teenagers may prioritise material possessions over fundamental human values such as honesty and genuine education.

All things considered, while social media influencers have the undeniable potential to inspire, they can also promote distorted priorities. In my view, it is crucial that young people develop media literacy and critical thinking, so that they can distinguish authentic role models from mere commercial entertainers.`,
        },
        {
          type: 'Artykuł',
          title:
            'Międzynarodowy magazyn internetowy dla młodzieży ogłosił konkurs na artykuł pod hasłem „Pierwsze wrażenie”. Napisz artykuł, w którym opiszesz sytuację, gdy twoje pierwsze wrażenie o jakiejś osobie okazało się mylące, oraz przedstawisz, dlaczego ludzie tak często oceniają innych po wyglądzie.',
          elements: [
            'opis sytuacji, w której pierwsze wrażenie o jakiejś osobie okazało się mylące',
            'przyczyny, dla których ludzie często oceniają innych po wyglądzie',
          ],
          samplePlan: [
            'Tytuł: krótki i przyciągający uwagę, np. „First Impressions Can Be Wrong”.',
            'Wstęp: pytanie do czytelnika i zapowiedź własnej historii.',
            'Akapit 1 (element 1): sytuacja, w której pierwsze wrażenie okazało się mylące, i to, jak poznałeś/poznałaś prawdę o tej osobie.',
            'Akapit 2 (element 2): trzy przyczyny oceniania po wyglądzie (szybkie decyzje mózgu, stereotypy w filmach, media społecznościowe).',
            'Zakończenie: wniosek i rada dla czytelnika.',
          ],
          modelAnswer: `First Impressions Can Be Wrong

Have you ever decided what someone was like just by looking at them? Most of us have, and we are often mistaken. I learnt this lesson the hard way.

When I started secondary school, a tall boy in a black leather jacket sat next to me in maths. He hardly ever smiled, so I assumed he was aggressive and avoided him for weeks. Then one afternoon I fell off my bike outside the school and hurt my knee badly. While others walked past, he stopped, called my parents and waited with me until they arrived. It turned out that he volunteers at an animal shelter and is one of the kindest people I know. Today he is my best friend.

Why, then, do we judge others so quickly? Firstly, our brains are designed to make fast decisions. Thousands of years ago, recognising a threat in a few seconds could save your life. Secondly, films and TV series constantly show us stereotypes, such as the villain in a leather jacket or the shy genius in glasses. As a result, we connect appearance with character without thinking. Finally, social media encourage us to form opinions about people based on a single photo.

To sum up, first impressions are natural, but they rarely tell the whole truth. Next time you meet someone new, give them a chance before you decide who they really are.`,
        },
      ],
    },
  ],

  'miejsce-zamieszkania': [
    {
      id: 'miejsce-zamieszkania-p',
      level: 'P',
      type: 'Wpis na blogu',
      title: 'Przeprowadzka do nowego mieszkania',
      taskPrompt:
        'Niedawno przeprowadziłeś/przeprowadziłaś się z rodziną do nowego mieszkania. Napisz wpis na swoim blogu, w którym opowiesz o tej zmianie. W swoim wpisie:',
      bulletPoints: [
        'opisz, jak przebiegł dzień przeprowadzki,',
        'wyjaśnij, dlaczego twoja rodzina zdecydowała się zmienić miejsce zamieszkania,',
        'przedstaw problem, który pojawił się w pierwszym tygodniu w nowym mieszkaniu,',
        'napisz, jak zamierzasz urządzić swój nowy pokój.',
      ],
      usefulPhrases: [
        'We\'ve just moved to a new flat.',
        'The moving day was a real challenge.',
        'It took us nine hours to unpack.',
        'We decided to move because…',
        'Unfortunately, on our third night…',
        'I\'m going to paint the walls…',
      ],
      samplePlan: [
        'Wstęp i punkt 1: informacja o przeprowadzce, przebieg dnia przeprowadzki (czas przeszły).',
        'Punkt 2: dwa powody zmiany mieszkania (za mało miejsca, bliżej do szkoły).',
        'Punkt 3: awaria pralki i zalanie mieszkania sąsiada.',
        'Punkt 4: plany urządzenia pokoju (kolor ścian, biurko, plakaty).',
        'Zakończenie: zapowiedź zdjęć dla czytelników.',
      ],
      modelAnswer: `Hi everyone! We've just moved to a new flat.

The moving day was a real challenge. We got up at six to pack the last boxes. My two uncles helped us carry everything, and it took us nine hours to unpack. In the evening we were so tired that we ate pizza sitting on the floor.

We decided to move because our old flat was too small for five people. Besides, the new one is closer to my school.

Unfortunately, on our third night the washing machine started leaking and water got into the flat below. Luckily, the damage was small.

As for my room, I'm going to paint the walls light green and put a big desk by the window. I'll also hang my posters above the bed.

Photos coming soon!`,
    },
  ],

  edukacja: [
    {
      id: 'edukacja-p',
      level: 'P',
      type: 'Wpis na forum',
      title: 'Zajęcia pozalekcyjne',
      taskPrompt:
        'Na międzynarodowym forum dla uczniów trwa dyskusja na temat: „Zajęcia pozalekcyjne — strata czasu czy dobra inwestycja?”. Niedawno zapisałeś się/zapisałaś się na zajęcia pozalekcyjne. Napisz wpis na tym forum, w którym podzielisz się swoim doświadczeniem. W swoim wpisie:',
      bulletPoints: [
        'opisz, jak wyglądały pierwsze zajęcia, w których uczestniczyłeś/uczestniczyłaś,',
        'wyjaśnij, dlaczego wybrałeś/wybrałaś właśnie te zajęcia,',
        'przedstaw trudność, z którą się zmagasz, i sposób, w jaki sobie z nią radzisz,',
        'doradź innym użytkownikom forum, jak wybrać zajęcia dla siebie.',
      ],
      usefulPhrases: [
        'In my opinion, after-school activities are…',
        'Two months ago I joined…',
        'I was nervous, but it was great fun.',
        'I chose this club because…',
        'The hardest thing for me is…',
        'My advice? Think about what you really enjoy.',
      ],
      samplePlan: [
        'Wstęp i punkt 1: odpowiedź na pytanie z forum, przebieg pierwszego spotkania koła debat (czas przeszły).',
        'Punkt 2: dwa powody wyboru zajęć (plany na studia, pewność siebie).',
        'Punkt 3: brak czasu i sposób radzenia sobie z nim.',
        'Punkt 4 i zakończenie: dwie rady dla innych użytkowników (własne zainteresowania, zajęcia próbne).',
      ],
      modelAnswer: `In my opinion, after-school activities are a good investment. Two months ago I joined our school debating club.

At the first meeting our teacher divided us into two teams and gave us a topic: should homework be banned? We had only fifteen minutes to prepare. I was nervous, but it was great fun, and our team won!

I chose this club because I want to study law. I also hoped it would help me speak more confidently in public.

The hardest thing for me is time. Meetings last until six on Thursdays, so I often do homework late at night. Now I plan my week carefully and do some tasks during breaks.

My advice? Think about what you really enjoy, not about what your friends choose. Go to a trial class before you sign up.`,
    },
  ],

  praca: [
    {
      id: 'praca-p',
      level: 'P',
      type: 'E-mail',
      title: 'Praca w kawiarni',
      taskPrompt:
        'Od kilku tygodni pracujesz w weekendy w kawiarni. Napisz e-mail do kolegi z Kanady, Toma, w którym opowiesz mu o swojej pracy. W swoim e-mailu:',
      bulletPoints: [
        'opisz swój pierwszy dzień w pracy,',
        'wyjaśnij, dlaczego postanowiłeś/postanowiłaś podjąć pracę,',
        'przedstaw nieprzyjemną sytuację z klientem i to, jak zareagowałeś/zareagowałaś,',
        'zapytaj Toma o jego doświadczenia zawodowe i plany na lato.',
      ],
      usefulPhrases: [
        'Sorry I haven\'t written for so long, but…',
        'My first day was quite stressful.',
        'I\'m saving up for…',
        'I stayed calm and apologised.',
        'Have you ever had a part-time job?',
        'Take care,',
      ],
      samplePlan: [
        'Powitanie i punkt 1: przeprosiny za długie milczenie, przebieg pierwszego dnia w pracy (czas przeszły).',
        'Punkt 2: dwa powody podjęcia pracy (kurs prawa jazdy, własne pieniądze).',
        'Punkt 3: niezadowolony klient i twoja reakcja.',
        'Punkt 4: dwa pytania do Toma (praca, plany na lato).',
        'Zakończenie: formuła pożegnalna i imię.',
      ],
      modelAnswer: `Hi Tom,

Sorry I haven't written for so long, but I've got a weekend job in a café now!

My first day was quite stressful. The manager showed me how to use the coffee machine, but there were so many customers that I mixed up two orders. Fortunately, a colleague helped me, and by the evening I felt much more relaxed.

I decided to get a job because I'm saving up for driving lessons. I also wanted my own money instead of asking my parents.

Last Sunday a customer shouted at me because his cake wasn't fresh. I stayed calm, apologised and brought him another piece for free. In the end he even left me a tip!

What about you? Have you ever had a part-time job? What are your plans for this summer?

Take care,
Ola`,
    },
  ],

  'zycie-prywatne': [
    {
      id: 'zycie-prywatne-p',
      level: 'P',
      type: 'E-mail',
      title: 'Rocznica ślubu dziadków',
      taskPrompt:
        'W zeszły weekend twoja rodzina zorganizowała przyjęcie-niespodziankę z okazji rocznicy ślubu twoich dziadków. Napisz e-mail do koleżanki z Irlandii, Lucy, w którym opowiesz jej o tej uroczystości. W swoim e-mailu:',
      bulletPoints: [
        'opisz, jak przebiegło przyjęcie,',
        'wyjaśnij, dlaczego zdecydowaliście się zorganizować niespodziankę,',
        'przedstaw problem, który pojawił się podczas przygotowań,',
        'zapytaj Lucy, jak w jej rodzinie obchodzi się ważne rodzinne uroczystości.',
      ],
      usefulPhrases: [
        'I must tell you about last weekend!',
        'We organised a surprise party for…',
        'She started crying with happiness.',
        'The preparations weren\'t easy.',
        'Luckily, my dad managed to…',
        'How does your family celebrate…?',
      ],
      samplePlan: [
        'Powitanie i punkt 1: czterdziesta rocznica ślubu dziadków, przebieg przyjęcia (czas przeszły).',
        'Punkt 2: dlaczego niespodzianka (dziadkowie nie lubią świętować).',
        'Punkt 3: restauracja odwołała rezerwację, tata znalazł inne miejsce.',
        'Punkt 4: dwa pytania do Lucy o rodzinne uroczystości.',
        'Zakończenie: formuła pożegnalna i imię.',
      ],
      modelAnswer: `Dear Lucy,

I must tell you about last weekend! We organised a surprise party for my grandparents' fortieth wedding anniversary.

The party was in a restaurant near their house. When Grandma and Grandpa came in, all thirty guests shouted "Surprise!" and Grandma started crying with happiness. Later we looked at old photos together and danced until midnight.

We chose a surprise because my grandparents never celebrate anything. They always say it's too much trouble, so we kept everything secret.

The preparations weren't easy. Two days before the party the restaurant called to say they had booked the room for another family. Luckily, my dad managed to find another place in the same street.

How does your family celebrate important events? Do you have big parties with all your relatives, or something smaller?

Love,
Marta`,
    },
  ],

  zywienie: [
    {
      id: 'zywienie-p',
      level: 'P',
      type: 'Wpis na blogu',
      title: 'Tydzień bez mięsa',
      taskPrompt:
        'Postanowiłeś/postanowiłaś przez tydzień jeść wyłącznie posiłki wegetariańskie. Napisz wpis na swoim blogu, w którym opowiesz o tym eksperymencie. W swoim wpisie:',
      bulletPoints: [
        'opisz, jak wyglądał twój jadłospis w czasie tego tygodnia,',
        'wyjaśnij, dlaczego zdecydowałeś się/zdecydowałaś się na taki eksperyment,',
        'przedstaw trudność, która pojawiła się w trakcie tygodnia,',
        'zaproponuj czytelnikom proste danie wegetariańskie i wyjaśnij, jak je przygotować.',
      ],
      usefulPhrases: [
        'Seven days without meat? I\'ve just done it!',
        'For breakfast I usually had…',
        'They were surprisingly good.',
        'I wanted to check if I could…',
        'The most difficult moment came on…',
        'If you want to try something easy, make…',
      ],
      samplePlan: [
        'Wstęp i punkt 1: zapowiedź eksperymentu, posiłki w ciągu tygodnia (czas przeszły).',
        'Punkt 2: dwa powody (przykład siostry, sprawdzenie samego siebie).',
        'Punkt 3: piątek, burgery z przyjaciółmi i głód.',
        'Punkt 4: przepis na omlet z warzywami krok po kroku.',
        'Zakończenie: krótki wykrzyknik zachęcający do spróbowania.',
      ],
      modelAnswer: `Seven days without meat? I've just done it!

My menu was simple but tasty. For breakfast I usually had porridge with fruit, and for lunch I ate vegetable soup or pasta with spinach. In the evenings I tried new dishes, like lentil burgers, which were surprisingly good.

I decided to try it because my older sister became a vegetarian last year and feels much healthier. I also wanted to check if I could live without my favourite chicken sandwiches.

The most difficult moment came on Friday, when my friends ordered burgers after school. I had to choose chips and a salad, and I was still hungry afterwards.

If you want to try something easy, make a vegetable omelette. Just fry some onion, peppers and mushrooms, add three beaten eggs and cook for five minutes. Delicious!`,
    },
  ],

  zakupy: [
    {
      id: 'zakupy-p',
      level: 'P',
      type: 'E-mail',
      title: 'Wadliwy produkt ze sklepu internetowego',
      taskPrompt:
        'Niedawno kupiłeś/kupiłaś w sklepie internetowym produkt, który okazał się wadliwy. Napisz e-mail do kolegi z Anglii, Olivera, w którym opiszesz tę sytuację. W swoim e-mailu:',
      bulletPoints: [
        'opisz, co kupiłeś/kupiłaś i co okazało się nie tak z produktem,',
        'wyjaśnij, dlaczego zdecydowałeś się/zdecydowałaś się na zakupy właśnie w tym sklepie,',
        'przedstaw, jak sklep zareagował na twoją reklamację,',
        'poradź Oliverowi, na co powinien zwracać uwagę, robiąc zakupy w internecie.',
      ],
      usefulPhrases: [
        'I\'ve had a really annoying week.',
        'When the parcel arrived, …',
        'It was much cheaper than anywhere else.',
        'I wrote to customer service and…',
        'They apologised and promised to…',
        'If you shop online, always…',
      ],
      samplePlan: [
        'Powitanie i punkt 1: zamówione słuchawki, wada i uszkodzone pudełko (czas przeszły).',
        'Punkt 2: dwa powody wyboru sklepu (niższa cena, opinia kolegi).',
        'Punkt 3: reklamacja, telefon i nowa para słuchawek.',
        'Punkt 4: dwie rady dotyczące zakupów w internecie.',
        'Zakończenie: formuła pożegnalna i imię.',
      ],
      modelAnswer: `Hi Oliver,

How are you? I've had a really annoying week.

Two weeks ago I ordered wireless headphones online. When the parcel arrived, the left headphone didn't work at all. On top of that, the box was damaged.

I chose that shop because the headphones were forty złoty cheaper than anywhere else. My friend had also bought a phone case there and was happy with it.

I wrote to customer service and sent them photos. At first they didn't answer, but after I phoned them, they apologised and promised to send me a new pair. It arrived yesterday and it works perfectly!

If you shop online, always read reviews of the shop, not only of the product. And check how many days you have to return things.

All the best,
Bartek`,
    },
  ],

  podroze: [
    {
      id: 'podroze-p',
      level: 'P',
      type: 'Wpis na blogu',
      title: 'Weekend pod namiotem',
      taskPrompt:
        'Niedawno spędziłeś/spędziłaś weekend pod namiotem z grupą przyjaciół. Napisz wpis na swoim blogu, w którym opowiesz o tym wyjeździe. W swoim wpisie:',
      bulletPoints: [
        'opisz, gdzie byliście i jak spędzaliście czas,',
        'wyjaśnij, dlaczego wybraliście nocleg pod namiotem zamiast w hotelu,',
        'przedstaw problem, który pojawił się podczas wyjazdu, i sposób jego rozwiązania,',
        'zaproponuj czytelnikom, co warto zabrać na taki wyjazd.',
      ],
      usefulPhrases: [
        'It was an adventure I\'ll never forget.',
        'We stayed at a campsite by a lake.',
        'During the day we… In the evenings we…',
        'We chose a tent instead of a hotel because…',
        'Unfortunately, on Saturday night…',
        'If you\'re planning a trip like this, take…',
      ],
      samplePlan: [
        'Wstęp i punkt 1: biwak nad jeziorem na Mazurach, zajęcia w dzień i wieczorem (czas przeszły).',
        'Punkt 2: dwa powody wyboru namiotu (cena, bliskość natury).',
        'Punkt 3: burza, przeciekający namiot i noc w kuchni na kempingu.',
        'Punkt 4: trzy rzeczy, które warto zabrać.',
        'Zakończenie: krótka zachęta skierowana do czytelników.',
      ],
      modelAnswer: `Last weekend four of my friends and I went camping, and it was an adventure I'll never forget.

We stayed at a campsite by a lake in the Masurian Lake District. During the day we swam, went canoeing and explored the forest. In the evenings we sat around the fire and sang songs until late.

We chose a tent instead of a hotel because it was much cheaper. Besides, we wanted to feel close to nature.

Unfortunately, on Saturday night there was a terrible storm and water started coming into our tent. We ran to the campsite kitchen and spent the night there. In the morning we dried everything in the sun.

If you're planning a trip like this, take a waterproof jacket, a torch and insect spray. Trust me, you'll need them!`,
    },
  ],

  kultura: [
    {
      id: 'kultura-p',
      level: 'P',
      type: 'Wpis na forum',
      title: 'Książka czy film?',
      taskPrompt:
        'Na anglojęzycznym forum dla miłośników literatury trwa dyskusja na temat: „Ekranizacje — lepsze czy gorsze od książek?”. Napisz wpis na tym forum, w którym podzielisz się swoją opinią. W swoim wpisie:',
      bulletPoints: [
        'opisz ekranizację, którą ostatnio obejrzałeś/obejrzałaś, i okoliczności, w jakich to się stało,',
        'wyjaśnij, dlaczego wcześniej sięgnąłeś/sięgnęłaś po książkę,',
        'przedstaw, co cię rozczarowało w filmie,',
        'zaproponuj użytkownikom forum książkę, która twoim zdaniem zasługuje na ekranizację, i uzasadnij swój wybór.',
      ],
      usefulPhrases: [
        'For me, books are almost always better.',
        'I went to see the film version of…',
        'I couldn\'t put it down.',
        'The film disappointed me because…',
        'The director changed the ending.',
        'I\'d love to see a film based on…',
      ],
      samplePlan: [
        'Wstęp i punkt 1: odpowiedź na pytanie z forum, wyjście do kina z kuzynką (czas przeszły).',
        'Punkt 2: dlaczego przeczytałeś/przeczytałaś książkę (polecenie nauczyciela, wciągająca fabuła).',
        'Punkt 3: trzy rzeczy, które rozczarowały cię w filmie.',
        'Punkt 4: propozycja książki do ekranizacji i dwa uzasadnienia.',
        'Zakończenie: pytanie do innych użytkowników forum.',
      ],
      modelAnswer: `For me, books are almost always better. Last Friday I went to the cinema with my cousin to see the film version of a fantasy novel I love. The cinema was packed with fans of the book.

I read the book two years ago because my English teacher recommended it. I couldn't put it down, so I finished all five hundred pages in a week.

However, the film disappointed me. The director cut out my favourite character and changed the ending completely. Also, the main hero looked much older than in the book.

I'd love to see a film based on a detective story I read last summer. It's set in Kraków, so the views would be amazing, and the plot is full of surprises.

Have you ever enjoyed a film more than the book?`,
    },
  ],

  sport: [
    {
      id: 'sport-p',
      level: 'P',
      type: 'Wpis na blogu',
      title: 'Mecz siatkówki na żywo',
      taskPrompt:
        'Niedawno byłeś/byłaś na meczu siatkówki swojej ulubionej drużyny. Napisz wpis na swoim blogu, w którym opowiesz o tym wydarzeniu. W swoim wpisie:',
      bulletPoints: [
        'opisz, jak przebiegał mecz i jaka panowała atmosfera,',
        'wyjaśnij, dlaczego kibicujesz tej drużynie,',
        'przedstaw problem, który pojawił się w drodze na mecz,',
        'zachęć czytelników do kibicowania na żywo i wyjaśnij, jak można zdobyć bilety.',
      ],
      usefulPhrases: [
        'I finally saw my favourite team play live.',
        'The atmosphere in the hall was incredible.',
        'They came back and won 3:2.',
        'I\'ve supported this team since I was ten.',
        'Our bus broke down on the motorway.',
        'If you\'ve never been to a match, go!',
      ],
      samplePlan: [
        'Wstęp i punkt 1: przebieg meczu i atmosfera w hali (czas przeszły).',
        'Punkt 2: dwa powody kibicowania drużynie (tata, zawodnicy z twojego miasta).',
        'Punkt 3: zepsuty autobus na autostradzie.',
        'Punkt 4: zachęta i informacja o biletach na stronie klubu.',
        'Zakończenie: rada, żeby kupić bilety wcześnie.',
      ],
      modelAnswer: `On Saturday I finally saw my favourite volleyball team play live, and it was amazing!

The match was really exciting. Our team lost the first two sets, but then they came back and won 3:2. The atmosphere in the hall was incredible. Six thousand fans sang and waved scarves the whole time.

I've supported this team since I was ten, because my dad used to take me to their training sessions. Besides, two of the players come from my town.

The journey wasn't easy. Our bus broke down on the motorway and we had to wait an hour for another one. We arrived just before the first serve.

If you've never been to a match, go! Tickets are sold on the club's website, but buy them early, because they sell out fast.`,
    },
  ],

  zdrowie: [
    {
      id: 'zdrowie-p',
      level: 'P',
      type: 'E-mail',
      title: 'Skręcona kostka',
      taskPrompt:
        'Podczas lekcji wychowania fizycznego uległeś/uległaś wypadkowi. Napisz e-mail do koleżanki z Anglii, Sophie, którą zamierzałeś/zamierzałaś wkrótce odwiedzić. W swoim e-mailu:',
      bulletPoints: [
        'opisz, jak doszło do wypadku,',
        'przedstaw, jak przebiegła wizyta w szpitalu,',
        'wyjaśnij, dlaczego musisz zmienić plany na najbliższe tygodnie,',
        'zaproponuj Sophie inny termin spotkania i zapytaj o jej plany.',
      ],
      usefulPhrases: [
        'I\'m afraid I\'ve got some bad news.',
        'I landed badly and couldn\'t stand up.',
        'Luckily, nothing was broken.',
        'The doctor told me not to…',
        'That\'s why I can\'t visit you in…',
        'How about… instead?',
      ],
      samplePlan: [
        'Powitanie i punkt 1: zła wiadomość, wypadek podczas gry w koszykówkę (czas przeszły).',
        'Punkt 2: szpital, prześwietlenie i diagnoza lekarki.',
        'Punkt 3: dlaczego nie możesz przyjechać w lutym (zalecenia lekarza, rehabilitacja).',
        'Punkt 4: propozycja wyjazdu w ferie wielkanocne i pytanie o plany Sophie.',
        'Zakończenie: formuła pożegnalna i imię.',
      ],
      modelAnswer: `Hi Sophie,

I'm afraid I've got some bad news. On Monday I had an accident during a PE lesson. We were playing basketball and I landed badly after jumping for the ball. I heard a crack and couldn't stand up.

My teacher took me to hospital. I waited almost three hours, but the doctor was very kind. She did an X-ray and luckily nothing was broken. It's a badly sprained ankle, so I have to wear a special boot.

That's why I can't visit you in February. The doctor told me not to walk much for six weeks, and after that I'll need physiotherapy.

But how about the Easter holidays instead? My ankle should be fine by then, and we could go hiking together. Are you free in April?

Write back soon,
Kasia`,
    },
  ],

  'nauka-technika': [
    {
      id: 'nauka-technika-p',
      level: 'P',
      type: 'Wpis na forum',
      title: 'Tydzień bez smartfona',
      taskPrompt:
        'Na międzynarodowym forum dla młodzieży trwa dyskusja na temat: „Czy potrafimy żyć bez smartfona?”. Niedawno wziąłeś/wzięłaś udział w szkolnym wyzwaniu „Tydzień bez smartfona”. Napisz wpis na tym forum, w którym podzielisz się swoimi doświadczeniami. W swoim wpisie:',
      bulletPoints: [
        'opisz, jak wyglądał twój tydzień bez telefonu,',
        'wyjaśnij, dlaczego zdecydowałeś się/zdecydowałaś się wziąć udział w wyzwaniu,',
        'przedstaw sytuację, w której brak smartfona sprawił ci kłopot,',
        'zaproponuj, jak rozsądnie korzystać ze smartfona na co dzień.',
      ],
      usefulPhrases: [
        'Yes, we can, but it isn\'t easy!',
        'At first I felt strange.',
        'I used to spend over six hours a day on my phone.',
        'The worst moment came on…',
        'I had to ask strangers for directions.',
        'My advice is simple: …',
      ],
      samplePlan: [
        'Wstęp i punkt 1: odpowiedź na pytanie z forum, pierwsze dni wyzwania i zmiany w zachowaniu (czas przeszły).',
        'Punkt 2: dwa powody udziału (za dużo czasu z telefonem, gorsze oceny).',
        'Punkt 3: zgubienie się w centrum miasta bez mapy w telefonie.',
        'Punkt 4: dwie praktyczne rady.',
        'Zakończenie: krótka zachęta do spróbowania.',
      ],
      modelAnswer: `Yes, we can, but it isn't easy! Last month our school organised a "Week Without Smartphones" challenge, and I took part.

At first I felt strange. I kept reaching into my pocket to check messages. But after three days I started reading books again and spent more time talking to my family. I even slept better.

I joined the challenge because I used to spend over six hours a day on my phone. My grades were getting worse, and I wanted to change that.

The worst moment came on Wednesday. I got lost in the city centre and couldn't use a map app. I had to ask strangers for directions, and I was late for my guitar lesson.

My advice is simple: turn off notifications and don't keep your phone in your bedroom at night. Try it!`,
    },
  ],

  przyroda: [
    {
      id: 'przyroda-p',
      level: 'P',
      type: 'Wpis na blogu',
      title: 'Sprzątanie lasu',
      taskPrompt:
        'Niedawno wziąłeś/wzięłaś udział w akcji sprzątania lasu w okolicy twojego miasta. Napisz wpis na swoim blogu, w którym opowiesz o tym wydarzeniu. W swoim wpisie:',
      bulletPoints: [
        'opisz, jak przebiegała akcja,',
        'wyjaśnij, dlaczego zdecydowałeś się/zdecydowałaś się w niej uczestniczyć,',
        'przedstaw, co cię najbardziej zaskoczyło podczas sprzątania,',
        'zaproponuj czytelnikom, co mogą robić na co dzień, aby chronić przyrodę.',
      ],
      usefulPhrases: [
        'I took part in a big clean-up.',
        'By three o\'clock we had collected…',
        'I was tired of seeing litter everywhere.',
        'What shocked me most was…',
        'You don\'t need to… to help nature.',
        'Take your rubbish home.',
      ],
      samplePlan: [
        'Wstęp i punkt 1: przebieg akcji (zbiórka, rękawiczki, praca w grupach, wynik) w czasie przeszłym.',
        'Punkt 2: dwa powody udziału (bieganie w tym lesie, coś pożytecznego z przyjaciółmi).',
        'Punkt 3: zaskakujące znaleziska i jeż uwięziony w torbie.',
        'Punkt 4 i zakończenie: trzy proste sposoby ochrony przyrody na co dzień.',
      ],
      modelAnswer: `Last Saturday I took part in a big clean-up in the forest near my town.

About fifty volunteers met in the car park at nine. The organisers gave us gloves and bags, and we worked in groups. By three o'clock we had collected over two hundred bags of rubbish.

I joined because I often run in that forest and was tired of seeing litter everywhere. I also wanted to do something useful with my friends.

What shocked me most was what people leave there. We found old tyres, a broken fridge and even a sofa! We also found a hedgehog trapped in a plastic bag.

You don't need to join a big event to help nature. Take your rubbish home, use a reusable bottle and never leave litter after a barbecue.`,
    },
  ],

  'panstwo-spoleczenstwo': [
    {
      id: 'panstwo-spoleczenstwo-p',
      level: 'P',
      type: 'Wpis na forum',
      title: 'Zbiórka żywności',
      taskPrompt:
        'Na anglojęzycznym forum dla młodzieży trwa dyskusja na temat: „Jak młodzi ludzie mogą pomagać innym?”. Niedawno wziąłeś/wzięłaś udział w zbiórce żywności dla potrzebujących. Napisz wpis na tym forum, w którym podzielisz się swoim doświadczeniem. W swoim wpisie:',
      bulletPoints: [
        'opisz, jak przebiegała zbiórka,',
        'wyjaśnij, dlaczego zaangażowałeś się/zaangażowałaś się w tę akcję,',
        'przedstaw reakcje osób robiących zakupy,',
        'zaproponuj użytkownikom forum, jak mogą pomóc innym w swojej okolicy.',
      ],
      usefulPhrases: [
        'There are lots of ways to help, and…',
        'I helped at a food collection organised by…',
        'We collected almost… of food for…',
        'I got involved because…',
        'Most shoppers were really generous.',
        'If you want to help, contact…',
      ],
      samplePlan: [
        'Wstęp i punkt 1: odpowiedź na pytanie z forum, przebieg zbiórki w supermarkecie (czas przeszły).',
        'Punkt 2: dlaczego się zaangażowałeś/zaangażowałaś (ciocia w banku żywności, starsi ludzie zimą).',
        'Punkt 3: reakcje klientów sklepu, hojne i obojętne.',
        'Punkt 4: propozycja kontaktu z organizacją lub schroniskiem.',
        'Zakończenie: krótka zachęta do wolontariatu.',
      ],
      modelAnswer: `There are lots of ways to help, and volunteering is one of them. Before Christmas I helped at a food collection organised by a local charity.

For two days I stood with three classmates outside a supermarket. We gave people leaflets with a list of products, like pasta, rice and tinned fish. We collected almost five hundred kilograms of food for families in need.

I got involved because my aunt works at a food bank. She often tells me how many elderly people can't afford basic things, especially in winter.

Most shoppers were really generous. Some bought whole bags of food, and one old man thanked us with tears in his eyes. Only a few people ignored us.

If you want to help, contact a local charity or an animal shelter. They always need volunteers!`,
    },
  ],
};
