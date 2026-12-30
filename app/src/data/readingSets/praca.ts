import type { ReadingSet } from '../../types/index.ts';

/** Reading sets for „praca” (Spec - Egzamin i luki §8, stage 4.7). Texts written for this course, not taken from CKE papers. */
export const sets: ReadingSet[] = [
  {
    id: 'praca-czyt-1',
    level: 'P',
    format: 'multiple-choice',
    title: 'Wakacyjna praca ratowniczki',
    instructionPl: 'Przeczytaj tekst. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią tekstu. Zakreśl literę A, B, C albo D.',
    requirements: ['III.4'],
    texts: [
      {
        title: 'Eyes on the water',
        body: [
          'Every summer, Silver Lake hires students to work as lifeguards. We talked to nineteen-year-old Emma Clarke about her second season in the job.',
          'Interviewer: How did you become a lifeguard?',
          'Emma: Honestly, by accident. I went to the lake with some friends to swim, and I saw a notice saying they needed lifeguards for the summer. I’d been in a swimming club for years, so I thought, why not? First I had to do a two-week course and pass a difficult test in the water. Three people out of ten failed it.',
          'Interviewer: What does a normal day look like?',
          'Emma: I start at nine and finish at six. Most of the time I sit in a high chair and watch the water, which sounds easy, but you can’t look away even for a moment. People think we spend the day pulling swimmers out of deep water, but in fact we help small children near the beach far more often. Their parents start chatting or looking at their phones and forget to watch them.',
          'Interviewer: What’s the hardest part of the job?',
          'Emma: The weather, surprisingly. When it’s thirty-five degrees and there’s no shade, it’s exhausting. And on rainy days nobody comes, so the hours go really slowly. Rude people? Sometimes someone gets angry when I tell them to stop jumping off the pier, but that doesn’t bother me much.',
          'Interviewer: Is it worth it?',
          'Emma: The pay isn’t bad for a student job, but that’s not the main thing. I’ve become much more confident. Last year I was terrified of speaking to strangers, and now I give instructions to adults all day. I’m going to study physiotherapy in October, and I think this experience will help me with patients.',
          'Interviewer: Would you recommend the job?',
          'Emma: Only if you’re a strong swimmer and you don’t mind responsibility. People’s lives are in your hands, so it isn’t a job for someone who just wants to sunbathe.',
        ].join('\n\n'),
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Emma applied for the job because',
        options: [
          'she needed money for her studies.',
          'her friends were already working at the lake.',
          'she saw a notice and was an experienced swimmer.',
          'her swimming coach told her about it.',
        ],
        answer: 'C',
        evidence: 'I saw a notice saying they needed lifeguards for the summer. I’d been in a swimming club for years, so I thought, why not?',
        explanation: {
          pl: 'Emma zobaczyła ogłoszenie i uznała, że po latach w klubie pływackim się nada. Przyjaciele (B) byli z nią tylko na kąpieli, nie pracowali jako ratownicy.',
          ru: 'Эмма увидела объявление и решила, что после многих лет в плавательном клубе подойдёт. Друзья (B) просто купались с ней, а не работали спасателями.',
        },
      },
      {
        id: '2',
        prompt: 'According to Emma, lifeguards at the lake most often',
        options: [
          'rescue swimmers in deep water.',
          'help young children close to the beach.',
          'ask parents to put their phones away.',
          'teach children how to swim.',
        ],
        answer: 'B',
        evidence: 'but in fact we help small children near the beach far more often',
        explanation: {
          pl: 'Emma mówi, że wbrew opiniom najczęściej pomagają małym dzieciom przy brzegu. Ratowanie pływaków na głębokiej wodzie (A) to tylko to, co myślą ludzie.',
          ru: 'Эмма говорит, что вопреки мнению людей чаще всего они помогают маленьким детям у берега. Спасение пловцов на глубине (A) — лишь то, что думают люди.',
        },
      },
      {
        id: '3',
        prompt: 'What does Emma find most difficult about the job?',
        options: [
          'Dealing with rude people.',
          'Working in very hot or rainy weather.',
          'Sitting in a high chair all day.',
          'Starting work early in the morning.',
        ],
        answer: 'B',
        evidence: 'The weather, surprisingly. When it’s thirty-five degrees and there’s no shade, it’s exhausting. And on rainy days nobody comes, so the hours go really slowly.',
        explanation: {
          pl: 'Najtrudniejsza jest pogoda: upał męczy, a w deszczowe dni czas się dłuży. Niegrzeczni ludzie (A) pojawiają się w odpowiedzi, ale Emma mówi, że niezbyt jej to przeszkadza.',
          ru: 'Труднее всего погода: жара изматывает, а в дождь время тянется. Грубые люди (A) упоминаются, но Эмма говорит, что её это не очень беспокоит.',
        },
      },
      {
        id: '4',
        prompt: 'What has the job given Emma most of all?',
        options: [
          'Good money.',
          'More self-confidence.',
          'A place at university.',
          'Experience with patients.',
        ],
        answer: 'B',
        evidence: 'The pay isn’t bad for a student job, but that’s not the main thing. I’ve become much more confident.',
        explanation: {
          pl: 'Emma podkreśla, że najważniejsza nie jest pensja, tylko większa pewność siebie. Studia (C) i pacjentów (D) wspomina tylko jako plany na przyszłość.',
          ru: 'Эмма подчёркивает, что главное не зарплата, а уверенность в себе. Учёбу (C) и пациентов (D) она упоминает только как планы на будущее.',
        },
      },
      {
        id: '5',
        prompt: 'Emma would recommend the job to people who',
        options: [
          'want a relaxing summer in the sun.',
          'are planning to study physiotherapy.',
          'are good swimmers and can take responsibility.',
          'are not afraid of rude customers.',
        ],
        answer: 'C',
        evidence: 'Only if you’re a strong swimmer and you don’t mind responsibility.',
        explanation: {
          pl: 'Emma poleca tę pracę tylko dobrym pływakom, którzy nie boją się odpowiedzialności. Odpowiedź A jest odwrotna: to nie jest praca dla kogoś, kto chce się opalać.',
          ru: 'Эмма советует эту работу только хорошим пловцам, которые не боятся ответственности. A — наоборот: это не работа для тех, кто хочет загорать.',
        },
      },
    ],
  },
  {
    id: 'praca-czyt-2',
    level: 'P',
    format: 'matching',
    title: 'Moja pierwsza praca',
    instructionPl:
      'Przeczytaj wypowiedzi czterech osób (1–4) na temat ich pierwszej pracy oraz zdania (A–E). Do każdej wypowiedzi dobierz właściwe zdanie. Wpisz odpowiednią literę obok numeru wypowiedzi. Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.',
    requirements: ['III.4'],
    texts: [
      {
        title: 'My first job',
        body: [
          '1 – Ben: When I was sixteen, my uncle offered me a summer job in the kitchen of his restaurant. I spent most of my time washing dishes, and the kitchen was so hot and noisy that I wanted to quit after the first day. But the cooks were patient with me, and when it was quiet, they showed me how to make simple dishes like soups and pasta sauces. I only worked there for one summer. Now I’m at university and share a flat with four people, and I’m the one who cooks for everybody.',
          '2 – Lena: I found an advert online for a job delivering leaflets for a pizza restaurant. The manager promised me five pounds for every hundred leaflets, which sounded great. After two weeks of walking around town in the rain, I got less than half of the money. He said the rest would come later, but it never did. I kept going until the end of the summer because I had nothing better to do, but I would never work for him again.',
          '3 – Kuba: My first job was selling tickets and popcorn at a cinema. The work itself was easy and the pay was fair, but my supervisor seemed to dislike me from the start. She criticised everything I did, even in front of customers. After two months I couldn’t take it any more, so I handed in my notice. I’ve had much better bosses since then.',
          '4 – Mia: I started working at a small bookshop on Saturdays when I was seventeen, just because I loved books. I walked in one day and asked if they needed any help, and luckily they did. Seven years later, I’m still there, but now I work full-time and I manage the shop. The owner says I know more about our customers than she does.',
        ].join('\n\n'),
      },
    ],
    options: [
      { id: 'A', text: 'This person was offered a better job by another company.' },
      { id: 'B', text: 'This person left the job because of the way someone treated them.' },
      { id: 'C', text: 'This person learnt something that they now do for the people they live with.' },
      { id: 'D', text: 'This person still works for the same employer.' },
      { id: 'E', text: 'This person was promised more money than they actually got.' },
    ],
    items: [
      {
        id: '1',
        prompt: 'Wypowiedź 1 (Ben)',
        answer: 'C',
        evidence: 'they showed me how to make simple dishes like soups and pasta sauces. I only worked there for one summer. Now I’m at university and share a flat with four people, and I’m the one who cooks for everybody.',
        explanation: {
          pl: 'Kucharze nauczyli Bena prostych dań, a teraz gotuje dla współlokatorów. Zdanie D nie pasuje: Ben pracował w restauracji wujka tylko jedno lato.',
          ru: 'Повара научили Бена простым блюдам, и теперь он готовит для соседей по квартире. D не подходит: Бен работал в ресторане дяди только одно лето.',
        },
      },
      {
        id: '2',
        prompt: 'Wypowiedź 2 (Lena)',
        answer: 'E',
        evidence: 'After two weeks of walking around town in the rain, I got less than half of the money.',
        explanation: {
          pl: 'Kierownik obiecał Lenie pięć funtów za sto ulotek, a zapłacił mniej niż połowę. Zdanie B nie pasuje: Lena była zła na kierownika, ale pracowała do końca wakacji.',
          ru: 'Менеджер обещал Лене пять фунтов за сто листовок, а заплатил меньше половины. B не подходит: Лена злилась на менеджера, но проработала до конца лета.',
        },
      },
      {
        id: '3',
        prompt: 'Wypowiedź 3 (Kuba)',
        answer: 'B',
        evidence: 'She criticised everything I did, even in front of customers. After two months I couldn’t take it any more, so I handed in my notice.',
        explanation: {
          pl: 'Kuba złożył wypowiedzenie, bo przełożona ciągle go krytykowała. Zdanie A kusi słowami „much better bosses”, ale Kuba nie mówi, że inna firma zaproponowała mu pracę.',
          ru: 'Куба уволился, потому что начальница постоянно его критиковала. A соблазняет словами «much better bosses», но Куба не говорит, что ему предложила работу другая фирма.',
        },
      },
      {
        id: '4',
        prompt: 'Wypowiedź 4 (Mia)',
        answer: 'D',
        evidence: 'Seven years later, I’m still there, but now I work full-time and I manage the shop.',
        explanation: {
          pl: 'Mia po siedmiu latach nadal pracuje w tej samej księgarni, teraz na pełny etat i jako kierowniczka. Awans w tym samym miejscu to nie oferta innej firmy (A).',
          ru: 'Миа через семь лет всё ещё работает в том же книжном, теперь на полную ставку и управляющей. Повышение на том же месте — не предложение другой фирмы (A).',
        },
      },
    ],
  },
  {
    id: 'praca-czyt-3',
    level: 'R',
    format: 'multiple-choice',
    title: 'Praca na nowych zasadach',
    instructionPl:
      'Przeczytaj dwa teksty związane z nowymi sposobami pracy. W zadaniach 1–4, dotyczących tekstu 1, z podanych odpowiedzi wybierz właściwą, zgodną z treścią tekstu. Zakreśl jedną z liter: A, B, C albo D. Uzupełnij luki w zdaniach 5–8, dotyczących tekstu 2, zgodnie z treścią tekstu, tak aby jak najbardziej precyzyjnie oddać jego sens. Luki należy uzupełnić w języku angielskim. W każdą lukę możesz wpisać maksymalnie cztery wyrazy.',
    requirements: ['III.2', 'III.4', 'III.7', 'III.9'],
    texts: [
      {
        title: 'Six months of working from anywhere, by Hannah Cole',
        body: [
          'When my boss agreed to let me work remotely, I pictured myself designing logos on a sunny beach with a coconut in one hand. Six months and four countries later, I can report that the reality is slightly less glamorous. For a start, sand and laptops do not mix. Neither, it turns out, do beaches and Wi-Fi.',
          'Don’t get me wrong: I wouldn’t swap this life for my old office desk for anything. I’ve hiked in the mountains before breakfast, learnt to order coffee in Portuguese and stopped wasting ninety minutes a day on a crowded bus. But nobody warned me how hard it would be to switch off. When your bedroom is also your office, work has a habit of creeping into every corner of the day. More than once I’ve caught myself answering e-mails at eleven at night, still in the pyjamas I had woken up in.',
          'Then there’s the time difference. Most of my clients are in London, so when I was in Bali, our afternoon meetings took place in the middle of my night. I survived on coffee and stubbornness for three weeks before admitting defeat and moving somewhere closer to home.',
          'The loneliness took me by surprise, too. In the office I used to complain about colleagues chatting by the coffee machine; now I’d give a lot for a bit of gossip about who forgot to wash their mug. Co-working spaces help, but chatting to strangers isn’t the same as having a team.',
          'So, would I recommend it? Yes, but with a few rules. Set fixed working hours and stick to them. Choose places in a similar time zone. And never, ever trust a hotel that promises ‘fast internet’.',
        ].join('\n\n'),
      },
      {
        title: 'Could the weekend get longer?',
        body: [
          'Imagine finishing work on Thursday afternoon and not going back until Monday morning, without losing a penny of your salary. For the 400 employees of twenty companies in Westbridge, that was reality for six months last year, when they took part in a trial of the four-day working week. The rules were simple: staff worked 80 per cent of their usual hours for 100 per cent of their pay, on condition that they kept up the same level of productivity.',
          'Many managers were sceptical at first. ‘I was convinced that we would fall behind and lose customers,’ admits Daniel Shaw, who runs a small marketing agency. ‘In fact, the opposite happened.’ His team cut unnecessary meetings, stopped checking e-mails every five minutes and, as he puts it, ‘learnt to do in four days what used to take us five’. Sales at his firm even went up slightly during the trial.',
          'The employees’ reactions were more positive still. In a survey at the end of the scheme, most said they felt less stressed and slept better, and the number of sick days fell by almost a third. Several parents added that the extra day allowed them to spend more time with their children without paying for childcare.',
          'Not everyone was won over, though. A local restaurant pulled out after two months because it could not find enough staff to cover the extra shifts, and some workers complained that squeezing five days of work into four left them exhausted by Thursday. Even so, of the twenty companies that took part, sixteen have decided to keep the shorter week, and supporters believe it is only a matter of time before others follow suit.',
        ].join('\n\n'),
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Tekst 1: The writer mentions the beach and the coconut in the first paragraph to show that',
        options: [
          'she had always dreamed of living by the sea.',
          'her idea of remote work turned out to be unrealistic.',
          'her boss did not believe she could work outside the office.',
          'she finds it easier to concentrate outdoors.',
        ],
        answer: 'B',
        evidence: 'I can report that the reality is slightly less glamorous',
        explanation: {
          pl: 'Plaża z kokosem to jej wyobrażenie o pracy zdalnej, a rzeczywistość okazała się „mniej efektowna” (piasek szkodzi laptopom, na plaży nie ma Wi-Fi). Odpowiedź C nie pasuje: szef sam zgodził się na pracę zdalną.',
          ru: 'Пляж с кокосом — её представление об удалённой работе, а реальность оказалась «менее гламурной» (песок вредит ноутбукам, на пляже нет Wi-Fi). C не подходит: начальник сам согласился на удалёнку.',
        },
      },
      {
        id: '2',
        prompt: 'Tekst 1: What problem of working from home does the writer describe in the second paragraph?',
        options: [
          'It is hard for her to keep work and free time apart.',
          'She cannot concentrate until late in the evening.',
          'She misses the time she used to spend on the bus.',
          'Her clients expect her to answer e-mails at night.',
        ],
        answer: 'A',
        evidence: 'work has a habit of creeping into every corner of the day',
        explanation: {
          pl: 'Trudno jej „wyłączyć się” z pracy: gdy sypialnia jest biurem, praca wkrada się w każdą porę dnia. Odpowiedź D kusi e-mailami o jedenastej w nocy, ale nikt tego od niej nie wymaga – sama „łapie się” na tym. C to odwrotność tekstu: cieszy się, że nie traci czasu w autobusie.',
          ru: 'Ей трудно «выключиться» из работы: когда спальня — это офис, работа проникает в любое время дня. D соблазняет письмами в одиннадцать вечера, но никто этого не требует — она сама «ловит себя» на этом. C противоположно тексту: она рада, что не тратит время в автобусе.',
        },
      },
      {
        id: '3',
        prompt: 'Tekst 1: Why did the writer leave Bali?',
        options: [
          'Her clients asked her to return to London.',
          'She could no longer cope with working at night.',
          'The internet connection in her hotel was too slow.',
          'She had spent more money than she had planned.',
        ],
        answer: 'B',
        evidence: 'when I was in Bali, our afternoon meetings took place in the middle of my night. I survived on coffee and stubbornness for three weeks before admitting defeat and moving somewhere closer to home.',
        explanation: {
          pl: 'Przez różnicę czasu spotkania z klientami odbywały się w środku jej nocy; po trzech tygodniach „przyznała się do porażki” i przeniosła się bliżej domu. Odpowiedź C kusi uwagą o hotelach z „szybkim internetem” z ostatniego akapitu, ale nie jest to powód wyjazdu z Bali.',
          ru: 'Из-за разницы во времени встречи с клиентами приходились на середину её ночи; через три недели она «признала поражение» и переехала ближе к дому. C соблазняет замечанием об отелях с «быстрым интернетом» из последнего абзаца, но это не причина отъезда с Бали.',
        },
      },
      {
        id: '4',
        prompt: 'Tekst 1: Which of the following best describes the writer’s attitude to remote work?',
        options: [
          'enthusiastic but aware of its drawbacks',
          'disappointed and eager to return to the office',
          'indifferent to its advantages',
          'critical of employers who allow it',
        ],
        answer: 'A',
        evidence: 'So, would I recommend it? Yes, but with a few rules.',
        explanation: {
          pl: 'Autorka nie zamieniłaby tego życia na biuro i poleca pracę zdalną, ale uczciwie opisuje jej wady i podaje zasady. Odpowiedź B nie pasuje: tęskni za plotkami przy ekspresie, ale wcale nie chce wracać do biura.',
          ru: 'Автор не променяла бы эту жизнь на офис и рекомендует удалёнку, но честно описывает её минусы и даёт правила. B не подходит: она скучает по сплетням у кофемашины, но возвращаться в офис совсем не хочет.',
        },
      },
      {
        id: '5',
        prompt: 'Tekst 2: During the trial, employees received their full pay as long as they ___.',
        answer: ['kept up productivity', 'kept up their productivity', 'kept their productivity up', 'kept their productivity', 'kept the same productivity', 'maintained productivity', 'maintained their productivity', 'maintained the same productivity', 'had the same productivity', 'were equally productive', 'were as productive', 'stayed as productive', 'remained as productive', 'stayed equally productive', 'remained equally productive', 'worked as productively', 'worked equally productively', 'did the same work', 'did as much work', 'were just as productive', 'stayed just as productive', 'remained just as productive', 'maintained productivity levels', 'maintained their productivity level', 'kept productivity up', 'kept their productivity level', 'kept the productivity level', 'kept up productivity levels', 'kept productivity the same', 'maintained the productivity level', 'kept up their output', 'maintained their output'],
        answerLanguage: 'en',
        maxWords: 4,
        evidence: 'on condition that they kept up the same level of productivity',
        explanation: {
          pl: 'Pracownicy dostawali 100% pensji za 80% godzin pod warunkiem, że utrzymają tę samą wydajność („on condition that” = „as long as”). Krótszy czas pracy to nie warunek, tylko zasada próby.',
          ru: 'Сотрудники получали 100% зарплаты за 80% часов при условии, что сохранят прежнюю производительность («on condition that» = «as long as»). Сокращённое время — не условие, а правило эксперимента.',
        },
      },
      {
        id: '6',
        prompt: 'Tekst 2: Before the trial, Daniel Shaw was afraid that his agency would fall behind and ___.',
        answer: ['lose customers', 'lose clients', 'lose its customers', 'lose its clients', 'lose some customers', 'lose some clients', 'lose business', 'lose their customers', 'lose their clients', 'lose its business', 'lose their business', 'have fewer customers', 'have fewer clients'],
        answerLanguage: 'en',
        maxWords: 4,
        evidence: 'I was convinced that we would fall behind and lose customers',
        explanation: {
          pl: 'Shaw był przekonany, że firma nie nadąży z pracą („fall behind”) i straci klientów („lose customers”); stało się odwrotnie, sprzedaż nawet lekko wzrosła.',
          ru: 'Шоу был уверен, что фирма не будет успевать («fall behind») и потеряет клиентов («lose customers»); вышло наоборот, продажи даже немного выросли.',
        },
      },
      {
        id: '7',
        prompt: 'Tekst 2: The restaurant left the scheme because it did not have ___.',
        answer: ['enough staff', 'enough workers', 'enough employees', 'enough people', 'sufficient staff', 'sufficient workers', 'sufficient employees', 'enough staff for shifts', 'staff for extra shifts', 'workers for extra shifts', 'enough staff members', 'enough personnel', 'enough workers for shifts', 'enough employees for shifts', 'enough people for shifts', 'employees for extra shifts', 'people for extra shifts', 'staff to cover shifts', 'workers to cover shifts', 'employees to cover shifts', 'people to cover shifts'],
        answerLanguage: 'en',
        maxWords: 4,
        evidence: 'it could not find enough staff to cover the extra shifts',
        explanation: {
          pl: 'Restauracja wycofała się po dwóch miesiącach, bo nie mogła znaleźć dość pracowników na dodatkowe zmiany. Zmęczenie w czwartek dotyczy innych pracowników, nie restauracji.',
          ru: 'Ресторан вышел из эксперимента через два месяца, потому что не смог найти достаточно сотрудников на дополнительные смены. Усталость к четвергу касается других работников, а не ресторана.',
        },
      },
      {
        id: '8',
        prompt: 'Tekst 2: Supporters of the shorter week expect other companies to ___ before long.',
        answer: ['do the same', 'follow suit', 'follow their example', 'follow the example', 'follow', 'copy them', 'copy the idea', 'introduce it', 'introduce it too', 'adopt it', 'adopt it too', 'introduce a shorter week', 'adopt a shorter week', 'introduce the shorter week', 'adopt the shorter week', 'do likewise', 'follow their lead', 'adopt the idea', 'introduce the idea', 'do the same thing', 'do so', 'do so too', 'do the same too', 'follow this example', 'follow that example', 'follow the lead', 'implement it', 'implement it too', 'implement a shorter week', 'implement the shorter week', 'adopt the scheme', 'introduce the scheme', 'adopt this idea', 'introduce this idea'],
        answerLanguage: 'en',
        maxWords: 4,
        evidence: 'it is only a matter of time before others follow suit',
        explanation: {
          pl: '„Follow suit” to idiom: zrobić to samo co inni. „Only a matter of time” znaczy, że według zwolenników stanie się to wkrótce („before long”).',
          ru: '«Follow suit» — идиома: поступить так же, как другие. «Only a matter of time» значит, что, по мнению сторонников, это скоро произойдёт («before long»).',
        },
      },
    ],
  },
];
