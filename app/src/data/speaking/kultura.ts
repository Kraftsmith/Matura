import type { RolePlayTask, StimulusTask } from '../../types/index.ts';

export const rolePlay: RolePlayTask = {
  id: 'kultura-rola',
  title: 'Wieczór z polskim filmem',
  situationPl:
    'W czasie kursu językowego w Brighton postanowiłeś/postanowiłaś zorganizować dla uczestników kursu wieczór z polskim filmem. Rozmawiasz na ten temat z koordynatorem/koordynatorką kursu.',
  elementsPl: ['Wybór filmu', 'Miejsce i termin pokazu', 'Informacja o wydarzeniu', 'Spotkanie po filmie'],
  examinerRolePl:
    'Jest Pan koordynatorem/Pani koordynatorką kursu językowego w Brighton. Zdający chce zorganizować dla uczestników kursu wieczór z polskim filmem. Rozmowę rozpoczyna zdający. W zależności od tego, jak potoczy się rozmowa, proszę włączyć do rozmowy wszystkie/wybrane punkty.' +
    '\n• Proszę poprosić zdającego o dokładniejsze objaśnienie jakiejś kwestii.' +
    '\n• Proszę grzecznie nie zgodzić się ze zdającym tak, aby musiał podać kolejne argumenty lub zaproponować inne rozwiązanie.' +
    '\n• Wątpi Pan/Pani, czy polski film zainteresuje uczestników kursu, i proponuje znany film amerykański.' +
    '\n• Sala, o którą prosi zdający, jest zajęta w proponowanym przez niego terminie.' +
    '\n• Chce się Pan/Pani dowiedzieć, jak zdający zamierza zachęcić innych do udziału w pokazie.',
  examinerLines: [
    { element: 0, text: "A Polish film night? Interesting. Which film do you have in mind?" },
    { text: "Hmm, I'm not sure a Polish film will attract many people. Why not show a popular American film instead?" },
    { element: 1, text: "That's a nice idea. Where and when would you like to show it?" },
    { text: "I'm afraid that room is already booked then. Could you do it on another evening?" },
    { element: 2, text: "That should be fine. How are you going to tell people about it?" },
    { element: 3, text: "Good thinking. And what will happen after the film?" },
    { text: "Could you tell me a bit more about that? How would it work?" },
    { text: "It sounds like a great plan. Is there anything you need from me?" },
  ],
  modelDialogue: [
    { speaker: 'candidate', text: "Excuse me, Ms Clarke. Have you got a moment? I'd like to organise a Polish film night for the students on our course." },
    { speaker: 'examiner', text: "A Polish film night? Interesting. Which film do you have in mind?" },
    { speaker: 'candidate', text: "I'd like to show The Peasants. It's an animated film based on a famous Polish novel, and the whole film was painted by hand by artists, so it looks like a moving painting. It's got English subtitles, so everyone will understand it." },
    { speaker: 'examiner', text: "Hmm, I'm not sure a Polish film will attract many people. Why not show a popular American film instead?" },
    { speaker: 'candidate', text: "I see your point, but most people have already seen the big Hollywood films. The idea is to show them something they don't know. Our group is very international, and I think people are curious about other cultures. Maybe next time someone from Spain or Japan could show a film from their country." },
    { speaker: 'examiner', text: "That's a nice idea. Where and when would you like to show it?" },
    { speaker: 'candidate', text: "The big classroom on the first floor would be perfect, because it's got a projector and good speakers. I was thinking of Friday evening, because nobody has classes the next day." },
    { speaker: 'examiner', text: "I'm afraid that room is busy on Friday evening. Could you do it on another day?" },
    { speaker: 'candidate', text: "Oh, that's a pity. What about Thursday at seven, then? Classes finish at five, so people would have time to have dinner first." },
    { speaker: 'examiner', text: "Thursday should be fine. How are you going to tell people about it?" },
    { speaker: 'candidate', text: "I'm going to make a poster and put it up in the canteen. I'll also post a message in our course group chat, because almost everyone reads it every day. And I'll bring some Polish sweets, which might help too!" },
    { speaker: 'examiner', text: "Good thinking. And what will happen after the film?" },
    { speaker: 'candidate', text: "I'd like to have a short discussion. We could talk about what people liked or didn't like, and compare life in a Polish village more than a hundred years ago with life in their countries. I'll prepare a few questions so that it doesn't get boring." },
    { speaker: 'examiner', text: "It sounds like a great plan. Is there anything you need from me?" },
    { speaker: 'candidate', text: "Yes, actually. Could you check that the projector works before Thursday? That would be really helpful. Thank you so much for your support!" },
  ],
  usefulPhrases: [
    "Have you got a moment?",
    "I'd like to organise …",
    "I was thinking of …",
    "It's based on …",
    "I see your point, but …",
    "The idea is to …",
    "Oh, that's a pity. What about …, then?",
    "I'm going to …",
    "Could you check that …?",
    "Thank you so much for your support.",
  ],
  requirements: ['VI.3', 'VI.4', 'VI.8', 'VI.12', 'VI.15'],
};

export const stimulus: StimulusTask = {
  id: 'kultura-material',
  title: 'Wyjście kulturalne z klasą',
  instructionPl:
    'Szkoła chce zorganizować dla Twojej klasy wyjście kulturalne. Masz za zadanie wybrać jedną z propozycji.',
  bulletsPl: [
    'Wybierz tę propozycję, która Twoim zdaniem najbardziej zainteresuje Twoją klasę, i uzasadnij swój wybór.',
    'Wyjaśnij, dlaczego odrzucasz pozostałe propozycje.',
  ],
  options: [
    { image: '/images/stimulus/kultura-a.webp', alt: 'Nastolatki oglądają przedstawienie w małym teatrze, a aktorzy grają na oświetlonej scenie.' },
    { image: '/images/stimulus/kultura-b.webp', alt: 'Uczniowie na interaktywnej wystawie w muzeum dotykają eksponatów i wypróbowują je.' },
    { image: '/images/stimulus/kultura-c.webp', alt: 'Tłum młodych ludzi na koncercie plenerowym w parku o zachodzie słońca.' },
  ],
  questions: [
    "Do you think that young people today read fewer books than in the past? (Why? / Why not?)",
    "Is it better to watch films at the cinema or at home? (Why?)",
    "Why do so many people enjoy going to live concerts and music festivals?",
    "Should museums be free for students? (Why? / Why not?)",
  ],
  modelAnswer: {
    chosen: 1,
    choice:
      "I think the interactive exhibition is the best idea. The main reason is that we wouldn't just look at things behind glass. We could touch the exhibits, do experiments and try things out, so it would never be boring. Another advantage is that everyone in our class could find something interesting there, both people who like science and those who prefer history or art. What's more, we could go there in any weather, and afterwards we could talk about what we'd seen during a lesson.",
    rejection:
      "I decided not to choose the theatre, because a play can be quite long, and if the story isn't interesting, some people might get bored or even fall asleep. The open-air concert sounds fun, but we all like different kinds of music, so not everyone would enjoy it. Also, it would be hard for our teachers to keep an eye on the whole class in such a big crowd.",
    answers: [
      "Yes, I think so. Today young people spend a lot of their free time on their phones, watching short videos and chatting, so they have less time and patience for long books. On the other hand, many teenagers read e-books or listen to audiobooks, and some fantasy series are really popular. So maybe we read differently, not less.",
      "I prefer the cinema, because the big screen and the sound make a film much more exciting, especially an action film or science fiction. It's also a nice way to go out with friends. However, watching films at home is cheaper and more comfortable. You can stop the film whenever you want and eat your own snacks, so for comedies I usually stay at home.",
      "Live music feels completely different from listening with headphones at home. You can see your favourite artists on stage, sing along with thousands of other fans and share the emotions with them. Festivals are also a great chance to spend a whole weekend with friends and discover new bands. For many people it's an experience they remember for years.",
      "Yes, I think they should. Students don't usually have much money, and ticket prices can stop them from going. If museums were free, more young people would visit them, maybe with friends and not only with their school. In Poland, many museums already have one day a week when entry is free, and on those days they're full of young people.",
    ],
  },
  usefulPhrases: [
    "I think … is the best idea.",
    "The main reason is that …",
    "Another advantage is that …",
    "What's more, …",
    "Everyone in our class could …",
    "I decided not to choose … because …",
    "… sounds fun, but …",
    "Not everyone would enjoy …",
    "It would be hard to …",
    "For all these reasons, …",
  ],
  requirements: ['IV.1', 'IV.6', 'IV.8', 'VIII.1'],
};
