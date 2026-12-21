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
];
