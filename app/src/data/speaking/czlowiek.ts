import type { RolePlayTask, StimulusTask } from '../../types/index.ts';

export const rolePlay: RolePlayTask = {
  id: 'czlowiek-rola',
  title: 'Prośba o odebranie kuzyna z lotniska',
  situationPl:
    'W czasie pobytu w Londynie postanowiłeś/postanowiłaś poprosić kolegę/koleżankę ze szkoły językowej, żeby odebrał/odebrała z lotniska Twojego kuzyna, który przylatuje z Polski. Rozmawiasz na ten temat z kolegą/koleżanką.',
  elementsPl: ['Wygląd kuzyna', 'Charakter kuzyna', 'Zainteresowania kuzyna', 'Plan na pierwszy wieczór'],
  examinerRolePl:
    'Jest Pan kolegą/Pani koleżanką zdającego ze szkoły językowej w Londynie. Zdający prosi Pana/Panią o odebranie z lotniska swojego kuzyna, który przylatuje z Polski. Rozmowę rozpoczyna zdający. W zależności od tego, jak potoczy się rozmowa, proszę włączyć do rozmowy wszystkie/wybrane punkty.' +
    '\n• Proszę poprosić zdającego o dokładniejsze objaśnienie jakiejś kwestii.' +
    '\n• Proszę grzecznie nie zgodzić się ze zdającym tak, aby musiał podać kolejne argumenty lub zaproponować inne rozwiązanie.' +
    '\n• Martwi się Pan/Pani, że nie rozpozna kuzyna na lotnisku.' +
    '\n• Obawia się Pan/Pani, że nie będzie miał/miała z kuzynem o czym rozmawiać.' +
    '\n• Uważa Pan/Pani, że plan na pierwszy wieczór będzie zbyt męczący po podróży.',
  examinerLines: [
    { element: 0, text: "Sure, I can do that. But how will I know who he is? I've never seen him." },
    { text: 'Hmm, lots of people at the airport might look like that. Is there anything special about him?' },
    { element: 1, text: "OK. And what's he like? I'll be with him on the train for an hour." },
    { element: 2, text: "I'm a bit worried it'll be a really quiet journey. What can I talk to him about?" },
    { text: "To be honest, I don't know much about that. Is he interested in anything else?" },
    { element: 3, text: 'That sounds better. So what are we going to do in the evening, when he arrives?' },
    { text: "I'm not sure that's a good idea. He'll be tired after the flight, won't he?" },
    { text: "That sounds much more relaxing. OK, send me his photo and his flight number, and I'll be there." },
  ],
  modelDialogue: [
    {
      speaker: 'candidate',
      text: "Hi Sam, I need a big favour. My cousin Kuba is flying in from Kraków on Friday, but I've got an exam at the language school at the same time, so I can't meet him at the airport. Could you pick him up?",
    },
    { speaker: 'examiner', text: "Sure, I'm free on Friday afternoon. But how will I know who he is? I've never seen him." },
    {
      speaker: 'candidate',
      text: "Don't worry, he's easy to spot. He's really tall, almost two metres, and quite slim. He's got short curly red hair and he wears glasses with thick black frames.",
    },
    { speaker: 'examiner', text: 'Hmm, lots of young guys look like that. Is there anything special about him?' },
    {
      speaker: 'candidate',
      text: "Well, he always wears a bright yellow jacket when he travels, because his mum says it's easy to find him in a crowd. And he'll have a big green backpack and a guitar case. You can't miss him.",
    },
    { speaker: 'examiner', text: "OK. And what's he like? I'll be with him on the train for an hour." },
    {
      speaker: 'candidate',
      text: "He's very friendly and kind, but he's a bit shy at first. Once he relaxes, though, he's really funny and he tells great stories.",
    },
    { speaker: 'examiner', text: "Shy? I'm a bit worried it'll be a really quiet journey then. What can I talk to him about?" },
    {
      speaker: 'candidate',
      text: "Just ask him about football. He's crazy about it. He plays for a local team and he supports Arsenal, so he'll be really excited to be in London.",
    },
    { speaker: 'examiner', text: "To be honest, I don't know much about football. Is he interested in anything else?" },
    {
      speaker: 'candidate',
      text: "Oh yes, he loves music. He's been playing the guitar since he was ten and he writes his own songs. You play in a band, don't you? I'm sure you'll have plenty to talk about.",
    },
    { speaker: 'examiner', text: 'That sounds better. So what are we going to do in the evening, when he arrives?' },
    {
      speaker: 'candidate',
      text: "I was thinking we could all go to a rock concert in Camden. A friend of mine has got some extra tickets, and Kuba has never been to a concert abroad.",
    },
    { speaker: 'examiner', text: "A concert? I'm not sure that's a good idea. He'll be tired after the flight, won't he?" },
    {
      speaker: 'candidate',
      text: "Hmm, you might be right. He has to get up at four in the morning to catch the plane. Maybe we could just have dinner at my place instead. I could make pierogi, and we could go to the concert on Saturday, when he's had some rest.",
    },
    {
      speaker: 'examiner',
      text: "That sounds much more relaxing. OK, send me his photo and his flight number, and I'll be there.",
    },
    {
      speaker: 'candidate',
      text: "Thanks a lot, Sam, you're a star! And you're invited to dinner too.",
    },
  ],
  usefulPhrases: [
    'Could you do me a favour?',
    "I was wondering if you could pick him up.",
    "He's quite tall / slim / of medium height.",
    "He's got short curly hair and wears glasses.",
    "He's a bit shy at first, but once he relaxes, he's really funny.",
    "He's crazy about… / He's really into…",
    "I'm sure you'll have plenty to talk about.",
    'I was thinking we could…',
    'You might be right. So maybe we could… instead.',
    'I see your point, but…',
    'Thanks a lot, I really appreciate it.',
  ],
  requirements: ['IV.1', 'VI.3', 'VI.4', 'VI.8', 'VI.12'],
};

export const stimulus: StimulusTask = {
  id: 'czlowiek-material',
  title: 'Plakat na dzień integracyjny',
  instructionPl:
    'Twoja szkoła organizuje dzień integracyjny dla nowych uczniów. Masz za zadanie wybrać zdjęcie na plakat, który zachęci ich do udziału.',
  bulletsPl: [
    'Wybierz to zdjęcie, które, Twoim zdaniem, najlepiej zachęci nowych uczniów do udziału, i uzasadnij swój wybór.',
    'Wyjaśnij, dlaczego odrzucasz pozostałe propozycje.',
  ],
  options: [
    {
      image: '/images/stimulus/czlowiek-a.webp',
      alt: 'Grupa uczniów gra w piłkę na szkolnym boisku; roześmiana dziewczyna łapie piłkę, a pozostali się cieszą i biją brawo.',
    },
    {
      image: '/images/stimulus/czlowiek-b.webp',
      alt: 'Uczniowie siedzą na kocach na pikniku w parku, rozmawiają i częstują się jedzeniem z pojemników.',
    },
    {
      image: '/images/stimulus/czlowiek-c.webp',
      alt: 'Dziewczyna wspina się na ściance wspinaczkowej w hali, koleżanka asekuruje ją liną i dopinguje, a dwoje uczniów bije brawo.',
    },
  ],
  questions: [
    'Do you think that first impressions are important? (Why? / Why not?)',
    "Why do some people find it hard to talk to people they don't know?",
    'What can schools do to help new students feel at home?',
    'Which personality traits help people work well in a team? (Why?)',
  ],
  modelAnswer: {
    chosen: 0,
    choice:
      "I'd choose the first photo, the one with the students playing a ball game on the school field. First of all, it shows exactly what an integration day is about: people working together as a team. When you play a game like that, you have to talk to the others, call their names and help each other, so you get to know them quickly. Secondly, everybody in the picture is laughing and having fun, and the atmosphere looks really relaxed. New students are often nervous, so this would show them that the day will be enjoyable. Finally, you don't need any special skills or equipment for a game like this, so anyone can join in.",
    rejection:
      "I decided not to choose the picnic photo because the students are only sitting and eating, and at a picnic people usually talk to the friends they already have. A shy person might just sit alone and eat. I rejected the climbing wall photo because only one person is climbing, and the others are just holding the rope or watching. Besides, some students are afraid of heights, so the poster might put them off.",
    answers: [
      "Yes, I think they're quite important, because people often decide in the first few minutes if they like you or not. For example, at a job interview you don't have much time to show who you are. On the other hand, first impressions can be wrong. My best friend seemed really unfriendly when we first met, but now I know he was just shy.",
      "I think the main reason is that they're afraid of what others will think of them. They worry that they'll say something stupid or that nobody will be interested in them. Some people are also simply introverts and feel tired in big groups. Besides, many teenagers spend more time chatting online, so they don't get much practice talking face to face.",
      "First of all, they can organise trips or integration days at the beginning of the year, so new students get to know each other outside the classroom. Older students could also look after first-year students, show them around the building and answer their questions. Finally, teachers can mix students in group work, so they don't always sit with the same people and everyone has a chance to make new friends.",
      "In my opinion, the most important trait is being a good listener, because in a team you have to understand other people's ideas. It also helps if you're patient and reliable, so others know they can count on you. Finally, a sense of humour is useful, because when things go wrong, a joke can stop people from arguing.",
    ],
  },
  usefulPhrases: [
    "I'd choose the first / second / third photo because…",
    'First of all… Secondly… Finally…',
    'It shows exactly what… is about.',
    'The atmosphere looks relaxed / friendly.',
    'This would encourage new students to…',
    'Compared to the other photos, this one…',
    'I decided not to choose… because…',
    'I rejected the… photo because…',
    'It might put some people off.',
    'In my opinion… / I think the main reason is that…',
  ],
  requirements: ['IV.1', 'IV.6', 'IV.8', 'VIII.1'],
};
