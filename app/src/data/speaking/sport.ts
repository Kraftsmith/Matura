import type { RolePlayTask, StimulusTask } from '../../types/index.ts';

export const rolePlay: RolePlayTask = {
  id: 'sport-rola',
  title: 'Zapisy do klubu tenisowego',
  situationPl:
    'W czasie wymiany uczniowskiej w Anglii postanowiłeś/postanowiłaś zapisać się na zajęcia w miejscowym klubie tenisowym. Rozmawiasz na ten temat z trenerem/trenerką.',
  elementsPl: ['Doświadczenie w grze w tenisa', 'Terminy treningów', 'Sprzęt sportowy', 'Udział w zawodach'],
  examinerRolePl:
    'Jest Pan trenerem/Pani trenerką w klubie tenisowym w Anglii. Zdający, który przebywa w Anglii na wymianie uczniowskiej, chce zapisać się na zajęcia w klubie. Rozmowę rozpoczyna zdający. W zależności od tego, jak potoczy się rozmowa, proszę włączyć do rozmowy wszystkie/wybrane punkty.' +
    '\n• Proszę poprosić zdającego o dokładniejsze objaśnienie jakiejś kwestii.' +
    '\n• Proszę grzecznie nie zgodzić się ze zdającym tak, aby musiał podać kolejne argumenty lub zaproponować inne rozwiązanie.' +
    '\n• Grupa dla początkujących trenuje we wtorki i czwartki wczesnym popołudniem.' +
    '\n• Uważa Pan/Pani, że każdy zawodnik powinien mieć własną rakietę.' +
    '\n• Zachęca Pan/Pani zdającego do udziału w klubowym turnieju.',
  examinerLines: [
    { element: 0, text: "Of course, we're always happy to see new players. Have you played tennis before?" },
    { text: "So how good are you, would you say? Could you tell me a bit more?" },
    { element: 1, text: "Our group for new players trains on Tuesdays and Thursdays at half past one. When are you usually free?" },
    { element: 2, text: "If weekdays are difficult, there's also a Saturday morning group. Now, have you got your own racket?" },
    { text: "Hmm, I really think every player should have their own racket. The club ones are quite old." },
    { element: 3, text: "That sounds reasonable. At the end of the month we have a club tournament. Would you like to take part?" },
    { text: "It's mainly for fun, and even complete beginners take part. Would you rather play singles or doubles?" },
    { text: "Great! Here's the form. Is there anything else you'd like to know?" },
  ],
  modelDialogue: [
    { speaker: 'candidate', text: "Hello. I'm here on a student exchange for three months, and I'd like to join your tennis club. Is that possible?" },
    { speaker: 'examiner', text: "Of course, we're always happy to see new players. Have you played tennis before?" },
    { speaker: 'candidate', text: "Yes, a little. I played for about a year at primary school, but then I stopped because I started playing volleyball. Last summer I played with my cousin a few times, so I still remember the basics." },
    { speaker: 'examiner', text: "So how good are you, would you say? Could you tell me a bit more?" },
    { speaker: 'candidate', text: "I think I'm still a beginner. I can hit the ball quite well, but my serve is terrible and I don't know all the rules. So I'd like to start in a beginners' group and work on my technique." },
    { speaker: 'examiner', text: "Our group for new players trains on Tuesdays and Thursdays at half past one. When are you usually free?" },
    { speaker: 'candidate', text: "Unfortunately, at half past one I'm still at school. I've got classes until four every day. Is there another group for beginners at a different time, maybe at the weekend?" },
    { speaker: 'examiner', text: "If weekdays are difficult, there's also a Saturday morning group. Now, have you got your own racket?" },
    { speaker: 'candidate', text: "Saturday morning is perfect. And no, I didn't bring my racket with me, because there wasn't enough space in my suitcase. Can I borrow one from the club? I saw some rackets near the reception desk." },
    { speaker: 'examiner', text: "Hmm, I really think every player should have their own racket. The club ones are quite old." },
    { speaker: 'candidate', text: "I understand, but I'm only here for three months, and a good racket is expensive. Maybe I could use a club racket for the first few weeks? If I really enjoy the training, I'll buy a second-hand one online." },
    { speaker: 'examiner', text: "That sounds reasonable. At the end of the month we have a club tournament. Would you like to take part?" },
    { speaker: 'candidate', text: "Oh, I'm not sure. I've never played in a tournament before, and I'm afraid I'll lose every match and feel embarrassed." },
    { speaker: 'examiner', text: "Oh, come on, it's just for fun. Everybody plays, even complete beginners." },
    { speaker: 'candidate', text: "Well, in that case, why not? It's a good way to meet other people in the club, and I could practise my English too. But please don't expect me to win!" },
    { speaker: 'examiner', text: "Great! Here's the form. You can start this week." },
  ],
  usefulPhrases: [
    "I'd like to join … Is that possible?",
    "I played … for about a year, but then I stopped.",
    "I think I'm still a beginner.",
    "Unfortunately, at … I'm still at school.",
    "Is there another group at a different time?",
    "Can I borrow …?",
    "I understand, but …",
    "Maybe I could … for the first few weeks?",
    "I'm not sure. I'm afraid I'll …",
    "Well, in that case, why not?",
  ],
  requirements: ['IV.2', 'VI.3', 'VI.4', 'VI.5', 'VI.8', 'VI.12'],
};

export const stimulus: StimulusTask = {
  id: 'sport-material',
  title: 'Nowe zajęcia sportowe w szkole',
  instructionPl:
    'Twoja szkoła chce wprowadzić nowe zajęcia sportowe po lekcjach. Masz za zadanie wybrać zajęcia, które zaproponujesz dyrekcji.',
  bulletsPl: [
    'Wybierz tę propozycję, która Twoim zdaniem zachęci najwięcej uczniów do udziału, i uzasadnij swój wybór.',
    'Wyjaśnij, dlaczego odrzucasz pozostałe propozycje.',
  ],
  options: [
    { image: '/images/stimulus/sport-a.webp', alt: 'Uczniowie ćwiczą jogę na matach w jasnej sali gimnastycznej.' },
    { image: '/images/stimulus/sport-b.webp', alt: 'Trener ćwiczy z uczennicą obronę przed atakiem na zajęciach z samoobrony, a obok trenują inne pary.' },
    { image: '/images/stimulus/sport-c.webp', alt: 'Mieszana drużyna koszykówki trenuje na boisku na świeżym powietrzu.' },
  ],
  questions: [
    "Do you think that PE lessons at school are useful? (Why? / Why not?)",
    "Why do many teenagers stop doing sport?",
    "Is it better to watch sports events live at a stadium or on television? (Why?)",
    "Are professional athletes good role models for young people? (Why? / Why not?)",
  ],
  modelAnswer: {
    chosen: 1,
    choice:
      "I'd suggest the self-defence classes. First of all, it's a really useful skill. You learn how to react in a dangerous situation, and that makes you feel more confident, for example when you're walking home late in the evening. Secondly, it's a good workout: you get fitter and stronger, and you learn to concentrate. Finally, it's suitable for both boys and girls, nobody has to be good at it at the start, and you don't need any special equipment, just comfortable clothes, so it wouldn't cost the school much.",
    rejection:
      "I wouldn't choose yoga, because it's very calm and some students might think it's boring. Besides, you can easily do yoga at home with an online video. As for basketball, we already play it during PE lessons, and an outdoor court is no good when it's raining or cold, which in Poland happens for a large part of the school year.",
    answers: [
      "Yes, I think PE lessons are useful, because for some students they're the only exercise they do all week. They also teach teamwork and fair play. However, schools should offer more choice, for example dancing, swimming or fitness, because not everybody likes football or volleyball, and some people feel stressed when they're not good at team sports.",
      "There are a few reasons. Many teenagers have a lot of homework and extra classes, especially before the matura, so they don't have time for training. Some lose interest or prefer spending time with friends or on their phones. Others stop because sports clubs are expensive, or because they feel they're not good enough to compete.",
      "Watching a match at a stadium is much more exciting, because of the cheering crowd and the atmosphere, which you can't really feel at home. However, watching on television is cheaper, warmer and more comfortable, and you can see replays of every goal or mistake from different angles. So I think both have advantages, but for a really important match I'd choose the stadium.",
      "Some of them are, because they show that hard work and discipline bring success. For example, Robert Lewandowski is famous for his healthy lifestyle, and he kept playing at the top level well into his thirties. On the other hand, some athletes behave badly, take drugs or care only about money, so it really depends on the person.",
    ],
  },
  usefulPhrases: [
    "I'd suggest … because …",
    "First of all, it's a really useful skill.",
    "It's suitable for both … and …",
    "It wouldn't cost the school much.",
    "I wouldn't choose … because …",
    "Some students might think it's boring.",
    "As for …, …",
    "… is no good when …",
    "Besides, …",
    "Taking everything into account, …",
  ],
  requirements: ['IV.1', 'IV.6', 'IV.8', 'VIII.1'],
};
