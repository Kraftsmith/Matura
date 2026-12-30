import type { ListeningSet } from '../../types/index.ts';

/** Listening sets for „praca” (Spec - Egzamin i luki §9, stage 5.7). Texts written for this course, not taken from CKE papers. */
export const sets: ListeningSet[] = [
  {
    id: 'praca-sl-1',
    level: 'P',
    format: 'open-gaps',
    title: 'Praca w hotelu nad morzem',
    instructionPl:
      'Usłyszysz dwukrotnie wystąpienie. Uzupełnij luki 1–4 w notatce zgodnie z treścią nagrania. Luki należy uzupełnić w języku angielskim.',
    requirements: ['II.5'],
    readingSeconds: 30,
    recordings: [
      {
        id: 'praca-sl-1-r1',
        label: 'Wystąpienie',
        lines: [
          {
            speaker: 'Manager',
            voice: 'gb-f-3',
            text: 'Hello, everyone, and thank you for coming to this talk. My name is Claire Benson, and I’m the manager of the Bay View Hotel in Seacliff. Every summer we employ about thirty young people, and many of them are students like you. You need to be at least seventeen to work with us, because of the late shifts. Last year we took a few sixteen-year-olds, but that caused problems with the timetable, so we’ve changed the rule.',
          },
          {
            speaker: 'Manager',
            voice: 'gb-f-3',
            text: 'This year we don’t need anyone in the kitchen – all our cooks are professionals. What we’re really looking for is people to work in the restaurant, serving breakfast and dinner. We also have two or three jobs at the swimming pool, but you need a lifeguard certificate for those. The pay is eleven pounds an hour, and you’ll work five days a week. If you live more than an hour away, we’ll give you a free room in our staff house next to the beach. Meals during your shifts are free for everyone.',
          },
          {
            speaker: 'Manager',
            voice: 'gb-f-3',
            text: 'Now, how do you apply? Please don’t write a long cover letter. Send us your CV and a short video, no longer than a minute, in which you tell us why you’d like to work in a hotel. The address is on the leaflet I’ll give you at the end. And don’t wait too long – we close applications on the thirtieth of April.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Minimum age: ___',
        answer: ['seventeen', '17', '17 years', 'seventeen years', '17 years old', 'seventeen years old', '17 years of age', 'seventeen years of age'],
        answerLanguage: 'en',
        maxWords: 4,
        strict: true,
        evidence: 'You need to be at least seventeen to work with us, because of the late shifts.',
        explanation: {
          pl: 'Szesnastolatków przyjęto w zeszłym roku, ale zasada się zmieniła: teraz trzeba mieć co najmniej 17 lat.',
          ru: 'Шестнадцатилетних брали в прошлом году, но правило изменилось: теперь нужно не меньше 17 лет.',
        },
      },
      {
        id: '2',
        prompt: 'Most staff needed to work in the ___',
        answer: ['restaurant', 'hotel restaurant'],
        answerLanguage: 'en',
        maxWords: 2,
        evidence: 'What we’re really looking for is people to work in the restaurant, serving breakfast and dinner.',
        explanation: {
          pl: 'W kuchni nikogo nie potrzebują, a przy basenie są tylko dwa albo trzy miejsca pracy. Najwięcej osób szukają do restauracji.',
          ru: 'На кухню никого не берут, у бассейна всего два-три места. Больше всего людей нужно в ресторан.',
        },
      },
      {
        id: '3',
        prompt: 'Pay: £___ an hour',
        answer: ['11', 'eleven', '11.00', '£11', '£11.00', '11 pounds', 'eleven pounds'],
        answerLanguage: 'en',
        maxWords: 2,
        strict: true,
        evidence: 'The pay is eleven pounds an hour, and you’ll work five days a week.',
        explanation: {
          pl: 'Stawka to jedenaście funtów za godzinę. Pięć to liczba dni pracy w tygodniu.',
          ru: 'Ставка — одиннадцать фунтов в час. Пять — это число рабочих дней в неделю.',
        },
      },
      {
        id: '4',
        prompt: 'To apply, send your CV and a ___ (max. one minute)',
        answer: ['video', 'short video', 'video clip', 'short video clip', 'film', 'short film', 'clip', 'video recording', 'short video recording', 'one-minute video', 'short clip', 'brief video', 'brief film', 'brief clip', 'one-minute film', 'one-minute clip', '60-second video', 'sixty-second video'],
        answerLanguage: 'en',
        maxWords: 3,
        evidence: 'Send us your CV and a short video, no longer than a minute',
        explanation: {
          pl: 'Zamiast listu motywacyjnego („cover letter”) trzeba wysłać krótkie wideo.',
          ru: 'Вместо сопроводительного письма («cover letter») нужно прислать короткое видео.',
        },
      },
    ],
  },
  {
    id: 'praca-sl-2',
    level: 'R',
    format: 'multiple-choice',
    title: 'Zmiany w karierze',
    instructionPl:
      'Usłyszysz dwukrotnie cztery teksty. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania. W zadaniach 1–2 zaznacz jedną z liter: A, B albo C. W zadaniach 3–6 zaznacz jedną z liter: A, B, C albo D.',
    requirements: ['II.3', 'II.5', 'II.8', 'II.9'],
    readingSeconds: 90,
    recordings: [
      {
        id: 'praca-sl-2-r1',
        label: 'Tekst 1',
        lines: [
          {
            speaker: 'Rob',
            voice: 'gb-m-2',
            text: 'Hello, this is a message for Ania Kowalska. It’s Rob Daniels from Hartley Logistics. Thanks again for coming in on Tuesday. I’m afraid I can’t give you a final answer just yet, because the manager who has to sign everything off is away until Monday. But between you and me, the team were very impressed. In the meantime, could you email me copies of your certificates? We forgot to take them at the interview. I’ll be in touch early next week. Bye for now.',
          },
        ],
      },
      {
        id: 'praca-sl-2-r2',
        label: 'Tekst 2',
        lines: [
          { speaker: 'Helen', voice: 'gb-f-1', text: 'Have you seen the email? From March the company is trying out a four-day week.' },
          { speaker: 'Simon', voice: 'gb-m-1', text: 'I saw it. Same pay, Fridays off, for six months. Sounds too good to be true.' },
          { speaker: 'Helen', voice: 'gb-f-1', text: 'I think it’ll do wonders for morale. People will come in on Monday actually rested.' },
          { speaker: 'Simon', voice: 'gb-m-1', text: 'Maybe. But did you read the second paragraph? We’ll be doing nine-hour days instead of seven and a half. Personally, I reckon by Thursday afternoon everyone will be falling asleep at their desks.' },
          { speaker: 'Helen', voice: 'gb-f-1', text: 'Oh, come on, Simon. It’s worth a try, surely.' },
        ],
      },
      {
        id: 'praca-sl-2-r3',
        label: 'Tekst 3',
        lines: [
          { speaker: 'Interviewer', voice: 'us-m-1', text: 'Clara, three years ago you were an accountant in a big firm. Now you make furniture. What happened?' },
          {
            speaker: 'Clara',
            voice: 'gb-f-2',
            text: 'People assume I must have been miserable, but I wasn’t. I was good at the job and the money was great. I just felt I was watching my life go by from behind a screen. Handing in my notice was absolutely terrifying, but there was a little voice in my head saying: if not now, when?',
          },
          { speaker: 'Interviewer', voice: 'us-m-1', text: 'And how did the first year go?' },
          {
            speaker: 'Clara',
            voice: 'gb-f-2',
            text: 'Let’s just say I ate a lot of pasta. I sold six tables in twelve months, and my parents kept asking when I’d get a proper job again. Did I ever think about going back to the office? Not once. Now I’ve got orders for the next eight months.',
          },
        ],
      },
      {
        id: 'praca-sl-2-r4',
        label: 'Tekst 4',
        lines: [
          {
            speaker: 'Career coach',
            voice: 'gb-f-3',
            text: 'A workation – working remotely from a place where you’d normally go on holiday – sounds like a dream, doesn’t it? Your laptop, a beach, a coffee. But before you book that flight, think about three things. First, check your contract. Many employers allow remote work, but only within the country, often for tax reasons. Second, time zones. A meeting at ten in London is a meeting at five in the afternoon in Bali. And third, the one people always underestimate: loneliness. On my first workation, I spent the first week answering emails at three in the morning and the second week wondering why I felt so low, with nobody to talk to. Would I do it again? Absolutely. But I’d go for a month, not two weeks, and I’d choose a place with a co-working space full of people in the same situation.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        recordingId: 'praca-sl-2-r1',
        prompt: 'What can be inferred from Rob’s message?',
        options: ['Ania is likely to be offered the job.', 'Ania made a poor impression on the manager.', 'The company has already chosen another candidate.'],
        answer: 'A',
        evidence: 'But between you and me, the team were very impressed.',
        explanation: {
          pl: 'Rob nie składa oferty wprost, ale daje do zrozumienia, że zespół był pod wrażeniem, więc Ania ma duże szanse (II.9). Rob przekazuje dobrą opinię zespołu, a o złym wrażeniu nikt nie mówi, więc B nie pasuje. Nieobecność kierownika wyjaśnia tylko, dlaczego nie ma jeszcze decyzji.',
          ru: 'Роб прямо не предлагает работу, но даёт понять, что команда впечатлена, значит, шансы у Ани большие. Роб передаёт хороший отзыв команды, о плохом впечатлении речи нет, поэтому B не подходит. Отсутствие менеджера объясняет только, почему решения ещё нет.',
        },
      },
      {
        id: '2',
        recordingId: 'praca-sl-2-r2',
        prompt: 'Which of the following is stated in the dialogue as a fact, not an opinion?',
        options: ['The trial will improve how staff feel about their work.', 'During the trial employees will work longer days.', 'Employees will be too tired at the end of the week.'],
        answer: 'B',
        evidence: 'We’ll be doing nine-hour days instead of seven and a half.',
        explanation: {
          pl: 'Dłuższy dzień pracy to informacja z maila firmy, czyli fakt (II.8). A i C to opinie: „I think…”, „Personally, I reckon…”.',
          ru: 'Более длинный рабочий день — информация из письма компании, то есть факт. A и C — мнения: «I think…», «Personally, I reckon…».',
        },
      },
      {
        id: '3',
        recordingId: 'praca-sl-2-r3',
        prompt: 'How did Clara feel when she left her job as an accountant?',
        options: ['Relieved to escape a job she hated.', 'Frightened but determined to make a change.', 'Guilty about letting her colleagues down.', 'Confident that she would soon earn more.'],
        answer: 'B',
        evidence: 'Handing in my notice was absolutely terrifying, but there was a little voice in my head saying: if not now, when?',
        explanation: {
          pl: 'Odejście było „terrifying”, ale Clara była zdecydowana: „if not now, when?” (II.3). A nie pasuje: nie była w tej pracy nieszczęśliwa i była w niej dobra.',
          ru: 'Уходить было страшно, но Клара была настроена решительно. A не подходит: она не была несчастна на той работе.',
        },
      },
      {
        id: '4',
        recordingId: 'praca-sl-2-r3',
        prompt: 'What does Clara suggest about her first year as a furniture maker?',
        options: ['She had very little money.', 'Her parents supported her financially.', 'She quickly received a lot of orders.', 'She considered returning to accounting.'],
        answer: 'A',
        evidence: 'Let’s just say I ate a lot of pasta. I sold six tables in twelve months',
        explanation: {
          pl: 'Dużo makaronu i sześć stołów w rok oznaczają, że brakowało jej pieniędzy (II.9, informacja wyrażona pośrednio). D nie pasuje: „Not once”. Dużo zamówień ma dopiero teraz.',
          ru: 'Много макарон и шесть столов за год значат, что денег было мало. D не подходит: «Not once». Много заказов у неё только сейчас.',
        },
      },
      {
        id: '5',
        recordingId: 'praca-sl-2-r4',
        prompt: 'The speaker talks about her first workation in order to',
        options: ['show that workations suit only experienced workers.', 'illustrate some of the problems she has described.', 'recommend a particular place for remote work.', 'explain why she would never go on a workation again.'],
        answer: 'B',
        evidence: 'On my first workation, I spent the first week answering emails at three in the morning and the second week wondering why I felt so low',
        explanation: {
          pl: 'Własne doświadczenie ilustruje dwa wymienione problemy: strefy czasowe i samotność (II.3, intencja nadawcy). D nie pasuje: „Would I do it again? Absolutely”.',
          ru: 'Её опыт иллюстрирует две названные проблемы: часовые пояса и одиночество. D не подходит: «Would I do it again? Absolutely».',
        },
      },
      {
        id: '6',
        recordingId: 'praca-sl-2-r4',
        prompt: 'According to the speaker, which aspect of a workation do people often underestimate?',
        options: ['Tax rules.', 'Differences in time.', 'Feeling isolated.', 'The cost of the trip.'],
        answer: 'C',
        evidence: 'And third, the one people always underestimate: loneliness.',
        explanation: {
          pl: 'Ludzie nie doceniają samotności („loneliness”). Podatki i strefy czasowe też padają, ale bez tego zastrzeżenia.',
          ru: 'Люди недооценивают одиночество. Налоги и часовые пояса тоже упомянуты, но без этой оговорки.',
        },
      },
    ],
  },
];
