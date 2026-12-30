import type { RolePlayTask, StimulusTask } from '../../types/index.ts';

export const rolePlay: RolePlayTask = {
  id: 'panstwo-spoleczenstwo-rola',
  title: 'Petycja w obronie biblioteki',
  situationPl:
    'W czasie semestru nauki w szkole w Anglii dowiedziałeś/dowiedziałaś się, że władze miasta chcą zamknąć miejscową bibliotekę. Postanowiłeś/postanowiłaś zorganizować zbieranie podpisów pod petycją przeciwko tej decyzji. Rozmawiasz na ten temat z kolegą/koleżanką ze szkoły.',
  elementsPl: ['Znaczenie biblioteki dla mieszkańców', 'Zbieranie podpisów', 'Informowanie o akcji', 'Spotkanie z władzami miasta'],
  examinerRolePl:
    'Jest Pan kolegą/Pani koleżanką zdającego ze szkoły w Anglii. Zdający chce zorganizować zbieranie podpisów pod petycją przeciwko zamknięciu miejscowej biblioteki i rozmawia z Panem/Panią na ten temat. Rozmowę rozpoczyna zdający. W zależności od tego, jak potoczy się rozmowa, proszę włączyć do rozmowy wszystkie/wybrane punkty.' +
    '\n• Proszę poprosić zdającego o dokładniejsze objaśnienie jakiejś kwestii.' +
    '\n• Proszę grzecznie nie zgodzić się ze zdającym tak, aby musiał podać kolejne argumenty lub zaproponować inne rozwiązanie.' +
    '\n• Uważa Pan/Pani, że w czasach internetu biblioteki nie są już potrzebne.' +
    '\n• Wątpi Pan/Pani, czy petycja może zmienić decyzję władz miasta.' +
    '\n• Chce się Pan/Pani dowiedzieć, jak może pomóc w akcji.',
  examinerLines: [
    { element: 0, text: 'A petition? Why do you care so much about the library? Hardly anyone goes there these days.' },
    { text: "But everything is on the Internet now. Don't you think libraries are a bit old-fashioned?" },
    { element: 1, text: 'OK, maybe you have a point. So how are you going to collect the signatures?' },
    { element: 2, text: 'Do you think anyone will notice? How will people find out about it?' },
    { text: "Sorry, I'm not sure I follow. Could you explain that a bit more?" },
    { element: 3, text: "But even if you get lots of signatures, the council won't change its mind, will it?" },
    { text: "I still don't think it'll work. The council says it hasn't got enough money." },
    { text: 'Hmm, that sounds sensible. How can I help?' },
    { text: 'Sure, why not? Count me in.' },
  ],
  modelDialogue: [
    {
      speaker: 'candidate',
      text: "Hi! Have you heard the news? The town council wants to close the library on Green Street. I'm going to start a petition against it.",
    },
    { speaker: 'examiner', text: 'A petition? Why do you care so much about the library? Hardly anyone goes there these days.' },
    {
      speaker: 'candidate',
      text: "That's not true. I go there almost every day after school, and it's always busy. Older people read newspapers there, parents bring small children to story time, and students use the computers if they haven't got one at home.",
    },
    { speaker: 'examiner', text: "But everything is on the Internet now. Don't you think libraries are a bit old-fashioned?" },
    {
      speaker: 'candidate',
      text: "I see what you mean, but not everyone can afford books or a fast Internet connection. Besides, the library also runs English classes for immigrants and computer courses for pensioners. If it closes, these people will have nowhere to go.",
    },
    { speaker: 'examiner', text: 'OK, maybe you have a point. So how are you going to collect the signatures?' },
    {
      speaker: 'candidate',
      text: "I'd like to stand in front of the library and the supermarket on Saturday mornings, because lots of people go shopping then. We could also start an online petition, so busy people can sign it on their phones.",
    },
    { speaker: 'examiner', text: 'Do you think anyone will notice? How will people find out about it?' },
    {
      speaker: 'candidate',
      text: "We'll make posters and put them up in shops, cafés and at school. I'll also ask the head teacher if I can speak at the school assembly. And if we send an email to the local newspaper, they might write about it.",
    },
    { speaker: 'examiner', text: "But even if you get lots of signatures, the council won't change its mind, will it?" },
    {
      speaker: 'candidate',
      text: "I'm not so sure. When we have enough signatures, we'll ask for a meeting with the councillors and show them how many people use the library. Politicians usually listen when lots of voters say the same thing.",
    },
    { speaker: 'examiner', text: "I still don't think it'll work. The council says it hasn't got enough money." },
    {
      speaker: 'candidate',
      text: "Then we could suggest a cheaper solution, for example opening the library on fewer days or asking volunteers to help there. That's much better than closing it completely.",
    },
    { speaker: 'examiner', text: 'Hmm, that sounds sensible. How can I help?' },
    {
      speaker: 'candidate',
      text: "Could you design the posters? You're brilliant at art. And maybe you could come with me on Saturday morning?",
    },
    { speaker: 'examiner', text: 'Sure, why not? Count me in.' },
    { speaker: 'candidate', text: "Great, thanks! I'm sure we can save it together." },
  ],
  usefulPhrases: [
    'Have you heard the news?',
    "I'm going to…",
    "That's not quite true.",
    'I see what you mean, but…',
    'What I mean is…',
    "I'm not so sure.",
    'Then we could…',
    "That's much better than…",
    'Could you…?',
    'Would you like to help me?',
    "Great, thanks! I really appreciate it.",
  ],
  requirements: ['VI.3', 'VI.4', 'VI.8', 'VI.12'],
};

export const stimulus: StimulusTask = {
  id: 'panstwo-spoleczenstwo-material',
  title: 'Wybór wolontariatu',
  instructionPl: 'Chcesz zostać wolontariuszem/wolontariuszką. Zastanawiasz się, który rodzaj wolontariatu wybrać.',
  bulletsPl: [
    'Wybierz ten rodzaj wolontariatu, który Twoim zdaniem jest najbardziej wartościowy, i uzasadnij swój wybór.',
    'Wyjaśnij, dlaczego odrzucasz pozostałe propozycje.',
  ],
  options: [
    {
      image: '/images/stimulus/panstwo-spoleczenstwo-a.webp',
      alt: 'Nastolatka wyprowadza na spacer psy ze schroniska alejką w parku.',
    },
    {
      image: '/images/stimulus/panstwo-spoleczenstwo-b.webp',
      alt: 'Nastolatek z identyfikatorem wolontariusza wnosi po schodach w bloku zakupy starszej kobiecie, która mieszka sama.',
    },
    {
      image: '/images/stimulus/panstwo-spoleczenstwo-c.webp',
      alt: 'Nastolatka pomaga młodszemu dziecku odrabiać lekcje przy stole w świetlicy osiedlowej.',
    },
  ],
  questions: [
    'Why do some young people decide to do voluntary work?',
    'Do you think voting in elections should be compulsory? (Why? / Why not?)',
    'What are the most serious problems of the modern world?',
    'How can young people help improve life in their local community?',
  ],
  modelAnswer: {
    chosen: 2,
    choice:
      "I'd choose the third option, helping a younger child with homework. In my opinion, it's the most valuable kind of help, because education can change a child's whole future. Some children have nobody at home who can help them with maths or English, so they fall behind at school. Besides, I'm good at languages, so I could really use my skills. It would also be great experience for me, because I'm thinking about becoming a teacher. Finally, I'd see the results: better marks and a happier, more confident child.",
    rejection:
      "Walking dogs from a shelter is fun and the dogs need it, but I think many people are happy to do it already, especially at weekends, and it doesn't really use my skills. Doing the shopping for elderly people who live alone is very kind, but they usually need help in the morning, when I'm at school. Besides, carrying heavy bags up the stairs every week would be quite tiring.",
    answers: [
      "I think there are many reasons. Some young people simply want to help others and feel useful. Others want to gain experience, which looks good on a CV or helps them choose a future job. It's also a great way to meet new people and make friends with similar values. And it makes you feel good about yourself.",
      "I don't think so. Voting is a right, not a duty, and people should decide freely. If people who aren't interested in politics have to vote, they might choose someone at random. I think it's better to encourage people, for example by explaining to young people at school why elections are important.",
      "In my opinion, the most serious problems are climate change and wars. Because of climate change, there are more floods, droughts and fires. Wars force millions of people to leave their homes and become refugees. Poverty is also a big problem: in many countries people still don't have enough food or clean water.",
      "Young people can do a lot, even without money. They can organise clean-ups in their neighbourhood, help elderly people with phones and computers or run free sports and art activities for younger children. In many towns teenagers can also join a youth council and tell local politicians what changes are needed in parks, schools or public transport.",
    ],
  },
  usefulPhrases: [
    "I'd choose… because…",
    "In my opinion, it's the most valuable…",
    'I could really use my skills.',
    'It would be great experience for me.',
    "…is fun, but…",
    "It doesn't really use my skills.",
    "That's why I prefer…",
    "I'm not keen on… because…",
    'On the other hand, …',
    'To sum up, …',
  ],
  requirements: ['IV.1', 'IV.6', 'IV.8', 'VIII.1'],
};
