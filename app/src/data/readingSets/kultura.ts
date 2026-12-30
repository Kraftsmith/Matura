import type { ReadingSet } from '../../types/index.ts';

/** Reading sets for „kultura” (Spec - Egzamin i luki §8, stage 4.7). Texts written for this course, not taken from CKE papers. */
export const sets: ReadingSet[] = [
  {
    id: 'kul-czyt-1',
    level: 'P',
    format: 'headings',
    title: 'Muzea dla młodych',
    instructionPl:
      'Przeczytaj tekst, z którego usunięto nagłówki akapitów. Dobierz właściwy nagłówek (A–F) do każdego akapitu (1–4). Wpisz odpowiednią literę obok numeru akapitu. Uwaga: dwa nagłówki zostały podane dodatkowo i nie pasują do żadnego akapitu.',
    requirements: ['III.1'],
    texts: [
      {
        title: 'Not just old things behind glass',
        body: [
          'Ask a group of teenagers about museums and many of them will remember a school trip: a long queue, a guide who talked for two hours and signs saying ‘Do not touch’. No wonder that for years young people visited museums less than any other age group. Many of them simply believed that museums were made for older, well-educated people, not for them.',
          'In the last few years, however, many museums have changed the way they work. Visitors can now play games on touch screens, try on historical costumes or build their own simple machines. In one science centre in Warsaw, you can even stand inside a storm. ‘People remember what they do, not what they read on a small card next to an exhibit,’ explains one museum educator.',
          'Opening hours are changing too. Several galleries now stay open late on Friday evenings, with live music, a café and short talks by young artists. These evenings are especially popular with students, who are busy at school or university during the day. ‘It feels more like a party than a lesson,’ says nineteen-year-old Zuzia, who has been to five of them this year.',
          'Perhaps the biggest change concerns phones. Not long ago, taking photos in museums was usually forbidden. Now many museums encourage visitors to share pictures online, and some have even created special rooms designed for selfies. Not everyone likes this. Critics say that people spend more time looking at their screens than at the art. But museum directors believe that every photo posted online is free advertising.',
        ].join('\n\n'),
      },
    ],
    options: [
      { id: 'A', text: 'Learning by doing' },
      { id: 'B', text: 'A new way to spend Friday night' },
      { id: 'C', text: 'Free tickets for students' },
      { id: 'D', text: 'Photos are welcome now' },
      { id: 'E', text: 'An old image that kept teenagers away' },
      { id: 'F', text: 'Please switch off your phone' },
    ],
    items: [
      {
        id: '1',
        prompt: 'Akapit 1',
        answer: 'E',
        evidence: 'No wonder that for years young people visited museums less than any other age group. Many of them simply believed that museums were made for older, well-educated people, not for them.',
        explanation: {
          pl: 'Akapit wyjaśnia, dlaczego młodzi ludzie długo unikali muzeów: kojarzyły im się z nudną wycieczką i miejscem dla starszych.',
          ru: 'Абзац объясняет, почему молодёжь долго избегала музеев: они ассоциировались со скучной экскурсией и местом для старших.',
        },
      },
      {
        id: '2',
        prompt: 'Akapit 2',
        answer: 'A',
        evidence: '‘People remember what they do, not what they read on a small card next to an exhibit,’',
        explanation: {
          pl: 'Zwiedzający sami grają, przymierzają stroje i budują maszyny, a cytat podkreśla, że najlepiej zapamiętujemy to, co robimy.',
          ru: 'Посетители сами играют, примеряют костюмы и собирают машины, а цитата подчёркивает, что лучше всего запоминается то, что делаешь сам.',
        },
      },
      {
        id: '3',
        prompt: 'Akapit 3',
        answer: 'B',
        evidence: 'Several galleries now stay open late on Friday evenings, with live music, a café and short talks by young artists.',
        explanation: {
          pl: 'Akapit opisuje piątkowe wieczory w galeriach z muzyką i kawiarnią. Nagłówek C kusi, bo mowa o uczniach i studentach, ale tekst nic nie mówi o darmowych biletach.',
          ru: 'Абзац описывает пятничные вечера в галереях с музыкой и кафе. C соблазняет упоминанием школьников и студентов, но о бесплатных билетах в тексте ничего нет.',
        },
      },
      {
        id: '4',
        prompt: 'Akapit 4',
        answer: 'D',
        evidence: 'Now many museums encourage visitors to share pictures online',
        explanation: {
          pl: 'Kiedyś zdjęcia były zakazane, a teraz muzea zachęcają do ich robienia i publikowania. Nagłówek F mówi coś odwrotnego, a krytycy narzekają na patrzenie w ekrany, ale wiele muzeów zachęca teraz do publikowania zdjęć.',
          ru: 'Раньше фотографировать запрещали, а теперь музеи поощряют снимать и выкладывать фото. F говорит обратное, а критики недовольны тем, что люди смотрят в экраны, но многие музеи теперь поощряют публикацию фотографий.',
        },
      },
    ],
  },
  {
    id: 'kul-czyt-2',
    level: 'P',
    format: 'multiple-choice',
    title: 'Zapomniana kwestia',
    instructionPl: 'Przeczytaj tekst. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią tekstu. Zakreśl literę A, B, C albo D.',
    requirements: ['III.4', 'III.7'],
    texts: [
      {
        title: 'The Missing Line',
        literary: true,
        body: [
          'For six weeks I had practised my lines everywhere: in the shower, on the bus, even in my sleep, according to my little brother. I was playing the old queen in our school play, and I had the longest speech in the whole show. ‘You know it better than I do,’ Mr Hale, our drama teacher, told me after the last rehearsal. I wanted to believe him.',
          'On the night of the show, the hall was full. I could see my parents in the third row and next to them, to my surprise, my grandmother, who never went out after dark. Then the lights went down, and for the first hour everything went perfectly. People laughed in the right places. Someone even clapped after my first scene.',
          'Then came the big speech. I walked to the front of the stage, opened my mouth – and nothing came out. My head was completely empty. I could hear a phone buzzing somewhere and a chair creaking. I looked at the side of the stage, where Mr Hale was holding the script, but he was too far away to whisper the words to me.',
          'I don’t know where the idea came from. I sat down slowly on the throne, looked at the audience and said in my queen’s voice, ‘You all expect a long speech. But a tired old queen has said enough words in her life.’ Then I simply waved my hand. Tomek, my friend who was playing the soldier next to me, understood immediately and shouted, ‘Long live the queen!’',
          'The audience clapped. Most of them never knew that anything had gone wrong.',
          'After the show, I waited for Mr Hale to be angry. Instead, he shook my hand. ‘Anyone can learn lines,’ he said. ‘What you did tonight, that’s acting.’ My grandmother just smiled and said it was the best part of the evening.',
        ].join('\n\n'),
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'What do we learn about the narrator before the show?',
        options: [
          'She had worked very hard to learn her part.',
          'She had asked her brother to help her practise.',
          'She was unhappy with the part the teacher had given her.',
          'Her teacher was worried that she had not practised enough.',
        ],
        answer: 'A',
        evidence: 'For six weeks I had practised my lines everywhere: in the shower, on the bus, even in my sleep',
        explanation: {
          pl: 'Narratorka przez sześć tygodni ćwiczyła swoją rolę wszędzie. Brat (B) tylko zauważył, że powtarzała kwestie przez sen, a nauczyciel (D) był pewny, że zna tekst.',
          ru: 'Рассказчица шесть недель учила роль везде. Брат (B) лишь заметил, что она повторяла текст во сне, а учитель (D) был уверен, что она знает роль.',
        },
      },
      {
        id: '2',
        prompt: 'Why was the narrator surprised when she looked at the audience?',
        options: [
          'The hall was nearly empty.',
          'Her parents were sitting in the first row.',
          'Someone she did not expect to see had come.',
          'Mr Hale was sitting next to her family.',
        ],
        answer: 'C',
        evidence: 'to my surprise, my grandmother, who never went out after dark',
        explanation: {
          pl: 'Zaskoczeniem była babcia, która nigdy nie wychodziła z domu po zmroku. Rodzice siedzieli w trzecim, a nie w pierwszym rzędzie (B), a sala była pełna (A).',
          ru: 'Сюрпризом была бабушка, которая никогда не выходила из дома после наступления темноты. Родители сидели в третьем, а не в первом ряду (B), а зал был полон (A).',
        },
      },
      {
        id: '3',
        prompt: 'What happened when it was time for the narrator’s big speech?',
        options: [
          'Mr Hale whispered the first words to her.',
          'She suddenly could not remember anything.',
          'A phone rang and the audience started laughing.',
          'She forgot to walk to the front of the stage.',
        ],
        answer: 'B',
        evidence: 'I walked to the front of the stage, opened my mouth – and nothing came out. My head was completely empty.',
        explanation: {
          pl: 'Narratorka nagle zapomniała całego tekstu („My head was completely empty”). Pan Hale stał za daleko, żeby jej podpowiedzieć (A), a telefon tylko brzęczał, nikt się nie śmiał (C).',
          ru: 'Рассказчица вдруг забыла весь текст. Мистер Хейл стоял слишком далеко, чтобы подсказать (A), а телефон лишь вибрировал, никто не смеялся (C).',
        },
      },
      {
        id: '4',
        prompt: 'How did Tomek help the narrator?',
        options: [
          'He reminded her of the first words of her speech.',
          'He told the audience that she was not feeling well.',
          'He went on with the scene so that her idea looked like part of the play.',
          'He went to get the script from Mr Hale.',
        ],
        answer: 'C',
        evidence: 'Tomek, my friend who was playing the soldier next to me, understood immediately and shouted, ‘Long live the queen!’',
        explanation: {
          pl: 'Tomek zrozumiał improwizację koleżanki i zakończył scenę okrzykiem pasującym do sztuki, więc widzowie niczego nie zauważyli. Nie podpowiadał jej tekstu (A).',
          ru: 'Томек понял импровизацию подруги и завершил сцену возгласом, подходящим к пьесе, поэтому зрители ничего не заметили. Текст он ей не подсказывал (A).',
        },
      },
      {
        id: '5',
        prompt: 'Mr Hale’s words after the show suggest that he',
        options: [
          'was disappointed that she had forgotten her lines.',
          'wanted her to practise harder before the next show.',
          'was angry with Tomek for changing the scene.',
          'thought that her quick reaction showed real talent.',
        ],
        answer: 'D',
        evidence: '‘What you did tonight, that’s acting.’',
        explanation: {
          pl: 'Nauczyciel uścisnął jej dłoń i powiedział, że to, co zrobiła, to prawdziwe aktorstwo: docenił jej szybką reakcję. Odpowiedź A mówi o rozczarowaniu nauczyciela, a jego słowa wyrażają uznanie.',
          ru: 'Учитель пожал ей руку и сказал, что это и есть настоящая актёрская игра: он оценил её находчивость. В ответе A говорится о разочаровании учителя, а его слова выражают одобрение.',
        },
      },
    ],
  },
  {
    id: 'kul-czyt-3',
    level: 'R',
    format: 'multiple-choice',
    title: 'Czy słuchanie to czytanie?',
    instructionPl:
      'Przeczytaj dwa teksty związane z audiobookami. W zadaniach 1–4, dotyczących tekstu 1, z podanych odpowiedzi wybierz właściwą, zgodną z treścią tekstu. Zakreśl jedną z liter: A, B, C albo D. Uzupełnij luki w zdaniach 5–8, dotyczących tekstu 2, zgodnie z treścią tekstu, tak aby jak najbardziej precyzyjnie oddać jego sens. Luki należy uzupełnić w języku angielskim. W każdą lukę możesz wpisać maksymalnie cztery wyrazy.',
    requirements: ['III.2', 'III.4', 'III.7', 'III.9'],
    texts: [
      {
        title: 'Does listening count as reading?',
        body: [
          'Audiobooks have never been more popular. Publishers report that sales have been rising steadily for years, and for many people a novel is now something that plays through their headphones on the way to work rather than something they hold in their hands. Yet the boom has reopened an old argument: if you listen to a book instead of reading it, can you honestly say you have read it?',
          'For some teachers, the answer is a firm no. ‘Reading is a skill you build by working out words on a page,’ says Martin Hale, who has taught English at a secondary school for twenty years. ‘When students listen, the narrator does half of the work for them: the pace, the tone, even the jokes. They never have to stop, go back and puzzle out a difficult sentence.’ Hale does not ban audiobooks, but he insists that the books set for exams are read on paper.',
          'Researchers paint a more complicated picture. Studies comparing the two have found that, for straightforward stories, listeners remember about as much as readers do. The difference appears with harder material, such as textbooks or long arguments, where readers can slow down, reread a passage and take notes. Listeners, on the other hand, tend to let their minds wander, especially when they are doing something else at the same time, like driving or washing up.',
          'Perhaps the more useful question is not whether listening is ‘real’ reading, but what each way of reading is good for. A gripping thriller on a long train journey is one thing; a chapter on the causes of a war, the night before a history test, is quite another.',
        ].join('\n\n'),
      },
      {
        title: 'Confessions of a former audiobook snob',
        body: [
          'I’ll admit it: for years I looked down on audiobooks. In my view, they were for people who couldn’t be bothered to read properly, and whenever a friend said they had ‘read’ something on their headphones, I’d roll my eyes. Then, last spring, I broke my wrist and couldn’t hold a book for six weeks. Out of sheer boredom, I downloaded a novel I’d been meaning to read for ages.',
          'I was hooked within ten minutes. The narrator gave each character a slightly different voice, and a scene I would probably have skimmed on paper, an argument between two sisters, made me laugh out loud on the bus. I got through four books before the plaster came off, which is more than I’d read in the previous three months.',
          'That said, I haven’t gone over to the other side completely. I tried listening to a history book for my coursework and it was a disaster: every time my attention drifted, I lost the thread and had no idea how far back to go. In the end I borrowed the paper copy and covered it in sticky notes.',
          'So these days I do both. Fiction goes in my ears while I’m walking the dog or tidying my room; anything I need to study stays on my desk, with a pencil in my hand. And I’ve stopped rolling my eyes at my friends. After all, nobody accuses you of cheating when your grandmother reads you a bedtime story.',
        ].join('\n\n'),
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Tekst 1: Martin Hale believes that students who listen to books',
        options: [
          'understand the jokes better than those who read them.',
          'avoid some of the effort that reading involves.',
          'should not be allowed to use audiobooks at all.',
          'remember difficult sentences more easily.',
        ],
        answer: 'B',
        evidence: 'the narrator does half of the work for them',
        explanation: {
          pl: 'Według Hale’a lektor „robi za ucznia połowę pracy”: tempo, ton, żarty, a słuchacz nie musi wracać do trudnych zdań. Odpowiedź C kusi, ale Hale nie zakazuje audiobooków („does not ban audiobooks”), wymaga tylko lektur egzaminacyjnych na papierze.',
          ru: 'По словам Хейла, чтец «делает за ученика половину работы»: темп, интонацию, шутки, а слушателю не приходится возвращаться к трудным предложениям. C соблазняет, но Хейл аудиокниги не запрещает («does not ban audiobooks»), он лишь требует читать экзаменационные книги на бумаге.',
        },
      },
      {
        id: '2',
        prompt: 'Tekst 1: According to the research mentioned in the text, readers do better than listeners when',
        options: [
          'the story is simple and exciting.',
          'the book is read by a professional narrator.',
          'the text is demanding and has to be studied.',
          'they are travelling rather than at home.',
        ],
        answer: 'C',
        evidence: 'The difference appears with harder material, such as textbooks or long arguments',
        explanation: {
          pl: 'Różnica pojawia się przy trudnym materiale, np. podręcznikach, gdzie czytelnik może zwolnić i robić notatki. Odpowiedź A to odwrotność tekstu: przy prostych historiach słuchacze pamiętają tyle samo co czytelnicy.',
          ru: 'Разница появляется на трудном материале, например учебниках, где читатель может замедлиться и делать заметки. A — обратное тексту: в простых историях слушатели запоминают столько же, сколько читатели.',
        },
      },
      {
        id: '3',
        prompt: 'Tekst 1: According to the text, listeners are most likely to lose concentration when they',
        options: [
          'listen to a simple, gripping story.',
          'combine listening with another activity.',
          'stop the recording to reread a passage.',
          'try to take notes while listening.',
        ],
        answer: 'B',
        evidence: 'especially when they are doing something else at the same time, like driving or washing up',
        explanation: {
          pl: 'Myśli słuchaczy błądzą zwłaszcza wtedy, gdy robią coś jeszcze, np. prowadzą samochód albo zmywają. Odpowiedzi C i D kuszą słowami z tekstu („reread”, „take notes”), ale tekst przypisuje je czytelnikom, a nie słuchaczom.',
          ru: 'Мысли слушателей блуждают особенно тогда, когда они одновременно заняты чем-то ещё, например ведут машину или моют посуду. C и D соблазняют словами из текста («reread», «take notes»), но текст относит их к читателям, а не к слушателям.',
        },
      },
      {
        id: '4',
        prompt: 'Tekst 1: In the last paragraph, the author suggests that',
        options: [
          'audiobooks are the best way to prepare for a test.',
          'listening to a book cannot be called real reading.',
          'whether to listen or read depends on the situation.',
          'history books should not be recorded as audiobooks.',
        ],
        answer: 'C',
        evidence: 'but what each way of reading is good for',
        explanation: {
          pl: 'Autor proponuje pytać, do czego nadaje się każdy sposób czytania: thriller w pociągu to co innego niż rozdział z historii przed sprawdzianem. Odpowiedź B nie pasuje, bo autor właśnie odchodzi od sporu, czy słuchanie to „prawdziwe” czytanie.',
          ru: 'Автор предлагает спрашивать, для чего годится каждый способ чтения: триллер в поезде — одно, глава по истории перед контрольной — другое. B не подходит: автор как раз уходит от спора, «настоящее» ли это чтение.',
        },
      },
      {
        id: '5',
        prompt: 'Tekst 2: In the past, when friends told her they had ‘read’ a book on their headphones, the writer would ___.',
        answer: ['roll her eyes', 'look down on them', 'not take them seriously', 'show disapproval', 'show her disapproval', 'express disapproval', 'express her disapproval', 'react with disapproval', 'be dismissive', 'disapprove', 'disapprove of it', 'disapprove of this'],
        answerLanguage: 'en',
        maxWords: 4,
        evidence: 'whenever a friend said they had ‘read’ something on their headphones, I’d roll my eyes',
        explanation: {
          pl: 'Autorka przewracała oczami („I’d roll my eyes”), czyli okazywała lekceważenie. Pasuje też „look down on them”, bo tak opisuje swoją dawną postawę.',
          ru: 'Автор закатывала глаза («I’d roll my eyes»), то есть показывала пренебрежение. Подходит и «look down on them»: так она описывает своё прежнее отношение.',
        },
      },
      {
        id: '6',
        prompt: 'Tekst 2: While her arm was in plaster, the writer finished ___.',
        answer: ['four books', '4 books', 'four audiobooks', '4 audiobooks', 'listening to four books', 'listening to 4 books', 'listening to four audiobooks', 'listening to 4 audiobooks', 'four audio books', '4 audio books'],
        answerLanguage: 'en',
        maxWords: 4,
        strict: true,
        evidence: 'I got through four books before the plaster came off',
        explanation: {
          pl: '„Got through four books before the plaster came off” znaczy, że zanim zdjęto gips, autorka skończyła cztery książki. Liczby „six” i „three” dotyczą tygodni i miesięcy, nie książek.',
          ru: '«Got through four books before the plaster came off» значит, что до снятия гипса автор прослушала четыре книги. Числа «six» и «three» относятся к неделям и месяцам, а не к книгам.',
        },
      },
      {
        id: '7',
        prompt: 'Tekst 2: Listening to a history book did not work for the writer because whenever she ___, she could not follow it any more.',
        answer: ['lost concentration', 'lost her concentration', 'lost focus', 'lost her focus', 'lost attention', 'got distracted', 'was distracted', 'became distracted', 'stopped paying attention', 'wasn’t paying attention', 'was not paying attention', 'didn’t pay attention', 'did not pay attention', 'stopped concentrating', 'let her attention drift', 'let her mind wander', 'was not concentrating', 'wasn’t concentrating', 'was not focused', 'wasn’t focused', 'did not concentrate', 'didn’t concentrate', 'could not concentrate', 'couldn’t concentrate', 'failed to concentrate', 'failed to pay attention', 'stopped focusing', 'stopped focussing', 'was not focusing', 'wasn’t focusing', 'was not focussed', 'wasn’t focussed'],
        answerLanguage: 'en',
        maxWords: 4,
        evidence: 'every time my attention drifted, I lost the thread',
        explanation: {
          pl: '„My attention drifted” znaczy, że autorka się rozpraszała, a „lost the thread” (dosłownie „gubiła wątek”) to obraz tego, że przestawała rozumieć, o czym mowa. W lukę trzeba więc wpisać, że traciła koncentrację.',
          ru: '«My attention drifted» значит, что автор отвлекалась, а «lost the thread» (букв. «теряла нить») — образ того, что она переставала понимать, о чём речь. В пропуск нужно вписать, что она теряла концентрацию.',
        },
      },
      {
        id: '8',
        prompt: 'Tekst 2: These days the writer listens to fiction, but she reads anything she has to ___ at her desk.',
        answer: ['study', 'learn', 'revise', 'study for coursework', 'study for her coursework'],
        answerLanguage: 'en',
        maxWords: 4,
        evidence: 'anything I need to study stays on my desk, with a pencil in my hand',
        explanation: {
          pl: 'Beletrystyki autorka słucha na spacerze z psem, a to, czego musi się uczyć („anything I need to study”), czyta przy biurku z ołówkiem w ręku.',
          ru: 'Художественную литературу автор слушает на прогулке с собакой, а то, что нужно учить («anything I need to study»), читает за столом с карандашом в руке.',
        },
      },
    ],
  },
];
