import type { PictureDescriptionData } from '../../types';

/** Pictures of the lessons of Człowiek (Spec - Lekcje w tematach §4): the module's own picture stands in lesson 2. */

export const stationPicture: PictureDescriptionData = {
  id: 'czl-foto-2',
  imageSrc: '/images/vocab/czlowiek-1-appearance.webp',
  imageAlt: 'A man with a travel bag and a woman with a suitcase meeting on a railway platform',
  title: 'Spotkanie na dworcu',
  situation: 'Mężczyzna i kobieta spotykają się na peronie dworca kolejowego.',
  steps: [
    {
      stepName: 'Introduction',
      stepNamePl: 'Wprowadzenie', stepNameRu: 'Вступление',
      description: 'Jedno zdanie o tym, kogo i co widać.',
      recommendedPhrases: ['In this picture, I can see…', 'The picture shows two people who…'],
      modelExample: 'In this picture, I can see a man and a woman who are meeting at a railway station.',
    },
    {
      stepName: 'Place and background',
      stepNamePl: 'Miejsce i tło', stepNameRu: 'Место и фон',
      description: 'Gdzie to jest i co widać w tle.',
      recommendedPhrases: ['The scene is set at/on…', 'In the background, there is…'],
      modelExample: 'The scene is set on a platform. In the background, there is a modern white train.',
    },
    {
      stepName: 'People and appearance',
      stepNamePl: 'Osoby i wygląd', stepNameRu: 'Люди и внешность',
      description: 'Wiek, włosy, ubranie i rzeczy osobiste.',
      recommendedPhrases: ['He looks as if he is in his thirties.', 'She has got shoulder-length brown hair.', 'He is wearing…'],
      modelExample: 'The man looks about thirty. He has got short brown hair and a beard. He is wearing a green jacket and carrying a large travel bag. The woman has got shoulder-length wavy hair and freckles. She is wearing a beige coat.',
    },
    {
      stepName: 'Actions',
      stepNamePl: 'Czynności', stepNameRu: 'Действия',
      description: 'Present Continuous: co robią w tej chwili.',
      recommendedPhrases: ['They are greeting each other.', 'She is holding out her hands.'],
      modelExample: 'They are smiling and holding out their hands. The woman is laughing and looking at the man.',
    },
    {
      stepName: 'Atmosphere and guesses',
      stepNamePl: 'Atmosfera i domysły', stepNameRu: 'Атмосфера и догадки',
      description: 'Nastrój i relacja, z „might” i „look”.',
      recommendedPhrases: ['They might be…', 'They look happy because…'],
      modelExample: 'They look really happy, so they might be old friends who haven’t seen each other for a long time. I think they are going to hug each other.',
    },
    {
      stepName: 'Opinion',
      stepNamePl: 'Opinia', stepNameRu: 'Мнение',
      description: 'Krótkie zdanie od siebie.',
      recommendedPhrases: ['Personally, I like this picture because…', 'It reminds me of…'],
      modelExample: 'Personally, I like this picture because it reminds me of meeting my cousin after the holidays.',
    },
  ],
  examQuestions: [
    {
      questionNumber: 1,
      questionText: 'Why do you think the people in the picture are so happy?',
      questionTextPl: 'Jak myślisz, dlaczego osoby na ilustracji są takie szczęśliwe?', questionTextRu: 'Как ты думаешь, почему люди на картинке так счастливы?',
      hints: ['Who they might be to each other', 'How long they haven’t seen each other'],
      usefulPhrases: ['They haven’t seen each other for a long time.', 'They are going on a trip together.'],
      modelAnswer: 'I think they are old friends who haven’t seen each other for years. They are both smiling, and she can’t wait to hug him.',
    },
    {
      questionNumber: 2,
      questionText: 'How important is appearance when you meet someone for the first time?',
      questionTextPl: 'Jak ważny jest wygląd, gdy spotykasz kogoś po raz pierwszy?', questionTextRu: 'Насколько важна внешность, когда встречаешь кого-то впервые?',
      hints: ['What people notice first', 'Whether first impressions are true'],
      usefulPhrases: ['People notice clothes first.', 'It is easy to be wrong.'],
      modelAnswer: 'It’s quite important because we notice clothes and hair before anyone speaks. However, first impressions are often wrong.',
    },
    {
      questionNumber: 3,
      questionText: 'Tell me about a time when you met somebody you hadn’t seen for a long time.',
      questionTextPl: 'Opowiedz o sytuacji, gdy spotkałeś/spotkałaś kogoś, kogo dawno nie widziałeś/widziałaś.', questionTextRu: 'Расскажи о случае, когда ты встретил(а) кого-то, кого давно не видел(а).',
      hints: ['Who it was and where you met', 'How the person had changed'],
      usefulPhrases: ['I bumped into a friend from primary school.', 'I hardly recognised him.', 'She had changed a lot.'],
      modelAnswer: 'Last summer I bumped into a friend from primary school at a concert. I hardly recognised him because he had grown a lot and had a completely different haircut.',
    },
  ],
  fullModelAnswer:
    'In this picture, I can see a man and a woman who are meeting at a railway station. The scene is set on a platform. In the background, there is a modern white train. The man looks about thirty. He has got short brown hair and a beard. He is wearing a green jacket and carrying a large travel bag. The woman has got shoulder-length wavy hair and freckles. She is wearing a beige coat. They are smiling and holding out their hands. The woman is laughing and looking at the man. They look really happy, so they might be old friends who haven’t seen each other for a long time. I think they are going to hug each other. Personally, I like this picture because it reminds me of meeting my cousin after the holidays.',
};

export const robotPicture: PictureDescriptionData = {
  id: 'czl-foto-3',
  imageSrc: '/images/vocab/czlowiek-5-role-models.webp',
  imageAlt: 'A girl building a small robot at a workbench, with a portrait of a woman on the wall',
  title: 'Dziewczyna składa robota',
  situation: 'Nastolatka składa małego robota przy stole pełnym narzędzi, a na ścianie wisi portret kobiety.',
  steps: [
    {
      stepName: 'Introduction',
      stepNamePl: 'Wprowadzenie', stepNameRu: 'Вступление',
      description: 'Jedno zdanie o tym, kogo i co widać.',
      recommendedPhrases: ['In this picture, I can see…', 'The picture shows a girl who…'],
      modelExample: 'In this picture, I can see a teenage girl who is building a small robot.',
    },
    {
      stepName: 'Place and background',
      stepNamePl: 'Miejsce i tło', stepNameRu: 'Место и фон',
      description: 'Gdzie to jest, co leży na stole i co wisi na ścianie.',
      recommendedPhrases: ['She is in her room or in a workshop.', 'There are a lot of tools on the table.', 'On the wall behind her, there is…'],
      modelExample: 'She is in a bright room, perhaps her own workshop. There are a lot of tools and an open notebook with drawings on the table. On the wall behind her, there is a portrait of a woman.',
    },
    {
      stepName: 'Person and appearance',
      stepNamePl: 'Osoba i wygląd', stepNameRu: 'Человек и внешность',
      description: 'Wiek, włosy i ubranie.',
      recommendedPhrases: ['She looks about seventeen.', 'Her hair is tied back in a ponytail.', 'She is wearing…'],
      modelExample: 'The girl looks about seventeen. She has got long brown hair tied back in a ponytail, and she is wearing a plain white T-shirt.',
    },
    {
      stepName: 'Actions',
      stepNamePl: 'Czynności', stepNameRu: 'Действия',
      description: 'Present Continuous: co robi w tej chwili.',
      recommendedPhrases: ['She is holding a screwdriver.', 'She is putting the robot together.', 'She is looking at it carefully.'],
      modelExample: 'She is holding a blue screwdriver and putting the robot together. She is looking at it very carefully.',
    },
    {
      stepName: 'Atmosphere and guesses',
      stepNamePl: 'Atmosfera i domysły', stepNameRu: 'Атмосфера и догадки',
      description: 'Nastrój, cechy charakteru i kobieta z portretu, z „might” i „must”.',
      recommendedPhrases: ['She must be patient because…', 'The woman in the portrait might be…', 'She seems to…'],
      modelExample: 'She is smiling a little, so she seems to enjoy this work. She must be patient and good with her hands. The woman in the portrait might be a famous scientist who inspires her.',
    },
    {
      stepName: 'Opinion',
      stepNamePl: 'Opinia', stepNameRu: 'Мнение',
      description: 'Krótkie zdanie od siebie.',
      recommendedPhrases: ['Personally, I like this picture because…', 'I would like to try…'],
      modelExample: 'Personally, I like this picture because it shows that a hobby can teach you a lot.',
    },
  ],
  examQuestions: [
    {
      questionNumber: 1,
      questionText: 'Why do you think the girl is building a robot?',
      questionTextPl: 'Jak myślisz, dlaczego dziewczyna buduje robota?', questionTextRu: 'Как ты думаешь, почему девушка собирает робота?',
      hints: ['A hobby, a school project or a competition', 'What she wants to do in the future'],
      usefulPhrases: ['It might be a school project.', 'She may be getting ready for a competition.', 'She wants to become an engineer.'],
      modelAnswer: 'I think she is getting ready for a robot competition at school. She has got a notebook with her own drawings, so she must be really interested in it. Maybe she wants to become an engineer.',
    },
    {
      questionNumber: 2,
      questionText: 'Is it important for young people to have a role model? Why or why not?',
      questionTextPl: 'Czy to ważne, żeby młodzi ludzie mieli wzór do naśladowania? Dlaczego?', questionTextRu: 'Важно ли, чтобы у молодых людей был пример для подражания? Почему?',
      hints: ['What you can learn from such a person', 'Whether you should copy somebody'],
      usefulPhrases: ['A role model shows you that…', 'You can learn from their mistakes.', 'You shouldn’t copy everything they do.'],
      modelAnswer: 'Yes, I think it is. A role model shows you that hard work pays off, especially when something goes wrong. But you shouldn’t copy everything this person does, because you need your own goals.',
    },
    {
      questionNumber: 3,
      questionText: 'Tell me about something difficult that you or somebody you know learnt to do.',
      questionTextPl: 'Opowiedz o czymś trudnym, czego nauczyłeś/nauczyłaś się Ty lub ktoś, kogo znasz.', questionTextRu: 'Расскажи о чём-то трудном, чему научился(-ась) ты или кто-то из твоих знакомых.',
      hints: ['What it was and how long it took', 'Who helped and how it ended'],
      usefulPhrases: ['At first it was really hard.', 'It took me three months to…', 'In the end, I managed to…'],
      modelAnswer: 'Two years ago I learnt to play the guitar. At first it was really hard and my fingers hurt, so I wanted to give up. My uncle helped me every Sunday, and after three months I managed to play my first song at a family party.',
    },
  ],
  fullModelAnswer:
    'In this picture, I can see a teenage girl who is building a small robot. She is in a bright room, perhaps her own workshop. There are a lot of tools and an open notebook with drawings on the table. On the wall behind her, there is a portrait of a woman. The girl looks about seventeen. She has got long brown hair tied back in a ponytail, and she is wearing a plain white T-shirt. She is holding a blue screwdriver and putting the robot together. She is looking at it very carefully. She is smiling a little, so she seems to enjoy this work. She must be patient and good with her hands. The woman in the portrait might be a famous scientist who inspires her. Personally, I like this picture because it shows that a hobby can teach you a lot.',
};
