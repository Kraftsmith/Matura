import type { RolePlayTask, StimulusTask } from '../../types/index.ts';

export const rolePlay: RolePlayTask = {
  id: 'miejsce-zamieszkania-rola',
  title: 'Zasady we wspólnym mieszkaniu',
  situationPl:
    'W czasie studiów w Dublinie wynajmujesz mieszkanie razem z kolegą/koleżanką z Irlandii. Postanowiłeś/postanowiłaś ustalić z nim/nią zasady wspólnego mieszkania. Rozmawiasz na ten temat ze współlokatorem/współlokatorką.',
  elementsPl: ['Bałagan w kuchni', 'Podział obowiązków domowych', 'Wspólne zakupy', 'Wizyty znajomych'],
  examinerRolePl:
    'Jest Pan współlokatorem/Pani współlokatorką zdającego. Wynajmujecie razem mieszkanie w Dublinie. Zdający chce ustalić z Panem/Panią zasady wspólnego mieszkania. Rozmowę rozpoczyna zdający. W zależności od tego, jak potoczy się rozmowa, proszę włączyć do rozmowy wszystkie/wybrane punkty.' +
    '\n• Proszę poprosić zdającego o dokładniejsze objaśnienie jakiejś kwestii.' +
    '\n• Proszę grzecznie nie zgodzić się ze zdającym tak, aby musiał podać kolejne argumenty lub zaproponować inne rozwiązanie.' +
    '\n• Nie lubi Pan/Pani sprzątać łazienki.' +
    '\n• Uważa Pan/Pani, że każdy powinien kupować jedzenie tylko dla siebie.' +
    '\n• Chce Pan/Pani zapraszać znajomych także w tygodniu, do późnego wieczora.',
  examinerLines: [
    { element: 0, text: "Sure. What's the matter? Is it the kitchen? I thought it looked fine." },
    { text: "Sorry, I didn't realise it bothered you so much. Why is it such a big deal for you?" },
    { element: 1, text: 'OK, fair enough. So how do you want to share the housework?' },
    { text: "Hmm, I'd rather not clean the bathroom. I really hate doing it. Could we do it another way?" },
    { element: 2, text: 'That sounds OK. What about shopping? Should we buy things together?' },
    { text: "I'm not sure. I think it's easier if everyone buys their own food. Then nobody eats somebody else's yoghurt." },
    { element: 3, text: 'OK. And is it all right if my friends come round on weekdays? They usually stay quite late.' },
    { text: "But it's my flat too, and I like having people round. Can't you just wear earplugs?" },
    { text: "OK, that sounds fair. Let's try it for a month and see how it goes." },
  ],
  modelDialogue: [
    {
      speaker: 'candidate',
      text: "Hi Liam, have you got a few minutes? I'd like to talk about the flat. To be honest, I'm not very happy with the state of the kitchen.",
    },
    { speaker: 'examiner', text: 'Oh, is there a problem with the kitchen? I thought it looked fine.' },
    {
      speaker: 'candidate',
      text: "Well, not really. There are often dirty dishes in the sink for two or three days, and yesterday I found some old pizza on the table. I can't cook when there are no clean pans.",
    },
    { speaker: 'examiner', text: "Sorry, I didn't realise it bothered you so much. Why is it such a big deal for you?" },
    {
      speaker: 'candidate',
      text: "Because I cook every evening to save money. Besides, if we leave food out, we'll soon have mice, and the landlord might keep our deposit.",
    },
    { speaker: 'examiner', text: 'OK, fair enough. So how do you want to share the housework?' },
    {
      speaker: 'candidate',
      text: "I think we could make a weekly rota. One week I clean the kitchen and take out the rubbish, and you clean the bathroom and hoover the living room. The next week we swap.",
    },
    { speaker: 'examiner', text: "Hmm, I'd rather not clean the bathroom. I really hate doing it. Could we do it another way?" },
    {
      speaker: 'candidate',
      text: "All right, then I'll clean the bathroom every week, and you can do the washing-up and take out the rubbish. I don't mind cleaning, so that's OK.",
    },
    { speaker: 'examiner', text: 'That sounds OK. What about shopping? Should we buy things together?' },
    {
      speaker: 'candidate',
      text: "I think we should buy basic things together, like bread, milk and washing-up liquid. We could put some money in a jar every week, so it's fair. Bigger packs are cheaper, too.",
    },
    {
      speaker: 'examiner',
      text: "I'm not sure. I think it's easier if everyone buys their own food. Then nobody eats somebody else's yoghurt.",
    },
    {
      speaker: 'candidate',
      text: "OK, I see your point. Let's buy only cleaning products and toilet paper together, and everyone can buy their own food. We can have separate shelves in the fridge.",
    },
    { speaker: 'examiner', text: 'OK. And is it all right if my friends come round on weekdays? They usually stay quite late.' },
    {
      speaker: 'candidate',
      text: "Your friends are always welcome, but I've got lectures at eight, so I need to sleep. Could they leave by eleven from Sunday to Thursday?",
    },
    { speaker: 'examiner', text: "But it's my flat too, and I like having people round. Can't you just wear earplugs?" },
    {
      speaker: 'candidate',
      text: "I've tried, but I can still hear the music. How about this: on weekdays your friends stay until eleven, and if you want a longer party, we have it on Friday or Saturday. I might even join you!",
    },
    { speaker: 'examiner', text: "OK, that sounds fair. Let's try it for a month and see how it goes." },
  ],
  usefulPhrases: [
    "Have you got a few minutes? I'd like to talk about…",
    "To be honest, I'm not very happy with…",
    'I think we could make a weekly rota.',
    "One week I…, and the next week we swap.",
    "I don't mind… / I'd rather not…",
    "OK, I see your point. Let's… instead.",
    'How about this: …',
    'Could they… by eleven?',
    "That's fair. / That sounds fair.",
    "Let's try it and see how it goes.",
  ],
  requirements: ['VI.3', 'VI.4', 'VI.8', 'VI.12', 'IV.10'],
};

export const stimulus: StimulusTask = {
  id: 'miejsce-zamieszkania-material',
  title: 'Mieszkanie dla kolegi na studiach',
  instructionPl:
    'Twój kolega wyjeżdża na studia do dużego miasta i szuka mieszkania. Masz za zadanie wybrać ofertę, którą mu polecisz.',
  bulletsPl: [
    'Wybierz tę ofertę, która, Twoim zdaniem, będzie dla niego najlepsza, i uzasadnij swój wybór.',
    'Wyjaśnij, dlaczego odrzucasz pozostałe propozycje.',
  ],
  options: [
    {
      image: '/images/stimulus/miejsce-zamieszkania-a.webp',
      alt: 'Mała, jasna kawalerka w kamienicy w centrum miasta: chłopak pisze przy biurku pod oknem, za którym przejeżdża tramwaj.',
    },
    {
      image: '/images/stimulus/miejsce-zamieszkania-b.webp',
      alt: 'Wspólna kuchnia w mieszkaniu studenckim: troje młodych ludzi razem gotuje, kroi warzywa i próbuje jedzenia.',
    },
    {
      image: '/images/stimulus/miejsce-zamieszkania-c.webp',
      alt: 'Pokój w domu na przedmieściach: chłopak uczy się przy otwartym oknie, przy płocie stoi rower, a w oddali widać pola.',
    },
  ],
  questions: [
    'Do you think it is better for students to live alone or with other people? (Why?)',
    'What are the advantages and disadvantages of living in a city centre?',
    'Would you like to live in the countryside in the future? (Why? / Why not?)',
    'Why do many young adults continue living with their parents after finishing school?',
  ],
  modelAnswer: {
    chosen: 1,
    choice:
      "I'd recommend the second offer, the room in a shared flat. First of all, it's probably the cheapest option, and students usually don't have much money. My friend could share the rent and the bills with his flatmates. Secondly, he's moving to a big city where he doesn't know anyone, so living with other students would help him make friends quickly. In the picture the flatmates are cooking together and laughing, so the atmosphere seems really friendly. Finally, they can share the housework, and they can help each other before exams.",
    rejection:
      "I didn't choose the studio flat in the city centre because it's probably very expensive, and my friend might feel lonely there. The trams outside the window could also be noisy. I rejected the room in the suburbs because, although it's quiet and green, it's far from the university. He'd spend a lot of time travelling every day, and it would be hard to go out with friends in the evening.",
    answers: [
      "I think it's better to live with other people, at least in the first year. When you share a flat, you learn to compromise and to organise your time. It's also cheaper and more fun. On the other hand, it can be difficult to study when your flatmates are having a party, so you need some clear rules.",
      "The biggest advantage is that everything is close: shops, cinemas, restaurants and good public transport, so you don't need a car. The disadvantages are the noise, the traffic and the pollution. Flats in the centre are also very expensive, and there are often very few parks or places where children can play.",
      "Maybe when I'm older and have a family, yes. The countryside is quiet and the air is clean, and I'd love to have a garden and a dog. But at the moment I'd rather live in a city, because I want to study, go to concerts and meet new people. In a village I'd have to drive everywhere.",
      "I think the main reason is money. Renting a flat in a big city is very expensive, and young people who are still studying or have just started working simply can't afford it. Living with your parents also means you can save money for your own flat in the future, and you don't have to pay all the bills yourself. Besides, some people just feel comfortable at home and aren't ready to cook and clean for themselves.",
    ],
  },
  usefulPhrases: [
    "I'd recommend the first / second / third offer because…",
    "First of all… Secondly… Finally…",
    "It's probably the cheapest / most convenient option.",
    'It would help him to…',
    'The atmosphere seems really friendly.',
    "I didn't choose… because…",
    'I rejected… because, although it is…, it is…',
    "He'd spend a lot of time travelling.",
    'On the other hand…',
    "I'd rather… because…",
  ],
  requirements: ['IV.1', 'IV.6', 'IV.8', 'VIII.1'],
};
