import type { ReadingSet } from '../../types/index.ts';

/** Reading sets for „edukacja” (Spec - Egzamin i luki §8, stage 4.7). Texts written for this course, not taken from CKE papers. */
export const sets: ReadingSet[] = [
  {
    id: 'edu-czyt-1',
    level: 'P',
    format: 'open-gaps',
    title: 'Nowe centrum nauki w szkole',
    instructionPl:
      'Przeczytaj tekst. Uzupełnij luki 1–4 w notatce zgodnie z treścią tekstu. Luki należy uzupełnić w języku polskim. W każdą lukę możesz wpisać maksymalnie sześć wyrazów.',
    requirements: ['III.4'],
    texts: [
      {
        title: 'Our new Learning Centre is open!',
        body: [
          'After eight months of building work, the old school library has become a modern Learning Centre. The work was paid for partly by the town council and partly by the money that students and parents raised at last year’s school fair. It is on the ground floor, next to the canteen, and it is open from 7.30 a.m. to 5 p.m. from Monday to Thursday and until 3 p.m. on Fridays.',
          'The centre has twenty new computers, a quiet reading room and two smaller rooms where groups of up to six students can work on projects together. You can book these rooms at the front desk, but not online yet – we hope to change that next year.',
          'Of course, you can still borrow books. The most popular change is that you can now keep a book for three weeks instead of two. However, textbooks that students need for their final exams can only be borrowed for seven days, because so many people want to use them.',
          'Every Tuesday and Thursday after lessons, older students will run free help sessions in maths and chemistry. Mr Davies, who organised them, says the idea came from students themselves. ‘Many of you told us that it’s easier to ask a friend than a teacher,’ he explains. You don’t need to sign up in advance – just come along with your questions.',
          'Finally, a small request. Food is not allowed anywhere in the centre, but you may bring water in a bottle. Please help us to keep this beautiful new space clean!',
        ].join('\n\n'),
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'W pokoju do pracy w grupie może pracować maksymalnie ___.',
        answer: [
          'sześć osób',
          '6 osób',
          'sześciu uczniów',
          '6 uczniów',
          'sześcioro uczniów',
          'sześć',
          '6',
          'sześciu',
          'sześć osób naraz',
          '6 osób naraz',
          'sześciu uczniów naraz',
          '6 uczniów naraz',
          'sześć osób jednocześnie',
          '6 osób jednocześnie',
          'sześciu uczniów jednocześnie',
          '6 uczniów jednocześnie',
          'grupa sześciu uczniów',
          'grupa 6 uczniów',
          'grupa sześciu osób',
          'grupa 6 osób',
          'sześcioosobowa grupa',
          '6-osobowa grupa',
        ],
        answerLanguage: 'pl',
        maxWords: 6,
        strict: true,
        evidence: 'two smaller rooms where groups of up to six students can work on projects together',
        explanation: {
          pl: '„Up to six students” znaczy „maksymalnie sześciu uczniów”. Liczba dwadzieścia dotyczy komputerów, a dwa to liczba pokoi.',
          ru: '«Up to six students» — «не больше шести учеников». Двадцать — это число компьютеров, а два — число комнат.',
        },
      },
      {
        id: '2',
        prompt: 'Zwykłą książkę można teraz wypożyczyć na ___.',
        answer: [
          'trzy tygodnie',
          '3 tygodnie',
          '21 dni',
          'dwadzieścia jeden dni',
          'okres trzech tygodni',
          'okres 3 tygodni',
          'trzy tygodnie zamiast dwóch',
          '3 tygodnie zamiast 2',
          '3 tygodnie zamiast dwóch',
          'trzy tygodnie zamiast 2',
          'maksymalnie trzy tygodnie',
          'maksymalnie 3 tygodnie',
        ],
        answerLanguage: 'pl',
        maxWords: 6,
        evidence: 'you can now keep a book for three weeks instead of two',
        explanation: {
          pl: 'Książkę można trzymać trzy tygodnie zamiast dwóch. Siedem dni dotyczy tylko podręczników potrzebnych do egzaminów końcowych, a dwa tygodnie to dawna zasada.',
          ru: 'Книгу можно держать три недели вместо двух. Семь дней — только для учебников к выпускным экзаменам, а две недели — старое правило.',
        },
      },
      {
        id: '3',
        prompt: 'Bezpłatne zajęcia z matematyki i chemii prowadzą ___.',
        answer: [
          'starsi uczniowie',
          'uczniowie starszych klas',
          'uczniowie wyższych klas',
          'starsi koledzy',
          'starsi koledzy i koleżanki',
          'starsze koleżanki i koledzy',
          'starsi uczniowie szkoły',
          'uczniowie z wyższych klas',
          'uczniowie ze starszych klas',
        ],
        answerLanguage: 'pl',
        maxWords: 6,
        evidence: 'older students will run free help sessions in maths and chemistry',
        explanation: {
          pl: 'Zajęcia prowadzą starsi uczniowie. Pan Davies je tylko zorganizował, a nie prowadzi, więc odpowiedź „nauczyciele” lub „pan Davies” jest błędna.',
          ru: 'Занятия ведут старшие ученики. Мистер Дэвис их только организовал, а не ведёт, поэтому ответ «учителя» или «мистер Дэвис» неверен.',
        },
      },
      {
        id: '4',
        prompt: 'Jedzenie jest zabronione, ale można przynieść ___.',
        answer: ['wodę w butelce', 'butelkę wody', 'butelkę z wodą', 'wodę w butelkach', 'butelki z wodą', 'wodę butelkowaną'],
        answerLanguage: 'pl',
        maxWords: 6,
        evidence: 'Food is not allowed anywhere in the centre, but you may bring water in a bottle.',
        explanation: {
          pl: 'Do centrum nie wolno wnosić jedzenia, ale wolno przynieść wodę w butelce („water in a bottle”). Sama „woda” to odpowiedź niepełna, bo pomija warunek: w butelce.',
          ru: 'Еду приносить нельзя, но можно воду в бутылке («water in a bottle»). Просто «wodę» — неполный ответ: в нём нет условия «в бутылке».',
        },
      },
    ],
  },
  {
    id: 'edu-czyt-2',
    level: 'P',
    format: 'headings',
    title: 'Szkoła bez ocen',
    instructionPl:
      'Przeczytaj tekst, z którego usunięto nagłówki akapitów. Dobierz właściwy nagłówek (A–F) do każdego akapitu (1–4). Wpisz odpowiednią literę obok numeru akapitu. Uwaga: dwa nagłówki zostały podane dodatkowo i nie pasują do żadnego akapitu.',
    requirements: ['III.1'],
    texts: [
      {
        title: 'A school without marks',
        body: [
          'At Riverside Academy, a secondary school in the north of England, first-year students no longer get marks for their homework. Instead of a number from one to ten, every piece of work comes back with two or three sentences from the teacher: what the student did well and what they should do next time. The school started this experiment last September, and it will continue until the end of the school year.',
          'The idea came from the school’s English teachers. They noticed that when students got their work back, most of them looked at the mark, compared it with their friends’ marks and put the work away in their bags. ‘We spent hours writing useful comments, and nobody read them,’ says Mrs Okafor, the head of the English department. ‘A seven or an eight told them nothing about how to improve.’',
          'At first, many students found the change confusing. Some said they no longer knew whether they were doing well, and a few parents phoned the school to ask how they could check their children’s progress. But after a few months, teachers saw a difference. Students were reading the comments carefully and asking questions about them, and the quality of their work improved, especially in writing.',
          'Not everyone at the school is convinced, though. Some teachers believe that marks motivate students to work harder, and they point out that at the end of secondary school, students will still take exams with results in numbers. The head teacher, Mr Lewis, says he understands both sides. In June, teachers, students and parents will vote on whether to keep the new system.',
        ].join('\n\n'),
      },
    ],
    options: [
      { id: 'A', text: 'Parents protest against the new system' },
      { id: 'B', text: 'Doubts about keeping the new system' },
      { id: 'C', text: 'Comments instead of numbers' },
      { id: 'D', text: 'Homework is a thing of the past' },
      { id: 'E', text: 'A difficult start, then clear progress' },
      { id: 'F', text: 'A problem the teachers noticed' },
    ],
    items: [
      {
        id: '1',
        prompt: 'Akapit 1',
        answer: 'C',
        evidence: 'Instead of a number from one to ten, every piece of work comes back with two or three sentences from the teacher',
        explanation: {
          pl: 'Akapit opisuje, na czym polega eksperyment: zamiast oceny liczbowej uczeń dostaje komentarz. Nagłówek D nie pasuje: prace domowe nadal są zadawane, tylko bez ocen.',
          ru: 'Абзац описывает суть эксперимента: вместо оценки-числа ученик получает комментарий. D не подходит: домашние задания остаются, только без оценок.',
        },
      },
      {
        id: '2',
        prompt: 'Akapit 2',
        answer: 'F',
        evidence: 'most of them looked at the mark, compared it with their friends’ marks and put the work away in their bags',
        explanation: {
          pl: 'Nauczyciele angielskiego zauważyli problem: uczniowie patrzyli tylko na ocenę i nie czytali komentarzy. Stąd wziął się pomysł eksperymentu.',
          ru: 'Учителя английского заметили проблему: ученики смотрели только на оценку и не читали комментарии. Отсюда и идея эксперимента.',
        },
      },
      {
        id: '3',
        prompt: 'Akapit 3',
        answer: 'E',
        evidence: 'But after a few months, teachers saw a difference. Students were reading the comments carefully and asking questions about them, and the quality of their work improved, especially in writing.',
        explanation: {
          pl: 'Na początku zmiana była dla uczniów niejasna, ale po kilku miesiącach ich prace się poprawiły. Nagłówek A nie pasuje: rodzice tylko dzwonili z pytaniem, jak sprawdzać postępy, a nie protestowali.',
          ru: 'Сначала перемена смущала учеников, но через несколько месяцев их работы стали лучше. A не подходит: родители только звонили спросить, как следить за успехами, а не протестовали.',
        },
      },
      {
        id: '4',
        prompt: 'Akapit 4',
        answer: 'B',
        evidence: 'Not everyone at the school is convinced, though. Some teachers believe that marks motivate students to work harder, and they point out that at the end of secondary school, students will still take exams with results in numbers.',
        explanation: {
          pl: 'Akapit przedstawia wątpliwości części nauczycieli i zapowiada głosowanie, czyli sprawa nie jest jeszcze przesądzona.',
          ru: 'Абзац излагает сомнения части учителей и сообщает о голосовании, то есть вопрос ещё не решён.',
        },
      },
    ],
  },
  {
    id: 'edu-czyt-3',
    level: 'R',
    format: 'gapped-text',
    title: 'Jak uczyć się mądrzej',
    instructionPl:
      'Przeczytaj tekst, z którego usunięto pięć zdań. Wpisz w każdą lukę (1–5) literę, którą oznaczono brakujące zdanie (A–F), tak aby otrzymać spójny i logiczny tekst. Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej luki.',
    requirements: ['III.5'],
    texts: [
      {
        title: 'Why I stopped highlighting',
        body: [
          'Last spring I was the kind of student teachers love. I rewrote my notes in three colours, highlighted every textbook until the pages glowed yellow and spent whole weekends rereading chapters before tests. [[1]] When the results of my mock exams came back, I had failed biology and barely scraped through chemistry.',
          'At first I blamed the exam. Then I blamed my teachers. It was only when my older cousin, a medical student, asked me how exactly I studied that I began to suspect the problem might be me. [[2]] ‘Rereading makes material feel familiar,’ she said, ‘but feeling familiar isn’t the same as remembering. You think you know it because you recognise it.’',
          'Her alternative sounded almost too simple. Instead of reading my notes again, I was supposed to close the book and try to recall what I had learnt, writing down everything I could remember on a blank sheet of paper. [[3]] The gaps showed me exactly what I didn’t know, which is far more useful than a pretty page of highlighted sentences that tells you nothing.',
          'The second trick was timing. Rather than cramming everything into the night before a test, I began to return to each topic after a day, then after a week, then after a month. Psychologists call this spaced practice. [[4]] Apparently, the effort of pulling information back out of your memory just as you are about to forget it is precisely what makes it stick.',
          'None of this felt pleasant. Testing myself was harder and far more frustrating than colouring in my notes, and for the first few weeks I kept wondering whether I was wasting my time. [[5]] In the final exams in June I got the best biology result in my class. I still own my highlighters, though. These days I use them to decorate birthday cards.',
        ].join('\n\n'),
      },
    ],
    options: [
      { id: 'A', text: 'The first time I tried it, the results were embarrassing: half a page about a chapter I had ‘revised’ four times.' },
      { id: 'B', text: 'Unfortunately, my cousin was far too busy with her own exams to help me.' },
      { id: 'C', text: 'It sounds counter-productive, because each time you come back you have already forgotten a fair amount.' },
      { id: 'D', text: 'And yet, all that effort seemed to make very little difference.' },
      { id: 'E', text: 'Gradually, however, my test scores began to climb, and so did my confidence.' },
      { id: 'F', text: 'She listened to my description with a growing smile, then told me that most of what I was doing was a waste of time.' },
    ],
    items: [
      {
        id: '1',
        answer: 'D',
        evidence: 'When the results of my mock exams came back, I had failed biology and barely scraped through chemistry.',
        explanation: {
          pl: '„And yet” przeciwstawia ogromny wysiłek (notatki w trzech kolorach, całe weekendy nauki) słabym wynikom, o których mówi następne zdanie. Zdanie E nie pasuje: rosnące wyniki przeczą oblanemu egzaminowi próbnemu.',
          ru: '«And yet» противопоставляет огромные усилия (конспекты в три цвета, целые выходные за учёбой) плохим результатам из следующего предложения. E не подходит: растущие оценки противоречат проваленному пробному экзамену.',
        },
      },
      {
        id: '2',
        answer: 'F',
        evidence: 'Rereading makes material feel familiar',
        explanation: {
          pl: '„She” to kuzynka z poprzedniego zdania: wysłuchała opisu i powiedziała, że większość tej pracy to strata czasu, a potem w cytacie wyjaśnia dlaczego. Zdanie B kusi słowem „cousin”, ale przeczy tekstowi: kuzynka jednak pomogła.',
          ru: '«She» — это двоюродная сестра из предыдущего предложения: она выслушала описание и сказала, что почти всё это пустая трата времени, а в цитате объясняет почему. B соблазняет словом «cousin», но противоречит тексту: сестра всё-таки помогла.',
        },
      },
      {
        id: '3',
        answer: 'A',
        evidence: 'The gaps showed me exactly what I didn’t know',
        explanation: {
          pl: '„It” to metoda z poprzedniego zdania (zapisywanie z pamięci na czystej kartce). Pół strony o rozdziale powtórzonym cztery razy to właśnie te „luki”, o których mówi następne zdanie.',
          ru: '«It» — метод из предыдущего предложения (записать по памяти на чистом листе). Полстраницы о главе, повторённой четыре раза, — это и есть те «пробелы», о которых говорит следующее предложение.',
        },
      },
      {
        id: '4',
        answer: 'C',
        evidence: 'the effort of pulling information back out of your memory just as you are about to forget it is precisely what makes it stick',
        explanation: {
          pl: 'Zdanie C zgłasza wątpliwość (wracając do tematu, już sporo zapomniałeś), a następne zdanie ją rozwiewa słowem „Apparently”: właśnie wysiłek przypominania sprawia, że wiedza zostaje w pamięci.',
          ru: 'Предложение C высказывает сомнение (возвращаясь к теме, ты уже многое забыл), а следующее его снимает словом «Apparently»: именно усилие вспомнить помогает знаниям закрепиться.',
        },
      },
      {
        id: '5',
        answer: 'E',
        evidence: 'In the final exams in June I got the best biology result in my class.',
        explanation: {
          pl: '„However” zmienia kierunek po zwątpieniu z pierwszych tygodni, a rosnące wyniki prowadzą do najlepszego wyniku z biologii w czerwcu. Zdanie D („And yet… very little difference”) przeczyłoby temu sukcesowi.',
          ru: '«However» меняет направление после сомнений первых недель, а растущие оценки ведут к лучшему результату по биологии в июне. D («And yet… very little difference») противоречило бы этому успеху.',
        },
      },
    ],
  },
];
