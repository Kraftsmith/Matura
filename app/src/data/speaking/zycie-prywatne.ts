import type { RolePlayTask, StimulusTask } from '../../types/index.ts';

export const rolePlay: RolePlayTask = {
  id: 'zycie-prywatne-rola',
  title: 'Zaproszenie na święta w Polsce',
  situationPl:
    'Zapraszasz kolegę/koleżankę z Anglii, którego/którą poznałeś/poznałaś podczas wymiany uczniowskiej, na święta Bożego Narodzenia do swojego domu w Polsce. Rozmawiacie na ten temat.',
  elementsPl: ['Termin przyjazdu', 'Członkowie rodziny', 'Świąteczne tradycje', 'Prezenty'],
  examinerRolePl:
    'Jest Pan kolegą/Pani koleżanką zdającego z Anglii. Zdający zaprasza Pana/Panią na święta Bożego Narodzenia do swojego domu w Polsce. Rozmowę rozpoczyna zdający. W zależności od tego, jak potoczy się rozmowa, proszę włączyć do rozmowy wszystkie/wybrane punkty.' +
    '\n• Proszę poprosić zdającego o dokładniejsze objaśnienie jakiejś kwestii.' +
    '\n• Proszę grzecznie nie zgodzić się ze zdającym tak, aby musiał podać kolejne argumenty lub zaproponować inne rozwiązanie.' +
    '\n• Chce Pan/Pani przyjechać dopiero po świętach.' +
    '\n• Obawia się Pan/Pani, że nie porozumie się z rodziną zdającego.' +
    '\n• Chce Pan/Pani kupić drogie prezenty dla wszystkich członków rodziny.',
  examinerLines: [
    {
      element: 0,
      text: "Christmas in Poland? That's so kind of you! But I usually spend Christmas Day with my family. Could I come a few days later?",
    },
    { text: 'Hmm, I see. But why is that day so important for you?' },
    { element: 1, text: "OK, I'll talk to my parents. So who will be at your house?" },
    { text: "They sound lovely! I'm a bit worried, though, because I don't speak any Polish. How will I talk to your family?" },
    { element: 2, text: "That makes me feel better. What traditions do you have? I don't want to do anything wrong." },
    { text: "That sounds interesting. Could you explain that a bit more? I've never heard of it." },
    { element: 3, text: "By the way, I'd like to bring presents for everyone. I was thinking of something quite expensive." },
    { text: "But I really want to thank your family for inviting me. Don't you think a small present is a bit rude?" },
    { text: "OK, you've convinced me. I can't wait to see Poland in winter!" },
  ],
  modelDialogue: [
    {
      speaker: 'candidate',
      text: "Hi Emma! I've got a question for you. Would you like to spend Christmas with my family in Poland this year? My parents have already said yes.",
    },
    {
      speaker: 'examiner',
      text: "Christmas in Poland? That's so kind of you! But I usually spend Christmas Day with my family. Could I come a few days later?",
    },
    {
      speaker: 'candidate',
      text: "I understand, but the most important day for us is Christmas Eve, the twenty-fourth. Could you come on the twenty-third? You could fly back on the twenty-sixth and still be home for New Year.",
    },
    { speaker: 'examiner', text: 'Hmm, I see. But why is Christmas Eve so important for you?' },
    {
      speaker: 'candidate',
      text: "Because that's when we have our big family dinner and open the presents. On the twenty-fifth we mostly rest and visit relatives, so you'd miss the best part.",
    },
    { speaker: 'examiner', text: "OK, I'll talk to my parents. So who will be at your house?" },
    {
      speaker: 'candidate',
      text: "Quite a lot of people! My parents, my little brother, my grandparents and my aunt with her husband and two kids. It'll be a bit noisy, but very friendly.",
    },
    {
      speaker: 'examiner',
      text: "That's a lot of people! I'm a bit worried, because I don't speak any Polish. How will I talk to them?",
    },
    {
      speaker: 'candidate',
      text: "Don't worry. My parents and my cousins speak English quite well, and I'll translate for my grandparents. Besides, my grandma will just keep giving you food, so you won't need many words!",
    },
    {
      speaker: 'examiner',
      text: "That makes me feel better. What traditions do you have? I don't want to do anything wrong.",
    },
    {
      speaker: 'candidate',
      text: "Well, we start dinner when we see the first star in the sky. Before we eat, we share a thin white wafer and wish each other all the best. There are twelve dishes, but no meat, and we always leave one extra place at the table.",
    },
    { speaker: 'examiner', text: "An extra place? Could you explain that a bit more? I've never heard of it." },
    {
      speaker: 'candidate',
      text: "It's for an unexpected guest, someone who is alone at Christmas. It's a very old tradition. This year that guest will be you!",
    },
    {
      speaker: 'examiner',
      text: "By the way, I'd like to bring presents for everyone. I was thinking of something quite expensive.",
    },
    {
      speaker: 'candidate',
      text: "That's really nice, but please don't. My family wouldn't feel comfortable with expensive gifts. Maybe just bring some English tea or biscuits.",
    },
    {
      speaker: 'examiner',
      text: "But I really want to thank your family for inviting me. Don't you think a small present is a bit rude?",
    },
    {
      speaker: 'candidate',
      text: "Not at all. In Poland it's the thought that counts. If you want to do something special, you could make an English Christmas pudding for us. My mum would love that!",
    },
  ],
  usefulPhrases: [
    'Would you like to spend Christmas with us?',
    'I understand, but the most important day for us is…',
    'Could you come on…?',
    "Don't worry. I'll translate for…",
    'We always… / There is a tradition that…',
    "It's a very old tradition.",
    "That's really nice, but please don't.",
    "It's the thought that counts.",
    'If you want to…, you could…',
    "I'm sure you'll love it.",
  ],
  requirements: ['IV.1', 'VI.3', 'VI.4', 'VI.7', 'VI.8'],
};

export const stimulus: StimulusTask = {
  id: 'zycie-prywatne-material',
  title: 'Urodziny przyjaciela',
  instructionPl:
    'Chcesz zorganizować przyjęcie urodzinowe dla swojego najlepszego przyjaciela. Masz za zadanie wybrać pomysł na to przyjęcie.',
  bulletsPl: [
    'Wybierz ten pomysł, który, Twoim zdaniem, najbardziej spodoba się przyjacielowi, i uzasadnij swój wybór.',
    'Wyjaśnij, dlaczego odrzucasz pozostałe propozycje.',
  ],
  options: [
    {
      image: '/images/stimulus/zycie-prywatne-a.webp',
      alt: 'Przyjaciele grają w kręgle; jeden z nich cieszy się ze strącenia wszystkich kręgli, a pozostali się śmieją.',
    },
    {
      image: '/images/stimulus/zycie-prywatne-b.webp',
      alt: 'Kameralna kolacja w domu: przyjaciele siedzą przy stole z domowym jedzeniem i tortem urodzinowym ze świeczkami.',
    },
    {
      image: '/images/stimulus/zycie-prywatne-c.webp',
      alt: 'Przyjaciele siedzą wieczorem przy ognisku nad jeziorem, a jeden z nich gra na gitarze.',
    },
  ],
  questions: [
    'What qualities should a good friend have? (Why?)',
    'Do you prefer celebrating your birthday with your family or with your friends? (Why?)',
    'Why do some people spend a lot of money on parties and celebrations?',
    'Do you think social media helps people stay close to their friends? (Why? / Why not?)',
  ],
  modelAnswer: {
    chosen: 2,
    choice:
      "I'd choose the third idea, the campfire by the lake. First of all, my best friend's birthday is in July, so the weather should be warm, and he loves spending time outdoors. Secondly, a campfire is a great place to talk, sing and tell stories, so everybody can relax and have fun together. He plays the guitar himself, so he'd really enjoy it. Finally, it's quite cheap. We'd only need some sausages, bread and drinks, and it would be a party he'd remember for a long time.",
    rejection:
      "I rejected the bowling party because it's quite expensive, and not everyone likes games where you compete. Some people would just sit and watch, which isn't much fun. I also decided against the dinner at home. It looks cosy, but it's a bit ordinary, and someone would have to spend the whole day cooking and then cleaning up after the party.",
    answers: [
      "In my opinion, a good friend should be honest and loyal. He or she should tell you the truth, even when it's not what you want to hear. A good friend is also someone you can count on when you have problems. For example, my best friend helped me a lot when my grandfather was ill.",
      "These days I prefer celebrating with my friends, because we can do what we like, for example go to the cinema or have a party. But I always have a small celebration with my family too. My mum bakes my favourite cake, and my grandparents come for dinner. Both are important to me.",
      "I think they want to make the day really special and remember it for a long time, so they book a restaurant, hire a DJ or buy lots of decorations. Social media plays a role too, because people like posting photos of amazing parties and don't want to look worse than their friends. In my opinion, though, a good party doesn't have to be expensive. What matters most is the people you celebrate with.",
      "Partly, yes. It's easy to send a message or a photo to a friend who lives in another city, and you know what's happening in their life. However, I don't think it can replace meeting in person. When you only chat online, it's easy to misunderstand someone, and you can't give them a hug when they're sad.",
    ],
  },
  usefulPhrases: [
    "I'd choose the… idea because…",
    'First of all… Secondly… Finally…',
    'He loves… / He would really enjoy…',
    "It's quite cheap / expensive.",
    'It would be a party he would remember for a long time.',
    'I rejected… because…',
    'I also decided against… It looks…, but…',
    'Not everyone likes…',
    'In my opinion… / Partly, yes. However…',
  ],
  requirements: ['IV.1', 'IV.5', 'IV.6', 'IV.8', 'VIII.1'],
};
