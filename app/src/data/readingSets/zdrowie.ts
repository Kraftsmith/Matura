import type { ReadingSet } from '../../types/index.ts';

/** Reading sets for „zdrowie” (Spec - Egzamin i luki §8, stage 4.7). Texts written for this course, not taken from CKE papers. */
export const sets: ReadingSet[] = [
  {
    id: 'zd-czyt-1',
    level: 'P',
    format: 'gapped-text',
    title: 'Dlaczego nastolatki są zmęczone',
    instructionPl:
      'Przeczytaj tekst, z którego usunięto cztery zdania. Wpisz w każdą lukę (1–4) literę, którą oznaczono brakujące zdanie (A–E), tak aby otrzymać logiczny i spójny tekst. Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej luki.',
    requirements: ['III.5'],
    texts: [
      {
        title: 'Why are teenagers always tired?',
        body: [
          'Many parents complain that their teenage children stay up late and are almost impossible to wake in the morning. They often think it is just laziness. [[1]] Scientists say that in the teenage years the body starts producing melatonin, the hormone that makes us sleepy, about two hours later than in childhood. This means that a fifteen-year-old who goes to bed at ten o’clock may simply lie awake until midnight.',
          'The problem is that school does not start later to match this. Most teenagers need between eight and ten hours of sleep a night, but surveys show that many of them get fewer than seven. [[2]] They find it harder to concentrate in lessons, they forget things more easily and they are more often in a bad mood. Some even fall asleep on the bus or in class.',
          'Phones make the situation worse. Many young people take their phones to bed and chat or watch videos long after the lights are off. [[3]] As a result, the body produces even less melatonin, and falling asleep becomes more and more difficult.',
          'So what can teenagers do? Doctors recommend going to bed and getting up at the same time every day, even at weekends. [[4]] It is also a good idea to spend some time outside in the morning, because daylight helps the body clock to work properly. Finally, a walk or some exercise during the day can make it easier to fall asleep at night. Small changes like these really can make a difference.',
        ].join('\n\n'),
      },
    ],
    options: [
      { id: 'A', text: 'A lack of sleep has a clear effect on the way they feel and work.' },
      { id: 'B', text: 'Phones and laptops should be switched off at least an hour before bedtime.' },
      { id: 'C', text: 'That is why many schools have recently decided to start lessons an hour later.' },
      { id: 'D', text: 'However, the real reason is usually biological.' },
      { id: 'E', text: 'The bright light of the screen tells the brain that it is still daytime.' },
    ],
    items: [
      {
        id: '1',
        prompt: 'Luka 1',
        answer: 'D',
        evidence: 'They often think it is just laziness.',
        explanation: {
          pl: 'Rodzice myślą, że to lenistwo, a zdanie D z „However” prostuje tę opinię: przyczyna jest biologiczna. Kolejne zdanie o melatoninie wyjaśnia, na czym ona polega.',
          ru: 'Родители думают, что это лень, а предложение D с «However» опровергает это мнение: причина биологическая. Следующее предложение о мелатонине объясняет, в чём она.',
        },
      },
      {
        id: '2',
        prompt: 'Luka 2',
        answer: 'A',
        evidence: 'They find it harder to concentrate in lessons, they forget things more easily',
        explanation: {
          pl: 'Po luce wymienione są skutki niewyspania (kłopoty z koncentracją, zapominanie, zły humor), a zdanie A je zapowiada. Zdanie C nie pasuje: akapit zaczyna się od tego, że szkoła wcale nie zaczyna lekcji później.',
          ru: 'После пропуска перечислены последствия недосыпа (трудности с концентрацией, забывчивость, плохое настроение), и предложение A их вводит. C не подходит: абзац начинается с того, что школа как раз не начинает уроки позже.',
        },
      },
      {
        id: '3',
        prompt: 'Luka 3',
        answer: 'E',
        evidence: 'As a result, the body produces even less melatonin',
        explanation: {
          pl: '„As a result” wymaga przyczyny tuż przed luką: jasne światło ekranu „mówi” mózgowi, że jest dzień, więc organizm wytwarza mniej melatoniny.',
          ru: '«As a result» требует причины прямо перед пропуском: яркий свет экрана «сообщает» мозгу, что ещё день, поэтому организм вырабатывает меньше мелатонина.',
        },
      },
      {
        id: '4',
        prompt: 'Luka 4',
        answer: 'B',
        evidence: 'It is also a good idea to spend some time outside in the morning',
        explanation: {
          pl: 'Akapit wylicza rady lekarzy, a słowo „also” w zdaniu po luce pokazuje, że wcześniej padła kolejna rada: wyłączyć telefon i laptop przed snem.',
          ru: 'Абзац перечисляет советы врачей, а слово «also» после пропуска показывает, что перед ним был ещё один совет: выключать телефон и ноутбук перед сном.',
        },
      },
    ],
  },
  {
    id: 'zd-czyt-2',
    level: 'P',
    format: 'headings',
    title: 'Stres przed egzaminem',
    instructionPl:
      'Przeczytaj tekst, z którego usunięto nagłówki akapitów. Dobierz właściwy nagłówek (A–F) do każdego akapitu (1–4). Wpisz odpowiednią literę obok numeru akapitu. Uwaga: dwa nagłówki zostały podane dodatkowo i nie pasują do żadnego akapitu.',
    requirements: ['III.1'],
    texts: [
      {
        title: 'Exam stress: what really helps?',
        body: [
          'Feeling nervous before an important exam is completely normal. A little stress can even be useful: it gives us energy and helps us to focus. Problems start when the stress does not go away. Students who worry all the time may get headaches or stomach aches, lose their appetite or lie awake at night. Some feel so anxious that they cannot remember things they know perfectly well.',
          'One of the most common mistakes is to study for hours without a break. Our brains simply cannot concentrate for that long. Experts suggest working for about forty-five minutes and then doing something completely different for ten or fifteen minutes, for example going for a short walk, making a sandwich or listening to music. After a pause like this, you will remember more of what you have read.',
          'What we eat and how we live matter too. Many students drink coffee or energy drinks to stay awake, but too much caffeine makes people even more nervous. Water, fruit and regular meals are a much better choice. Sport is also a great way to reduce stress, because physical activity helps the body to relax. Even twenty minutes of cycling or dancing can improve your mood.',
          'Finally, don’t keep your worries to yourself. Talking to a friend, a parent or a teacher can help you to see the problem from a different point of view. Most schools also have a psychologist whose job is to support students in difficult moments, and asking for help is not a sign of weakness. If stress starts to control your life, make an appointment with a doctor.',
        ].join('\n\n'),
      },
    ],
    options: [
      { id: 'A', text: 'You don’t have to deal with it alone' },
      { id: 'B', text: 'The best breakfast for the morning of the exam' },
      { id: 'C', text: 'When worrying goes too far' },
      { id: 'D', text: 'Short sessions work better than long ones' },
      { id: 'E', text: 'Healthy habits for a calmer mind' },
      { id: 'F', text: 'How teachers can make lessons less stressful' },
    ],
    items: [
      {
        id: '1',
        prompt: 'Akapit 1',
        answer: 'C',
        evidence: 'Problems start when the stress does not go away.',
        explanation: {
          pl: 'Akapit mówi, że trochę stresu jest normalne, a kłopot zaczyna się, gdy stres nie mija: bóle głowy, brak apetytu, bezsenność.',
          ru: 'В абзаце сказано, что немного стресса — это нормально, а проблемы начинаются, когда он не проходит: головные боли, потеря аппетита, бессонница.',
        },
      },
      {
        id: '2',
        prompt: 'Akapit 2',
        answer: 'D',
        evidence: 'Experts suggest working for about forty-five minutes and then doing something completely different for ten or fifteen minutes',
        explanation: {
          pl: 'Główna myśl: zamiast uczyć się godzinami bez przerwy, lepiej pracować krótszymi blokami z przerwami.',
          ru: 'Главная мысль: вместо того чтобы учиться часами без перерыва, лучше заниматься короткими блоками с перерывами.',
        },
      },
      {
        id: '3',
        prompt: 'Akapit 3',
        answer: 'E',
        evidence: 'Water, fruit and regular meals are a much better choice. Sport is also a great way to reduce stress, because physical activity helps the body to relax.',
        explanation: {
          pl: 'Akapit dotyczy jedzenia, picia i sportu, czyli zdrowych nawyków, które zmniejszają stres. Nagłówek B kusi tematem jedzenia, ale tekst nie mówi nic o śniadaniu w dniu egzaminu.',
          ru: 'Абзац о еде, напитках и спорте, то есть о здоровых привычках, которые снижают стресс. B соблазняет темой еды, но о завтраке в день экзамена в тексте ничего нет.',
        },
      },
      {
        id: '4',
        prompt: 'Akapit 4',
        answer: 'A',
        evidence: 'don’t keep your worries to yourself',
        explanation: {
          pl: 'Akapit zachęca, by porozmawiać z przyjacielem, rodzicem, nauczycielem lub psychologiem. Nagłówek F nie pasuje: nauczyciel pojawia się tylko jako osoba, z którą można porozmawiać, a nie jako ktoś, kto zmienia lekcje.',
          ru: 'Абзац призывает поговорить с другом, родителем, учителем или психологом. F не подходит: учитель упомянут лишь как человек, с которым можно поговорить, а не как тот, кто меняет уроки.',
        },
      },
    ],
  },
  {
    id: 'zd-czyt-3',
    level: 'R',
    format: 'gapped-text',
    title: 'Chór na receptę',
    instructionPl:
      'Przeczytaj tekst, z którego usunięto pięć zdań. Wpisz w każdą lukę (1–5) literę, którą oznaczono brakujące zdanie (A–F), tak aby otrzymać spójny i logiczny tekst. Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej luki.',
    requirements: ['III.5'],
    texts: [
      {
        title: 'Prescription: one choir, twice a week',
        body: [
          'When Ruth, a 68-year-old widow, went to her doctor complaining of headaches and sleepless nights, she expected to leave with a prescription for pills. Instead, she left with the phone number of a community choir. [[1]] ‘I thought she was joking,’ Ruth says. ‘I hadn’t sung since school, and even then the music teacher asked me to just move my lips.’',
          'Ruth’s doctor was practising what is known as social prescribing, an approach that has spread across Britain over the last decade and is now being tried in other countries. The idea is simple. Many of the patients who visit their family doctor every week are not, strictly speaking, ill. [[2]] For them, another course of tablets may do little good, whereas a walking group, a gardening club or a cookery class might do a great deal.',
          'In practice, the doctor does not organise these activities personally. [[3]] This person, often called a link worker, spends time finding out what the patient enjoys, what they used to do and what worries them, and then looks for something suitable nearby. ‘We don’t just hand people a leaflet,’ says one link worker. ‘Sometimes I go along with them the first time, because walking through that door alone is the hardest part.’',
          'Does it work? The evidence so far is encouraging, if not conclusive. Some surgeries report that patients who take part visit their doctor less often and feel more in control of their lives. [[4]] Critics point out that many of the studies have been small and short, and that it is hard to say whether people improve because of the activity itself or simply because someone has finally listened to them.',
          'There is also the question of money. Choirs and walking groups are often run by volunteers or small charities, and when local funding is cut, they are among the first things to disappear. [[5]] Ruth’s choir, for example, now has a waiting list and survives only thanks to a small grant that has to be renewed every year. For now, though, she has no plans to stop. ‘My headaches haven’t gone completely,’ she admits. ‘But I sleep better, and on Tuesdays and Thursdays I have somewhere to be.’',
        ].join('\n\n'),
      },
    ],
    options: [
      { id: 'A', text: 'Instead, the patient is referred to a specially trained member of staff.' },
      { id: 'B', text: 'Nevertheless, it is still too early to call social prescribing a cure.' },
      { id: 'C', text: 'It was, her doctor explained, the best medicine she could offer.' },
      { id: 'D', text: 'Ironically, the more patients doctors send to them, the harder it becomes for these groups to cope.' },
      { id: 'E', text: 'Patients are then expected to find and join a suitable group on their own.' },
      { id: 'F', text: 'What they are really suffering from is loneliness, stress or a lack of purpose, which can show up as very real physical symptoms.' },
    ],
    items: [
      {
        id: '1',
        answer: 'C',
        evidence: '‘I thought she was joking,’ Ruth says.',
        explanation: {
          pl: 'Lekarka dała Ruth numer do chóru i wyjaśniła, że to najlepsze lekarstwo, jakie może zaproponować (zdanie C). Dopiero po takim zdaniu ma sens reakcja Ruth: „I thought she was joking”.',
          ru: 'Врач дала Рут номер хора и объяснила, что это лучшее лекарство, какое она может предложить (предложение C). Только после этого понятна реакция Рут: «I thought she was joking».',
        },
      },
      {
        id: '2',
        answer: 'F',
        evidence: 'For them, another course of tablets may do little good',
        explanation: {
          pl: 'Przed luką czytamy, że wielu pacjentów nie jest właściwie chorych; zdanie F wyjaśnia, na co naprawdę cierpią: samotność, stres, brak celu. Zaimek „them” po luce odnosi się do tych pacjentów, a „another course of tablets” ma sens, bo ich objawy są realne.',
          ru: 'Перед пропуском сказано, что многие пациенты, строго говоря, не больны; F объясняет, чем они на самом деле страдают: одиночество, стресс, отсутствие цели. «Them» после пропуска относится к этим пациентам, а «another course of tablets» понятно, потому что симптомы у них реальные.',
        },
      },
      {
        id: '3',
        answer: 'A',
        evidence: 'This person, often called a link worker',
        explanation: {
          pl: '„This person” po luce wymaga, by wcześniej padła wzmianka o konkretnej osobie; zdanie A mówi o przeszkolonym pracowniku, do którego lekarz kieruje pacjenta. Zdanie E kusi, bo pasuje do „the doctor does not organise”, ale przeczy dalszej części: pacjent nie szuka grupy sam, a pracownik podkreśla: „We don’t just hand people a leaflet”.',
          ru: '«This person» после пропуска требует, чтобы раньше был упомянут конкретный человек; A говорит об обученном сотруднике, к которому врач направляет пациента. E соблазняет, потому что подходит к «the doctor does not organise», но противоречит дальнейшему: пациент не ищет группу сам, а сотрудник подчёркивает: «We don’t just hand people a leaflet».',
        },
      },
      {
        id: '4',
        answer: 'B',
        evidence: 'Critics point out that many of the studies have been small and short',
        explanation: {
          pl: 'Po dobrych wynikach („encouraging”) zdanie B wprowadza zastrzeżenie („Nevertheless… too early”), które rozwija następne zdanie o krytykach i zbyt małych badaniach.',
          ru: 'После обнадёживающих результатов («encouraging») B вводит оговорку («Nevertheless… too early»), которую развивает следующее предложение о критиках и слишком маленьких исследованиях.',
        },
      },
      {
        id: '5',
        answer: 'D',
        evidence: 'Ruth’s choir, for example, now has a waiting list',
        explanation: {
          pl: 'Akapit mówi o kłopotach finansowych grup; zdanie D dodaje paradoks: im więcej pacjentów kierują lekarze, tym trudniej grupom sobie radzić. Chór Ruth z listą oczekujących i rocznym grantem jest przykładem („for example”) właśnie tego.',
          ru: 'Абзац говорит о денежных проблемах групп; D добавляет парадокс: чем больше пациентов направляют врачи, тем труднее группам справляться. Хор Рут с листом ожидания и ежегодным грантом — пример («for example») именно этого.',
        },
      },
    ],
  },
];
