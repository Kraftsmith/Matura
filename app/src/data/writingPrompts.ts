import type { WritingPrompt } from '../types/index.ts';

/** Writing tasks per topic (Spec - Egzamin i luki §11). At least one P and one R task for every topic. */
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
      id: 'czlowiek-p-2',
      level: 'P',
      type: 'Wpis na blogu',
      title: 'Młodość starszej osoby',
      taskPrompt:
        'Niedawno rozmawiałeś/rozmawiałaś ze starszą osobą o jej młodości. Napisz wpis na swoim blogu, w którym opowiesz o tej rozmowie. W swoim wpisie:',
      bulletPoints: [
        'napisz, z kim rozmawiałeś/rozmawiałaś i jak doszło do tej rozmowy,',
        'opisz, jak ta osoba spędzała czas, gdy była młoda,',
        'wyjaśnij, co najbardziej cię zaskoczyło w jej opowieści,',
        'zachęć czytelników do podobnej rozmowy i zapytaj o ich doświadczenia.',
      ],
      usefulPhrases: [
        'Last Sunday I had a really interesting conversation with…',
        'When she was young, she didn’t have…',
        'After school she used to…',
        'What surprised me most was that…',
        'You won’t regret it!',
        'Have you ever…? Tell me in the comments.',
      ],
      samplePlan: [
        'Wstęp i punkt 1: rozmowa z sąsiadką, stare zdjęcie na ścianie (czas przeszły).',
        'Punkt 2: życie bez telefonu, pomoc rodzicom i tańce, z „used to”.',
        'Punkt 3: zaskoczenie, czyli jazda na motocyklu, i dlaczego trudno w nią uwierzyć.',
        'Punkt 4: zachęta do rozmowy z kimś starszym i pytanie do czytelników.',
      ],
      modelAnswer: `Last Sunday I had a really interesting conversation, and it wasn’t with a friend from school!

I was helping my neighbour, Mrs Kowalska, with her shopping when I noticed an old photo on her wall. She is eighty-two now, but in the picture she was my age, so I asked her about it.

When she was young, she didn’t have a phone or a TV. After school she used to help her parents on the farm, and on Saturdays she went dancing with her sisters.

What surprised me most was that she used to ride a motorbike. Now she walks very slowly, so I couldn’t believe it at first.

If you have an older neighbour or relative, ask them about their youth. You won’t regret it! Have you ever heard a story like this? Tell me in the comments.`,
    },
    {
      id: 'czlowiek-p-3',
      level: 'P',
      type: 'Wpis na forum',
      title: 'Osoba, którą podziwiam',
      taskPrompt:
        'Na forum internetowym dla młodzieży trwa dyskusja o osobach, które warto podziwiać. Napisz wpis na to forum, w którym przedstawisz osobę podziwianą przez ciebie. W swoim wpisie:',
      bulletPoints: [
        'napisz, kogo podziwiasz i jak poznałeś/poznałaś tę osobę,',
        'opisz jej charakter,',
        'opowiedz o sytuacji, w której ta osoba ci zaimponowała,',
        'wyjaśnij, czego chcesz się od niej nauczyć, i zapytaj innych o ich autorytety.',
      ],
      usefulPhrases: [
        'The person I admire most is…',
        'I met him/her four years ago, when…',
        'He/She is patient and fair.',
        'He/She really impressed me when…',
        'I’d like to learn to be as … as he/she is.',
        'What about you? Who do you admire?',
      ],
      samplePlan: [
        'Powitanie i punkt 1: trener koszykówki, poznany cztery lata temu.',
        'Punkt 2: cechy charakteru z przykładami (cierpliwy, sprawiedliwy, pracowity).',
        'Punkt 3: przegrany mecz i pomoc trenera (czas przeszły).',
        'Punkt 4: cierpliwość wobec młodszego brata i pytanie do innych.',
      ],
      modelAnswer: `Hi everyone,

I’ve read your posts about famous people, but the person I admire most is my basketball coach, Mr Nowak. I met him four years ago, when I joined the school team.

He is patient and fair, and he never shouts at us. He is also very hard-working: he teaches PE during the day and trains three teams in the evening.

Last winter he really impressed me. We lost an important match because of my mistake, and I wanted to give up. He didn’t criticise me. Instead, he stayed with me after training every day for two weeks until I felt confident again.

I’d like to learn to be as patient as he is. I have a younger brother, and I often get angry with him for no reason.

What about you? Who do you admire, and why?`,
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
            'Akapit 1 (60–70 słów): zalety — motywacja do rozwoju, promowanie pasji, przystępność wzorców.',
            'Akapit 2 (60–70 słów): wady — wyidealizowany obraz życia, ukryta reklama i konsumpcjonizm, spadek samooceny.',
            'Zakończenie (35–45 słów): wyważone podsumowanie argumentów i własny wniosek o potrzebie krytycznego myślenia.',
          ],
          modelAnswer: `In today's digital world, the idea of a role model has changed significantly. While previous generations looked up to scientists, historical figures or parents, more and more teenagers now admire social media influencers. Choosing them as role models has both clear advantages and serious disadvantages.

On the one hand, online creators can be a strong source of motivation. Many influencers encourage regular exercise, learning foreign languages or taking part in charity events. Unlike distant historical figures, influencers seem close to everyday life, which makes self-improvement feel achievable for ordinary teenagers. For instance, watching a young programmer share their path into software engineering can inspire students to set ambitious educational goals.

On the other hand, treating internet celebrities as role models carries real risks. Influencers usually show carefully edited, unrealistic lifestyles, which often leads to unhealthy comparisons and low self-esteem among young followers. Moreover, many popular creators are paid to advertise products, encouraging unnecessary shopping. As a result, teenagers may start valuing expensive possessions more than honesty, hard work and a solid education.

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
    {
      id: 'miejsce-zamieszkania-p-2',
      level: 'P',
      type: 'Wpis na blogu',
      title: 'Moja okolica',
      taskPrompt:
        'Na swoim blogu piszesz o miejscu, w którym mieszkasz. Napisz wpis, w którym przedstawisz czytelnikom swoją okolicę. W swoim wpisie:',
      bulletPoints: [
        'opisz, jak wygląda twoja okolica,',
        'wyjaśnij, co najbardziej lubisz w tym miejscu,',
        'przedstaw problem, który przeszkadza mieszkańcom,',
        'zaproponuj zmianę i napisz, jak czytelnicy mogą w niej pomóc.',
      ],
      usefulPhrases: [
        'My neighbourhood is on the outskirts of…',
        'There are three blocks of flats and…',
        'What I like best is…',
        'Unfortunately, there are too many…',
        'I think we need…',
        'If you agree with me, please…',
      ],
      samplePlan: [
        'Wstęp i punkt 1: gdzie leży okolica i co w niej jest, z „there are”.',
        'Punkt 2: park za domem i to, co w nim robisz.',
        'Punkt 3: samochody na chodniku i dlaczego to niebezpieczne.',
        'Punkt 4: parking obok supermarketu i prośba o podpis pod listem do prezydenta miasta.',
      ],
      modelAnswer: `Hi everyone! Today I’d like to show you the place where I live.

My neighbourhood is on the outskirts of Rzeszów. There are three blocks of flats, a small square with old trees and a bakery that smells wonderful in the morning. Most of my neighbours have lived here for years.

What I like best is the park behind my house. I run there every evening, and in summer we play volleyball on the grass.

Unfortunately, there are too many cars. Drivers park on the pavement, so parents with small children have to walk in the road. It’s really dangerous!

I think we need a car park next to the supermarket. If you live here and agree with me, please sign our letter to the mayor. You can find it in the bakery. Together we can make a difference!`,
    },
    {
      id: 'miejsce-zamieszkania-p-3',
      level: 'P',
      type: 'E-mail',
      title: 'Remont mojego pokoju',
      taskPrompt:
        'Niedawno odnowiłeś/odnowiłaś swój pokój. Napisz e-mail do kolegi/koleżanki z Anglii, w którym opowiesz o tej zmianie. W swoim e-mailu:',
      bulletPoints: [
        'wyjaśnij, dlaczego postanowiłeś/postanowiłaś odnowić pokój,',
        'opisz, jak przebiegał remont,',
        'przedstaw, jak pokój wygląda teraz,',
        'zaproś kolegę/koleżankę do siebie i zaproponuj, co moglibyście razem robić.',
      ],
      usefulPhrases: [
        'I’ve finally redecorated my room!',
        'I decided to do it because…',
        'It took us a whole weekend.',
        'Now my room looks much bigger.',
        'There is a desk under the window.',
        'Why don’t you visit me in…?',
      ],
      samplePlan: [
        'Wstęp: powitanie i wiadomość o remoncie.',
        'Punkt 1: dwa powody (stary kolor ścian, brak miejsca na biurko).',
        'Punkt 2: przebieg weekendu, kto pomagał i co się nie udało (czas przeszły).',
        'Punkt 3: wygląd pokoju, z „there is” i przyimkami miejsca.',
        'Punkt 4 i zakończenie: zaproszenie na luty i pomysły na wspólny czas.',
      ],
      modelAnswer: `Hi Alex,

How are you? I’ve got great news: I’ve finally redecorated my room!

I decided to do it because the walls were still pink, and I’ve hated that colour since I was ten. Besides, there was no space for my new desk.

It took us a whole weekend. On Saturday Dad and I moved the furniture out and painted the walls light grey. On Sunday my sister helped me put up some shelves. One of them fell down, but we fixed it in the end!

Now my room looks much bigger. There is a desk under the window, a blue rug next to the bed and a huge map of the world on the wall.

Why don’t you visit me in February? We could go skating and watch films on my new sofa. Let me know!

Bye,
XYZ`,
    },
    {
      id: 'miejsce-zamieszkania-r',
      level: 'R',
      title: 'Wypowiedź pisemna: poziom rozszerzony',
      taskPrompt:
        'Wypowiedz się na jeden z poniższych tematów. Twoja wypowiedź powinna mieć od 200 do 250 wyrazów i spełniać wymogi formy wskazanej w temacie.',
      usefulPhrases: [
        'I am writing to draw your attention to…',
        'At present, there is nowhere…',
        'Admittedly, … However, …',
        'What is more, …',
        'As a result, …',
        'I am convinced that…',
      ],
      topics: [
        {
          type: 'List formalny',
          title:
            'W twojej dzielnicy brakuje miejsc, w których młodzież mogłaby spędzać wolny czas, a od dawna stoi tam pusty budynek dawnej poczty. Napisz list do burmistrza twojego miasta, w którym przedstawisz problemy wynikające z braku takich miejsc oraz zaproponujesz, jak można wykorzystać ten budynek.',
          elements: [
            'problemy wynikające z braku miejsc dla młodzieży w dzielnicy',
            'propozycja wykorzystania pustego budynku dawnej poczty',
          ],
          samplePlan: [
            'Zwrot rozpoczynający (Dear Ms Kowalska,) i wstęp: w czyim imieniu piszesz i cel listu.',
            'Akapit 1 (element 1): brak miejsc spotkań, daleko do centrum, młodzież na parkingach i przed komputerem, brak pieniędzy na prywatne zajęcia.',
            'Akapit 2 (element 2): młodzieżowe centrum w budynku poczty: kawiarnia z grami i biblioteczką, sale do tańca, próby zespołów, odrabianie lekcji; pomoc wolontariuszy.',
            'Zakończenie: korzyści dla dzielnicy i prośba o rozpatrzenie propozycji.',
            'Zwrot kończący (Yours sincerely,) i podpis (XYZ).',
          ],
          modelAnswer: `Dear Ms Kowalska,

I am writing on behalf of the young people living on the Słoneczne estate to draw your attention to the lack of places where teenagers can spend their free time, and to suggest how the empty former post office on Leśna Street could be used.

At present, there is nowhere in our district where young people can meet after school. The nearest sports centre and cinema are in the city centre, forty minutes away by bus. As a result, many teenagers hang around the car parks or stay at home in front of their computers. Some residents complain about noise in the evenings, but in fact young people have no alternative. What is more, those who would like to develop their interests, such as music or dance, often cannot afford private classes.

In my opinion, the old post office is an ideal place for a youth centre. The ground floor could house a café with board games and a small library, while the larger rooms upstairs could be used for dance classes, band rehearsals and homework clubs. Volunteers from our school, as well as local sports clubs, have already said they would be happy to help run the activities.

I am convinced that such a centre would make our district a safer and friendlier place. I would be grateful if you could discuss this proposal at the next council meeting.

Yours sincerely,
XYZ`,
        },
        {
          type: 'Rozprawka',
          title:
            'Niektórzy uważają, że młodzi ludzie po ukończeniu szkoły średniej powinni wyprowadzić się z domu rodzinnego. Napisz rozprawkę, w której przedstawisz swoją opinię na ten temat, odnosząc się do kosztów utrzymania oraz do rozwijania samodzielności.',
          elements: [
            'koszty utrzymania po wyprowadzce z domu rodzinnego',
            'rozwijanie samodzielności',
          ],
          samplePlan: [
            'Wstęp (50–60 słów): młodzi Polacy długo mieszkają z rodzicami; teza: mimo kosztów wyprowadzka to najlepszy sposób, by stać się samodzielnym.',
            'Akapit 1 (element 1, 70–80 słów): wysokie czynsze, rachunki, praca dorywcza kosztem nauki; ale nauka planowania budżetu.',
            'Akapit 2 (element 2, 70–80 słów): samodzielność w codziennych sprawach, podejmowanie decyzji, rozwiązywanie problemów bez rodziców.',
            'Zakończenie (35–45 słów): podsumowanie zgodne z tezą: samodzielność jest warta swojej ceny.',
          ],
          modelAnswer: `In Poland, many young people continue to live with their parents long after they finish school. However, some people believe that eighteen-year-olds should move out as soon as they leave secondary school. In my view, although living away from home is expensive, moving out is the best way to become a truly independent adult.

Admittedly, the cost of living is the strongest argument against leaving home early. Rents in big cities have risen dramatically, and a student also has to cover bills, food and public transport. Many young people can only afford it by sharing a flat or taking a part-time job, which leaves them less time for studying. However, these difficulties teach them how to plan a budget and spend money wisely, a skill that many adults still lack.

More importantly, living away from family develops independence. When there is no one to cook dinner, do the laundry or wake them up for an early lecture, teenagers quickly learn to take responsibility for their everyday lives. Young people who move out also have to solve problems, such as dealing with a landlord or fixing a leaking tap, without asking their parents for help. As a result, they become more confident and mature.

To sum up, moving out after secondary school is certainly a financial challenge. Nevertheless, I am convinced that the independence young people gain is worth the price and prepares them for adult life far better than staying at home.`,
        },
      ],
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
    {
      id: 'edukacja-r',
      level: 'R',
      title: 'Wypowiedź pisemna: poziom rozszerzony',
      taskPrompt:
        'Wypowiedz się na jeden z poniższych tematów. Twoja wypowiedź powinna mieć od 200 do 250 wyrazów i spełniać wymogi formy wskazanej w temacie.',
      usefulPhrases: [
        'I believe that this change…',
        'Firstly, … Secondly, …',
        'I am writing on behalf of…',
        'In our opinion, … could become…',
        'Thank you for considering our ideas.',
        'All things considered, I am convinced that…',
      ],
      topics: [
        {
          type: 'Rozprawka',
          title:
            'Niektóre szkoły rezygnują z tradycyjnych ocen na rzecz oceniania opisowego. Napisz rozprawkę, w której przedstawisz swoją opinię na temat takiego rozwiązania, odnosząc się do motywacji uczniów oraz do przygotowania do egzaminów.',
          elements: [
            'wpływ oceniania opisowego na motywację uczniów',
            'wpływ oceniania opisowego na przygotowanie do egzaminów',
          ],
          samplePlan: [
            'Wstęp (50–60 słów): czym jest ocenianie opisowe; teza: taka zmiana zwiększa motywację i lepiej przygotowuje do egzaminów.',
            'Akapit 1 (element 1, 70–80 słów): stopnie zniechęcają słabszych uczniów, nauka dla oceny; komentarz pokazuje postęp i docenia wysiłek.',
            'Akapit 2 (element 2, 70–80 słów): kontrargument (matura w punktach) i odpowiedź: konkretna informacja, co ćwiczyć; testy próbne z punktami.',
            'Zakończenie (30–40 słów): podsumowanie zgodne z tezą i warunek: regularne, szczegółowe komentarze.',
          ],
          modelAnswer: `Traditional marks from one to six have been part of Polish schools for decades. Recently, however, some schools have replaced them with descriptive feedback, in which teachers explain in words what a student has done well and what needs improvement. I believe that this change benefits students, as it increases their motivation and helps them prepare for exams more effectively.

Firstly, numbers often discourage young people from learning. A student who keeps getting twos soon decides that they are simply "bad at maths" and stops trying. Moreover, many teenagers learn only for the mark and forget everything a week after the test. Descriptive feedback, on the other hand, shows progress even when the final result is not perfect, so students feel that their effort is noticed. As a result, they are more willing to work.

Secondly, some people claim that without marks students will not be ready for the matura exam, which is assessed in points. In my opinion, the opposite is true. A comment such as "your essays lack linking words and a clear conclusion" tells a learner exactly what to practise, whereas a three tells them nothing. Of course, teachers can still use practice tests with points before the exam, so that students know what to expect.

All things considered, I am convinced that descriptive feedback motivates students more than traditional marks and prepares them better for exams, provided that teachers give it regularly and in detail.`,
        },
        {
          type: 'List formalny',
          title:
            'Twoja szkoła otrzymała pieniądze na unowocześnienie biblioteki szkolnej. Napisz list do dyrektora szkoły, w którym wyjaśnisz, dlaczego biblioteka w obecnej formie nie spełnia oczekiwań uczniów, oraz zaproponujesz, jak można ją zmienić.',
          elements: [
            'powody, dla których biblioteka nie spełnia oczekiwań uczniów',
            'propozycje zmian w bibliotece',
          ],
          samplePlan: [
            'Zwrot rozpoczynający (Dear Mrs Nowicka,) i wstęp: piszesz w imieniu samorządu uczniowskiego w związku z dotacją; cel listu.',
            'Akapit 1 (element 1): krótkie godziny otwarcia, stare książki, mało powieści i książek po angielsku, ciasna sala z czterema stolikami.',
            'Akapit 2 (element 2): nowe książki wybrane w ankiecie, strefa ciszy, miejsce do pracy w grupach z komputerami, dłuższe godziny otwarcia z pomocą wolontariuszy.',
            'Zakończenie: podziękowanie i gotowość do rozmowy.',
            'Zwrot kończący (Yours sincerely,), podpis (XYZ) i funkcja.',
          ],
          modelAnswer: `Dear Mrs Nowicka,

I am writing on behalf of the Student Council in response to the news that our school has received funding to modernise the library. We would like to explain why the library does not meet students' needs at the moment and to suggest some changes.

To begin with, the library is open only until 2 p.m., so students whose lessons finish in the afternoon cannot use it after classes. Secondly, most of the books are old, and there are very few novels that young people actually want to read, let alone books in English. Finally, the room is dark and crowded with shelves, and there are only four tables, so it is impossible to study there in a group. As a result, most students visit the library only when they have to borrow set texts.

In our opinion, the library could become the heart of the school. First of all, we suggest buying new fiction and matura preparation books, chosen with the help of a student survey. We would also like a quiet zone with comfortable chairs and a separate area with computers and large tables for group projects. Last but not least, if the library stayed open until 5 p.m., it could be a place to revise after lessons. Several students have offered to help there as volunteers.

Thank you for considering our ideas. We would be happy to discuss them with you in person.

Yours sincerely,
XYZ
Chair of the Student Council`,
        },
      ],
    },
    {
      id: 'edukacja-p-2',
      level: 'P',
      type: 'E-mail',
      title: 'Nieudany sprawdzian',
      taskPrompt:
        'Niedawno nie zaliczyłeś/zaliczyłaś ważnego sprawdzianu. Napisz e-mail do kolegi/koleżanki z Anglii, w którym opowiesz o tej sytuacji. W swoim e-mailu:',
      bulletPoints: [
        'poinformuj, z czego był sprawdzian i jaki wynik otrzymałeś/otrzymałaś,',
        'wyjaśnij, dlaczego sprawdzian ci się nie udał,',
        'opisz, jak zamierzasz przygotować się do poprawy,',
        'poproś kolegę/koleżankę o radę.',
      ],
      usefulPhrases: [
        'I’m a bit down because…',
        'I got only 35 per cent.',
        'It was my own fault.',
        'I can retake the test in two weeks.',
        'I’m going to study for…',
        'Could you give me some advice?',
      ],
      samplePlan: [
        'Wstęp i punkt 1: powitanie, przedmiot i wynik.',
        'Punkt 2: dwa powody (nauka w ostatniej chwili, za mało snu), w czasie przeszłym.',
        'Punkt 3: plan z „going to” i „will”, pomoc kolegi, zdanie z „if”.',
        'Punkt 4 i zakończenie: pytanie o sposób nauki i prośba o radę.',
      ],
      modelAnswer: `Hi Sam,

How are things? I’m a bit down because I failed my maths test last Friday. I got only 35 per cent.

It was my own fault. I started revising the night before and slept for only four hours. During the test I couldn’t remember a single formula!

At first I was really upset, but my teacher was very kind. She said I could retake the test in two weeks, so now I’ve got a plan. I’m going to study for half an hour every day instead of doing everything at once. My friend Olek, who is great at maths, will help me on Wednesdays. If I pass, we’ll go out for pizza!

You always get good marks. How do you prepare for tests? Could you give me some advice?

Write soon,
XYZ`,
    },
    {
      id: 'edukacja-p-3',
      level: 'P',
      type: 'Wpis na blogu',
      title: 'Aplikacja czy kurs z nauczycielem?',
      taskPrompt:
        'Od niedawna uczysz się nowego języka obcego. Napisz na swoim blogu wpis, w którym podzielisz się swoim doświadczeniem. W swoim wpisie:',
      bulletPoints: [
        'poinformuj, jakiego języka się uczysz i dlaczego go wybrałeś/wybrałaś,',
        'opisz, jak wygląda twoja nauka,',
        'porównaj naukę z aplikacją i na kursie z nauczycielem,',
        'zachęć czytelników do nauki języków i poproś o ich rady.',
      ],
      usefulPhrases: [
        'In September I started learning…',
        'I use an app for ten minutes every morning.',
        'The app is cheap, but…',
        'On a course you practise speaking.',
        'For me, it’s best to…',
        'Write your tips in the comments!',
      ],
      samplePlan: [
        'Wstęp i punkt 1: język i dwa powody wyboru.',
        'Punkt 2: jak wygląda nauka w tygodniu, w Present Simple.',
        'Punkt 3: zalety i wady aplikacji i kursu, potem wniosek.',
        'Punkt 4 i zakończenie: zachęta i pytanie do czytelników.',
      ],
      modelAnswer: `Hi everybody!

In September I started learning Italian because I want to study in Rome one day. Besides, I love Italian songs, and I’d like to understand them.

I use an app for ten minutes every morning on the bus. On Tuesdays I also attend a course with a teacher. After each lesson I write new words on flashcards.

So which is better? The app is cheap, and you can use it anywhere, but it doesn’t explain your mistakes very well. On a course you practise speaking with real people. However, lessons are expensive, and you have to be on time! For me, it’s best to do both.

If you’re thinking about learning a language, don’t wait. Start today, even with five words! And how do you learn? Write your tips in the comments!`,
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
    {
      id: 'praca-r',
      level: 'R',
      title: 'Wypowiedź pisemna: poziom rozszerzony',
      taskPrompt:
        'Wypowiedz się na jeden z poniższych tematów. Twoja wypowiedź powinna mieć od 200 do 250 wyrazów i spełniać wymogi formy wskazanej w temacie.',
      usefulPhrases: [
        'What do people really do at work all day?',
        'I was surprised how much…',
        'As for experience, …',
        'I would be grateful if you could…',
        'Firstly, … Secondly, … Finally, …',
        'I look forward to hearing from you.',
      ],
      topics: [
        {
          type: 'Artykuł',
          title:
            'Twoja szkoła zorganizowała dzień, w którym uczniowie towarzyszyli pracownikom różnych firm i instytucji w ich codziennych obowiązkach. Napisz artykuł do anglojęzycznego magazynu dla młodzieży, w którym opiszesz dzień spędzony w wybranym miejscu pracy oraz przedstawisz korzyści, jakie takie przedsięwzięcia przynoszą uczniom.',
          elements: [
            'opis dnia spędzonego w wybranym miejscu pracy',
            'korzyści, jakie takie przedsięwzięcia przynoszą uczniom',
          ],
          samplePlan: [
            'Tytuł: konkretny i ciekawy, np. „A Day in a Hospital Laboratory”.',
            'Wstęp: pytanie do czytelnika i zapowiedź własnego doświadczenia.',
            'Akapit 1 (element 1): wybór miejsca, opiekunka, badanie próbek, nagła sytuacja; wniosek o przyszłym zawodzie.',
            'Akapit 2 (element 2): trzy korzyści (świadomy wybór zawodu, sens przedmiotów szkolnych, zachowanie w pracy).',
            'Zakończenie: podsumowanie i zachęta dla czytelników.',
          ],
          modelAnswer: `A Day in a Hospital Laboratory

What do people really do at work all day? Until last month, I only knew the answer from films. Then our school organised a job-shadowing day, and I finally saw a real workplace from the inside.

I chose to spend the day in the laboratory of our local hospital, because I am thinking of studying biomedical science. My guide, a young lab technician called Marta, met me at seven in the morning. First, she showed me how blood samples are labelled and tested, and I was surprised how much depends on accuracy: a single mistake could lead to a wrong diagnosis. Later, I watched her team deal with an emergency, when results for a patient in intensive care were needed within twenty minutes. By the afternoon I was exhausted, but I knew I had made the right choice.

Why should more schools organise such days? Firstly, they help students choose their future careers wisely. It is better to discover at seventeen that a job is not for you than after three years at university. Secondly, students see that school subjects have a practical purpose, which makes them more motivated to learn. Finally, meeting professionals teaches young people how to behave at work, from being punctual to asking the right questions.

In short, one day at work taught me more than many hours of careers lessons. If your school offers job shadowing, don't miss the chance!`,
        },
        {
          type: 'List formalny',
          title:
            'Organizator międzynarodowego obozu językowego dla dzieci szuka na wakacje opiekunów znających język angielski. Napisz list do organizatora, w którym przedstawisz swoje kwalifikacje i doświadczenie oraz zapytasz o warunki pracy.',
          elements: [
            'kwalifikacje i doświadczenie kandydata',
            'pytania o warunki pracy na obozie',
          ],
          samplePlan: [
            'Zwrot rozpoczynający (Dear Sir or Madam,) i wstęp: cel listu, gdzie znalazłeś/znalazłaś ogłoszenie.',
            'Akapit 1 (element 1): wiek i szkoła, certyfikat językowy, doświadczenie z półkolonii, kurs pierwszej pomocy, cechy charakteru.',
            'Akapit 2 (element 2): trzy pytania o warunki pracy (godziny i dni wolne, zakwaterowanie i wyżywienie, szkolenie).',
            'Zakończenie: załączniki i oczekiwanie na odpowiedź.',
            'Zwrot kończący (Yours faithfully,) i podpis (XYZ).',
          ],
          modelAnswer: `Dear Sir or Madam,

I am writing to apply for the position of camp counsellor at the International Language Camp in Mielno, which I saw advertised on your website. I would also like to ask for some information about the working conditions.

I am eighteen years old and in my final year at a secondary school in Gdańsk, where I take extended-level English. Last year I passed the B2 First exam, so I can communicate confidently with children from abroad. As for experience, for the past two summers I have helped at a day camp run by our local sports club, where I organised games and art workshops for children aged seven to twelve. I also have a first aid certificate from a course run by the Red Cross. I am patient and well organised, and I genuinely enjoy working with children.

I would also be grateful if you could answer a few questions about the job. Firstly, could you tell me how many hours a day counsellors are expected to work and whether they have any days off? Secondly, I would like to know whether accommodation and meals are provided free of charge. Finally, is there any training for counsellors before the camp starts?

I enclose my CV and a reference from the day camp coordinator. I look forward to hearing from you.

Yours faithfully,
XYZ`,
        },
      ],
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
    {
      id: 'zycie-prywatne-r',
      level: 'R',
      title: 'Wypowiedź pisemna: poziom rozszerzony',
      taskPrompt:
        'Wypowiedz się na jeden z poniższych tematów. Twoja wypowiedź powinna mieć od 200 do 250 wyrazów i spełniać wymogi formy wskazanej w temacie.',
      usefulPhrases: [
        'On the one hand, … On the other hand, …',
        'What is more, …',
        'Why not start one of your own?',
        'So why is it worth…?',
        'Firstly, … Secondly, … Finally, …',
        'All in all, …',
      ],
      topics: [
        {
          type: 'Rozprawka',
          title:
            'Coraz więcej nastolatków utrzymuje przyjaźnie głównie przez internet. Napisz rozprawkę, w której przedstawisz zalety i wady takich relacji.',
          elements: [
            'zalety przyjaźni utrzymywanych głównie przez internet',
            'wady przyjaźni utrzymywanych głównie przez internet',
          ],
          samplePlan: [
            'Wstęp (40–50 słów): nastolatkowie mają przyjaciół, których nie znają osobiście; teza: takie przyjaźnie mają zalety i wady.',
            'Akapit 1 (zalety, 80–90 słów): ludzie o podobnych zainteresowaniach, łatwiej otworzyć się nieśmiałym, kontakt z przyjaciółmi, którzy wyjechali.',
            'Akapit 2 (wady, 70–80 słów): trudno sprawdzić, kim jest rozmówca, wiadomość nie zastąpi wsparcia na żywo, zaniedbywanie relacji z kolegami i rodziną.',
            'Zakończenie (30–40 słów): podsumowanie i wniosek: takie przyjaźnie mają sens jako uzupełnienie, nie zastępstwo.',
          ],
          modelAnswer: `Today, many teenagers have friends they have never met face to face. They chat for hours on messaging apps, play online games together and share their problems with people who live hundreds of kilometres away. Friendships maintained mainly online have both clear advantages and serious disadvantages.

On the one hand, the internet allows young people to find others who share their interests. A teenager who loves an unusual hobby, such as Japanese calligraphy, may have no one to talk to at school, but online he or she can join a whole community. What is more, shy people often find it easier to open up in writing, so online friendships can help them build confidence. Finally, the internet makes it possible to stay in touch with friends who have moved to another city or country.

On the other hand, online relationships can be shallow and even dangerous. It is hard to know whether someone is honest about who they are, and some teenagers have been deceived by adults pretending to be their peers. Furthermore, a message or an emoji cannot replace a hug or a long walk together when someone is going through a difficult time. Young people who spend most of their time chatting online may also neglect their classmates and family.

All in all, online friendships can enrich teenagers' lives, but they also carry real risks. In my opinion, they are valuable only as long as they complement, rather than replace, friendships in the real world.`,
        },
        {
          type: 'Artykuł',
          title:
            'Anglojęzyczny magazyn dla młodzieży przygotowuje numer poświęcony rodzinnym tradycjom. Napisz artykuł, w którym opiszesz tradycję, którą kultywuje twoja rodzina, oraz wyjaśnisz, dlaczego warto pielęgnować rodzinne tradycje w dzisiejszych czasach.',
          elements: [
            'opis tradycji kultywowanej w twojej rodzinie',
            'powody, dla których warto pielęgnować rodzinne tradycje',
          ],
          samplePlan: [
            'Tytuł: przyciągający uwagę, np. „Our Christmas Eve Recipe Book”.',
            'Wstęp: pytanie retoryczne o sens tradycji w zabieganym świecie.',
            'Akapit 1 (element 1): zeszyt z przepisami prababci, wspólne gotowanie z babcią w Wigilię, twoja kolej w zeszłym roku i reakcja rodziny.',
            'Akapit 2 (element 2): trzy powody (łączenie pokoleń, poczucie tożsamości, wspomnienia dla następnych pokoleń).',
            'Zakończenie: wniosek i zachęta, by stworzyć własną tradycję.',
          ],
          modelAnswer: `Our Christmas Eve Recipe Book

Do family traditions still matter when everyone is busy and glued to their phones? In my family, one tradition proves that they do.

Every year on Christmas Eve, my grandmother takes out an old notebook with a faded red cover. It contains recipes written by her own mother, and each year a different family member is chosen to cook one dish from it with her. Last December it was my turn. We spent the whole morning making pierogi with cabbage and mushrooms, and while we were working, Grandma told me about Christmas in her childhood, when there was often not enough food for everyone. In the evening, my uncle said my pierogi were almost as good as Grandma's, which was the best compliment I have ever received.

So why is it worth keeping such traditions alive? Firstly, they connect generations. Teenagers rarely have time for long conversations with their grandparents, and shared rituals give them a natural opportunity to listen and learn. Secondly, traditions give us a sense of identity, reminding us where we come from in a world that changes very quickly. Finally, they create memories that we will one day pass on to our own children.

Traditions do not have to be grand or expensive. Even a simple ritual, repeated every year, can hold a family together. Why not start one of your own?`,
        },
      ],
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
    {
      id: 'zywienie-r',
      level: 'R',
      title: 'Wypowiedź pisemna: poziom rozszerzony',
      taskPrompt:
        'Wypowiedz się na jeden z poniższych tematów. Twoja wypowiedź powinna mieć od 200 do 250 wyrazów i spełniać wymogi formy wskazanej w temacie.',
      usefulPhrases: [
        'I am writing in response to…',
        'The most common complaint is that…',
        'We would suggest introducing…',
        'To begin with, …',
        'Have you ever tried…?',
        'Why not give it a go?',
      ],
      topics: [
        {
          type: 'List formalny',
          title:
            'Firma, która prowadzi stołówkę w twojej szkole, poprosiła uczniów o opinie. Napisz list do tej firmy, w którym przedstawisz zastrzeżenia uczniów do obecnego jadłospisu oraz zaproponujesz zmiany, które zachęciłyby więcej osób do jedzenia w stołówce.',
          elements: [
            'zastrzeżenia uczniów do obecnego jadłospisu',
            'propozycje zmian, które zachęciłyby uczniów do jedzenia w stołówce',
          ],
          samplePlan: [
            'Zwrot rozpoczynający (Dear Sir or Madam,) i wstęp: odpowiedź na prośbę firmy, zebrane opinie uczniów, cel listu.',
            'Akapit 1 (element 1): monotonny jadłospis, rozgotowane warzywa, brak dania wegetariańskiego, za małe porcje; uczniowie kupują przekąski w sklepie.',
            'Akapit 2 (element 2): codzienne danie wegetariańskie i bar sałatkowy, „dzień wyboru uczniów”, tańszy abonament miesięczny.',
            'Zakończenie: podziękowanie i oczekiwanie na odpowiedź.',
            'Zwrot kończący (Yours faithfully,) i podpis (XYZ).',
          ],
          modelAnswer: `Dear Sir or Madam,

I am writing in response to your request for students' opinions about the canteen at our school. As a member of the Student Council, I have collected the views of over a hundred students, and I would like to present our main concerns and suggest some changes.

The most common complaint is that the menu is repetitive. Students say that chicken with potatoes is served at least three times a week, and that the vegetables are often overcooked and tasteless. Many students are also unhappy that there is no vegetarian option, even though more and more young people do not eat meat. Moreover, the portions are too small for teenagers who do sports in the afternoon. As a result, many students prefer to buy crisps and fizzy drinks at the shop across the road.

We believe that a few changes would encourage more people to eat at the canteen. To begin with, we would suggest introducing a daily vegetarian dish and a salad bar where students can choose what they like. It would also be a good idea to organise a monthly "students' choice" day, when the dish that wins an online vote is served. Last but not least, a lower price for students who pay for the whole month would make the canteen more competitive.

Thank you for taking our opinions into consideration. I look forward to your reply.

Yours faithfully,
XYZ`,
        },
        {
          type: 'Artykuł',
          title:
            'Anglojęzyczny magazyn dla młodzieży przygotowuje cykl artykułów „Młodzi w kuchni”. Napisz artykuł, w którym opiszesz kurs gotowania, w którym wziąłeś/wzięłaś udział, oraz wyjaśnisz, dlaczego umiejętność gotowania jest ważna dla młodych ludzi.',
          elements: [
            'opis kursu gotowania, w którym wziąłeś/wzięłaś udział',
            'powody, dla których umiejętność gotowania jest ważna dla młodych ludzi',
          ],
          samplePlan: [
            'Tytuł: z humorem, np. „From Burnt Toast to Homemade Pasta”.',
            'Wstęp: żartobliwe pytanie do czytelnika i przyznanie się do braku umiejętności.',
            'Akapit 1 (element 1): kurs w restauracji, szef kuchni, pierwszy makaron, czego się nauczyłeś/nauczyłaś, kolacja dla rodziców.',
            'Akapit 2 (element 2): trzy powody (zdrowie, oszczędność przed wyprowadzką, wspólny czas i hobby).',
            'Zakończenie: zachęta do spróbowania.',
          ],
          modelAnswer: `From Burnt Toast to Homemade Pasta

Can you cook a proper meal, or does your culinary talent end with instant noodles? Until recently, mine certainly did.

Last spring, a friend persuaded me to sign up for a four-week cooking course for teenagers at a local restaurant. On the first evening, the chef, a cheerful Italian named Luca, gave each of us an apron and announced that we would make fresh pasta from scratch. I was sure it would be a disaster, and my first attempt was indeed far too thick. Luca, however, patiently showed me how to roll the dough thinner. By the end of the course, we had prepared risotto, soups and even a chocolate tart, and on the final day we cooked a three-course dinner for our parents.

Why should young people learn to cook? To begin with, it is much healthier. When you prepare food yourself, you know exactly what is in it, so you eat less salt, sugar and fat than you would in fast food. Moreover, cooking saves money, which matters especially to students who are about to move out and live on a tight budget. Last but not least, cooking is a great way to spend time with friends and family, and it can even become a creative hobby.

So put down your phone, open a recipe book and give it a try. You might be surprised how much fun it is!`,
        },
      ],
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

Two weeks ago I ordered black wireless headphones for running. When the parcel arrived, the left one didn't work at all, and the charging case was badly scratched.

I chose that shop because the headphones were thirty per cent cheaper than anywhere else. My friend had also bought a phone case there and was happy with it.

I wrote to customer service and sent them photos. At first they didn't answer, but after I phoned them, they apologised and promised to send me a new pair. It arrived yesterday and it works perfectly!

If you shop online, always read reviews of the shop, not only of the product. And check how many days you have to return things.

All the best,
XYZ`,
    },
    {
      id: 'zakupy-r',
      level: 'R',
      title: 'Wypowiedź pisemna: poziom rozszerzony',
      taskPrompt:
        'Wypowiedz się na jeden z poniższych tematów. Twoja wypowiedź powinna mieć od 200 do 250 wyrazów i spełniać wymogi formy wskazanej w temacie.',
      usefulPhrases: [
        'The greatest advantage of … is…',
        'However, … has its drawbacks.',
        'I am writing in response to your invitation…',
        'I believe a few changes could…',
        'I hope you will find my suggestions useful.',
        'To conclude, …',
      ],
      topics: [
        {
          type: 'Rozprawka',
          title:
            'W wielu krajach coraz mniej osób używa gotówki. Napisz rozprawkę, w której przedstawisz zalety i wady płacenia wyłącznie kartą lub telefonem.',
          elements: [
            'zalety płacenia wyłącznie kartą lub telefonem',
            'wady płacenia wyłącznie kartą lub telefonem',
          ],
          samplePlan: [
            'Wstęp (35–45 słów): znikająca gotówka; teza: płatności bezgotówkowe mają zalety, ale też poważne wady.',
            'Akapit 1 (zalety, 60–70 słów): wygoda, kontrola wydatków w aplikacji, bezpieczeństwo (blokada karty).',
            'Akapit 2 (wady, 80–90 słów): łatwo stracić kontrolę nad wydatkami, trudności osób starszych, awarie i cyberataki, prywatność.',
            'Zakończenie (30–40 słów): podsumowanie i wniosek: gotówka powinna pozostać jako alternatywa.',
          ],
          modelAnswer: `In many European countries, cash is slowly disappearing. People pay for coffee with their phones, send money to friends in seconds and rarely carry a wallet. Paying only by card or phone has a number of benefits, but it also brings some significant problems.

The greatest advantage of cashless payments is convenience. There is no need to look for a cash machine or wait for change, and online shopping becomes quick and simple. Besides, banking apps record every transaction, which makes it easier to keep track of spending. Cards and phones are also safer than cash: if a card or phone is stolen, it can be blocked immediately, whereas lost banknotes are usually gone for good.

However, a cashless society has its drawbacks. Firstly, it is easy to lose control over money when you do not see it leaving your wallet. Many young people admit that they spend more when they pay by phone. Secondly, older people and those who are not familiar with technology may find it difficult to manage without cash. Furthermore, electronic systems are vulnerable. A power cut or a cyberattack can leave people unable to buy even basic products. Finally, every digital payment can be tracked, which raises concerns about privacy.

To conclude, paying only by card or phone makes everyday life easier, but it can also encourage overspending and exclude some groups. That is why I believe cash should remain available as an alternative.`,
        },
        {
          type: 'List formalny',
          title:
            'Zarząd centrum handlowego w twoim mieście planuje zmiany i poprosił klientów o opinie. Napisz list do zarządu, w którym wyjaśnisz, dlaczego obecna oferta centrum nie odpowiada młodym ludziom, oraz zaproponujesz nowe sklepy, usługi lub udogodnienia.',
          elements: [
            'powody, dla których oferta centrum nie odpowiada młodym ludziom',
            'propozycje nowych sklepów, usług lub udogodnień',
          ],
          samplePlan: [
            'Zwrot rozpoczynający (Dear Sir or Madam,) i wstęp: odpowiedź na prośbę zarządu, kim jesteś, cel listu.',
            'Akapit 1 (element 1): drogie sklepy, brak tańszej odzieży i second-handu, brak miejsca do spędzania czasu, zatłoczona strefa restauracji, słabe Wi-Fi.',
            'Akapit 2 (element 2): tańsza sieciówka i miesięczny kiermasz second-hand, strefa relaksu z ładowarkami i Wi-Fi, escape room lub ścianka wspinaczkowa.',
            'Zakończenie: nadzieja na zmiany.',
            'Zwrot kończący (Yours faithfully,) i podpis (XYZ).',
          ],
          modelAnswer: `Dear Sir or Madam,

I am writing in response to your invitation for customers to share their opinions about the shopping centre. As a regular visitor and a secondary school student, I would like to explain why the centre does not appeal to young people and suggest some new facilities.

To begin with, most of the shops sell expensive designer clothes and furniture, which teenagers cannot afford. There are hardly any places with affordable fashion, second-hand clothes or electronics. Moreover, apart from the food court, there is nowhere to sit and spend time with friends without buying anything. The food court itself is noisy and overcrowded at weekends, and the free Wi-Fi works only near the entrance. As a result, my friends and I usually go to the shopping centre in the neighbouring town.

I believe a few changes could attract many more young customers. Firstly, you could invite a chain store with cheaper clothes and organise a monthly second-hand market, which would also promote sustainable shopping. Secondly, it would be a great idea to create a relaxation zone with comfortable seats, charging points for phones and reliable Wi-Fi. Finally, an escape room or a climbing wall on the top floor would turn the centre into a place for entertainment, not only for shopping.

I hope you will find my suggestions useful, and I look forward to seeing some changes in the near future.

Yours faithfully,
XYZ`,
        },
      ],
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
    {
      id: 'podroze-r',
      level: 'R',
      title: 'Wypowiedź pisemna: poziom rozszerzony',
      taskPrompt:
        'Wypowiedz się na jeden z poniższych tematów. Twoja wypowiedź powinna mieć od 200 do 250 wyrazów i spełniać wymogi formy wskazanej w temacie.',
      usefulPhrases: [
        'Sometimes the best … come from…',
        'Unfortunately, …',
        'Strangely enough, …',
        'Apart from…, I would recommend…',
        'Furthermore, …',
        'I hope you find these suggestions useful.',
      ],
      topics: [
        {
          type: 'Artykuł',
          title:
            'Anglojęzyczny magazyn podróżniczy dla młodzieży ogłosił konkurs na artykuł pod hasłem „Kiedy wszystko poszło nie tak”. Napisz artykuł, w którym opiszesz podróż, podczas której spotkały cię nieprzewidziane trudności, oraz przedstawisz rady, jak przygotować się na takie sytuacje.',
          elements: [
            'opis podróży, podczas której pojawiły się nieprzewidziane trudności',
            'rady, jak przygotować się na nieprzewidziane sytuacje w podróży',
          ],
          samplePlan: [
            'Tytuł: zabawny i intrygujący, np. „Lost in Lisbon (Without a Suitcase)”.',
            'Wstęp: najlepsze historie z podróży biorą się z kłopotów; zapowiedź własnej historii.',
            'Akapit 1 (element 1): opóźniony lot, przesiadka, zgubione walizki, utracony pokój w hostelu; nieoczekiwana pomoc.',
            'Akapit 2 (element 2): rady (ubranie i leki w bagażu podręcznym, ubezpieczenie, informacja o późnym przyjeździe, kopie dokumentów, spokój).',
            'Zakończenie: wniosek i puenta skierowana do czytelnika.',
          ],
          modelAnswer: `Lost in Lisbon (Without a Suitcase)

Everyone dreams of a perfect holiday, but sometimes the best travel stories come from the moments when everything goes wrong. Last summer I learnt this the hard way.

My cousin and I had been planning a week in Portugal for months. Unfortunately, our flight from Warsaw was delayed by six hours, so we missed our connection in Frankfurt. When we finally landed in Lisbon, our suitcases were nowhere to be found. The airline promised to deliver them the next day, but it took four days. We had to buy toothbrushes, T-shirts and swimsuits, and our hostel had given our room to someone else because we had not arrived on time. Strangely enough, that week turned out to be one of the best of my life, because a kind Portuguese family let us stay in their guest room.

How can you prepare for such situations? First of all, always pack a change of clothes and essential medicines in your hand luggage. Secondly, buy travel insurance which covers delays and lost luggage; ours paid back most of what we had spent. It is also wise to tell your host if you are going to arrive late and to keep copies of your documents on your phone. Finally, try to stay calm and keep your sense of humour.

Problems on a journey are almost unavoidable, but with good preparation they will not ruin your trip. They may even become your best stories!`,
        },
        {
          type: 'List formalny',
          title:
            'Centrum informacji turystycznej w twoim mieście przygotowuje anglojęzyczny przewodnik dla młodych turystów z zagranicy i poprosiło mieszkańców o pomoc. Napisz list do centrum, w którym zaproponujesz miejsca warte uwzględnienia w przewodniku oraz przedstawisz problemy, z jakimi spotykają się zagraniczni turyści w twoim mieście, i sposoby ich rozwiązania.',
          elements: [
            'miejsca, które warto uwzględnić w przewodniku',
            'problemy zagranicznych turystów w mieście i sposoby ich rozwiązania',
          ],
          samplePlan: [
            'Zwrot rozpoczynający (Dear Sir or Madam,) i wstęp: odpowiedź na prośbę centrum, dlaczego znasz temat, cel listu.',
            'Akapit 1 (element 1): skansen z warsztatami rękodzieła, ruiny zamku z widokiem, bulwary nad rzeką, tanie kawiarnie i kluby studenckie.',
            'Akapit 2 (element 2): tablice tylko po polsku, stare biletomaty przyjmujące tylko bilon w złotówkach, krótkie godziny pracy informacji; propozycje rozwiązań.',
            'Zakończenie: nadzieja, że propozycje się przydadzą, i oferta pomocy.',
            'Zwrot kończący (Yours faithfully,) i podpis (XYZ).',
          ],
          modelAnswer: `Dear Sir or Madam,

I am writing in response to your request for suggestions for the new English-language guidebook for young tourists. As a local student who often shows foreign friends around, I would like to recommend some places worth including and point out a few problems that visitors face.

Apart from the main square and the cathedral, I would recommend the open-air museum, where visitors can try traditional crafts such as pottery and bread-making, which are especially popular with teenagers. The guidebook should also mention the castle ruins on the hill, which offer a breathtaking view of the valley, and the riverside boulevard, perfect for a walk or a bike ride at sunset. Finally, young tourists would certainly appreciate a list of cheap cafés and student clubs where they can meet local people.

However, foreign visitors often have trouble finding their way around. Information boards at the railway station are only in Polish, and older bus ticket machines accept only coins in Polish currency. Furthermore, your centre closes at four p.m., even in summer. In my opinion, your centre could stay open longer in summer and ask the town council to introduce bilingual signs and contactless ticket machines.

I hope you find these suggestions useful, and I would be happy to help with the guidebook if needed.

Yours faithfully,
XYZ`,
        },
      ],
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

However, the film disappointed me. The director cut out my favourite character and changed the ending completely. Also, the main character looked much older than in the book.

Here's my suggestion for everyone: "The Night Circus" by Erin Morgenstern deserves a film. It's a novel about two young magicians, and its magical black-and-white tents would look amazing on screen. The plot is also full of surprises.

Have you ever enjoyed a film more than the book?`,
    },
    {
      id: 'kultura-r',
      level: 'R',
      title: 'Wypowiedź pisemna: poziom rozszerzony',
      taskPrompt:
        'Wypowiedz się na jeden z poniższych tematów. Twoja wypowiedź powinna mieć od 200 do 250 wyrazów i spełniać wymogi formy wskazanej w temacie.',
      usefulPhrases: [
        'More and more … now…',
        'First of all, …',
        '… can never fully replace…',
        'When did you last…?',
        'Why, then, do young people…?',
        'Nevertheless, I believe that…',
      ],
      topics: [
        {
          type: 'Rozprawka',
          title:
            'Coraz więcej muzeów udostępnia swoje zbiory w internecie w formie wirtualnych wycieczek. Napisz rozprawkę, w której przedstawisz zalety i wady zwiedzania muzeów online.',
          elements: [
            'zalety zwiedzania muzeów online',
            'wady zwiedzania muzeów online',
          ],
          samplePlan: [
            'Wstęp (35–45 słów): wirtualne wycieczki po muzeach; teza: zwiedzanie online ma niezaprzeczalne zalety, ale i istotne wady.',
            'Akapit 1 (zalety, 70–80 słów): dostęp bez kosztów podróży, rozwiązanie dla osób z niepełnosprawnościami i starszych, przybliżenia, filmy, komentarze ekspertów.',
            'Akapit 2 (wady, 70–80 słów): brak przeżycia na żywo, rozpraszanie się przed ekranem, mniej biletów to mniej pieniędzy dla muzeów.',
            'Zakończenie (35–45 słów): podsumowanie i wniosek: wycieczki online jako wprowadzenie lub uzupełnienie, nie zastępstwo.',
          ],
          modelAnswer: `More and more museums, from the Louvre to small regional galleries, now invite visitors to explore their collections online. Virtual tours became especially popular during the pandemic and have remained so ever since. Visiting museums online has some undeniable advantages, but it also has significant drawbacks.

First of all, online tours make art accessible to everyone. A student from a small town can see paintings from Paris or New York without spending money on travel and tickets. This is also a great solution for people with disabilities or elderly people who cannot easily leave their homes. In addition, virtual exhibitions often include zoom functions, short videos and expert comments, so visitors can notice details that they would miss in a crowded gallery.

On the other hand, a screen can never fully replace a real visit. Standing in front of an enormous painting or an ancient sculpture is an emotional experience that cannot be recreated on a laptop. Moreover, online visitors are easily distracted by notifications and tend to click through the rooms quickly instead of looking carefully. There is also a financial problem: if people stop buying tickets, museums may lose the money they need to protect their collections and organise new exhibitions.

To sum up, virtual tours are a valuable tool that opens museums to people who otherwise could not visit them. Nevertheless, I believe they should be treated as an introduction to art or a supplement to real visits, not as a replacement for them.`,
        },
        {
          type: 'Artykuł',
          title:
            'Szkolne koło teatralne, do którego należysz, wystawiło niedawno przedstawienie. Napisz artykuł do anglojęzycznego magazynu dla młodzieży, w którym opiszesz to przedstawienie i reakcje widzów oraz wyjaśnisz, dlaczego młodzi ludzie rzadko chodzą do teatru i co mogłoby to zmienić.',
          elements: [
            'opis przedstawienia szkolnego koła teatralnego i reakcji widzów',
            'powody, dla których młodzież rzadko chodzi do teatru, i sposoby zmiany tej sytuacji',
          ],
          samplePlan: [
            'Tytuł: obrazowy, np. „The Night Our School Became a Theatre”.',
            'Wstęp: pytanie do czytelnika i zapowiedź tematu.',
            'Akapit 1 (element 1): uwspółcześniony „Romeo i Julia” w auli, twoja rola i trema, owacja na stojąco i opinie kolegów.',
            'Akapit 2 (element 2): przyczyny (teatr kojarzy się z nudnymi lekturami, drogie bilety, teatry tylko w dużych miastach) i propozycje zmian.',
            'Zakończenie: wniosek i zachęta dla czytelnika.',
          ],
          modelAnswer: `The Night Our School Became a Theatre

When did you last go to the theatre? If you are like most teenagers, you probably can't remember. That is exactly why our school drama club decided to bring theatre to our school.

Last month, we staged our own version of Romeo and Juliet in the school hall. We set the story in a modern Polish city, with the Montagues and Capulets as two rival groups of friends from different housing estates. I played Mercutio, and I was terrified before my first scene. However, as soon as the audience laughed at my first joke, my stage fright disappeared. At the end, more than two hundred students, teachers and parents gave us a standing ovation, and several classmates told us it was the first play they had ever enjoyed.

Why, then, do young people so rarely go to the theatre? Many think it is boring and old-fashioned, mainly because the only plays they know are classics they have to read for school. Tickets can also be expensive, and most good theatres are in big cities. To change this, theatres could offer cheap student tickets, stage more modern plays about issues that matter to teenagers and work with schools on projects like ours.

Our performance proved that theatre can be exciting when young people feel it speaks to them. So next time you see a poster for a play, why not give it a chance?`,
        },
      ],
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
    {
      id: 'sport-r',
      level: 'R',
      title: 'Wypowiedź pisemna: poziom rozszerzony',
      taskPrompt:
        'Wypowiedz się na jeden z poniższych tematów. Twoja wypowiedź powinna mieć od 200 do 250 wyrazów i spełniać wymogi formy wskazanej w temacie.',
      usefulPhrases: [
        'I am writing in response to…',
        'First of all, …',
        'I understand that…, but I believe…',
        'Supporters of … argue that…',
        'It is important to remember that…',
        'Therefore, I believe that…',
      ],
      topics: [
        {
          type: 'List formalny',
          title:
            'Władze twojego miasta zamierzają zamknąć jedyny kryty basen z powodu wysokich kosztów utrzymania. Napisz list do redakcji lokalnej gazety, w którym przedstawisz znaczenie basenu dla mieszkańców oraz zaproponujesz sposoby obniżenia kosztów jego utrzymania.',
          elements: [
            'znaczenie basenu dla mieszkańców miasta',
            'sposoby obniżenia kosztów utrzymania basenu',
          ],
          samplePlan: [
            'Zwrot rozpoczynający (Dear Sir or Madam,) i wstęp: nawiązanie do artykułu w gazecie i cel listu.',
            'Akapit 1 (element 1): basen dla wszystkich (lekcje pływania dzieci, klub pływacki, aerobik dla seniorów); najbliższy basen 30 km dalej.',
            'Akapit 2 (element 2): panele słoneczne, przykrywanie basenu na noc, energooszczędne oświetlenie, krótsze godziny otwarcia latem.',
            'Zakończenie: apel o zmianę decyzji.',
            'Zwrot kończący (Yours faithfully,) i podpis (XYZ).',
          ],
          modelAnswer: `Dear Sir or Madam,

I am writing in response to the article published in your newspaper last week, which reported that the town council is planning to close the only indoor swimming pool in our town. I would like to explain why the pool is so important to local residents and suggest how the cost of running it could be reduced.

First of all, the pool is used by people of all ages. Every morning, primary school children have their swimming lessons there, and in the afternoons it is full of teenagers training with the local swimming club, which has won several regional competitions. Elderly residents attend water aerobics classes, which help them stay fit and avoid back pain. If the pool closes, the nearest one will be thirty kilometres away, so most of these people will simply stop exercising.

I understand that the council has to save money, but I believe there are better solutions than closure. The building could be fitted with solar panels, which would considerably lower the cost of heating the water. Covering the pool at night would keep the water warm, and energy-saving lights would reduce the electricity bills. Finally, the pool could close earlier in the summer, when fewer people use it.

I hope that the council will reconsider its decision. Closing the pool would be a great loss for the whole community.

Yours faithfully,
XYZ`,
        },
        {
          type: 'Rozprawka',
          title:
            'Niektórzy uważają, że sportowcy przyłapani na stosowaniu dopingu powinni otrzymywać dożywotni zakaz startów. Napisz rozprawkę, w której przedstawisz swoją opinię na ten temat, odnosząc się do zasad fair play oraz do możliwości popełnienia błędu przez zawodnika.',
          elements: [
            'zasady fair play',
            'możliwość popełnienia błędu przez zawodnika',
          ],
          samplePlan: [
            'Wstęp (35–45 słów): afery dopingowe; teza: choć doping łamie zasady fair play, dożywotni zakaz jest zwykle zbyt surowy, bo zawodnik może popełnić błąd.',
            'Akapit 1 (element 1, 75–85 słów): argumenty zwolenników: doping niszczy fair play, krzywda uczciwych zawodników, zły przykład dla młodych kibiców; wniosek o surowych karach.',
            'Akapit 2 (element 2, 75–85 słów): przypadkowe przyjęcie zakazanej substancji, presja trenerów; propozycja: długa dyskwalifikacja i zwrot medali, dożywotni zakaz za drugie przewinienie.',
            'Zakończenie (30–40 słów): podsumowanie zgodne z tezą.',
          ],
          modelAnswer: `Doping scandals regularly shock sports fans worldwide. Some people believe that every athlete caught using prohibited substances should be banned from competing for life. In my opinion, although doping violates fair play, a lifetime ban is usually too harsh, as athletes can make mistakes.

Supporters of lifetime bans argue that doping destroys the idea of fair play. An athlete who takes illegal substances cheats not only rivals who train honestly, but also fans and sponsors. It is true that clean athletes may lose medals, contracts and years of hard work because of someone else's dishonesty. Moreover, young fans who see their idols return after a short suspension may conclude that cheating is worth the risk. These arguments are serious, and they show that punishments must be strict.

However, it is important to remember that not every positive test is the result of deliberate cheating. Athletes sometimes take a banned substance by accident, for example in a cold medicine or a contaminated supplement, and some young competitors are pressured by their coaches. A lifetime ban would destroy such people's careers because of a single mistake. In my view, a long suspension, combined with returning medals and prize money, is a fairer solution. Only those who cheat for a second time should be banned for life.

To sum up, doping is a serious threat to fair play, but punishment should take into account the circumstances of each case. Therefore, I believe that lifetime bans should be reserved for repeat offenders.`,
        },
      ],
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
    {
      id: 'zdrowie-r',
      level: 'R',
      title: 'Wypowiedź pisemna: poziom rozszerzony',
      taskPrompt:
        'Wypowiedz się na jeden z poniższych tematów. Twoja wypowiedź powinna mieć od 200 do 250 wyrazów i spełniać wymogi formy wskazanej w temacie.',
      usefulPhrases: [
        '… does this sound familiar?',
        'I am writing in response to your request for…',
        'So what can you do about it?',
        'In my experience, the biggest problem is…',
        'To address these issues, I would suggest…',
        'It would also be worthwhile to…',
      ],
      topics: [
        {
          type: 'Artykuł',
          title:
            'Anglojęzyczny magazyn dla młodzieży przygotowuje numer poświęcony zdrowiu psychicznemu. Napisz artykuł, w którym opiszesz, jak stres przed egzaminami wpływa na samopoczucie i codzienne życie uczniów, oraz zaproponujesz sposoby radzenia sobie z nim.',
          elements: [
            'wpływ stresu przed egzaminami na samopoczucie i codzienne życie uczniów',
            'sposoby radzenia sobie ze stresem przed egzaminami',
          ],
          samplePlan: [
            'Tytuł: zwracający się do czytelnika, np. „Stressed Out Before Final Exams? You Are Not Alone”.',
            'Wstęp: obrazowe objawy stresu i pytanie do czytelnika.',
            'Akapit 1 (element 1): problemy ze snem, bóle głowy, zmiany apetytu, kłótnie z rodzicami, rezygnacja ze spotkań; paradoks: stres utrudnia naukę.',
            'Akapit 2 (element 2): plan powtórek w małych częściach, ruch i sen, ćwiczenia oddechowe, rozmowa z bliskimi lub psychologiem.',
            'Zakończenie: uspokajająca puenta.',
          ],
          modelAnswer: `Stressed Out Before Final Exams? You Are Not Alone

Sleepless nights, a racing heart and a mind that goes completely blank: does this sound familiar? If you are in your final year, you have probably experienced at least one of these.

Exam stress affects almost every student. Some people suffer from headaches or stomach problems, while others lose their appetite or start eating junk food all the time. Many find it hard to fall asleep because they keep going over the material in their heads. Stress also affects relationships: students become irritable, argue with their parents and stop meeting friends because they feel guilty about not studying. Paradoxically, too much stress makes learning less effective, as a tired brain cannot concentrate or remember information.

So what can you do about it? First of all, make a realistic revision plan and divide the material into small parts. Ticking off completed tasks gives you a sense of control. Secondly, don't forget about your body. Even a thirty-minute walk reduces tension, and eight hours of sleep will do more for your results than a night spent with energy drinks. It is also worth trying breathing exercises before a test. Finally, talk to someone. Sharing your worries with a friend, a parent or the school psychologist can make them seem much smaller.

Remember that exams are important, but they are not the end of the world. Take care of yourself, and your results will follow.`,
        },
        {
          type: 'List formalny',
          title:
            'Urząd miasta przygotowuje kampanię promującą zdrowy tryb życia wśród młodzieży i poprosił mieszkańców o pomysły. Napisz list do urzędu, w którym przedstawisz problemy zdrowotne młodych ludzi w twoim otoczeniu oraz zaproponujesz działania, które można by podjąć w ramach kampanii.',
          elements: [
            'problemy zdrowotne młodych ludzi w twoim otoczeniu',
            'propozycje działań w ramach kampanii',
          ],
          samplePlan: [
            'Zwrot rozpoczynający (Dear Sir or Madam,) i wstęp: odpowiedź na prośbę urzędu i cel listu.',
            'Akapit 1 (element 1): brak ruchu, złe odżywianie (słodkie bułki, słodkie napoje gazowane), za mało snu i stres.',
            'Akapit 2 (element 2): bezpłatne zajęcia w parkach, spotkania z dietetykami i sportowcami w szkołach, wyzwanie w mediach społecznościowych, warsztaty radzenia sobie ze stresem.',
            'Zakończenie: nadzieja, że pomysły się przydadzą, i oferta pomocy jako wolontariusz.',
            'Zwrot kończący (Yours faithfully,) i podpis (XYZ).',
          ],
          modelAnswer: `Dear Sir or Madam,

I am writing in response to your request for ideas for the campaign promoting a healthy lifestyle among young people in our town. As a secondary school student, I would like to describe the main health problems I see among my peers and propose some activities.

In my experience, the biggest problem is lack of physical activity. Many teenagers spend most of the day sitting at school and then in front of screens, and some avoid PE lessons whenever they can. Another worrying issue is poor diet. Instead of eating breakfast, students buy sweet buns and sugary fizzy drinks, which are popular even among thirteen-year-olds. Finally, many young people sleep far too little and suffer from stress, which leads to headaches and problems with concentration.

To address these issues, I would suggest organising free outdoor activities in the parks every weekend, such as running, yoga or street workout sessions led by local trainers. It would also be worthwhile to invite dietitians and well-known athletes to schools, as teenagers are more likely to listen to someone they admire. In addition, the campaign could use social media, for example by launching a monthly challenge with small prizes for the students who walk the most steps. Lastly, workshops on coping with stress could be run together with school psychologists.

I hope these suggestions will be helpful, and I would be glad to take part in the campaign as a volunteer.

Yours faithfully,
XYZ`,
        },
      ],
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
    {
      id: 'nauka-technika-r',
      level: 'R',
      title: 'Wypowiedź pisemna: poziom rozszerzony',
      taskPrompt:
        'Wypowiedz się na jeden z poniższych tematów. Twoja wypowiedź powinna mieć od 200 do 250 wyrazów i spełniać wymogi formy wskazanej w temacie.',
      usefulPhrases: [
        'Some … see it as…, while others…',
        'This is particularly helpful for…',
        'Furthermore, …',
        'At first glance, …',
        'So what would our lives look like if…?',
        'To sum up, …',
      ],
      topics: [
        {
          type: 'Rozprawka',
          title:
            'Coraz więcej uczniów korzysta z narzędzi sztucznej inteligencji podczas odrabiania prac domowych. Napisz rozprawkę, w której przedstawisz zalety i wady takiego rozwiązania.',
          elements: [
            'zalety korzystania ze sztucznej inteligencji przy odrabianiu prac domowych',
            'wady korzystania ze sztucznej inteligencji przy odrabianiu prac domowych',
          ],
          samplePlan: [
            'Wstęp (40–50 słów): popularność czatbotów wśród uczniów, różne zdania nauczycieli; teza: takie rozwiązanie ma zalety i wady.',
            'Akapit 1 (zalety, 70–80 słów): cierpliwy korepetytor o każdej porze, pomoc dla tych, których nie stać na korepetycje, sprawdzanie tekstów i quizy.',
            'Akapit 2 (wady, 70–80 słów): przepisywanie gotowych odpowiedzi, błędne informacje podane przekonująco, osłabienie samodzielnego myślenia.',
            'Zakończenie (30–40 słów): podsumowanie i wniosek: szkoły powinny uczyć odpowiedzialnego korzystania, a nie zakazywać.',
          ],
          modelAnswer: `Since chatbots became freely available, many students have started using artificial intelligence to help with their homework. Some teachers see it as a threat to education, while others treat it as a useful tool. Using AI for homework has both clear advantages and serious disadvantages.

On the one hand, AI can be an excellent personal tutor. When a student does not understand a maths problem late in the evening, a chatbot can explain it step by step, as many times as needed, without losing patience. This is particularly helpful for those whose parents cannot help them and who cannot afford private lessons. Moreover, AI tools can explain grammar mistakes in essays, summarise notes or create practice quizzes before a test, which saves a lot of time.

On the other hand, it is very tempting to let the machine do all the work. A student who simply copies an answer generated by AI learns nothing and may have serious problems during exams, where no such help is available. Furthermore, chatbots sometimes give incorrect information in a very convincing way, so students who trust them blindly may learn false facts. Finally, relying on AI too much may weaken important skills such as independent thinking, creativity and writing.

To sum up, artificial intelligence can make learning more effective, but only if it is used wisely. I believe schools should teach students how to use these tools responsibly instead of simply banning them.`,
        },
        {
          type: 'Artykuł',
          title:
            'Anglojęzyczny magazyn popularnonaukowy dla młodzieży ogłosił konkurs na artykuł pod hasłem „Wynalazek, bez którego nie wyobrażam sobie życia”. Napisz artykuł, w którym opiszesz wybrany wynalazek i jego znaczenie w twoim codziennym życiu oraz przedstawisz, jak wyglądałoby życie ludzi, gdyby go nie wynaleziono.',
          elements: [
            'opis wynalazku i jego znaczenia w twoim codziennym życiu',
            'jak wyglądałoby życie ludzi bez tego wynalazku',
          ],
          samplePlan: [
            'Tytuł: zaskakujący, np. „Life Without the Fridge? No, Thank You!”.',
            'Wstęp: zamiast oczywistego internetu nieoczywisty wybór: lodówka.',
            'Akapit 1 (element 1): co lodówka robi dla nas na co dzień (świeża żywność, rzadsze zakupy, resztki z obiadu, lody, przechowywanie leków).',
            'Akapit 2 (element 2): życie bez lodówki (więcej czasu i pieniędzy na jedzenie, marnowanie żywności, solenie, suszenie i wędzenie, mniej urozmaicona dieta, zatrucia).',
            'Zakończenie: puenta i pytanie retoryczne.',
          ],
          modelAnswer: `Life Without the Fridge? No, Thank You!

When people talk about inventions that changed the world, they usually mention the internet or the smartphone. My choice may sound less exciting, but I simply cannot imagine my life without it: the refrigerator.

At first glance, a fridge is just a boring white box. However, think about what it does for us every day. It keeps milk, meat and vegetables fresh for days, so my family can do the shopping once a week instead of every morning. Thanks to the fridge, I can have a cold drink after football practice, take leftovers from dinner to school for lunch and enjoy ice cream in the middle of summer. Fridges also store medicines, such as insulin, that many people need to stay alive.

So what would our lives look like if the fridge had never been invented? Firstly, we would have to spend much more time and money on food, buying small amounts and cooking it immediately. Secondly, far more food would be wasted, because it would go off within a day or two, especially in hot weather. People would have to rely on old methods such as salting, drying or smoking, and our diets would be much less varied. Finally, food poisoning would be far more common.

So next time you open your fridge without a second thought, remember how much this quiet machine does for you. Isn't it a true hero of everyday life?`,
        },
      ],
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
    {
      id: 'przyroda-r',
      level: 'R',
      title: 'Wypowiedź pisemna: poziom rozszerzony',
      taskPrompt:
        'Wypowiedz się na jeden z poniższych tematów. Twoja wypowiedź powinna mieć od 200 do 250 wyrazów i spełniać wymogi formy wskazanej w temacie.',
      usefulPhrases: [
        'I am writing to express my concern about…',
        'The main cause is…',
        'As a result, …',
        'Imagine…',
        'The good news is that…',
        'Isn\'t it time we…?',
      ],
      topics: [
        {
          type: 'List formalny',
          title:
            'Każdej zimy w twoim mieście występuje smog. Napisz list do wydziału ochrony środowiska urzędu miasta, w którym przedstawisz przyczyny i skutki zanieczyszczenia powietrza w twojej okolicy oraz zaproponujesz działania, które mogłyby poprawić sytuację.',
          elements: [
            'przyczyny i skutki zanieczyszczenia powietrza w twojej okolicy',
            'propozycje działań, które mogłyby poprawić jakość powietrza',
          ],
          samplePlan: [
            'Zwrot rozpoczynający (Dear Sir or Madam,) i wstęp: cel listu.',
            'Akapit 1 (element 1): smog od listopada do marca; przyczyny (stare piece węglowe, palenie śmieci, ruch samochodowy); skutki (odwołane lekcje WF na dworze, choroby układu oddechowego).',
            'Akapit 2 (element 2): wyższe dopłaty do wymiany pieców i pomoc we wnioskach, kontrole straży miejskiej, darmowa komunikacja w dni smogowe, kampania w szkołach.',
            'Zakończenie: prośba o rozważenie propozycji.',
            'Zwrot kończący (Yours faithfully,) i podpis (XYZ).',
          ],
          modelAnswer: `Dear Sir or Madam,

I am writing to express my concern about air pollution in our town during the winter months and to suggest some measures that could improve the situation.

Every year, from November to March, our town is covered by smog. On some days the air quality is so bad that our school cancels outdoor PE lessons, and people with asthma are advised to stay at home. The main cause is the old coal stoves that are still used to heat many houses, where some residents even burn rubbish to save money on coal. Heavy traffic in the town centre makes the problem even worse. As a result, more and more children suffer from coughs and respiratory infections, and many residents simply do not want to go outside.

In my opinion, the town should take several steps. First of all, it could increase the subsidies for replacing old stoves with heat pumps or connecting houses to the district heating network, and help residents fill in the complicated application forms. Secondly, the municipal police should check more often what people burn in their stoves. It would also be a good idea to introduce free public transport on days when pollution is high. Finally, information campaigns in schools could make young people aware of the problem, so that they talk about it with their families.

I hope you will consider these suggestions. Clean air should be a priority for everyone.

Yours faithfully,
XYZ`,
        },
        {
          type: 'Artykuł',
          title:
            'Anglojęzyczny magazyn przyrodniczy dla młodzieży przygotowuje numer o zagrożonych gatunkach. Napisz artykuł, w którym opiszesz zagrożoną grupę zwierząt żyjących w Polsce i przyczyny tego zagrożenia oraz przedstawisz, jak młodzi ludzie mogą pomóc w jej ochronie.',
          elements: [
            'opis zagrożonej grupy zwierząt żyjących w Polsce i przyczyn zagrożenia',
            'sposoby, w jakie młodzi ludzie mogą pomóc w jej ochronie',
          ],
          samplePlan: [
            'Tytuł: w formie pytania, np. „Where Have All the Bees Gone?”.',
            'Wstęp: wyobraź sobie śniadanie bez jabłek, truskawek i borówek; zapowiedź tematu: dzikie pszczoły.',
            'Akapit 1 (element 1): dzikie pszczoły, w tym trzmiele, w Polsce, ich rola w zapylaniu; przyczyny zagrożenia (pestycydy, monokultury, koszone trawniki i beton, zmiana klimatu).',
            'Akapit 2 (element 2): kwiaty na balkonie, niekoszony fragment trawnika, domek dla owadów, łąka kwietna przy szkole, lokalni producenci.',
            'Zakończenie: pytanie retoryczne wzywające do działania.',
          ],
          modelAnswer: `Where Have All the Bees Gone?

Imagine a breakfast without apples, strawberries or blueberries. It sounds strange, but it could become reality if we do not protect one of the smallest and most important creatures on our planet: the wild bee.

Most people think only of the honey bees kept by beekeepers. However, Poland is home to hundreds of species of wild bees, including bumblebees, which pollinate crops, fruit trees and wild flowers. Unfortunately, many of these species are in decline. Farmers use pesticides that poison insects, while huge fields of a single crop leave bees with nothing to eat once it has finished flowering. In towns, neatly mown lawns and concrete have replaced the meadows and old trees where bees used to feed and build their nests. Climate change makes the situation even worse.

The good news is that everyone can help, including young people. If you have a garden or a balcony, plant flowers that bees love, such as lavender, clover or sunflowers, and leave part of the lawn unmown. You can also build a simple bee hotel from bamboo canes or drilled wood. At school, why not suggest creating a flower meadow instead of a lawn in front of the building? Finally, buy fruit and vegetables from local farmers who avoid harmful chemicals, and tell others about the problem.

Bees have pollinated plants for millions of years. Isn't it time we did something for them?`,
        },
      ],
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
        'Wstęp i punkt 1: odpowiedź na pytanie z forum, przebieg zbiórki przed supermarketem (czas przeszły).',
        'Punkt 2: dlaczego się zaangażowałeś/zaangażowałaś (ciocia w banku żywności, starsi ludzie zimą).',
        'Punkt 3: reakcje klientów sklepu, hojne i obojętne.',
        'Punkt 4: konkretne propozycje pomocy innym w okolicy (zakupy dla starszego sąsiada, korepetycje, lokalna organizacja charytatywna).',
        'Zakończenie: krótka zachęta do działania.',
      ],
      modelAnswer: `There are lots of ways to help, and volunteering is one of them. Before Christmas I helped at a food collection organised by a local charity.

For two days I stood with three classmates outside a supermarket. We gave people leaflets with a list of products, like pasta, rice and tinned fish. We collected almost five hundred kilograms of food for families in need.

I got involved because my aunt works at a food bank. She often tells me how many elderly people can't afford basic things, especially in winter.

Most shoppers were really generous. Some bought whole bags of food, and one old man thanked us with tears in his eyes. Only a few people ignored us.

If you want to help people in your area, contact a local charity, do the shopping for an elderly neighbour or offer free tutoring to younger children. Small actions really matter!`,
    },
    {
      id: 'panstwo-spoleczenstwo-r',
      level: 'R',
      title: 'Wypowiedź pisemna: poziom rozszerzony',
      taskPrompt:
        'Wypowiedz się na jeden z poniższych tematów. Twoja wypowiedź powinna mieć od 200 do 250 wyrazów i spełniać wymogi formy wskazanej w temacie.',
      usefulPhrases: [
        'In my opinion, … would be a mistake.',
        'Supporters of the idea point out that…',
        'Although this is true, …',
        'It is often argued that…',
        'I am writing to draw your attention to…',
        'It would also be worthwhile to…',
      ],
      topics: [
        {
          type: 'Rozprawka',
          title:
            'Niektórzy uważają, że prawo do głosowania w wyborach powinny mieć już osoby, które ukończyły 16 lat. Napisz rozprawkę, w której przedstawisz swoją opinię na ten temat, odnosząc się do dojrzałości szesnastolatków oraz do zainteresowania młodych ludzi polityką.',
          elements: [
            'dojrzałość szesnastolatków',
            'zainteresowanie młodych ludzi polityką',
          ],
          samplePlan: [
            'Wstęp (40–50 słów): prawo głosu od 18 lat, przykład Austrii; teza: obniżenie wieku do 16 lat byłoby błędem, bo większości szesnastolatków brakuje dojrzałości i zainteresowania polityką.',
            'Akapit 1 (element 1, 80–90 słów): argument zwolenników i odpowiedź: wpływ rodziców, kolegów i mediów społecznościowych, brak doświadczenia życiowego, podatność na hasła.',
            'Akapit 2 (element 2, 80–90 słów): argument, że prawo głosu zwiększy zaangażowanie, i odpowiedź: niska frekwencja najmłodszych wyborców; lepsza edukacja obywatelska.',
            'Zakończenie (30–40 słów): podsumowanie zgodne z tezą.',
          ],
          modelAnswer: `In Poland, people can vote from the age of eighteen. However, a few countries, such as Austria, allow sixteen-year-olds to vote, and some people believe Poland should follow their example. In my opinion, this would be a mistake, as most sixteen-year-olds lack the necessary maturity and interest in politics.

The first issue is maturity. Supporters of the idea point out that sixteen-year-olds can take part-time jobs and make important decisions about their education. Although this is true, most teenagers at this age are still strongly influenced by their parents, friends and social media. Many of them do not yet have the life experience to understand how decisions about taxes, healthcare or pensions will affect them. As a result, their votes could easily be shaped by catchy slogans or popular influencers rather than by careful thinking.

The second issue is young people's interest in politics. It is often argued that the right to vote would make teenagers more engaged. However, in many elections the youngest voters have been less likely to vote than older age groups, so the right alone does not create interest. In my view, the solution is not to lower the voting age but to improve civic education, so that students learn how the political system works and how to check information before they become adults.

To conclude, I believe that most sixteen-year-olds are not yet mature or interested enough to vote. Schools should prepare them for this responsibility, but the voting age should remain at eighteen.`,
        },
        {
          type: 'List formalny',
          title:
            'W twoim mieście zamieszkało w ostatnich latach wiele rodzin z zagranicy. Napisz list do władz miasta, w którym przedstawisz trudności, z jakimi spotykają się młodzi imigranci, oraz zaproponujesz działania, które pomogłyby im zintegrować się z lokalną społecznością.',
          elements: [
            'trudności, z jakimi spotykają się młodzi imigranci w twoim mieście',
            'propozycje działań ułatwiających im integrację z lokalną społecznością',
          ],
          samplePlan: [
            'Zwrot rozpoczynający (Dear Sir or Madam,) i wstęp: cel listu.',
            'Akapit 1 (element 1): wielu uczniów z zagranicy w szkole; bariera językowa, samotność i brak miejsc spotkań, trudności rodziców w urzędach.',
            'Akapit 2 (element 2): bezpłatne lekcje polskiego w bibliotece, program „buddy”, festiwal wielokulturowy, informacje na stronie miasta w innych językach.',
            'Zakończenie: prośba o rozważenie propozycji.',
            'Zwrot kończący (Yours faithfully,) i podpis (XYZ).',
          ],
          modelAnswer: `Dear Sir or Madam,

I am writing to draw your attention to the difficulties faced by young immigrants in our town and to suggest some ways of helping them become part of the local community.

In recent years, many families from Ukraine, Belarus and India have settled here, and in my school alone there are now over thirty foreign students. Although most of them are hard-working and friendly, they face serious problems. The biggest one is the language barrier: many arrive with little or no Polish, so they struggle in lessons and fall behind in subjects they are actually good at. Moreover, they often feel lonely, because Polish students tend to stay in their own groups, and there are few places where young people from different backgrounds can meet. Finally, their parents frequently find it hard to deal with official matters, which adds to the family's stress.

In my opinion, the town could do a great deal at relatively low cost. Firstly, free Polish classes for teenagers could be organised in the public library in the afternoons. Secondly, a buddy programme, in which Polish volunteers help newcomers during their first months at school, would make it easier for them to make friends. It would also be worthwhile to hold an annual multicultural festival, where families could present their food, music and traditions. Lastly, information on the town's website should be available in English and Ukrainian.

I hope you will consider these suggestions.

Yours faithfully,
XYZ`,
        },
      ],
    },
  ],
};
