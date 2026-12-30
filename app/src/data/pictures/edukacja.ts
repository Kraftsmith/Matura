import type { PictureDescriptionData } from '../../types';

/** Pictures of lessons 1 and 2 of Edukacja: the module's own picture stands in lesson 3. */

export const clubPicture: PictureDescriptionData = {
  id: 'edu-foto-2',
  imageSrc: '/images/vocab/edukacja-2-robotics.webp',
  imageAlt: 'A robotics club in a school workshop: two students building a small robot at a table, a boy testing another robot on the floor and a teacher pointing at a wheel',
  title: 'Kółko robotyki',
  situation: 'Uczniowie po lekcjach budują roboty w szkolnej pracowni. Pomaga im nauczyciel.',
  steps: [
    {
      stepName: 'Introduction',
      stepNamePl: 'Wprowadzenie', stepNameRu: 'Вступление',
      description: 'Jedno zdanie o tym, co widać.',
      recommendedPhrases: ['In this picture, I can see…', 'The picture shows an after-school club…'],
      modelExample: 'In this picture, I can see a group of students at a robotics club.',
    },
    {
      stepName: 'Place and background',
      stepNamePl: 'Miejsce i tło', stepNameRu: 'Место и фон',
      description: 'Gdzie to jest i co stoi w pracowni.',
      recommendedPhrases: ['They are in a school workshop.', 'On the shelves, there are…', 'On the table, you can see…'],
      modelExample: 'They are in a school workshop. In the background, there are shelves with colourful boxes and tools. On the table, you can see a laptop, some wheels and wires, and a small robot.',
    },
    {
      stepName: 'People and appearance',
      stepNamePl: 'Osoby i wygląd', stepNameRu: 'Люди и внешность',
      description: 'Kto jest na ilustracji, wiek i ubranie.',
      recommendedPhrases: ['The students look about sixteen.', 'She has got long, curly hair.', 'The teacher is wearing…'],
      modelExample: 'The three students look about sixteen. The girl has got long, curly hair and is wearing a yellow sweatshirt, and the boy next to her is wearing glasses. The teacher is a man in his forties with a beard and a checked shirt.',
    },
    {
      stepName: 'Actions',
      stepNamePl: 'Czynności', stepNameRu: 'Действия',
      description: 'Present Continuous: co robią w tej chwili.',
      recommendedPhrases: ['The girl is holding a screwdriver.', 'The teacher is pointing at…', 'Another boy is testing…'],
      modelExample: 'The girl is holding a screwdriver and fixing a wheel to the robot, and the boy with glasses is holding the robot for her. The teacher is pointing at the wheel. Another boy is kneeling on the floor and testing a second robot.',
    },
    {
      stepName: 'Atmosphere and guesses',
      stepNamePl: 'Atmosfera i domysły', stepNameRu: 'Атмосфера и догадки',
      description: 'Nastrój i domysły, z „might” i „must”.',
      recommendedPhrases: ['They seem to be enjoying themselves.', 'They might be preparing for…', 'It must be the afternoon because…'],
      modelExample: 'Everybody is concentrating, but they seem to be enjoying themselves. It must be the afternoon because the rest of the school is empty. They might be preparing for a competition.',
    },
    {
      stepName: 'Opinion',
      stepNamePl: 'Opinia', stepNameRu: 'Мнение',
      description: 'Krótkie zdanie od siebie.',
      recommendedPhrases: ['Personally, I would like to join…', 'I think clubs like this…'],
      modelExample: 'Personally, I would like to join a club like this because you learn by doing things, not only by reading about them.',
    },
  ],
  examQuestions: [
    {
      questionNumber: 1,
      questionText: 'Do you think the students in the picture enjoy this activity? Why? / Why not?',
      questionTextPl: 'Czy myślisz, że uczniowie na ilustracji lubią te zajęcia? Dlaczego?', questionTextRu: 'Как ты думаешь, ученикам на картинке нравится это занятие? Почему?',
      hints: ['Their faces', 'What they are doing'],
      usefulPhrases: ['They look interested in…', 'They are working as a team.', 'Nobody has to be there.'],
      modelAnswer: 'I think they do. They look really interested in the robot, and they are helping each other. Besides, it’s an after-school club, so nobody has to be there.',
    },
    {
      questionNumber: 2,
      questionText: 'Should every student have to join an after-school club? Why? / Why not?',
      questionTextPl: 'Czy każdy uczeń powinien mieć obowiązek chodzenia na zajęcia pozalekcyjne? Dlaczego?', questionTextRu: 'Должен ли каждый ученик посещать кружок? Почему?',
      hints: ['New skills and friends', 'Free time and homework'],
      usefulPhrases: ['I don’t think it should be compulsory.', 'Some students live far from school.', 'If you choose a club yourself,…'],
      modelAnswer: 'I don’t think so. Clubs are a great way to make friends and learn something new, but some students live far from school or have a lot of homework. If you choose a club yourself, you will enjoy it more.',
    },
    {
      questionNumber: 3,
      questionText: 'Tell me about an interesting lesson or school activity you took part in.',
      questionTextPl: 'Opowiedz o ciekawej lekcji lub zajęciach szkolnych, w których brałeś/brałaś udział.', questionTextRu: 'Расскажи об интересном уроке или школьном занятии, в котором ты участвовал(а).',
      hints: ['When and where it was', 'What you did and why you liked it'],
      usefulPhrases: ['Last spring our teacher took us to…', 'We had to…', 'I liked it because…'],
      modelAnswer: 'Last spring our biology teacher took us to a river near our school. We had to work in pairs, take some water and look at it under a microscope. We found a lot of tiny animals. I liked it because it was much more interesting than reading about them in a textbook.',
    },
  ],
  fullModelAnswer: '',
};

export const libraryPicture: PictureDescriptionData = {
  id: 'edu-foto-3',
  imageSrc: '/images/vocab/edukacja-1-exams.webp',
  imageAlt: 'Five students revising at a table in a school library in the evening, one of them yawning',
  title: 'Wieczór przed egzaminem',
  situation: 'Pięcioro uczniów powtarza materiał w bibliotece szkolnej. Jest już ciemno, a jeden z nich ziewa.',
  steps: [
    {
      stepName: 'Introduction',
      stepNamePl: 'Wprowadzenie', stepNameRu: 'Вступление',
      description: 'Jedno zdanie o tym, kogo i co widać.',
      recommendedPhrases: ['In this picture, I can see…', 'The picture shows five students who…'],
      modelExample: 'In this picture, I can see five students who are studying together in a library.',
    },
    {
      stepName: 'Place and background',
      stepNamePl: 'Miejsce i tło', stepNameRu: 'Место и фон',
      description: 'Jak wygląda biblioteka, co leży na stole i co widać za oknem.',
      recommendedPhrases: ['In the background, there are…', 'On the table, there are…', 'It’s getting dark outside.'],
      modelExample: 'In the background, there are bookshelves full of books. On the table, there are two laptops, some notebooks, a few mugs and a bottle of water. It’s getting dark outside, so the lamps are on.',
    },
    {
      stepName: 'People and appearance',
      stepNamePl: 'Osoby i wygląd', stepNameRu: 'Люди и внешность',
      description: 'Wiek, włosy i ubranie.',
      recommendedPhrases: ['They look about eighteen.', 'The girl has got a ponytail.', 'The boy on the right is wearing…'],
      modelExample: 'They look about eighteen. The girl in the middle has got a ponytail and is wearing a beige cardigan. The boy next to her has got curly hair and glasses. The boy on the right is wearing a blue jumper.',
    },
    {
      stepName: 'Actions',
      stepNamePl: 'Czynności', stepNameRu: 'Действия',
      description: 'Present Continuous: co robi każda osoba.',
      recommendedPhrases: ['He is taking notes.', 'She is reading a book.', 'The boy on the left is yawning.'],
      modelExample: 'The boy with glasses is taking notes, the girl is reading a book, and the boy in the red hoodie is reading too. The boy in the blue jumper is typing on his laptop. The boy on the left is yawning and stretching.',
    },
    {
      stepName: 'Atmosphere and guesses',
      stepNamePl: 'Atmosfera i domysły', stepNameRu: 'Атмосфера и догадки',
      description: 'Nastrój i domysły, z „might” i „must”.',
      recommendedPhrases: ['They must be tired because…', 'They might have an exam…', 'The girl looks bored.'],
      modelExample: 'They might have an important exam tomorrow. They must be tired because it’s late and they have probably been there for hours. The girl looks a bit bored.',
    },
    {
      stepName: 'Opinion',
      stepNamePl: 'Opinia', stepNameRu: 'Мнение',
      description: 'Krótkie zdanie od siebie.',
      recommendedPhrases: ['Personally, I prefer studying…', 'I think they should…'],
      modelExample: 'Personally, I think they should go home and get some sleep. If you are tired, you won’t remember much.',
    },
  ],
  examQuestions: [
    {
      questionNumber: 1,
      questionText: 'How do you think the boy on the left is feeling? Why?',
      questionTextPl: 'Jak myślisz, jak czuje się chłopak po lewej stronie? Dlaczego?', questionTextRu: 'Как ты думаешь, что чувствует парень слева? Почему?',
      hints: ['What he is doing', 'What time of day it is'],
      usefulPhrases: ['He looks exhausted.', 'He can’t concentrate any more.', 'He probably got up early.'],
      modelAnswer: 'I think he is exhausted because he is yawning and he isn’t looking at his notes. It’s already dark, so he has probably been studying since the afternoon and can’t concentrate any more.',
    },
    {
      questionNumber: 2,
      questionText: 'Are exams a good way to check what students know? Why? / Why not?',
      questionTextPl: 'Czy egzaminy to dobry sposób na sprawdzenie wiedzy uczniów? Dlaczego?', questionTextRu: 'Экзамены — хороший способ проверить знания учеников? Почему?',
      hints: ['The same rules for everybody', 'Stress and one bad day'],
      usefulPhrases: ['Everybody gets the same tasks.', 'Some people get very nervous.', 'Projects can show more.'],
      modelAnswer: 'In my opinion, they are useful but not perfect. Everybody gets the same tasks, so exams are quite fair. On the other hand, some people get very nervous and forget everything. Projects can show more of what a student can do.',
    },
    {
      questionNumber: 3,
      questionText: 'Tell me about a situation when you or someone you know was preparing for an important exam.',
      questionTextPl: 'Opowiedz o sytuacji, gdy przygotowywałeś/przygotowywałaś się do ważnego egzaminu albo robił to ktoś, kogo znasz.', questionTextRu: 'Расскажи о том, как ты или кто-то из твоих знакомых готовился к важному экзамену.',
      hints: ['What exam it was and how the person studied', 'What happened in the end'],
      usefulPhrases: ['Two years ago my sister…', 'She studied for two hours every day.', 'In the end, she passed.'],
      modelAnswer: 'Two years ago my sister was preparing for her driving test. She studied the rules for two hours every day, and I asked her questions at dinner. The night before the test she couldn’t sleep, but in the end she passed. She was so happy that she took us all for pizza.',
    },
  ],
  fullModelAnswer: '',
};

/** The full answer is the steps read one after another. */
for (const picture of [clubPicture, libraryPicture]) picture.fullModelAnswer = picture.steps.map((s) => s.modelExample).join(' ');
