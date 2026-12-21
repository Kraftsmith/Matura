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
        'wyjaśnij, dlaczego zdecydowałeś/zdecydowałaś się na taką zmianę,',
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
        'Zakończenie: formuła pożegnalna i podpis (XYZ).',
      ],
      modelAnswer: `Hi Jack,

Guess what? I've completely changed my look! Last Saturday I went to the hairdresser's and had my long hair cut really short. Then I bought some new clothes, so now I wear jeans and smart shirts instead of hoodies.

I decided to do it because I was bored with seeing the same person in the mirror. Also, I'm going to university next year, so it's time for a change.

Everyone was shocked. My mum didn't recognise me when I came home, but then she said I looked more grown-up. My friends laughed a bit, but now they like it.

By the way, our school prom is in January and I've got no idea what to wear. Should I choose a classic dark suit or something more colourful? What do you think?

Best wishes,
XYZ`,
    },
    {
      id: 'czlowiek-r',
      level: 'R',
      title: 'Wypowiedź pisemna: poziom rozszerzony',
      taskPrompt:
        'Wypowiedz się na jeden z poniższych tematów. Twoja wypowiedź powinna mieć od 200 do 250 wyrazów i spełniać wymogi formy wskazanej w temacie.',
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
            'Wstęp (35–45 słów): ogólne wprowadzenie w temat roli influencerów w życiu młodzieży oraz teza zapowiadająca omówienie zalet i wad takiego wyboru.',
            'Akapit 1 (70–80 słów): zalety — motywacja do rozwoju, promowanie pasji, przystępność wzorców.',
            'Akapit 2 (70–80 słów): wady — wyidealizowany obraz życia, ukryta reklama i konsumpcjonizm, spadek samooceny.',
            'Zakończenie (35–45 słów): wyważone podsumowanie argumentów i własny wniosek o potrzebie krytycznego myślenia.',
          ],
          modelAnswer: `In today's digital world, the idea of a role model has changed significantly. While previous generations looked up to scientists, historical figures or parents, more and more teenagers now treat social media influencers as their main authorities. Choosing such role models has both clear advantages and serious disadvantages.

On the one hand, online creators can be a strong source of motivation. Many influencers encourage regular exercise, learning foreign languages or taking part in charity events. Unlike distant historical figures, influencers seem close to everyday life, which makes self-improvement feel achievable for ordinary teenagers. For instance, watching a young programmer share their path into software engineering can inspire students to set ambitious educational goals.

On the other hand, treating internet celebrities as authorities carries real risks. Influencers usually show carefully edited, unrealistic lifestyles, which often leads to unhealthy comparisons and low self-esteem among young followers. Moreover, many popular creators are paid to advertise products, encouraging unnecessary shopping. As a result, teenagers may start valuing expensive possessions more than honesty, hard work and solid education.

All things considered, looking up to social media influencers can motivate young people, but it can also promote false priorities. In my view, teenagers need critical thinking so that they can tell genuine role models apart from clever advertisers.`,
        },
        {
          type: 'Artykuł',
          title:
            'Międzynarodowy magazyn internetowy dla młodzieży ogłosił konkurs na artykuł pod hasłem „Pierwsze wrażenie”. Napisz artykuł, w którym opiszesz sytuację, gdy pierwsze wrażenie, jakie zrobiła na tobie jakaś osoba, okazało się mylne, oraz wyjaśnisz, dlaczego ludzie tak często oceniają innych po wyglądzie.',
          elements: [
            'opis sytuacji, w której pierwsze wrażenie dotyczące jakiejś osoby okazało się mylne',
            'przyczyny, dla których ludzie często oceniają innych po wyglądzie',
          ],
          samplePlan: [
            'Tytuł: krótki i przyciągający uwagę, np. „First Impressions Can Be Wrong”.',
            'Wstęp: pytanie do czytelnika i zapowiedź własnej historii.',
            'Akapit 1 (element 1): sytuacja, w której pierwsze wrażenie okazało się mylne, i to, jak poznałeś/poznałaś prawdę o tej osobie.',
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
        'Moving day was a real challenge.',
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

Moving day was a real challenge. We got up at six to pack the last boxes. My two uncles helped us carry everything, and it took us nine hours to unpack. In the evening we were so tired that we ate pizza sitting on the floor.

We decided to move because our old flat was too small for five people and I had to share a tiny room with my younger brother. Besides, the new place is much closer to my school.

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
        'Na międzynarodowym forum dla uczniów trwa dyskusja na temat: „Zajęcia pozalekcyjne — strata czasu czy dobra inwestycja?”. Niedawno zapisałeś/zapisałaś się na zajęcia pozalekcyjne. Napisz wpis na tym forum, w którym podzielisz się swoim doświadczeniem. W swoim wpisie:',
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

I chose this club because I want to study law, and lawyers need to argue clearly and quickly. I also hoped it would help me speak more confidently in public.

The hardest thing for me is time. Meetings last until six on Thursdays, so I have less time for homework in the evening. To deal with that, I plan my week carefully and do shorter tasks during breaks.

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
        'Zakończenie: formuła pożegnalna i podpis (XYZ).',
      ],
      modelAnswer: `Hi Tom,

Sorry I haven't written for so long, but I've got a weekend job in a café now!

My first day was quite stressful. The manager showed me how to use the coffee machine, but there were so many customers that I mixed up two orders. Fortunately, a colleague helped me, and by the evening I felt much more relaxed.

I decided to get a job because I'm saving up for driving lessons. I also wanted my own money instead of asking my parents.

Last Sunday a customer shouted at me because his cake wasn't fresh. I stayed calm, apologised and brought him another piece for free. In the end he even left me a tip!

What about you? Have you ever had a part-time job, and if so, what did you do? Also, are you planning to work this summer or travel somewhere?

Take care,
XYZ`,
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
        'Zakończenie: formuła pożegnalna i podpis (XYZ).',
      ],
      modelAnswer: `Dear Lucy,

I must tell you about last weekend! We organised a surprise party for my grandparents' fortieth wedding anniversary.

The party was in a restaurant near their house. When Grandma and Grandpa came in, all thirty guests shouted "Surprise!" and Grandma started crying with happiness. Later we looked at old photos together and danced until midnight.

We chose a surprise because my grandparents never celebrate anything. They always say it's too much trouble, so we kept everything secret.

The preparations weren't easy. Two days before the party the restaurant called to say they had booked the room for another family. Luckily, my dad managed to find another place in the same street.

How does your family celebrate important events? Do you have big parties with all your relatives, or something smaller?

Love,
XYZ`,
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
        'wyjaśnij, dlaczego zdecydowałeś/zdecydowałaś się na taki eksperyment,',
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
        'wyjaśnij, dlaczego zdecydowałeś/zdecydowałaś się na zakupy właśnie w tym sklepie,',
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
        'Powitanie i punkt 1: zamówione słuchawki, niedziałająca lewa słuchawka i porysowane etui (czas przeszły).',
        'Punkt 2: dwa powody wyboru sklepu (niższa cena, opinia kolegi).',
        'Punkt 3: reklamacja, telefon i nowa para słuchawek.',
        'Punkt 4: dwie rady dotyczące zakupów w internecie.',
        'Zakończenie: formuła pożegnalna i podpis (XYZ).',
      ],
      modelAnswer: `Hi Oliver,

How are you? I've had a really annoying week.

Two weeks ago I ordered black wireless headphones for running. When the parcel arrived, the left earpiece didn't work at all, and the charging case was badly scratched.

I chose that shop because the headphones were thirty per cent cheaper than anywhere else. My friend had also bought a phone case there and was happy with it.

I wrote to customer service and sent them photos. At first they didn't answer, but after I phoned them, they apologised and promised to send me a new pair. It arrived yesterday and it works perfectly!

If you shop online, always read reviews of the shop, not only of the product. And check how many days you have to return things.

All the best,
XYZ`,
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
        'During the day we… On Friday evening we…',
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

We stayed at a campsite by a lake in the Masurian Lake District. During the day we swam, went canoeing and explored the forest. On Friday evening we sat around the fire and sang songs until late.

We chose a tent instead of a hotel because we couldn't afford hotel rooms for five people. Besides, we wanted to wake up right by the water, close to nature.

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
        'I picked up the book because…',
        'The film disappointed me because…',
        'The director changed the ending.',
        'I\'d love to see a film based on…',
      ],
      samplePlan: [
        'Wstęp i punkt 1: odpowiedź na pytanie z forum, krótki opis obejrzanej ekranizacji i okoliczności wyjścia do kina z kuzynką (czas przeszły).',
        'Punkt 2: dlaczego sięgnąłeś/sięgnęłaś po książkę (polecenie nauczyciela, dobre recenzje, zamiłowanie do historii o magii).',
        'Punkt 3: trzy rzeczy, które rozczarowały cię w filmie.',
        'Punkt 4: propozycja książki do ekranizacji i dwa uzasadnienia.',
        'Zakończenie: pytanie do innych użytkowników forum.',
      ],
      modelAnswer: `For me, books are almost always better. Last Friday I went to a packed cinema with my cousin to see a two-hour fantasy film full of special effects, based on a novel I love.

I picked up the book two years ago because my English teacher recommended it and it had great reviews online. Besides, I love stories about magic.

However, the film disappointed me. The director cut out my favourite character and changed the ending completely. Also, the main hero looked much older than in the book.

Here's my suggestion for everyone: "The Night Circus" by Erin Morgenstern deserves a film. It's a novel about two young magicians, and its magical black-and-white tents would look amazing on screen. The plot is also full of surprises.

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
        'They came back and won 3–2.',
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

The match was really exciting. Our team lost the first two sets, but then they came back and won 3–2. The atmosphere in the hall was incredible. Six thousand fans sang and waved scarves the whole time.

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
        'Zakończenie: formuła pożegnalna i podpis (XYZ).',
      ],
      modelAnswer: `Hi Sophie,

I'm afraid I've got some bad news. On Monday I had an accident during a PE lesson. We were playing basketball and I landed badly after jumping for the ball. I heard a crack and couldn't stand up.

My teacher took me to hospital. I waited almost three hours, but the doctor was very kind. She did an X-ray and luckily nothing was broken. It's a badly sprained ankle, so I have to wear a special boot.

That's why I can't visit you in February. The doctor told me not to walk much for six weeks, and after that I'll need physiotherapy.

But how about the Easter holidays instead? My ankle should be fine by then, and we could go hiking together. Are you free in April?

Write back soon,
XYZ`,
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
        'wyjaśnij, dlaczego zdecydowałeś/zdecydowałaś się wziąć udział w wyzwaniu,',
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
        'Punkt 4: trzy praktyczne rady (limit czasu przed ekranem, wyłączone powiadomienia, telefon poza sypialnią).',
        'Zakończenie: krótka zachęta do spróbowania.',
      ],
      modelAnswer: `Yes, we can, but it isn't easy! Last month our school organised a "Week Without Smartphones" challenge, and I took part.

At first I felt strange. I kept reaching into my pocket to check messages. But after three days I started reading books again and spent more time talking to my family. I even slept better.

I joined the challenge because I used to spend over six hours a day on my phone. My grades were getting worse, and I wanted to change that.

The worst moment came on Wednesday. I got lost in the city centre and couldn't use a map app. I had to ask strangers for directions, and I was late for my guitar lesson.

My advice is simple: set a daily screen-time limit, turn off notifications and leave your phone outside your bedroom at night so you sleep better. Try it!`,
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
        'wyjaśnij, dlaczego zdecydowałeś/zdecydowałaś się w niej uczestniczyć,',
        'przedstaw, co cię najbardziej zaskoczyło podczas sprzątania,',
        'zaproponuj czytelnikom, co mogą robić na co dzień, aby chronić przyrodę.',
      ],
      usefulPhrases: [
        'I took part in a big clean-up.',
        'By three o\'clock we had collected…',
        'I was tired of seeing litter everywhere.',
        'What shocked me most was…',
        'You don\'t need to… to help nature.',
        'Sort your rubbish at home.',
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

You don't need to join a big event to help nature. Sort your rubbish at home, carry a reusable water bottle and take cloth bags when you go shopping.`,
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
        'wyjaśnij, dlaczego zaangażowałeś/zaangażowałaś się w tę akcję,',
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
        'Punkt 4: konkretne propozycje pomocy innym w okolicy (zakupy dla starszego sąsiada, korepetycje, lokalna organizacja charytatywna).',
        'Zakończenie: krótka zachęta do działania.',
      ],
      modelAnswer: `There are lots of ways to help, and volunteering is one of them. Before Christmas I helped at a food collection organised by a local charity.

For two days I stood with three classmates outside a supermarket. We gave people leaflets with a list of products, like pasta, rice and tinned fish. We collected almost five hundred kilograms of food for families in need.

I got involved because my aunt works at a food bank. She often tells me how many elderly people can't afford basic things, especially in winter.

Most shoppers were really generous. Some bought whole bags of food, and one old man thanked us with tears in his eyes. Only a few people ignored us.

If you want to help people in your area, contact a local charity, do shopping for an elderly neighbour or offer free tutoring to younger children. Small actions really matter!`,
    },
  ],
};
