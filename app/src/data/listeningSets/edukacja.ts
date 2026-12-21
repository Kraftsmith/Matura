import type { ListeningSet } from '../../types/index.ts';

/** Listening sets for „edukacja” (Spec - Egzamin i luki §9, stage 5.7). Texts written for this course, not taken from CKE papers. */
export const sets: ListeningSet[] = [
  {
    id: 'edu-sl-1',
    level: 'P',
    format: 'multiple-choice',
    title: 'Szkolne sprawy',
    instructionPl:
      'Usłyszysz dwukrotnie trzy teksty. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania. Zaznacz literę A, B albo C.',
    requirements: ['II.4', 'II.5', 'II.7'],
    readingSeconds: 60,
    recordings: [
      {
        id: 'edu-sl-1-r1',
        label: 'Tekst 1',
        lines: [
          {
            speaker: 'Teacher',
            voice: 'gb-m-2',
            text: 'Good morning, students. This is Mr Hughes with an important message for all final-year students. The mock exam in English, which was planned for next Monday, has been moved to Wednesday, because the sports hall is needed for the regional volleyball tournament. The exam will take place in classrooms twelve and fourteen instead. Please arrive at a quarter to nine, not at nine, so that we can check your names. Remember that phones must be left in your lockers. Dictionaries are not allowed, but you may bring a bottle of water. Good luck!',
          },
        ],
      },
      {
        id: 'edu-sl-1-r2',
        label: 'Tekst 2',
        lines: [
          { speaker: 'Amy', voice: 'gb-f-1', text: 'Tom, have you signed up for any after-school clubs yet? The list closes on Friday.' },
          { speaker: 'Tom', voice: 'gb-m-1', text: 'Not yet. I wanted to join the robotics club, but it’s on Tuesdays and Thursdays, and I’ve got football training then.' },
          { speaker: 'Amy', voice: 'gb-f-1', text: 'What about the debating club? It’s on Wednesdays.' },
          { speaker: 'Tom', voice: 'gb-m-1', text: 'Debating? Me? I’d be terrible at it. I go red when I have to speak in front of the class.' },
          { speaker: 'Amy', voice: 'gb-f-1', text: 'That’s exactly why you should try it! Mrs Patel says it’s the best way to become more confident. And it helps with the speaking exam, too.' },
          { speaker: 'Tom', voice: 'gb-m-1', text: 'Hmm, you’ve got a point. The speaking exam really worries me. OK, I’ll give it a go, but only if you come with me.' },
          { speaker: 'Amy', voice: 'gb-f-1', text: 'Deal. Let’s put our names down at lunch.' },
        ],
      },
      {
        id: 'edu-sl-1-r3',
        label: 'Tekst 3',
        lines: [
          {
            speaker: 'Lily',
            voice: 'gb-f-2',
            text: 'Hi guys, welcome back to my channel! Today I want to talk about how I revise for tests, because lots of you asked about it in the comments. For years I just read my notes again and again, and I always forgot everything the next day. Then my biology teacher gave me a tip: explain the topic to someone else. So now, every evening, I teach my little brother what I learnt at school. He’s only ten, so I have to use really simple words, and if I can’t explain something, I know I haven’t understood it myself. My grades have gone up a lot since September. Next week I’ll show you how I make my flashcards, so don’t forget to subscribe!',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        recordingId: 'edu-sl-1-r1',
        prompt: 'Why has the date of the mock exam changed?',
        options: [
          'Classrooms twelve and fourteen are not free on Monday.',
          'The room where it was planned is needed for a sports event.',
          'The students asked for more time to prepare.',
        ],
        answer: 'B',
        evidence: 'because the sports hall is needed for the regional volleyball tournament',
        explanation: {
          pl: 'Sala gimnastyczna będzie zajęta przez turniej siatkówki. Sale 12 i 14 to nowe miejsce egzaminu, a nie przyczyna zmiany, więc A nie pasuje.',
          ru: 'Спортзал занят турниром по волейболу. Кабинеты 12 и 14 — новое место экзамена, а не причина переноса, поэтому A не подходит.',
        },
      },
      {
        id: '2',
        recordingId: 'edu-sl-1-r1',
        prompt: 'What are students allowed to bring to the exam?',
        options: ['A phone, if it is switched off.', 'A dictionary.', 'Something to drink.'],
        answer: 'C',
        evidence: 'Dictionaries are not allowed, but you may bring a bottle of water.',
        explanation: {
          pl: 'Wolno wziąć butelkę wody. Telefony zostają w szafkach, a słowniki są zabronione.',
          ru: 'Можно взять бутылку воды. Телефоны остаются в шкафчиках, словари запрещены.',
        },
      },
      {
        id: '3',
        recordingId: 'edu-sl-1-r2',
        prompt: 'Why can’t Tom join the robotics club?',
        options: ['The list of names is already closed.', 'It meets when he has another activity.', 'He thinks he would be terrible at it.'],
        answer: 'B',
        evidence: 'it’s on Tuesdays and Thursdays, and I’ve got football training then',
        explanation: {
          pl: 'W te dni Tom ma trening piłki nożnej. Lista zamyka się dopiero w piątek (A), a „I’d be terrible at it” Tom mówi o klubie debat (C).',
          ru: 'В эти дни у Тома футбол. Список закрывается только в пятницу (A), а «I’d be terrible at it» Том говорит о дебатах (C).',
        },
      },
      {
        id: '4',
        recordingId: 'edu-sl-1-r2',
        prompt: 'In the end, Tom',
        options: ['agrees to try a new activity on one condition.', 'decides not to join any club this year.', 'asks Mrs Patel to help him with the speaking exam.'],
        answer: 'A',
        evidence: 'OK, I’ll give it a go, but only if you come with me.',
        explanation: {
          pl: 'Tom zgadza się spróbować debat pod warunkiem, że Amy pójdzie z nim (II.7, wnioskowanie). O pani Patel wspomina tylko Amy, a Tom nie prosi nauczycielki o pomoc.',
          ru: 'Том соглашается попробовать дебаты при условии, что Эми пойдёт с ним. О миссис Патель упоминает только Эми, а Том к ней за помощью не обращается.',
        },
      },
      {
        id: '5',
        recordingId: 'edu-sl-1-r3',
        prompt: 'Where can you most probably hear this text?',
        options: ['On a video website.', 'During a biology lesson.', 'In a radio interview with a teacher.'],
        answer: 'A',
        evidence: 'welcome back to my channel',
        explanation: {
          pl: 'Dziewczyna wita widzów swojego kanału i prosi o subskrypcję (II.4, kontekst wypowiedzi). Nauczyciel biologii jest tylko wspomniany.',
          ru: 'Девушка приветствует зрителей своего канала и просит подписаться. Учитель биологии только упоминается.',
        },
      },
      {
        id: '6',
        recordingId: 'edu-sl-1-r3',
        prompt: 'What has helped Lily most with her revision?',
        options: ['Reading her notes many times.', 'Explaining what she has learnt to another person.', 'Making flashcards.'],
        answer: 'B',
        evidence: 'So now, every evening, I teach my little brother what I learnt at school. He’s only ten, so I have to use really simple words, and if I can’t explain something, I know I haven’t understood it myself. My grades have gone up a lot since September.',
        explanation: {
          pl: 'Lily tłumaczy materiał młodszemu bratu i od tego czasu ma lepsze oceny. Czytanie notatek nie pomagało (A), a o fiszkach opowie dopiero za tydzień (C).',
          ru: 'Лили объясняет материал младшему брату, и оценки выросли. Перечитывание конспектов не помогало (A), а о карточках она расскажет только через неделю (C).',
        },
      },
    ],
  },
];
