import type { RolePlayTask, StimulusTask } from '../../types/index.ts';

export const rolePlay: RolePlayTask = {
  id: 'podroze-rola',
  title: 'Przedłużenie pobytu w hostelu',
  situationPl:
    'W czasie wakacji w Edynburgu postanowiłeś/postanowiłaś zostać w hostelu o dwie noce dłużej, niż planowałeś/planowałaś. Rozmawiasz na ten temat z pracownikiem/pracownicą recepcji.',
  elementsPl: ['Powód przedłużenia pobytu', 'Rodzaj pokoju', 'Koszt noclegu', 'Zwiedzanie okolicy'],
  examinerRolePl:
    'Jest Pan pracownikiem/Pani pracownicą recepcji w hostelu w Edynburgu. Zdający chce przedłużyć swój pobyt o dwie noce. Rozmowę rozpoczyna zdający. W zależności od tego, jak potoczy się rozmowa, proszę włączyć do rozmowy wszystkie/wybrane punkty.' +
    '\n• Proszę poprosić zdającego o dokładniejsze objaśnienie jakiejś kwestii.' +
    '\n• Proszę grzecznie nie zgodzić się ze zdającym tak, aby musiał podać kolejne argumenty lub zaproponować inne rozwiązanie.' +
    '\n• Pokój zdającego jest już zarezerwowany przez grupę szkolną; może Pan/Pani zaproponować łóżko w dużej sali wieloosobowej.' +
    '\n• W weekend noclegi są droższe.' +
    '\n• Poleca Pan/Pani zdającemu całodniową wycieczkę autokarową w góry.',
  examinerLines: [
    { element: 0, text: "Let me check. Can I ask why you've decided to stay longer?" },
    { text: "Oh, I see. Could you tell me a bit more about that?" },
    { element: 1, text: "I'm afraid your room is booked by a school group from Friday, but I can give you a bed in a ten-bed dorm." },
    { text: "Honestly, our dorms are quite quiet. You'll only be sleeping there anyway." },
    { element: 2, text: "Ah, there's one bed free in a four-bed room. But it's the weekend, so it's thirty pounds a night." },
    { text: "Well, I can give you ten per cent off. Will that be OK?" },
    { element: 3, text: "No problem. So what are you planning to see in the next few days?" },
    { text: "Have you thought about a coach trip to the Highlands? It's a full day out." },
    { text: "All right. I've extended your booking, so here's your new key card. Enjoy your stay!" },
  ],
  modelDialogue: [
    { speaker: 'candidate', text: "Hi! I'm staying in room twelve until Friday, but I'd like to stay two more nights. Is that possible?" },
    { speaker: 'examiner', text: "Let me check. Can I ask why you've decided to stay longer?" },
    { speaker: 'candidate', text: "Sure. I've just found out that there's a big street festival in the Old Town this weekend, with free concerts and theatre shows. Some people from my room went last year and said it was amazing, so I don't want to miss it." },
    { speaker: 'examiner', text: "I'm afraid your room is booked by a school group from Friday, but I can give you a bed in a ten-bed dorm." },
    { speaker: 'candidate', text: "Ten beds? Hmm, I'm not sure about that. I'm a light sleeper, and in big dorms people often come back late at night. Haven't you got anything smaller, maybe a four-bed room?" },
    { speaker: 'examiner', text: "Honestly, our dorms are quite quiet. You'll only be sleeping there anyway." },
    { speaker: 'candidate', text: "I understand, but I'd prefer to share with fewer people, even if it costs a bit more. I want to get up early and do a lot of sightseeing, so I need a good night's sleep. Could you check one more time, please?" },
    { speaker: 'examiner', text: "Ah, there's one bed free in a four-bed room. But it's the weekend, so it's thirty pounds a night." },
    { speaker: 'candidate', text: "That's more than I'm paying now. Is there a discount for guests who are already staying here? I've been here for five nights, and I've really enjoyed it." },
    { speaker: 'examiner', text: "Well, I can give you ten per cent off. Will that be OK?" },
    { speaker: 'candidate', text: "Yes, that's great, thank you. Can I pay for everything by card when I check out?" },
    { speaker: 'examiner', text: "No problem. So what are you planning to see in the next few days?" },
    { speaker: 'candidate', text: "Apart from the festival, I'd love to climb Arthur's Seat, because people say the view of the city is fantastic. I also want to visit the castle, but I've heard tickets sell out quickly, so I'm going to book them online tonight." },
    { speaker: 'examiner', text: "Have you thought about a coach trip to the Highlands? It's a full day out." },
    { speaker: 'candidate', text: "It sounds great, but a whole day on a coach isn't really my thing, and I'm on a tight budget. Maybe next time. I think I'll spend my last day walking around the city and buying presents for my family." },
    { speaker: 'examiner', text: "Fair enough. Here's your new key card. Enjoy the festival!" },
  ],
  usefulPhrases: [
    "I'd like to stay two more nights. Is that possible?",
    "I've just found out that …",
    "I'm not sure about that.",
    "Haven't you got anything smaller / cheaper?",
    "I'd prefer to …, even if it costs a bit more.",
    "Could you check one more time, please?",
    "Is there a discount for …?",
    "Can I pay by card?",
    "It sounds great, but …",
    "Maybe next time.",
  ],
  requirements: ['VI.3', 'VI.4', 'VI.5', 'VI.8', 'VI.14'],
};

export const stimulus: StimulusTask = {
  id: 'podroze-material',
  title: 'Trzydniowa wycieczka klasowa',
  instructionPl:
    'Twoja klasa wybiera miejsce na trzydniową wycieczkę. Masz za zadanie wybrać propozycję, którą przedstawisz wychowawcy.',
  bulletsPl: [
    'Wybierz tę propozycję, która Twoim zdaniem najbardziej spodoba się Twojej klasie, i uzasadnij swój wybór.',
    'Wyjaśnij, dlaczego odrzucasz pozostałe propozycje.',
  ],
  options: [
    { image: '/images/stimulus/podroze-a.webp', alt: 'Uczniowie z plecakami wędrują górskim szlakiem, w tle widać szczyty.' },
    { image: '/images/stimulus/podroze-b.webp', alt: 'Uczniowie zwiedzają zabytkowy rynek starego miasta otoczony kolorowymi kamienicami.' },
    { image: '/images/stimulus/podroze-c.webp', alt: 'Uczniowie jadą na rowerach ścieżką nad Bałtykiem, obok wydm i morza.' },
  ],
  questions: [
    "Do you think that school trips are an important part of education? (Why? / Why not?)",
    "What are the advantages and disadvantages of travelling in a large group?",
    "How can large numbers of tourists harm popular places and the people who live there?",
    "Would you prefer to spend your holidays in Poland or abroad? (Why?)",
  ],
  modelAnswer: {
    chosen: 2,
    choice:
      "I'd go for the cycling trip by the Baltic Sea. First of all, it's an active holiday, but not too difficult. The path along the coast is flat, so everyone in our class could do it, even people who don't do much sport. Secondly, we'd see lots of beautiful places, like beaches, dunes and small fishing villages, and we could stop for a swim or an ice cream whenever we wanted. Finally, it's quite cheap, because we can rent bikes and stay in a youth hostel.",
    rejection:
      "Hiking in the mountains is great, but some of my classmates aren't very fit, and the weather in the mountains can change quickly, which might be dangerous. Sightseeing in an old town is interesting, but three days of visiting churches and museums would feel like a history lesson, and many of us have already been to Poznań or Kraków with our parents.",
    answers: [
      "Yes, definitely. On a school trip you can learn things you'd never learn from a textbook, for example how people live in another region. It's also a great chance to get to know your classmates better. During our trip to Wrocław last year, I talked to people I'd hardly spoken to before, and now we're good friends.",
      "The biggest advantage is that it's usually cheaper, because you can get group discounts on tickets and accommodation. It's also safer, and it's more fun to spend time with a lot of people. On the other hand, you can't do what you want, because you have to follow the plan. And you often waste time waiting for people who are late.",
      "When too many tourists visit one place, the streets and public transport become crowded, and prices in shops and cafés go up. In some cities many flats are turned into holiday rentals, so local people can't afford to live in the centre any more. Tourists also leave a lot of rubbish and can damage nature, for example on mountain trails or beaches.",
      "I'd prefer to spend my holidays abroad, because I love discovering new places and trying different food. It's also a great opportunity to practise my English. Having said that, Poland has some amazing places too, like the Tatras or the Masurian lakes, and travelling in Poland is usually cheaper and easier, so maybe I'd do both.",
    ],
  },
  usefulPhrases: [
    "I'd go for … because …",
    "First of all, … Secondly, … Finally, …",
    "Everyone in our class could …",
    "It's the best option for people who …",
    "… is great, but …",
    "… might be dangerous / boring / too expensive.",
    "Many of us have already …",
    "I'm afraid … wouldn't suit our class.",
    "On the other hand, …",
    "All in all, …",
  ],
  requirements: ['IV.1', 'IV.6', 'IV.8', 'VIII.1'],
};
