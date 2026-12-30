import type { ListeningSet } from '../../types/index.ts';

/** Listening sets for „sport” (Spec - Egzamin i luki §9, stage 5.7). Texts written for this course, not taken from CKE papers. */
export const sets: ListeningSet[] = [
  {
    id: 'sp-sl-1',
    level: 'P',
    format: 'open-gaps',
    title: 'Bieg charytatywny',
    instructionPl:
      'Usłyszysz dwukrotnie komunikat. Uzupełnij luki 1–4 w notatce zgodnie z treścią nagrania. Luki należy uzupełnić w języku angielskim.',
    requirements: ['II.5'],
    readingSeconds: 30,
    recordings: [
      {
        id: 'sp-sl-1-r1',
        label: 'Komunikat',
        lines: [
          {
            speaker: 'Organiser',
            voice: 'gb-f-1',
            text: 'Hello, everyone, and thank you for signing up for this year’s Greenfield Park Run for charity. Here’s some important information before the big day. The race starts on Sunday at a quarter to ten, at the main gate of the park, but please get there at least half an hour earlier to warm up. You’ll need to collect your race number from the sports hall on Saturday afternoon, between four and seven. We won’t be handing out numbers on Sunday morning, so please don’t forget! The route is five kilometres long, that’s two laps around the lake, and if you’d rather walk than run, that’s absolutely fine. There’s a water station halfway round, right next to the café, and every runner who crosses the finish line will get a medal and a free T-shirt. Please don’t come by car, because there’s nowhere to park near the gate. The best way to get there is the number twelve bus, which will be free for all runners on the day. Don’t take the number five, though. It doesn’t stop near the park on Sundays. And remember, all the money from the entry fees goes to the children’s hospital, so thank you for running, and see you on Sunday!',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Start of the race: Sunday, ___',
        answer: ['a quarter to ten', 'quarter to ten', 'a quarter to 10', 'quarter to 10', 'at a quarter to ten', 'at quarter to ten', 'at a quarter to 10', 'at quarter to 10', '9:45', '9.45', '09:45', '09.45', '9:45 am', '9.45 am', '09:45 am', '09.45 am', '9:45am', '9.45am', '09:45am', '09.45am', '9:45 a.m.', '9.45 a.m.', '09:45 a.m.', '09.45 a.m.', 'nine forty-five', 'at nine forty-five', 'at 9:45', 'at 9.45', 'at 09:45', 'at 09.45', '9:45 in the morning', '9.45 in the morning', 'nine forty-five am', 'nine forty-five a.m.', 'quarter to ten am', 'quarter to ten a.m.', 'quarter to 10 am', 'quarter to 10 a.m.', 'at nine forty-five am', 'at nine forty-five a.m.', 'at quarter to ten am', 'at quarter to ten a.m.', 'at quarter to 10 am', 'at quarter to 10 a.m.', 'at 9:45 am', 'at 9:45am', 'at 9:45 a.m.', 'at 9.45 am', 'at 9.45am', 'at 9.45 a.m.'],
        answerLanguage: 'en',
        maxWords: 5,
        strict: true,
        evidence: 'The race starts on Sunday at a quarter to ten',
        explanation: {
          pl: 'Bieg zaczyna się za kwadrans dziesiąta. Pół godziny wcześniej trzeba tylko przyjść na rozgrzewkę, a godziny 4–7 dotyczą odbioru numerów w sobotę.',
          ru: 'Старт без четверти десять. На полчаса раньше нужно лишь прийти на разминку, а 4–7 часов — это выдача номеров в субботу.',
        },
      },
      {
        id: '2',
        prompt: 'Collect your ___ from the sports hall on Saturday afternoon.',
        answer: ['race number', 'number', 'runner number', 'runner’s number', 'running number', 'start number', 'starting number', 'bib', 'race bib', 'bib number'],
        answerLanguage: 'en',
        maxWords: 2,
        evidence: 'You’ll need to collect your race number from the sports hall on Saturday afternoon',
        explanation: {
          pl: 'W sobotę w hali sportowej odbiera się numer startowy. Medal i koszulkę dostaje się dopiero na mecie.',
          ru: 'В субботу в спортзале выдают стартовый номер. Медаль и футболку дают только на финише.',
        },
      },
      {
        id: '3',
        prompt: 'Water station: halfway round, next to the ___',
        answer: ['café', 'cafe', 'the café', 'the cafe'],
        answerLanguage: 'en',
        maxWords: 2,
        evidence: 'There’s a water station halfway round, right next to the café',
        explanation: {
          pl: 'Punkt z wodą stoi obok kawiarni. Brama to miejsce startu, a jezioro okrąża się dwa razy.',
          ru: 'Пункт с водой стоит рядом с кафе. У ворот старт, а озеро обегают два раза.',
        },
      },
      {
        id: '4',
        prompt: 'Getting there: bus number ___ (free for runners)',
        answer: ['12', 'twelve', 'number 12', 'number twelve'],
        answerLanguage: 'en',
        maxWords: 2,
        strict: true,
        evidence: 'The best way to get there is the number twelve bus, which will be free for all runners on the day.',
        explanation: {
          pl: 'Bezpłatny dla biegaczy jest autobus numer 12. Autobus numer 5 w niedziele nie zatrzymuje się przy parku.',
          ru: 'Бесплатный для бегунов — автобус номер 12. Пятый автобус по воскресеньям у парка не останавливается.',
        },
      },
    ],
  },
  {
    id: 'sp-sl-2',
    level: 'R',
    format: 'multiple-choice',
    title: 'Na boisku i poza nim',
    instructionPl:
      'Usłyszysz dwukrotnie cztery teksty. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania. W zadaniach 1–2 zaznacz jedną z liter: A, B albo C. W zadaniach 3–6 zaznacz jedną z liter: A, B, C albo D.',
    requirements: ['II.3', 'II.5', 'II.8', 'II.9'],
    readingSeconds: 90,
    recordings: [
      {
        id: 'sp-sl-2-r1',
        label: 'Tekst 1',
        lines: [
          {
            speaker: 'Presenter',
            voice: 'us-f-1',
            text: 'And now the sports news. Nineteen-year-old tennis player Marta Lis has pulled out of next week’s tournament in Rome. Lis hurt her wrist slightly in training on Tuesday, but her coach insists the decision is purely a precaution. “She could play, and she wants to play,” he told reporters, “but why risk the whole season for one tournament?” Lis is expected to be back in time for Paris at the end of the month.',
          },
        ],
      },
      {
        id: 'sp-sl-2-r2',
        label: 'Tekst 2',
        lines: [
          { speaker: 'Man', voice: 'gb-m-1', text: 'Did you see the match last night? Three penalties!' },
          { speaker: 'Woman', voice: 'gb-f-2', text: 'I know. And all three were given after the referee went to look at the video replay. Honestly, VAR is ruining football. The game stops every five minutes.' },
          { speaker: 'Man', voice: 'gb-m-1', text: 'Oh, I don’t know. Without it we’d have lost. And the second one was a clear foul.' },
          { speaker: 'Woman', voice: 'gb-f-2', text: 'Clear? He barely touched him. The guy went down like he’d been shot.' },
        ],
      },
      {
        id: 'sp-sl-2-r3',
        label: 'Tekst 3',
        lines: [
          { speaker: 'Interviewer', voice: 'gb-f-3', text: 'Dan, you won two Olympic medals in rowing. Now you coach teenagers. What do you tell them?' },
          {
            speaker: 'Dan',
            voice: 'gb-m-2',
            text: 'Not to do what I did, mostly. By fifteen I was training twice a day, six days a week, and nothing else. Don’t get me wrong, I’m proud of my medals. But my knees remind me every single morning what they cost, and I had my first operation at twenty-two.',
          },
          { speaker: 'Interviewer', voice: 'gb-f-3', text: 'A lot of parents want their children to focus on one sport as early as possible.' },
          {
            speaker: 'Dan',
            voice: 'gb-m-2',
            text: 'I understand where they’re coming from. They see a talent and they don’t want to waste it. But I think they’re mistaken. Kids who try lots of different sports get injured less, and they’re far less likely to give up sport altogether at sixteen. There’s plenty of time to specialise later.',
          },
        ],
      },
      {
        id: 'sp-sl-2-r4',
        label: 'Tekst 4',
        lines: [
          {
            speaker: 'Referee',
            voice: 'us-m-1',
            text: 'I’ve been refereeing youth soccer for twelve years. Last season I kept count: in nine games out of ten, somebody on the sidelines shouted at me, usually a parent. Most of it is harmless – “Open your eyes, ref!” – and I can live with that. But in March, after a game, a father followed me all the way to my car, shouting, and stood in front of the door so I couldn’t get in. That was the day I nearly quit. What kept me going? The kids. The next week, a twelve-year-old from the team that had lost came up and thanked me for the game. So here’s what I’m asking. If you’re a parent, by all means cheer, as loudly as you like. But leave the refereeing to the referee. Because without us, there’s no game on Saturday.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        recordingId: 'sp-sl-2-r1',
        prompt: 'Why will Marta Lis not play in Rome?',
        options: ['Her coach does not want to take any risks.', 'She has been seriously injured.', 'She has decided to rest before the season.'],
        answer: 'A',
        evidence: 'but why risk the whole season for one tournament?',
        explanation: {
          pl: 'Uraz jest lekki („slightly”), a rezygnacja to ostrożność trenera: „purely a precaution”. B nie pasuje, bo uraz nie jest poważny.',
          ru: 'Травма лёгкая («slightly»), а отказ — мера предосторожности тренера. B не подходит: травма не серьёзная.',
        },
      },
      {
        id: '2',
        recordingId: 'sp-sl-2-r2',
        prompt: 'Which of the following is stated in the dialogue as a fact, not an opinion?',
        options: ['VAR is ruining football.', 'All three penalties were given after the referee watched a replay.', 'The second penalty was a clear foul.'],
        answer: 'B',
        evidence: 'And all three were given after the referee went to look at the video replay.',
        explanation: {
          pl: 'To, że sędzia przed każdym karnym obejrzał powtórkę, jest faktem (II.8). A i C to opinie: z A nie zgadza się mężczyzna, a z C kobieta.',
          ru: 'То, что судья перед каждым пенальти смотрел повтор, — факт. A и C — мнения: с A не согласен мужчина, а с C женщина.',
        },
      },
      {
        id: '3',
        recordingId: 'sp-sl-2-r3',
        prompt: 'What does Dan suggest about his own training as a teenager?',
        options: ['His medals were not worth the effort.', 'He wishes he had trained even harder.', 'He started rowing too late.', 'It damaged his health in the long term.'],
        answer: 'D',
        evidence: 'But my knees remind me every single morning what they cost',
        explanation: {
          pl: 'Kolana bolą go do dziś, a operację miał w wieku 22 lat, więc trening szkodził zdrowiu (II.9). A nie pasuje: „I’m proud of my medals”.',
          ru: 'Колени болят до сих пор, а операцию он перенёс в 22 года: тренировки навредили здоровью. A не подходит: «I’m proud of my medals».',
        },
      },
      {
        id: '4',
        recordingId: 'sp-sl-2-r3',
        prompt: 'What is Dan’s attitude to parents who want their children to specialise early?',
        options: [
          'He agrees that talent must be developed as early as possible.',
          'He blames them for most injuries in young athletes.',
          'He understands their reasons but disagrees with them.',
          'He is not interested in their point of view.',
        ],
        answer: 'C',
        evidence: 'I understand where they’re coming from. They see a talent and they don’t want to waste it. But I think they’re mistaken.',
        explanation: {
          pl: 'Dan rozumie rodziców, ale uważa, że się mylą (II.3, postawa). Nie obwinia ich o kontuzje, tylko mówi, że wszechstronność chroni przed urazami.',
          ru: 'Дэн понимает родителей, но считает, что они ошибаются. Он не винит их в травмах, а говорит, что разнообразие защищает от них.',
        },
      },
      {
        id: '5',
        recordingId: 'sp-sl-2-r4',
        prompt: 'What made the speaker think about giving up refereeing?',
        options: ['The threatening behaviour of one parent.', 'The comments he hears from the sidelines in most games.', 'A wrong decision he made in an important game.', 'A lack of support from young players.'],
        answer: 'A',
        evidence: 'a father followed me all the way to my car, shouting, and stood in front of the door so I couldn’t get in. That was the day I nearly quit.',
        explanation: {
          pl: 'Prawie zrezygnował po tym, jak ojciec zawodnika poszedł za nim do samochodu i zagrodził mu drogę. Krzyki z trybun są „harmless”, więc B nie pasuje, a dzieci go wspierają.',
          ru: 'Он чуть не ушёл после того, как отец игрока преследовал его до машины. Крики с трибун «harmless», поэтому B не подходит, а дети его поддерживают.',
        },
      },
      {
        id: '6',
        recordingId: 'sp-sl-2-r4',
        prompt: 'The speaker’s main purpose is to',
        options: ['explain why he became a referee.', 'complain about the attitude of young players.', 'encourage young people to become referees.', 'ask parents to change how they behave at games.'],
        answer: 'D',
        evidence: 'If you’re a parent, by all means cheer, as loudly as you like. But leave the refereeing to the referee.',
        explanation: {
          pl: 'Całość kończy się apelem do rodziców (II.3, intencja nadawcy). Młodych zawodników chwali, a nie krytykuje.',
          ru: 'Всё заканчивается обращением к родителям. Юных игроков он хвалит, а не критикует.',
        },
      },
    ],
  },
];
