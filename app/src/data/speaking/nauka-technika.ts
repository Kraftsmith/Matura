import type { RolePlayTask, StimulusTask } from '../../types/index.ts';

export const rolePlay: RolePlayTask = {
  id: 'nauka-technika-rola',
  title: 'Tydzień bez smartfona',
  situationPl:
    'W czasie kursu językowego na Malcie postanowiłeś/postanowiłaś przez tydzień nie korzystać ze smartfona. Rozmawiasz na ten temat z kolegą/koleżanką z kursu.',
  elementsPl: ['Powód decyzji', 'Kontakt z rodziną', 'Zajęcia zamiast telefonu', 'Możliwe trudności'],
  examinerRolePl:
    'Jest Pan kolegą/Pani koleżanką zdającego z kursu językowego na Malcie. Rozmawia Pan/Pani ze zdającym o jego/jej decyzji, żeby przez tydzień nie korzystać ze smartfona. Rozmowę rozpoczyna zdający. W zależności od tego, jak potoczy się rozmowa, proszę włączyć do rozmowy wszystkie/wybrane punkty.' +
    '\n• Proszę poprosić zdającego o dokładniejsze objaśnienie jakiejś kwestii.' +
    '\n• Proszę grzecznie nie zgodzić się ze zdającym tak, aby musiał podać kolejne argumenty lub zaproponować inne rozwiązanie.' +
    '\n• Wątpi Pan/Pani, czy zdający wytrzyma tydzień bez telefonu.' +
    '\n• Martwi się Pan/Pani, że rodzice zdającego będą się niepokoić.' +
    '\n• Uważa Pan/Pani, że bez telefonu trudno poruszać się po obcym mieście.',
  examinerLines: [
    { element: 0, text: 'Really? A whole week without your phone? Why would you do that?' },
    { text: "I see your point, but I don't think you'll manage. Everybody checks their phone all the time." },
    { element: 1, text: "But what about your parents? They'll be worried if they can't contact you." },
    { text: "Hmm, I'm not sure that's enough. My mum wants to hear from me every day." },
    { element: 2, text: "And what are you going to do in your free time? Without a phone you'll be bored." },
    { element: 3, text: "Still, a whole week without your phone won't be easy. What problems do you think you might have?" },
    { text: 'And what about finding your way around? You always use maps on your phone.' },
    { text: 'What do you mean exactly? Can you explain that a bit more?' },
    { text: "Fair enough, it sounds like you've thought of everything. I'm curious whether you'll make it!" },
  ],
  modelDialogue: [
    { speaker: 'candidate', text: "Guess what? I've decided to stop using my smartphone for a week. I'm going to switch it off tonight." },
    { speaker: 'examiner', text: 'Really? A whole week without your phone? Why would you do that?' },
    {
      speaker: 'candidate',
      text: "Because I spend far too much time on it. Last week I checked my screen time and it was almost six hours a day! I came to Malta to learn English and see the island, not to scroll through social media.",
    },
    { speaker: 'examiner', text: "I see your point, but I don't think you'll manage. Everybody checks their phone all the time." },
    {
      speaker: 'candidate',
      text: "I know it won't be easy, but I really want to try. I'm going to give my phone to our teacher, so I can't reach for it without thinking. If I last a week, I'll be really proud of myself.",
    },
    { speaker: 'examiner', text: "But what about your parents? They'll be worried if they can't contact you." },
    {
      speaker: 'candidate',
      text: "I've thought about that. I'll call them on Sunday from the school phone, and they've got my host family's number in case of an emergency. I'll also email them from the school computer every two days.",
    },
    { speaker: 'examiner', text: "Hmm, I'm not sure that's enough. My mum wants to hear from me every day." },
    {
      speaker: 'candidate',
      text: "My parents are quite relaxed, but you're right that they might miss me. Maybe I'll send them a postcard too. It's more personal than a text message, and my grandma will love it.",
    },
    { speaker: 'examiner', text: "And what are you going to do in your free time? Without a phone you'll be bored." },
    {
      speaker: 'candidate',
      text: "Not at all! I want to read the English novel I brought with me, and I'd like to go swimming more often. We could also play board games with the others in the evenings. It's a much better way to practise English than watching videos.",
    },
    { speaker: 'examiner', text: "Still, a whole week without your phone won't be easy. What problems do you think you might have?" },
    {
      speaker: 'candidate',
      text: "Well, I might miss some messages about parties or trips. Could you tell me if anything important comes up in our group chat? And I'll probably reach for my phone a hundred times a day out of habit.",
    },
    { speaker: 'examiner', text: 'And what about finding your way around? You always use maps on your phone.' },
    {
      speaker: 'candidate',
      text: "That's true, it might be the biggest problem. But I can buy a paper map of Valletta, and I can ask people for directions. It's another good chance to speak English!",
    },
    { speaker: 'examiner', text: "Fair enough, it sounds like you've thought of everything. I'm curious whether you'll make it!" },
    { speaker: 'candidate', text: "Me too! And maybe next week you'll want to try it as well." },
  ],
  usefulPhrases: [
    "Guess what? I've decided to…",
    'The main reason is that…',
    "I know it won't be easy, but…",
    "I've thought about that.",
    "I see your point, but…",
    "You're right that…, but…",
    'What I mean is…',
    "Instead of…, I'm going to…",
    'The biggest problem might be…',
    "Why don't you try it too?",
  ],
  requirements: ['IV.4', 'IV.9', 'VI.3', 'VI.4', 'VI.5', 'VI.8'],
};

export const stimulus: StimulusTask = {
  id: 'nauka-technika-material',
  title: 'Urządzenie dla dziadków',
  instructionPl:
    'Twoi dziadkowie chcą, żeby technologia ułatwiła im codzienne życie. Masz za zadanie wybrać urządzenie, które im polecisz.',
  bulletsPl: [
    'Wybierz to urządzenie, które Twoim zdaniem będzie dla nich najbardziej przydatne, i uzasadnij swój wybór.',
    'Wyjaśnij, dlaczego odrzucasz pozostałe propozycje.',
  ],
  options: [
    {
      image: '/images/stimulus/nauka-technika-a.webp',
      alt: 'Starsze małżeństwo w salonie rozmawia z wnukami przez tablet w czasie wideorozmowy.',
    },
    {
      image: '/images/stimulus/nauka-technika-b.webp',
      alt: 'Robot sprzątający odkurza podłogę, a starszy mężczyzna czyta gazetę w fotelu.',
    },
    {
      image: '/images/stimulus/nauka-technika-c.webp',
      alt: 'Starsza kobieta na spacerze sprawdza smartwatch na nadgarstku.',
    },
  ],
  questions: [
    'Why do some older people find it difficult to use modern technology?',
    'Do you think young people should teach older people how to use the Internet? (Why? / Why not?)',
    'Which invention has changed our lives the most? (Why?)',
    'What are the dangers of sharing too much personal information online?',
  ],
  modelAnswer: {
    chosen: 0,
    choice:
      "I'd recommend the tablet from the first photo. The most important reason is that my grandparents could see their grandchildren, not only hear them. My cousins live abroad, so video calls would make my grandparents feel much less lonely. Besides, a tablet has a big screen, so it's easier for older people to use than a smartphone with tiny letters. It can also do many other things: they could read the news, look at family photos or find new recipes. I could install the apps for them and show them how to use them.",
    rejection:
      "I wouldn't choose the robot vacuum cleaner. It's useful, but it does only one job, and my grandparents like doing the housework themselves because it keeps them active. As for the smartwatch, it can check your heart rate, but the screen is very small and it has lots of functions, so I think they would find it confusing. It's better for people who do a lot of sport.",
    answers: [
      "I think it's because they didn't grow up with computers and smartphones, so everything is new to them. Devices change very quickly, and when they finally learn one app, a new version comes out. Some older people also have problems with their eyesight, so small buttons are difficult for them. And many are afraid of making mistakes.",
      "Yes, definitely. Young people are usually very good with technology and they can explain things patiently, step by step. It's also a nice way to spend time together. My grandma learnt to send messages because I showed her a few times, and now she writes to me every day. I think both sides learn something.",
      "In my opinion, it's the Internet. Thanks to it, we can find information in a few seconds, study online, shop and talk to people all over the world. During the pandemic, students even had lessons from home. Of course, it has some disadvantages too, but it's hard to imagine our lives without it now.",
      "If people post their address, phone number or holiday photos online, criminals can use this information. They can steal someone's identity or even break into a house while the family is away. Young people also forget that photos and comments stay on the Internet for years, and they might cause problems later, for example when they apply for a job.",
    ],
  },
  usefulPhrases: [
    "I'd recommend… because…",
    'The most important reason is that…',
    'Besides, …',
    'It would be easier for them to…',
    "It's useful, but…",
    'It does only one thing.',
    'I think they would find it…',
    "It's better for people who…",
    "That's why I think…",
    'In my opinion, …',
  ],
  requirements: ['IV.1', 'IV.6', 'IV.8', 'VIII.1'],
};
