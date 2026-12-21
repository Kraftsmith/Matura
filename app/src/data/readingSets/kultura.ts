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
          pl: 'Kiedyś zdjęcia były zakazane, a teraz muzea zachęcają do ich robienia i publikowania. Nagłówek F mówi coś odwrotnego, a krytyków wspomniano tylko jako opinię mniejszości.',
          ru: 'Раньше фотографировать запрещали, а теперь музеи поощряют снимать и выкладывать фото. F говорит обратное, а критики упомянуты лишь как мнение меньшинства.',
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
          pl: 'Nauczyciel uścisnął jej dłoń i powiedział, że to, co zrobiła, to prawdziwe aktorstwo: docenił jej szybką reakcję. Narratorka spodziewała się złości (A), ale jej nie było.',
          ru: 'Учитель пожал ей руку и сказал, что это и есть настоящая актёрская игра: он оценил её находчивость. Рассказчица ждала гнева (A), но его не было.',
        },
      },
    ],
  },
];
