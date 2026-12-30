import type { RolePlayTask, StimulusTask } from '../../types/index.ts';

export const rolePlay: RolePlayTask = {
  id: 'edukacja-rola',
  title: 'Zapisy na kurs przygotowujący do egzaminu',
  situationPl:
    'W czasie pobytu w Londynie postanowiłeś/postanowiłaś zapisać się na kurs przygotowujący do międzynarodowego egzaminu z języka angielskiego. Rozmawiasz na ten temat z pracownikiem/pracownicą szkoły językowej.',
  elementsPl: ['Cel nauki', 'Poziom znajomości języka', 'Godziny zajęć', 'Forma zajęć'],
  examinerRolePl:
    'Jest Pan pracownikiem/Pani pracownicą szkoły językowej w Londynie. Zdający chce się zapisać na kurs przygotowujący do międzynarodowego egzaminu z języka angielskiego. Rozmowę rozpoczyna zdający. W zależności od tego, jak potoczy się rozmowa, proszę włączyć do rozmowy wszystkie/wybrane punkty.' +
    '\n• Proszę poprosić zdającego o dokładniejsze objaśnienie jakiejś kwestii.' +
    '\n• Proszę grzecznie nie zgodzić się ze zdającym tak, aby musiał podać kolejne argumenty lub zaproponować inne rozwiązanie.' +
    '\n• Proponuje Pan/Pani zdającemu test poziomujący.' +
    '\n• Informuje Pan/Pani, że grupa w terminie wybranym przez zdającego jest już pełna.' +
    '\n• Poleca Pan/Pani kurs online jako tańszy i wygodniejszy.',
  examinerLines: [
    { element: 0, text: 'Good morning. Of course, we have several exam courses. Why do you need the certificate?' },
    { text: 'I see. Could you tell me a bit more about that? Do you need a particular result?' },
    { element: 1, text: 'OK. And how good is your English at the moment?' },
    { text: "Well, you speak very well, but I'd still like you to take a short placement test. Is that all right?" },
    { element: 2, text: 'Great. Now, when would you like to have your classes?' },
    { text: "I'm afraid the group at that time is already full. Could you come at a different time?" },
    { element: 3, text: 'Fine. Would you prefer to study in the classroom or online? The online course is a bit cheaper.' },
    { text: 'Are you sure? A lot of our students say online lessons are more convenient.' },
    { text: "All right. I'll put your name down. Is there anything else you'd like to know?" },
  ],
  modelDialogue: [
    {
      speaker: 'candidate',
      text: "Good morning. I'd like to sign up for a course that prepares students for an international English exam. Could you help me, please?",
    },
    { speaker: 'examiner', text: 'Good morning. Of course, we have several exam courses. Why do you need the certificate?' },
    {
      speaker: 'candidate',
      text: "I'm planning to study at a university in the Netherlands next year, and all the courses there are taught in English. So they want a certificate that shows my level.",
    },
    { speaker: 'examiner', text: 'I see. Could you tell me a bit more about that? Do you need a particular result?' },
    {
      speaker: 'candidate',
      text: "Yes, I need at least B2, but I'd like to get C1, because then I could also apply for a scholarship. That's why I want to prepare properly.",
    },
    { speaker: 'examiner', text: 'OK. And how good is your English at the moment?' },
    {
      speaker: 'candidate',
      text: "I think it's quite good. I've been learning English for ten years, and I passed my school exams with good marks. My speaking is fine, but I make mistakes in writing, especially in formal letters.",
    },
    {
      speaker: 'examiner',
      text: "Well, you speak very well, but I'd still like you to take a short placement test. Is that all right?",
    },
    {
      speaker: 'candidate',
      text: "Yes, of course, that's a good idea. Then I'll know exactly what I need to work on. Can I do it today?",
    },
    { speaker: 'examiner', text: 'Great. Now, when would you like to have your classes?' },
    {
      speaker: 'candidate',
      text: "I'd prefer evening classes, because I work in a café from nine to four. Two or three evenings a week would be perfect.",
    },
    { speaker: 'examiner', text: "I'm afraid the evening group is already full. Could you come at a different time?" },
    {
      speaker: 'candidate',
      text: "Oh, that's a pity. Do you have any classes at the weekend? If not, I could ask my boss to let me start work later and come in the morning.",
    },
    {
      speaker: 'examiner',
      text: 'Yes, we have a group on Saturday mornings. Would you prefer to study in the classroom or online? The online course is a bit cheaper.',
    },
    {
      speaker: 'candidate',
      text: "I'd rather study in the classroom. I need to practise speaking with other people, and I find it hard to concentrate at home.",
    },
    { speaker: 'examiner', text: 'Are you sure? A lot of our students say online lessons are more convenient.' },
    {
      speaker: 'candidate',
      text: "I understand, but the speaking part of the exam is face to face, so I think it's better to practise like that. Besides, I'd like to meet other students here. So could you put my name down for the classroom course, please?",
    },
  ],
  usefulPhrases: [
    "I'd like to sign up for…",
    'Could you help me, please?',
    "I'm planning to… / That's why I want to…",
    "I've been learning English for… years.",
    "I'd prefer… because… / I'd rather…",
    "Oh, that's a pity. Do you have any…?",
    'I understand, but…',
    'Could you tell me how much it costs?',
    'Thank you very much for your help.',
  ],
  requirements: ['VI.3', 'VI.5', 'VI.8', 'VI.14', 'VI.15'],
};

export const stimulus: StimulusTask = {
  id: 'edukacja-material',
  title: 'Zmiana w szkole',
  instructionPl:
    'Rada rodziców ma pieniądze na jedną zmianę w Twojej szkole. Masz za zadanie wybrać propozycję, którą poprzesz.',
  bulletsPl: [
    'Wybierz tę propozycję, która, Twoim zdaniem, przyniesie uczniom najwięcej korzyści, i uzasadnij swój wybór.',
    'Wyjaśnij, dlaczego odrzucasz pozostałe propozycje.',
  ],
  options: [
    {
      image: '/images/stimulus/edukacja-a.webp',
      alt: 'Nowoczesna pracownia komputerowa: uczniowie pracują w parach przy nowych laptopach.',
    },
    {
      image: '/images/stimulus/edukacja-b.webp',
      alt: 'Strefa relaksu na szkolnym korytarzu: uczniowie siedzą na pufach wśród roślin, czytają, słuchają muzyki i rozmawiają.',
    },
    {
      image: '/images/stimulus/edukacja-c.webp',
      alt: 'Szkolny ogród: uczniowie z nauczycielką sadzą i podlewają rośliny w drewnianych skrzyniach, w tle stoi szklarnia.',
    },
  ],
  questions: [
    'Do you think students in Poland have too much homework? (Why? / Why not?)',
    'How can modern technology help students learn?',
    'Should schools spend more time teaching practical skills, such as managing money? (Why? / Why not?)',
    'Would you like to study abroad in the future? (Why? / Why not?)',
  ],
  modelAnswer: {
    chosen: 1,
    choice:
      "I'd support the second idea, the relaxation zone in the corridor. First of all, students spend seven or eight hours a day at school, and many of us feel stressed and tired. A comfortable place where you can sit down, read or listen to music would help us relax between lessons. Secondly, at the moment there's nowhere to sit during the breaks, so people just stand in the corridors looking at their phones. A zone like this would help students from different classes talk and get to know each other. Finally, it isn't very expensive, so there might even be some money left.",
    rejection:
      "I rejected the computer lab because most students already have laptops or smartphones, and our school has a computer room, even if it's quite old. I also decided against the school garden. It's a nice idea, but it would only be useful in spring and early autumn, and in the summer holidays nobody would look after the plants, so they would probably die.",
    answers: [
      "In my opinion, yes, sometimes we do. After seven lessons we often have to do homework in four or five subjects, so there's no time for sport or hobbies. I think homework is useful when it helps you practise, but teachers should talk to each other so that we don't get everything on the same day.",
      "Technology can make learning more interesting. For example, there are apps for learning vocabulary, and you can watch videos that explain difficult topics in maths or physics. Online tests also show you your mistakes immediately. However, students need to be careful, because it's very easy to get distracted by social media.",
      "Yes, definitely. When young people finish school, many of them don't know how to plan a budget, pay bills or understand a bank loan. Academic subjects are important, of course, but practical skills are needed by everyone in adult life, whatever job they choose. Schools could, for example, organise workshops with people from banks or let students run a small school shop.",
      "Yes, I'd love to study in Ireland or the Netherlands. I think it would be a great way to improve my English and to become more independent. I'd also meet people from all over the world. On the other hand, it's expensive, and I'd probably miss my family and friends, so I haven't decided yet.",
    ],
  },
  usefulPhrases: [
    "I'd support the… idea because…",
    'First of all… Secondly… Finally…',
    'It would help students to…',
    "At the moment there's nowhere to…",
    "It isn't very expensive, so…",
    'I rejected… because…',
    "I also decided against… It's a nice idea, but…",
    'It would only be useful in…',
    'In my opinion… / However…',
  ],
  requirements: ['IV.1', 'IV.6', 'IV.8', 'VIII.1'],
};
