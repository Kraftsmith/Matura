import type { RolePlayTask, StimulusTask } from '../../types/index.ts';

export const rolePlay: RolePlayTask = {
  id: 'praca-rola',
  title: 'Rozmowa o pracę na obozie dla dzieci',
  situationPl:
    'W czasie wakacji w Wielkiej Brytanii postanowiłeś/postanowiłaś zgłosić się do pracy jako opiekun/opiekunka na obozie dla dzieci. Rozmawiasz z kierownikiem/kierowniczką obozu, który/która prowadzi z Tobą rozmowę kwalifikacyjną.',
  elementsPl: ['Doświadczenie w pracy z dziećmi', 'Mocne strony', 'Godziny pracy', 'Wynagrodzenie'],
  examinerRolePl:
    'Jest Pan kierownikiem/Pani kierowniczką obozu dla dzieci w Wielkiej Brytanii. Prowadzi Pan/Pani ze zdającym rozmowę kwalifikacyjną na stanowisko opiekuna. Rozmowę rozpoczyna zdający. W zależności od tego, jak potoczy się rozmowa, proszę włączyć do rozmowy wszystkie/wybrane punkty.' +
    '\n• Proszę poprosić zdającego o dokładniejsze objaśnienie jakiejś kwestii.' +
    '\n• Proszę grzecznie nie zgodzić się ze zdającym tak, aby musiał podać kolejne argumenty lub zaproponować inne rozwiązanie.' +
    '\n• Wątpi Pan/Pani, czy zdający ma wystarczające doświadczenie.' +
    '\n• Informuje Pan/Pani, że opiekunowie pracują także w weekendy.' +
    '\n• Uważa Pan/Pani, że proponowane wynagrodzenie jest odpowiednie.',
  examinerLines: [
    { element: 0, text: 'Good morning, nice to meet you. So, have you ever worked with children before?' },
    { text: 'Working all day with a group of twenty lively children is much harder than it sounds. What makes you think you can handle it?' },
    { element: 1, text: 'OK, that sounds useful. What would you say are your strengths?' },
    { text: 'Could you give me an example of that?' },
    { element: 2, text: 'Good. Now, the working day is quite long, from eight in the morning to eight in the evening. Is that OK for you?' },
    { text: "And I'm afraid everyone works at weekends too. The children are here all the time." },
    { element: 3, text: 'We pay two hundred and fifty pounds a week, plus food and accommodation. What do you think?' },
    { text: "Well, that's our standard rate for new staff. I don't think we can change it." },
    { text: "Right. Thank you for coming. We'll let you know by Friday. Have you got any questions?" },
  ],
  modelDialogue: [
    {
      speaker: 'candidate',
      text: "Good morning. I'm here for the interview for the camp leader job. Thank you for inviting me.",
    },
    { speaker: 'examiner', text: 'Good morning, nice to meet you. So, have you ever worked with children before?' },
    {
      speaker: 'candidate',
      text: "Yes, I have. For the last two years I've been babysitting my neighbours' twins, who are seven. I also helped at a summer day camp in my town last July.",
    },
    {
      speaker: 'examiner',
      text: "Looking after one or two children isn't quite the same as looking after a group of twenty. What makes you think you can do it?",
    },
    {
      speaker: 'candidate',
      text: "That's true, but at the day camp I had a group of fifteen kids, and I organised games and sports for them every afternoon. It was hard work, but I really enjoyed it.",
    },
    { speaker: 'examiner', text: 'OK, that sounds useful. What would you say are your strengths?' },
    {
      speaker: 'candidate',
      text: "I'm patient and well-organised, and I'm good at sports, so I can run football or volleyball games. I also play the guitar, which is great for evenings by the campfire.",
    },
    { speaker: 'examiner', text: 'Could you give me an example of that?' },
    {
      speaker: 'candidate',
      text: "Sure. Once a little boy at the day camp didn't want to join any games because he was homesick. I spent some time with him, and we played the guitar together. After two days he was the happiest kid in the group.",
    },
    {
      speaker: 'examiner',
      text: 'Good. Now, the working day is quite long, from eight in the morning to eight in the evening. Is that OK for you?',
    },
    {
      speaker: 'candidate',
      text: "That's fine. I'm used to getting up early. But I hope I can have weekends off, because I'd like to see a bit of the country.",
    },
    { speaker: 'examiner', text: "And I'm afraid everyone works at weekends too. The children are here all the time." },
    {
      speaker: 'candidate',
      text: "I see. In that case, could I have one free day a week instead? It doesn't have to be Saturday or Sunday.",
    },
    {
      speaker: 'examiner',
      text: 'We pay two hundred and fifty pounds a week, plus food and accommodation. What do you think?',
    },
    {
      speaker: 'candidate',
      text: "To be honest, I was hoping for a bit more, because I also have to pay for my flight from Poland. Would it be possible to get a little more if I run the music activities?",
    },
    { speaker: 'examiner', text: "Well, that's our standard rate for new staff. I don't think we can change it." },
    {
      speaker: 'candidate',
      text: "I understand. Food and accommodation are included, so it's still a good offer. Could you maybe pay for my train ticket from the airport? Then I'd be very happy to accept.",
    },
  ],
  usefulPhrases: [
    "I'm here for the interview for the… job.",
    "For the last two years I've been…",
    "I'm patient / well-organised / reliable.",
    "I'm good at… / I'm used to…",
    "That's true, but…",
    'For example, once…',
    'Would it be possible to…?',
    'In that case, could I… instead?',
    'To be honest, I was hoping for…',
    "I understand. Then I'd be happy to accept.",
  ],
  requirements: ['VI.1', 'VI.3', 'VI.8', 'VI.12', 'VI.15'],
};

export const stimulus: StimulusTask = {
  id: 'praca-material',
  title: 'Praca na wakacje',
  instructionPl: 'Szukasz pracy na wakacje i znalazłeś/znalazłaś trzy oferty.',
  bulletsPl: [
    'Wybierz tę ofertę, która najbardziej Ci odpowiada, i uzasadnij swój wybór.',
    'Wyjaśnij, dlaczego odrzucasz pozostałe propozycje.',
  ],
  options: [
    {
      image: '/images/stimulus/praca-a.webp',
      alt: 'Chłopak sprzedaje lody w budce na nadmorskiej promenadzie i podaje rożek małemu chłopcu.',
    },
    {
      image: '/images/stimulus/praca-b.webp',
      alt: 'Młodzi ludzie zbierają jabłka w sadzie i układają je w drewnianych skrzynkach.',
    },
    {
      image: '/images/stimulus/praca-c.webp',
      alt: 'Chłopak układa książki na półkach w jasnej księgarni, a obok klientka przegląda książkę.',
    },
  ],
  questions: [
    'Do you think teenagers should work during the summer holidays? (Why? / Why not?)',
    'What is more important in a job: good money or interesting work? (Why?)',
    'Do you think schools prepare young people well for choosing a future career? (Why? / Why not?)',
    'Would you like to work from home in the future? (Why? / Why not?)',
  ],
  modelAnswer: {
    chosen: 2,
    choice:
      "I'd choose the third offer, the job in the bookshop. First of all, I love reading, so I'd enjoy being surrounded by books all day, and I could recommend them to customers. Secondly, the work isn't physically hard, and the bookshop looks calm and bright, so it wouldn't be too stressful. I'd also learn how to deal with customers, which will be useful in any job in the future. Finally, bookshops usually have regular opening hours, so I'd still have my evenings free to meet my friends.",
    rejection:
      "I rejected the job in the ice cream kiosk because in summer the promenade is very crowded, and you have to stand in the heat for many hours. It must be tiring and stressful. I also decided against picking apples. It's healthy to work outside, but you have to get up very early, it's hard physical work, and you can't do much when it rains.",
    answers: [
      "Yes, I think a summer job is a great idea. Teenagers can earn their own money and learn that it isn't easy to earn it. They also become more responsible and independent. However, they should work only part of the holidays, because they need some rest before the next school year.",
      "For me, interesting work is more important. If you do something boring every day, you won't be happy, even if you earn a lot. Of course, money matters too, because you have to pay the bills. The best job is one that you enjoy and that pays enough for a comfortable life.",
      "Not really. At school we learn a lot of theory, but we rarely get a chance to see what different jobs look like in real life. Besides, the job market changes fast, and many teenagers have no idea which professions will be needed in the future. I think schools should organise more meetings with people from various jobs and short work placements for students.",
      "Maybe two or three days a week. Working from home saves time, because you don't have to commute, and you can organise your day the way you like. But I think I'd feel lonely if I worked at home every day. I like being with people, and it's easier to solve problems when you can talk face to face.",
    ],
  },
  usefulPhrases: [
    "I'd choose the… offer because…",
    'First of all… Secondly… Finally…',
    "I'd enjoy… / I'd learn how to…",
    "It wouldn't be too stressful / tiring.",
    'which will be useful in the future',
    'I rejected… because…',
    "I also decided against… It's…, but…",
    'It must be tiring.',
    'For me, … is more important.',
    'However… / Of course…',
  ],
  requirements: ['IV.1', 'IV.6', 'IV.8', 'VIII.1'],
};
