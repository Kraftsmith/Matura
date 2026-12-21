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
];
