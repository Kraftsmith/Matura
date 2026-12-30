import type { RolePlayTask, StimulusTask } from '../../types/index.ts';

export const rolePlay: RolePlayTask = {
  id: 'zywienie-rola',
  title: 'Polska kolacja dla rodziny goszczącej',
  situationPl:
    'W czasie pobytu w Dublinie mieszkasz u rodziny goszczącej. Postanowiłeś/Postanowiłaś przygotować dla niej polską kolację. Rozmawiasz na ten temat z gospodarzem/gospodynią.',
  elementsPl: ['Wybór potrawy', 'Zakup składników', 'Upodobania kulinarne domowników', 'Termin kolacji'],
  examinerRolePl:
    'Jest Pan gospodarzem/Pani gospodynią, u którego/której zdający mieszka podczas pobytu w Dublinie. Rozmawia Pan/Pani ze zdającym o polskiej kolacji, którą chce on/ona przygotować dla Pana/Pani rodziny. Rozmowę rozpoczyna zdający. W zależności od tego, jak potoczy się rozmowa, proszę włączyć do rozmowy wszystkie/wybrane punkty.' +
    '\n• Proszę poprosić zdającego o dokładniejsze objaśnienie jakiejś kwestii.' +
    '\n• Proszę grzecznie nie zgodzić się ze zdającym tak, aby musiał podać kolejne argumenty lub zaproponować inne rozwiązanie.' +
    '\n• Pana/Pani córka nie je mięsa.' +
    '\n• Wątpi Pan/Pani, czy w okolicy da się kupić wszystkie potrzebne składniki, i proponuje kupienie gotowych mrożonych potraw.' +
    '\n• W weekend cała rodzina wyjeżdża, więc kolacja musi się odbyć w tygodniu.',
  examinerLines: [
    { element: 0, text: "A Polish dinner? What a lovely idea! What are you planning to cook?" },
    { text: "I've never tried that! What exactly is in it, and how do you make it?" },
    { element: 2, text: "Sounds delicious, but what about the kids? You know Emma doesn't eat meat." },
    { element: 1, text: "Where are you going to get everything you need? I'm not sure our local supermarket sells Polish food." },
    { text: "Hmm, making everything from scratch sounds like a lot of work. Wouldn't it be easier to buy something frozen?" },
    { element: 3, text: "OK, you've convinced me! When would you like to have the dinner? This weekend we're visiting my parents." },
    { text: "That works really well for us. Can I help you with anything?" },
    { text: "Brilliant. I'll tell everyone tonight. Is there anything else we should know?" },
  ],
  modelDialogue: [
    { speaker: 'candidate', text: "Hi, Mrs Byrne. Have you got a minute? I'd like to do something special for you before I go back home. I'd love to cook a traditional Polish dinner for the whole family." },
    { speaker: 'examiner', text: "A Polish dinner? What a lovely idea! What are you planning to cook?" },
    { speaker: 'candidate', text: "I'm thinking of pierogi. They're probably the most famous Polish dish, and my grandma taught me how to make them when I was a kid, so I'm quite good at it." },
    { speaker: 'examiner', text: "Pierogi? I've never had them. What exactly are they?" },
    { speaker: 'candidate', text: "They're dumplings, a bit like Italian ravioli, but bigger. You make a simple dough from flour, water and an egg, and then you fill it with different things, for example potatoes and cheese or meat. You boil them and serve them with fried onions." },
    { speaker: 'examiner', text: "Sounds delicious, but what about the kids? You know Emma doesn't eat meat." },
    { speaker: 'candidate', text: "Yes, I remember. That's not a problem at all. The most popular filling in Poland is potato and cheese, so it's vegetarian anyway. And for dessert I'd like to bake an apple cake, because everyone in your family loves apples." },
    { speaker: 'examiner', text: "Where are you going to get everything you need? I'm not sure our local supermarket sells Polish food." },
    { speaker: 'candidate', text: "Most things, like flour, potatoes and onions, you can buy anywhere. The only problem is the cheese, because we use a special white cheese called twaróg. But a friend from my language school told me there's a Polish shop near the city centre, so I'm going to go there on Thursday after classes." },
    { speaker: 'examiner', text: "Hmm, making pierogi by hand sounds like a lot of work. Wouldn't it be easier to buy frozen ones?" },
    { speaker: 'candidate', text: "I see what you mean, but frozen pierogi don't taste the same. Homemade ones are much better, and that's the whole point: I want to show you what real Polish home cooking is like. Besides, it's only about two hours of work, and I really enjoy it." },
    { speaker: 'examiner', text: "OK, you've convinced me! When would you like to have the dinner? This weekend we're visiting my parents." },
    { speaker: 'candidate', text: "Then what about Friday evening? I don't have any classes in the afternoon, so I'll have enough time to prepare everything. We could eat at about seven, when everyone's back home." },
    { speaker: 'examiner', text: "Friday is perfect. Can I help you with anything?" },
    { speaker: 'candidate', text: "That's very kind of you. Maybe the kids could help me make the pierogi. It's a lot of fun, and they could learn something new. And you can just relax and enjoy the meal!" },
  ],
  usefulPhrases: [
    "I'd love to cook … for you before I leave.",
    "I'm thinking of making …",
    "It's a bit like …, but …",
    "You make it from … and serve it with …",
    "That's not a problem at all.",
    "I see what you mean, but …",
    "Besides, …",
    "What about Friday evening?",
    "Would that suit you?",
    "That's very kind of you.",
  ],
  requirements: ['VI.3', 'VI.4', 'VI.5', 'VI.8', 'IV.10'],
};

export const stimulus: StimulusTask = {
  id: 'zywienie-material',
  title: 'Kiermasz dla schroniska',
  instructionPl:
    'Twoja klasa organizuje kiermasz, z którego dochód trafi do schroniska dla zwierząt. Masz za zadanie wybrać, co będziecie sprzedawać.',
  bulletsPl: [
    'Wybierz tę propozycję, która Twoim zdaniem przyniesie najwięcej pieniędzy dla schroniska, i uzasadnij swój wybór.',
    'Wyjaśnij, dlaczego odrzucasz pozostałe propozycje.',
  ],
  options: [
    { image: '/images/stimulus/zywienie-a.webp', alt: 'Stoisko z domowymi ciastami i ciasteczkami, przy którym uczniowie obsługują kupujących.' },
    { image: '/images/stimulus/zywienie-b.webp', alt: 'Stoisko z koktajlami i sałatkami owocowymi, przy którym uczennica nalewa koktajl do kubka, a uczeń przygotowuje sałatki.' },
    { image: '/images/stimulus/zywienie-c.webp', alt: 'Stoisko z gorącą pizzą w kawałkach i napojami, przed którym stoi kolejka głodnych uczniów.' },
  ],
  questions: [
    "Do you think that school charity events are a good way to help people or animals in need? (Why? / Why not?)",
    "Why do so many teenagers eat fast food?",
    "Why are more and more young people deciding to give up eating meat?",
    "Should schools sell only healthy food? (Why? / Why not?)",
  ],
  modelAnswer: {
    chosen: 0,
    choice:
      "I'd choose the homemade cakes and cookies. First of all, they're cheap to make. We only need flour, sugar, eggs and butter, and many students and parents are happy to bake something at home, so almost all the money will go to the shelter. Secondly, cakes are easy to sell. You can cut them into small pieces, and nearly everybody, students, teachers and parents, likes something sweet with a cup of tea. Finally, cakes and cookies don't have to be kept hot or cold, so the stall is easy to run for the whole day.",
    rejection:
      "I wouldn't choose the smoothies and fruit salads. They're healthy, of course, but fresh fruit is expensive and we'd need blenders and electricity, so we wouldn't earn much. As for the pizza, I'm sure it would sell quickly, but we'd have to buy it from a pizzeria, which costs a lot. Besides, cold pizza isn't very tasty, so whatever we didn't sell in the first hour would be wasted.",
    answers: [
      "Yes, I think they're a great idea. Even if every student gives only a few złoty, together we can collect quite a lot of money. Last year our school organised a concert for a children's hospital, and we raised enough to buy new toys and books. Besides, such events teach young people that helping others is normal and can be fun.",
      "I think the main reason is that fast food is cheap, quick and easy to find. Teenagers are often busy with school and extra classes, so they don't have time to cook or eat a proper meal. Also, fast food restaurants are a popular place to meet friends, and adverts on social media make burgers and fries look really attractive.",
      "There are several reasons. Many young people care about animals and don't want them to suffer. Others choose a vegetarian diet because producing meat is bad for the environment and the climate. Besides, vegetarian dishes are much easier to find in shops and restaurants today than a few years ago, so giving up meat isn't as difficult as it used to be.",
      "I don't think schools should sell only healthy food, because students would simply buy snacks in the shop next door. However, healthy options should be cheaper and easier to find than sweets and crisps. For example, our school shop started selling sandwiches and fruit last year, and now many of my friends buy them instead of chocolate bars.",
    ],
  },
  usefulPhrases: [
    "I'd choose … because …",
    "First of all, … Secondly, … Finally, …",
    "The main advantage of … is that …",
    "Compared to …, … is much cheaper / easier.",
    "I'm sure that …",
    "I wouldn't choose … because …",
    "As for …, …",
    "It's a good idea, but …",
    "That's why I've decided not to choose …",
    "In my opinion, …",
  ],
  requirements: ['IV.1', 'IV.6', 'IV.8', 'VIII.1'],
};
