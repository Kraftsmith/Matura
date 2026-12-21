import type { RolePlayTask, StimulusTask } from '../../types/index.ts';

export const rolePlay: RolePlayTask = {
  id: 'zdrowie-rola',
  title: 'Stres przed egzaminami',
  situationPl:
    'W czasie wymiany uczniowskiej w Anglii zauważyłeś/zauważyłaś, że Twój kolega/Twoja koleżanka z rodziny goszczącej bardzo stresuje się zbliżającymi się egzaminami. Rozmawiacie na ten temat. Doradzasz mu/jej, jak sobie radzić ze stresem.',
  elementsPl: ['Objawy stresu', 'Plan nauki', 'Sposoby na odpoczynek', 'Rozmowa z psychologiem szkolnym'],
  examinerRolePl:
    'Jest Pan kolegą/Pani koleżanką zdającego z rodziny goszczącej w Anglii. Bardzo stresuje się Pan/Pani zbliżającymi się egzaminami. Rozmawia Pan/Pani ze zdającym na ten temat. Rozmowę rozpoczyna zdający. W zależności od tego, jak potoczy się rozmowa, proszę włączyć do rozmowy wszystkie/wybrane punkty.' +
    '\n• Proszę poprosić zdającego o dokładniejsze objaśnienie jakiejś kwestii.' +
    '\n• Proszę grzecznie nie zgodzić się ze zdającym tak, aby musiał podać kolejne argumenty lub zaproponować inne rozwiązanie.' +
    '\n• Nie wierzy Pan/Pani, że plan nauki coś zmieni.' +
    '\n• Uważa Pan/Pani, że przed egzaminami nie ma czasu na odpoczynek.' +
    '\n• Wstydzi się Pan/Pani rozmowy z psychologiem szkolnym.',
  examinerLines: [
    { element: 0, text: "Oh, is it that obvious? I suppose it's the exams. Why do you think I'm stressed?" },
    { element: 1, text: "Maybe you're right. The problem is that I've got so much to learn and I don't know where to start." },
    { text: "I don't think a plan will help. I always fall behind, and then I feel even worse." },
    { element: 2, text: "OK, I might try that. But what should I do when I feel nervous? I can't just stop studying." },
    { text: "Hmm, I'm not sure I understand. Can you explain that a bit more?" },
    { element: 3, text: 'My mum says I should talk to the school counsellor. What do you think?' },
    { text: "I don't know. I'd feel embarrassed. What if other students find out?" },
    { text: 'Thanks. I feel a bit better already. Is there anything else I could do today?' },
  ],
  modelDialogue: [
    { speaker: 'candidate', text: "Hi! Have you got a minute? You've seemed really stressed recently. Is everything all right?" },
    { speaker: 'examiner', text: "Oh, is it that obvious? I suppose it's the exams. Why do you think I'm stressed?" },
    {
      speaker: 'candidate',
      text: "Well, you hardly eat anything at breakfast and you go to bed really late. Yesterday you got angry with your little brother about nothing, and you told me you've had headaches all week. I think these are typical signs of stress.",
    },
    { speaker: 'examiner', text: "Maybe you're right. The problem is that I've got so much to learn and I don't know where to start." },
    {
      speaker: 'candidate',
      text: 'I think you need a study plan. Write down all the topics and divide them into small parts, so you know exactly what to do every day. I did that before my exams in Poland and it really helped me.',
    },
    { speaker: 'examiner', text: "I don't think a plan will help. I always fall behind, and then I feel even worse." },
    {
      speaker: 'candidate',
      text: "I understand, but a plan doesn't have to be perfect. Don't put too much into one day, and leave one free afternoon a week to catch up. Every time you finish a topic, tick it off. You'll see how much you've already done.",
    },
    { speaker: 'examiner', text: "OK, I might try that. But what should I do when I feel nervous? I can't just stop studying." },
    {
      speaker: 'candidate',
      text: "You don't have to stop, but you need short breaks. Go for a run or take the dog for a walk. Exercise really helps you relax. And put your phone away an hour before bed, because you need proper sleep.",
    },
    { speaker: 'examiner', text: "What do you mean by proper sleep? I usually sleep about six hours." },
    {
      speaker: 'candidate',
      text: "That's not enough. Most teenagers need eight or nine hours. If you sleep more, you'll remember more of what you've learnt, so you won't really lose any time.",
    },
    { speaker: 'examiner', text: 'My mum says I should talk to the school counsellor. What do you think?' },
    {
      speaker: 'candidate',
      text: "I think it's a great idea. Counsellors know a lot about stress and they can show you how to calm down before an exam. A friend of mine went to one last year and she said it was really helpful.",
    },
    { speaker: 'examiner', text: "I don't know. I'd feel embarrassed. What if other students find out?" },
    {
      speaker: 'candidate',
      text: "Nobody has to know, because the conversation is private. But if you really don't want to go, you could talk to your form tutor first. He's very friendly and I'm sure he'll understand.",
    },
    { speaker: 'examiner', text: 'Thanks. I feel a bit better already.' },
    { speaker: 'candidate', text: "No problem. Why don't we go for a walk together this evening? It'll be your first break!" },
  ],
  usefulPhrases: [
    "You look a bit stressed. Is everything all right?",
    "I've noticed that you…",
    "Why don't you…?",
    "If I were you, I'd…",
    "Have you thought about…?",
    "It really helped me when…",
    "I understand, but…",
    "What I mean is…",
    "Don't worry, nobody has to know.",
    "It might help to…",
    "Let's… together, shall we?",
  ],
  requirements: ['VI.3', 'VI.4', 'VI.8', 'VI.9', 'VI.13'],
};

export const stimulus: StimulusTask = {
  id: 'zdrowie-material',
  title: 'Plakat kampanii promującej zdrowy styl życia',
  instructionPl:
    'Bierzesz udział w szkolnej kampanii promującej zdrowy styl życia. Masz za zadanie wybrać zdjęcie na plakat tej kampanii.',
  bulletsPl: [
    'Wybierz to zdjęcie, które Twoim zdaniem najlepiej zachęci uczniów do zdrowego stylu życia, i uzasadnij swój wybór.',
    'Wyjaśnij, dlaczego odrzucasz pozostałe propozycje.',
  ],
  options: [
    { image: '/images/stimulus/zdrowie-a.webp', alt: 'Nastolatki jadą rano na rowerach do szkoły ścieżką rowerową.' },
    { image: '/images/stimulus/zdrowie-b.webp', alt: 'Rodzina je razem zdrowe śniadanie przy kuchennym stole.' },
    {
      image: '/images/stimulus/zdrowie-c.webp',
      alt: 'Nastolatek przed snem odkłada telefon do szuflady w spokojnej, przyciemnionej sypialni.',
    },
  ],
  questions: [
    "Why don't many teenagers get enough sleep?",
    'Do you think schools should do more to help students stay healthy? (Why? / Why not?)',
    'What are the most common health problems of young people today?',
    'Why is it often difficult for people to give up unhealthy habits?',
  ],
  modelAnswer: {
    chosen: 0,
    choice:
      "I'd choose the first photo, with the teenagers cycling to school, because it shows something students can actually do every day. Firstly, cycling is a great form of exercise, and most young people don't move enough because they spend hours sitting at their desks or in front of screens. Secondly, the teenagers in the picture look happy and relaxed, so the poster sends a positive message: a healthy lifestyle can be fun, not boring. Finally, if more students came to school by bike, there would be less traffic and cleaner air around our school, which is good for everyone's health.",
    rejection:
      "I wouldn't choose the second photo. Of course a healthy breakfast is important, but the picture shows a family at home, so it isn't really about students and the things they can change themselves. As for the third photo, getting enough sleep matters too, but the picture is quite dark and nothing really happens in it. I'm afraid students would just walk past a poster like that without noticing it.",
    answers: [
      "I think the main reason is smartphones. A lot of teenagers chat or watch videos in bed until late at night. Another reason is school: we often have lots of homework and tests, so some students study until midnight. Then they have to get up very early, so they're tired all day.",
      "Yes, I think so. Schools could offer more interesting PE lessons, not only running and ball games but also dancing or yoga. They could also sell healthy snacks instead of sweets and crisps. Students spend most of the day at school, so it has a big influence on their habits.",
      "In my opinion, the biggest problems are stress and lack of exercise. Many young people sit in front of computers for hours, so they have back problems or put on weight. Exams and social media make them anxious too. Some teenagers also start smoking or vaping, which is really dangerous for their health.",
      "I think the biggest problem is that unhealthy habits, like eating sweets or staying up late with your phone, give you quick pleasure, especially when you're tired or stressed. Healthy changes take time, and you don't see the results straight away, so people easily lose motivation and go back to their old routine.",
    ],
  },
  usefulPhrases: [
    "I'd choose photo number… because…",
    'The main reason is that…',
    'Firstly, … Secondly, … Finally, …',
    'The people in this picture look…, so…',
    'It sends a positive message.',
    "I wouldn't choose… because…",
    'As for the third photo, …',
    "Of course… is important, but…",
    "I'm afraid students wouldn't notice…",
    'In my opinion, …',
    'Compared with the other photos, …',
  ],
  requirements: ['IV.1', 'IV.6', 'IV.8', 'VIII.1'],
};
