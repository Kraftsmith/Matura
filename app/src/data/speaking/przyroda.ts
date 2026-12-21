import type { RolePlayTask, StimulusTask } from '../../types/index.ts';

export const rolePlay: RolePlayTask = {
  id: 'przyroda-rola',
  title: 'Ekologia w domu rodziny goszczącej',
  situationPl:
    'W czasie pobytu u rodziny goszczącej w Anglii postanowiłeś/postanowiłaś namówić ją do bardziej ekologicznego stylu życia. Rozmawiasz na ten temat z gospodarzem/gospodynią.',
  elementsPl: ['Segregacja odpadów', 'Oszczędzanie wody i energii', 'Zakupy bez plastiku', 'Dojazd do pracy'],
  examinerRolePl:
    'Jest Pan gospodarzem/Pani gospodynią w rodzinie goszczącej, u której mieszka zdający. Zdający namawia Pana/Panią do bardziej ekologicznego stylu życia. Rozmowę rozpoczyna zdający. W zależności od tego, jak potoczy się rozmowa, proszę włączyć do rozmowy wszystkie/wybrane punkty.' +
    '\n• Proszę poprosić zdającego o dokładniejsze objaśnienie jakiejś kwestii.' +
    '\n• Proszę grzecznie nie zgodzić się ze zdającym tak, aby musiał podać kolejne argumenty lub zaproponować inne rozwiązanie.' +
    '\n• Uważa Pan/Pani, że segregacja odpadów zajmuje za dużo czasu i miejsca.' +
    '\n• Nie wyobraża Pan/Pani sobie dojazdów do pracy bez samochodu.' +
    '\n• Wątpi Pan/Pani, czy działania jednej rodziny mogą pomóc środowisku.',
  examinerLines: [
    { element: 0, text: 'Oh, really? That sounds interesting. What would you change first? The way we deal with rubbish?' },
    { text: 'I know sorting rubbish is important, but it takes so much time. And where would we put all those bins?' },
    { element: 1, text: 'OK, I could try that. And what about the house itself? Do you think we waste water or electricity?' },
    { text: "Does that really make a difference? I don't think such small things matter much." },
    { element: 2, text: 'And what about shopping? Is there anything wrong with the way we do it?' },
    { element: 3, text: "I hope you're not going to tell me to sell my car! How else would I get to work?" },
    { text: "I'm sorry, but I don't think that's possible. Have you got any other ideas?" },
    { text: "Hmm, I'll think about it. But can one family really help the planet?" },
    { text: "You've got a point. All right, let's try some of your ideas this week." },
  ],
  modelDialogue: [
    {
      speaker: 'candidate',
      text: "Excuse me, have you got a minute? I've been thinking about how we could help the environment a bit more at home.",
    },
    { speaker: 'examiner', text: 'Oh, really? That sounds interesting. What would you change first? The way we deal with rubbish?' },
    {
      speaker: 'candidate',
      text: "Well, I've noticed that you put all the rubbish into one bin. In Poland my family sorts it: paper, plastic, glass and food waste go into different bins, so most of it can be recycled.",
    },
    { speaker: 'examiner', text: 'I know sorting rubbish is important, but it takes so much time. And where would we put all those bins?' },
    {
      speaker: 'candidate',
      text: "It doesn't take long once you get used to it. And we don't need big bins. We could put two small boxes under the sink, one for plastic and one for paper, and keep the glass outside.",
    },
    { speaker: 'examiner', text: 'OK, I could try that. And what about the house itself? Do you think we waste water or electricity?' },
    {
      speaker: 'candidate',
      text: "A little, I think. The dishwasher is often only half full when it's turned on, and the TV and the computer stay on standby all night. We could switch them off before we go to bed.",
    },
    { speaker: 'examiner', text: "Does that really make a difference? I don't think such small things matter much." },
    {
      speaker: 'candidate',
      text: "Yes, it does. If every family does it, power stations burn less coal and gas. And your electricity bills will be lower, so it's good for you too.",
    },
    { speaker: 'examiner', text: 'And what about shopping? Is there anything wrong with the way we do it?' },
    {
      speaker: 'candidate',
      text: "You buy a lot of fruit and vegetables wrapped in plastic. At the Saturday market you can buy them loose and put them into your own cloth bags. They're usually fresher, too.",
    },
    { speaker: 'examiner', text: "I hope you're not going to tell me to sell my car! How else would I get to work?" },
    {
      speaker: 'candidate',
      text: "Of course not! But your office is only five kilometres from here. Maybe you could cycle to work when the weather is nice? It's healthy and you wouldn't have to look for a parking space.",
    },
    { speaker: 'examiner', text: "I'm sorry, but I don't think that's possible. I have to wear a suit, and I'd arrive all sweaty." },
    {
      speaker: 'candidate',
      text: "I see. In that case, what about the bus? There's a stop just round the corner, and it goes straight to the town centre. You could read on the way instead of sitting in traffic jams.",
    },
    { speaker: 'examiner', text: "Hmm, I'll think about it. But can one family really help the planet?" },
    {
      speaker: 'candidate',
      text: "I think so. Small changes add up, and your children will learn good habits from you. Shall we buy the recycling boxes this weekend?",
    },
    { speaker: 'examiner', text: "You've got a point. All right, let's try some of your ideas this week." },
  ],
  usefulPhrases: [
    "Have you got a minute? I've been thinking about…",
    "I've noticed that…",
    'Why don\'t we…?',
    'We could…',
    'How about…?',
    "It doesn't take long once you get used to it.",
    "I see. In that case…",
    "That's a fair point, but…",
    "It's good for the environment and for you.",
    'Shall we start with…?',
  ],
  requirements: ['VI.3', 'VI.4', 'VI.8', 'VI.14'],
};

export const stimulus: StimulusTask = {
  id: 'przyroda-material',
  title: 'Szkolny projekt ekologiczny',
  instructionPl:
    'Twoja szkoła przygotowuje kilka projektów ekologicznych w okolicy. Masz za zadanie wybrać projekt, w którym weźmiesz udział.',
  bulletsPl: [
    'Wybierz ten projekt, który Twoim zdaniem przyniesie przyrodzie najwięcej korzyści, i uzasadnij swój wybór.',
    'Wyjaśnij, dlaczego odrzucasz pozostałe propozycje.',
  ],
  options: [
    {
      image: '/images/stimulus/przyroda-a.webp',
      alt: 'Uczniowie w rękawiczkach zbierają śmieci na brzegu rzeki i wkładają je do worków.',
    },
    {
      image: '/images/stimulus/przyroda-b.webp',
      alt: 'Uczniowie sadzą młode drzewa na polu, pracując łopatami i podlewając je z konewek.',
    },
    {
      image: '/images/stimulus/przyroda-c.webp',
      alt: 'Uczniowie budują w szkolnej pracowni drewniane budki dla ptaków i domek dla owadów.',
    },
  ],
  questions: [
    'What are the biggest environmental problems in your area?',
    'Do you think one person can really help protect the environment? (Why? / Why not?)',
    'Why are some animal species in danger of extinction?',
    'Should schools encourage all students to take part in local environmental projects? (Why? / Why not?)',
  ],
  modelAnswer: {
    chosen: 1,
    choice:
      "I'd take part in the second project, planting trees. Firstly, trees bring benefits for many years. They clean the air, give shade in hot summers and stop the soil from drying out. Secondly, a group of new trees becomes a home for birds, insects and small animals, so it helps the whole ecosystem, not just one species. Last but not least, you can watch this project grow. In ten years I could come back with my friends and see a small forest that we planted ourselves. That would be really satisfying.",
    rejection:
      "Cleaning the riverbank is useful, but the effect doesn't last long. After a few weeks people throw new rubbish there, so the problem comes back. The birdhouses and the insect hotel are a nice idea, but the students work inside a school workshop, not in nature, and you need some woodwork skills, which I haven't got. Besides, a few birdhouses help only a small number of animals.",
    answers: [
      "I live in a small town in the south of Poland, and in winter the biggest problem is smog. Many people still heat their houses with coal, and some even burn rubbish, so the air is really dirty. Another problem is litter in the forest near my town. People leave bottles and bags there after picnics.",
      "Yes, I believe so. One person can't save the planet, but small things add up: sorting rubbish, using less plastic or taking the bus instead of the car. What's more, people copy each other. When my friends saw my reusable bottle, some of them bought one too. So one person can start a change.",
      "There are several reasons. People cut down forests to build roads, houses and farms, so animals lose their homes. Polluted rivers and seas kill fish and birds. Climate change is also a big problem, because some animals can't survive in higher temperatures. And in some countries people still hunt rare animals illegally.",
      "Yes, I think they should. When teenagers plant trees or clean up a park themselves, they understand environmental problems much better than from a textbook, and they're less likely to drop litter later. However, students should be able to choose the kind of project they join, so that they stay motivated and don't treat it as a punishment.",
    ],
  },
  usefulPhrases: [
    "I'd take part in… because…",
    'Firstly, … Secondly, …',
    'Last but not least, …',
    'It brings benefits for…',
    "The effect doesn't last long.",
    "It's a nice idea, but…",
    'Another reason is that…',
    'I believe that…',
    'Compared with the other projects, …',
    "That's why I wouldn't choose…",
  ],
  requirements: ['IV.1', 'IV.6', 'IV.8', 'VIII.1'],
};
