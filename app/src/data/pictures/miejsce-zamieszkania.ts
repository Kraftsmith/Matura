import type { PictureDescriptionData } from '../../types';

/** Pictures of the lessons of Miejsce zamieszkania (Spec - Lekcje w 13 modułach §4): the module's own picture stands in lesson 3. */

export const streetPicture: PictureDescriptionData = {
  id: 'dom-foto-2',
  imageSrc: '/images/vocab/miejsce-zamieszkania-2-street.webp',
  imageAlt: 'A quiet street in a small town with old cottages, a detached house and a block of flats, two children on bikes and a woman at the door of a corner shop',
  title: 'Ulica w małym mieście',
  situation: 'Spokojna ulica, przy której stoją domy różnych typów. Dzieci jadą na rowerach, a sprzedawczyni macha do nich sprzed sklepu.',
  steps: [
    {
      stepName: 'Introduction',
      stepNamePl: 'Wprowadzenie', stepNameRu: 'Вступление',
      description: 'Jedno zdanie o tym, co widać.',
      recommendedPhrases: ['In this picture, I can see…', 'The picture shows a street in…'],
      modelExample: 'In this picture, I can see a quiet street in a small town.',
    },
    {
      stepName: 'Place and background',
      stepNamePl: 'Miejsce i tło', stepNameRu: 'Место и фон',
      description: 'Jakie domy stoją przy ulicy i gdzie dokładnie, z „there is” i „there are”.',
      recommendedPhrases: ['On the left, there is a row of…', 'On the right, there is…', 'In the background, there is…'],
      modelExample: 'On the left, there is a row of old cottages with colourful doors, and next to them there is a small corner shop. On the right, there is a modern detached house with a garden. In the background, there is a block of flats and some trees.',
    },
    {
      stepName: 'People and appearance',
      stepNamePl: 'Osoby i wygląd', stepNameRu: 'Люди и внешность',
      description: 'Kto jest na ulicy, wiek i ubranie.',
      recommendedPhrases: ['There are two children who…', 'She looks about sixty.', 'They are wearing…'],
      modelExample: 'There are two children who look about ten. They are wearing helmets and T-shirts. The woman at the door of the shop looks about sixty. She has got short grey hair and is wearing a green apron.',
    },
    {
      stepName: 'Actions',
      stepNamePl: 'Czynności', stepNameRu: 'Действия',
      description: 'Present Continuous: co robią w tej chwili.',
      recommendedPhrases: ['The children are riding their bikes.', 'The woman is waving at them.', 'A man is watering the flowers.'],
      modelExample: 'The children are riding their bikes down the street, and the woman is waving at them. In the garden of the detached house, a man is watering the flowers.',
    },
    {
      stepName: 'Atmosphere and guesses',
      stepNamePl: 'Atmosfera i domysły', stepNameRu: 'Атмосфера и догадки',
      description: 'Pogoda, nastrój i domysły, z „might” i „must”.',
      recommendedPhrases: ['It must be summer because…', 'They might be going to…', 'The street looks peaceful.'],
      modelExample: 'It must be summer because the sun is shining and the flowers are in bloom. The street looks peaceful and there are no cars, so the children are safe. They might be going to a friend’s house, and the woman probably knows them well.',
    },
    {
      stepName: 'Opinion',
      stepNamePl: 'Opinia', stepNameRu: 'Мнение',
      description: 'Krótkie zdanie od siebie.',
      recommendedPhrases: ['Personally, I would like to live here because…', 'It reminds me of…'],
      modelExample: 'Personally, I would like to live in a place like this because people know and help each other.',
    },
  ],
  examQuestions: [
    {
      questionNumber: 1,
      questionText: 'Do you think the people in the picture like living in this street? Why? / Why not?',
      questionTextPl: 'Czy myślisz, że osoby na ilustracji lubią mieszkać przy tej ulicy? Dlaczego?', questionTextRu: 'Как ты думаешь, людям на картинке нравится жить на этой улице? Почему?',
      hints: ['How they treat each other', 'What the street is like'],
      usefulPhrases: ['They seem to know each other well.', 'It’s safe and quiet there.', 'There isn’t much traffic.'],
      modelAnswer: 'I think they do. The woman is smiling and waving at the children, so they seem to know each other well. Besides, there isn’t much traffic, so children can play outside.',
    },
    {
      questionNumber: 2,
      questionText: 'Is it better to live in a town or in the countryside? Why?',
      questionTextPl: 'Czy lepiej mieszkać w mieście, czy na wsi? Dlaczego?', questionTextRu: 'Где лучше жить: в городе или в деревне? Почему?',
      hints: ['Schools, shops and transport', 'Peace, nature and neighbours'],
      usefulPhrases: ['For me, the most important thing is…', 'In the countryside you need a car.', 'On the other hand,…'],
      modelAnswer: 'I prefer living in a town because everything is close: school, shops and my friends. In the countryside it’s quieter and the air is cleaner, but you need a car to get anywhere.',
    },
    {
      questionNumber: 3,
      questionText: 'Tell me about a situation when a neighbour helped you or your family.',
      questionTextPl: 'Opowiedz o sytuacji, gdy sąsiad lub sąsiadka pomogli Tobie albo Twojej rodzinie.', questionTextRu: 'Расскажи о случае, когда сосед или соседка помогли тебе или твоей семье.',
      hints: ['What the problem was', 'What the neighbour did and how it ended'],
      usefulPhrases: ['I couldn’t get into our flat because…', 'She let me wait at her place.', 'To thank her, we…'],
      modelAnswer: 'Last winter I forgot my keys and couldn’t get into our flat. My parents were at work and it was freezing. Our neighbour, Mrs Zielińska, let me wait at her place and made me some tea. The next day we baked her a cake to say thank you.',
    },
  ],
  fullModelAnswer:
    'In this picture, I can see a quiet street in a small town. On the left, there is a row of old cottages with colourful doors, and next to them there is a small corner shop. On the right, there is a modern detached house with a garden. In the background, there is a block of flats and some trees. There are two children who look about ten. They are wearing helmets and T-shirts. The woman at the door of the shop looks about sixty. She has got short grey hair and is wearing a green apron. The children are riding their bikes down the street, and the woman is waving at them. In the garden of the detached house, a man is watering the flowers. It must be summer because the sun is shining and the flowers are in bloom. The street looks peaceful and there are no cars, so the children are safe. They might be going to a friend’s house, and the woman probably knows them well. Personally, I would like to live in a place like this because people know and help each other.',
};

export const movingPicture: PictureDescriptionData = {
  id: 'dom-foto-3',
  imageSrc: '/images/vocab/miejsce-zamieszkania-1-flat.webp',
  imageAlt: 'A young woman carrying a cardboard box in a small attic flat with a view of old roofs',
  title: 'Przeprowadzka do mieszkania na poddaszu',
  situation: 'Młoda kobieta wnosi karton do małego mieszkania na poddaszu. Część rzeczy stoi już pod oknem.',
  steps: [
    {
      stepName: 'Introduction',
      stepNamePl: 'Wprowadzenie', stepNameRu: 'Вступление',
      description: 'Jedno zdanie o tym, kogo i co widać.',
      recommendedPhrases: ['In this picture, I can see…', 'The picture shows a young woman who…'],
      modelExample: 'In this picture, I can see a young woman who is moving into a new flat.',
    },
    {
      stepName: 'Place and background',
      stepNamePl: 'Miejsce i tło', stepNameRu: 'Место и фон',
      description: 'Jakie to mieszkanie, jakie są w nim meble i co widać za oknem.',
      recommendedPhrases: ['The flat is in the attic.', 'Through the window, you can see…', 'Behind her, there is…'],
      modelExample: 'The flat is in the attic, so the walls are sloping. Through the large window, you can see old houses with red roofs and a church tower. Behind the woman, there is a small sofa with cushions, and on the right there is a tiny kitchen.',
    },
    {
      stepName: 'Person and appearance',
      stepNamePl: 'Osoba i wygląd', stepNameRu: 'Человек и внешность',
      description: 'Wiek, włosy i ubranie.',
      recommendedPhrases: ['She looks about twenty-five.', 'Her hair is tied up in a bun.', 'She is wearing…'],
      modelExample: 'She looks about twenty-five. Her brown hair is tied up in a bun. She is wearing a striped top, grey trousers and trainers.',
    },
    {
      stepName: 'Actions',
      stepNamePl: 'Czynności', stepNameRu: 'Действия',
      description: 'Present Continuous: co robi teraz. Present Perfect: co już zrobiła.',
      recommendedPhrases: ['She is carrying a cardboard box.', 'She has already brought…', 'She hasn’t unpacked yet.'],
      modelExample: 'She is carrying a big cardboard box. She has already brought two other boxes and a backpack, which are under the window, but she hasn’t unpacked them yet.',
    },
    {
      stepName: 'Atmosphere and guesses',
      stepNamePl: 'Atmosfera i domysły', stepNameRu: 'Атмосфера и догадки',
      description: 'Nastrój i domysły, z „might” i „must”.',
      recommendedPhrases: ['She looks happy because…', 'It might be her first flat.', 'She must be tired.'],
      modelExample: 'She is smiling, so she looks happy. It might be her first flat. Perhaps she has just started university or a new job. She must be a bit tired because there is probably no lift in this building.',
    },
    {
      stepName: 'Opinion',
      stepNamePl: 'Opinia', stepNameRu: 'Мнение',
      description: 'Krótkie zdanie od siebie.',
      recommendedPhrases: ['Personally, I like this flat because…', 'I would like to have…'],
      modelExample: 'Personally, I like this flat because it is bright and cosy, although it is very small.',
    },
  ],
  examQuestions: [
    {
      questionNumber: 1,
      questionText: 'How do you think the woman is feeling? Why?',
      questionTextPl: 'Jak myślisz, jak czuje się ta kobieta? Dlaczego?', questionTextRu: 'Как ты думаешь, что чувствует эта женщина? Почему?',
      hints: ['Her face', 'What a new flat can mean to her'],
      usefulPhrases: ['She is excited about…', 'She may be a little nervous.', 'It’s a new start for her.'],
      modelAnswer: 'I think she is excited because she is smiling and looking around her new flat. She may also be a little nervous, as living alone is a big change.',
    },
    {
      questionNumber: 2,
      questionText: 'Would you like to live on your own or with flatmates in the future? Why?',
      questionTextPl: 'Czy w przyszłości chciał(a)byś mieszkać samodzielnie, czy ze współlokatorami? Dlaczego?', questionTextRu: 'Ты хотел(а) бы в будущем жить один (одна) или с соседями по квартире? Почему?',
      hints: ['Costs', 'Company, noise and housework'],
      usefulPhrases: ['It’s cheaper to share the rent.', 'I would feel lonely.', 'I need some peace and quiet.'],
      modelAnswer: 'I’d like to live with flatmates, at least at university. It’s cheaper to share the rent, and there is always somebody to talk to. But we would need clear rules about cleaning.',
    },
    {
      questionNumber: 3,
      questionText: 'Tell me about a situation when you or someone you know moved to a new place.',
      questionTextPl: 'Opowiedz o sytuacji, gdy przeprowadziłeś/przeprowadziłaś się w nowe miejsce albo zrobił to ktoś, kogo znasz.', questionTextRu: 'Расскажи о случае, когда ты или кто-то из твоих знакомых переехал на новое место.',
      hints: ['When and why it happened', 'What was difficult and how it ended'],
      usefulPhrases: ['We moved because…', 'At first I missed…', 'After a few weeks I made friends with…'],
      modelAnswer: 'Two years ago my best friend moved to Wrocław because her mum got a new job there. At first she missed our town and called me every evening. After a few weeks she joined a volleyball team and made new friends. I visit her every summer.',
    },
  ],
  fullModelAnswer:
    'In this picture, I can see a young woman who is moving into a new flat. The flat is in the attic, so the walls are sloping. Through the large window, you can see old houses with red roofs and a church tower. Behind the woman, there is a small sofa with cushions, and on the right there is a tiny kitchen. She looks about twenty-five. Her brown hair is tied up in a bun. She is wearing a striped top, grey trousers and trainers. She is carrying a big cardboard box. She has already brought two other boxes and a backpack, which are under the window, but she hasn’t unpacked them yet. She is smiling, so she looks happy. It might be her first flat. Perhaps she has just started university or a new job. She must be a bit tired because there is probably no lift in this building. Personally, I like this flat because it is bright and cosy, although it is very small.',
};
