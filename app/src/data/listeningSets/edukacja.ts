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
  {
    id: 'edu-sl-2',
    level: 'R',
    format: 'speakers',
    title: 'Oceny i egzaminy',
    instructionPl:
      'Usłyszysz dwukrotnie pięć wypowiedzi na temat oceniania w szkole. Do każdej wypowiedzi (1–5) dopasuj odpowiadające jej zdanie (A–F). Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.',
    requirements: ['II.3', 'II.5', 'II.7'],
    readingSeconds: 60,
    options: [
      { id: 'A', text: 'The speaker believes that marks can stop students from taking risks.' },
      { id: 'B', text: 'The speaker mentions a test result that led to a change of plans.' },
      { id: 'C', text: 'The speaker disagrees with a decision made by the head of a school.' },
      { id: 'D', text: 'The speaker mentions a way of assessing students that they were sceptical about at first.' },
      { id: 'E', text: 'The speaker argues that adults exaggerate how stressful exams are.' },
      { id: 'F', text: 'The speaker explains why they have kept some old school documents.' },
    ],
    recordings: [
      {
        id: 'edu-sl-2-r1',
        label: 'Wypowiedzi 1–5',
        lines: [
          {
            speaker: 'Speaker 1',
            voice: 'gb-m-2',
            text: 'Last year our head teacher asked us to try peer assessment, where students mark each other’s essays using a checklist. I’ll be honest, I thought it was a gimmick. Teenagers marking teenagers? I expected them to give their friends top marks and be done with it. Well, I was proved wrong. They’re actually harsher than I am, and they spot things I’d miss. Better still, reading someone else’s work seems to teach them more about writing than any comment of mine ever did.',
          },
          {
            speaker: 'Speaker 2',
            voice: 'us-f-1',
            text: 'At my school, literally everything gets a grade – projects, presentations, even the posters we make for the corridor. And you know what that means? Nobody ever chooses the difficult topic. Why would you go for something original and risk getting a B, when you can play it safe and get an A? I did that myself in my science project this year. I had a much more exciting idea, but I dropped it. It’s a shame, really, because school is supposed to be the place where you’re allowed to fail.',
          },
          {
            speaker: 'Speaker 3',
            voice: 'gb-f-3',
            text: 'My son’s school has just replaced the written end-of-year reports with an app that shows a number for each subject. I understand that teachers are overworked, and I don’t blame them for a second. But I really think the head has got this one wrong. A number tells me nothing. When I read “Seven out of ten in history”, I don’t know whether he’s lazy, struggling or simply bored. The old reports said who my child was, not just what he scored.',
          },
          {
            speaker: 'Speaker 4',
            voice: 'gb-m-1',
            text: 'I’d always assumed I’d study medicine – both my parents are doctors, and so is my grandfather. Then I failed my chemistry mock rather spectacularly. Everyone told me not to panic, that mocks don’t count, and they were right, technically. But it made me ask myself a question I’d never asked: did I actually enjoy science, or was I just doing what was expected? The honest answer was no. I applied for architecture instead, and I haven’t looked back since.',
          },
          {
            speaker: 'Speaker 5',
            voice: 'us-m-1',
            text: 'When my mother moved house, she gave me a folder with all my school reports. My first thought was to throw them away. But I didn’t, and I’m glad. Whenever my daughter comes home upset about a bad mark, I take out the folder and read her what my teachers wrote about me: “Lazy, easily distracted, unlikely to achieve much.” I run my own company now. It reminds us both that a report shows one moment, not the rest of your life.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Wypowiedź 1',
        answer: 'D',
        evidence: 'Last year our head teacher asked us to try peer assessment, where students mark each other’s essays using a checklist. I’ll be honest, I thought it was a gimmick.',
        explanation: {
          pl: 'Nauczyciel uważał ocenianie koleżeńskie za chwyt („a gimmick”), a potem zmienił zdanie. Zdanie C nie pasuje: pomysł dyrektora ostatecznie chwali, nie krytykuje.',
          ru: 'Учитель считал взаимное оценивание уловкой («a gimmick»), а потом передумал. C не подходит: идею директора он в итоге хвалит.',
        },
      },
      {
        id: '2',
        prompt: 'Wypowiedź 2',
        answer: 'A',
        evidence: 'Why would you go for something original and risk getting a B, when you can play it safe and get an A?',
        explanation: {
          pl: 'Uczniowie wybierają bezpieczne tematy, żeby nie stracić dobrej oceny, czyli oceny zniechęcają do ryzyka.',
          ru: 'Ученики выбирают безопасные темы, чтобы не потерять хорошую оценку: оценки отбивают охоту рисковать.',
        },
      },
      {
        id: '3',
        prompt: 'Wypowiedź 3',
        answer: 'C',
        evidence: 'But I really think the head has got this one wrong.',
        explanation: {
          pl: 'Matka krytykuje decyzję dyrektora o zastąpieniu opisowych świadectw liczbami w aplikacji. Nauczycieli nie obwinia („I don’t blame them”).',
          ru: 'Мать критикует решение директора заменить описательные отчёты цифрами в приложении. Учителей она не винит.',
        },
      },
      {
        id: '4',
        prompt: 'Wypowiedź 4',
        answer: 'B',
        evidence: 'Then I failed my chemistry mock rather spectacularly. Everyone told me not to panic, that mocks don’t count, and they were right, technically. But it made me ask myself a question I’d never asked: did I actually enjoy science, or was I just doing what was expected? The honest answer was no. I applied for architecture instead, and I haven’t looked back since.',
        explanation: {
          pl: 'Oblana próbna matura z chemii sprawiła, że mówiący zamiast medycyny wybrał architekturę. Zdanie E nie pasuje: to inni mówili mu, żeby się nie przejmował, a on nie twierdzi, że dorośli przesadzają.',
          ru: 'Проваленный пробный экзамен по химии заставил его выбрать архитектуру вместо медицины. E не подходит: это другие говорили ему не паниковать.',
        },
      },
      {
        id: '5',
        prompt: 'Wypowiedź 5',
        answer: 'F',
        evidence: 'It reminds us both that a report shows one moment, not the rest of your life.',
        explanation: {
          pl: 'Mówiący zachował stare świadectwa, bo pokazuje je córce, gdy ta martwi się złą oceną (II.7, wniosek z wypowiedzi).',
          ru: 'Он сохранил старые табели, потому что показывает их дочери, когда она расстраивается из-за плохой оценки.',
        },
      },
    ],
  },
  {
    id: 'edu-sl-3',
    level: 'P',
    format: 'speakers',
    title: 'Jak przygotowuję się do egzaminów',
    instructionPl:
      'Usłyszysz dwukrotnie pięć wypowiedzi na temat przygotowań do egzaminów. Do każdej wypowiedzi (1–5) dopasuj odpowiadające jej zdanie (A–F). Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.',
    requirements: ['II.3', 'II.5'],
    readingSeconds: 60,
    options: [
      { id: 'A', text: 'The speaker studies best with other people.' },
      { id: 'B', text: 'The speaker learns while doing something else.' },
      { id: 'C', text: 'The speaker rests on the day before an exam.' },
      { id: 'D', text: 'The speaker uses technology to plan their revision.' },
      { id: 'E', text: 'The speaker prefers to study early in the morning.' },
      { id: 'F', text: 'The speaker gives themselves small rewards.' },
    ],
    recordings: [
      {
        id: 'edu-sl-3-r1',
        label: 'Wypowiedzi 1–5',
        lines: [
          {
            speaker: 'Speaker 1',
            voice: 'gb-m-1',
            text: 'I can’t sit at a desk for more than ten minutes. That’s why I record my notes on my phone and listen to them while I’m walking the dog. My parents were worried at first, because they never saw me with a book. But I remember much more this way. When I’m trying to think of a date in a history test, I can see the exact tree I was walking past when I heard it.',
          },
          {
            speaker: 'Speaker 2',
            voice: 'gb-f-1',
            text: 'Everybody in my class studies until midnight before a big exam. I used to do that too, and I was always so tired that I couldn’t read the questions properly. So now I finish all my revision two days earlier. On the last day I don’t open a single book. I meet my friends, watch something funny and go to bed at ten.',
          },
          {
            speaker: 'Speaker 3',
            voice: 'us-m-1',
            text: 'I’ve got a quiet room and a nice big desk, but when I’m alone, I just look out of the window. So every Wednesday I meet two friends in the library. We ask each other questions, and if one of us doesn’t understand something, the others explain it. We laugh a lot, too, but we always get the work done.',
          },
          {
            speaker: 'Speaker 4',
            voice: 'gb-f-3',
            text: 'I’m not a very patient person, so I need a good reason to finish a chapter. My trick is simple. When I finish one topic, I have a piece of chocolate or watch one episode of my favourite series. Never before! Last week I had eight topics in biology, so you can imagine how much chocolate I ate.',
          },
          {
            speaker: 'Speaker 5',
            voice: 'gb-m-2',
            text: 'With six exams in May, I didn’t know where to start. Then my sister showed me an app. You put in the dates of your exams, and it makes a plan for every day and sends you a message when it’s time to study. I don’t always like those messages, especially when I’m out with friends, but I haven’t missed a single topic since March.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Wypowiedź 1',
        answer: 'B',
        evidence: 'listen to them while I’m walking the dog',
        explanation: {
          pl: 'Chłopak słucha notatek na spacerze z psem. Zdanie D kusi telefonem, ale telefon służy tu do nagrywania, a nie do planowania.',
          ru: 'Парень слушает записи на прогулке с собакой. D соблазняет телефоном, но телефон здесь для записи, а не для планирования.',
        },
      },
      {
        id: '2',
        prompt: 'Wypowiedź 2',
        answer: 'C',
        evidence: 'On the last day I don’t open a single book.',
        explanation: {
          pl: 'Dziewczyna kończy naukę dwa dni wcześniej, a ostatniego dnia odpoczywa. Spotkanie z przyjaciółmi to odpoczynek, a nie wspólna nauka, więc A nie pasuje.',
          ru: 'Девушка заканчивает подготовку за два дня до экзамена, а в последний день отдыхает. Встреча с друзьями — это отдых, а не совместная учёба, поэтому A не подходит.',
        },
      },
      {
        id: '3',
        prompt: 'Wypowiedź 3',
        answer: 'A',
        evidence: 'We ask each other questions, and if one of us doesn’t understand something, the others explain it.',
        explanation: {
          pl: 'Sam nie może się skupić, a z przyjaciółmi w bibliotece zawsze kończy pracę.',
          ru: 'Один он не может сосредоточиться, а с друзьями в библиотеке всегда доводит дело до конца.',
        },
      },
      {
        id: '4',
        prompt: 'Wypowiedź 4',
        answer: 'F',
        evidence: 'When I finish one topic, I have a piece of chocolate or watch one episode of my favourite series.',
        explanation: {
          pl: 'Czekolada albo odcinek serialu to nagroda za skończony temat. Serial nie leci w czasie nauki, więc B nie pasuje.',
          ru: 'Шоколад или серия сериала — награда за законченную тему. Сериал она смотрит не во время учёбы, поэтому B не подходит.',
        },
      },
      {
        id: '5',
        prompt: 'Wypowiedź 5',
        answer: 'D',
        evidence: 'it makes a plan for every day and sends you a message when it’s time to study',
        explanation: {
          pl: 'Aplikacja układa plan i przypomina o nauce.',
          ru: 'Приложение составляет план и напоминает об учёбе.',
        },
      },
    ],
  },
  {
    id: 'edu-sl-4',
    level: 'P',
    format: 'open-gaps',
    title: 'Letni kurs językowy',
    instructionPl:
      'Usłyszysz dwukrotnie informację o kursie językowym. Uzupełnij luki 1–5 w notatce zgodnie z treścią nagrania. Luki należy uzupełnić w języku angielskim.',
    requirements: ['II.5'],
    readingSeconds: 30,
    recordings: [
      {
        id: 'edu-sl-4-r1',
        label: 'Informacja o kursie',
        lines: [
          {
            speaker: 'Karen',
            voice: 'gb-f-2',
            text: 'Hello, everyone. My name’s Karen, and I’m from Seaview Language School in Brighton. I’d like to tell you about our summer course. It starts on the third of July and lasts four weeks. You have lessons every morning from nine to half past twelve, and there are never more than ten students in a group. In the afternoon you can choose an activity. Last year most people chose surfing, but this year we’ve also got something new: a cooking class, where you’ll learn to make traditional English dishes. You’ll stay with a local family, so you’ll speak English at breakfast and dinner, too. What should you bring? We’ll give you all the books, so you don’t have to buy any. But don’t forget a warm jumper, because it’s often windy by the sea, even in July. To book a place, visit our website or call us today.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Length of the course: ___ weeks',
        answer: ['four', '4'],
        strict: true,
        evidence: 'lasts four weeks',
        explanation: {
          pl: '„Third” to data rozpoczęcia kursu (3 lipca), a nie jego długość.',
          ru: '«Third» — это дата начала курса (3 июля), а не его продолжительность.',
        },
      },
      {
        id: '2',
        prompt: 'Students in a group: no more than ___',
        answer: ['ten', '10', 'ten students', '10 students'],
        strict: true,
        evidence: 'there are never more than ten students in a group',
        explanation: {
          pl: '„Never more than ten” znaczy „najwyżej dziesięciu”.',
          ru: '«Never more than ten» — «не больше десяти».',
        },
      },
      {
        id: '3',
        prompt: 'New activity this year: a ___ class',
        answer: ['cooking', 'cookery'],
        strict: true,
        evidence: 'this year we’ve also got something new: a cooking class',
        explanation: {
          pl: 'Surfing był już w zeszłym roku. Nowe są zajęcia z gotowania.',
          ru: 'Сёрфинг был уже в прошлом году. Новое — занятия по кулинарии.',
        },
      },
      {
        id: '4',
        prompt: 'You will stay with a local ___',
        answer: ['family', 'host family'],
        strict: true,
        evidence: 'You’ll stay with a local family',
        explanation: {
          pl: 'Uczestnicy mieszkają u miejscowej rodziny, więc mówią po angielsku także przy posiłkach.',
          ru: 'Участники живут в местной семье, поэтому говорят по-английски и за едой.',
        },
      },
      {
        id: '5',
        prompt: 'Bring a warm ___',
        answer: ['jumper', 'sweater', 'pullover', 'woolly'],
        evidence: 'don’t forget a warm jumper',
        explanation: {
          pl: 'Nad morzem często wieje, więc potrzebny jest ciepły sweter. Książki daje szkoła.',
          ru: 'У моря часто ветрено, поэтому нужен тёплый свитер. Книги выдаёт школа.',
        },
      },
    ],
  },
];
