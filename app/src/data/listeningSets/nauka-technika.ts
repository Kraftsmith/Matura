import type { ListeningSet } from '../../types/index.ts';

/** Listening sets for „nauka-technika” (Spec - Egzamin i luki §9, stage 5.7). Texts written for this course, not taken from CKE papers. */
export const sets: ListeningSet[] = [
  {
    id: 'nt-sl-1',
    level: 'P',
    format: 'multiple-choice',
    title: 'Technologia na co dzień',
    instructionPl:
      'Usłyszysz dwukrotnie trzy teksty. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania. Zaznacz literę A, B albo C.',
    requirements: ['II.3', 'II.4', 'II.5', 'II.7'],
    readingSeconds: 60,
    recordings: [
      {
        id: 'nt-sl-1-r1',
        label: 'Tekst 1',
        lines: [
          {
            speaker: 'Mark',
            voice: 'gb-m-1',
            text: 'Hello, this message is for Julia Nowak. It’s Mark from TechPoint Repairs, about the laptop you left with us on Monday. I’ve had a look at it, and the good news is that your files are all safe. The hard drive is fine, and I’ve checked the battery too, and it charges normally. The problem is the keyboard: someone must have spilt a drink on it, and several keys don’t work. We can replace it, but the new keyboard has to be ordered, so the laptop won’t be ready until next Wednesday, not this Friday as we said. If you’d rather have it back now and use an extra keyboard that plugs in, that’s possible too. Please call us back and let us know which you prefer. Thanks.',
          },
        ],
      },
      {
        id: 'nt-sl-1-r2',
        label: 'Tekst 2',
        lines: [
          {
            speaker: 'Announcer',
            voice: 'gb-f-2',
            text: 'Good morning, everyone, and welcome. Our first planetarium show of the day, Journey to the Moon, starts in the Dome in fifteen minutes. The show is free with your entrance ticket and is suitable for children over six. While you’re waiting, why not visit Hall B, where you can touch a real piece of rock from space? Please note that the virtual reality Mars walk on the first floor is closed today because of a technical problem. We’re very sorry about that. All the other exhibits, including the robot workshop, are open as usual. Finally, please remember that food and drink are not allowed in the exhibition halls, but our café on the ground floor is open until five. Enjoy your visit!',
          },
        ],
      },
      {
        id: 'nt-sl-1-r3',
        label: 'Tekst 3',
        lines: [
          { speaker: 'Amy', voice: 'gb-f-3', text: 'Leo, did you finish the history essay?' },
          { speaker: 'Leo', voice: 'gb-m-2', text: 'Yeah, last night. Well… I asked an AI chatbot to write the first version, and then I changed a few sentences.' },
          {
            speaker: 'Amy',
            voice: 'gb-f-3',
            text: 'Seriously? Mr Grant said we can use it to find ideas, but not to write the essay for us. And it makes things up sometimes. My cousin used one for a project and half the dates were wrong.',
          },
          { speaker: 'Leo', voice: 'gb-m-2', text: 'Hmm. I didn’t check the dates, to be honest.' },
          {
            speaker: 'Amy',
            voice: 'gb-f-3',
            text: 'Well, you’ve still got until Friday. Why don’t you check it against the textbook tonight and rewrite it in your own words? I can lend you my notes from the lesson.',
          },
          { speaker: 'Leo', voice: 'gb-m-2', text: 'OK, you’re right. Thanks. I’ll come round to your place after school to get them.' },
        ],
      },
    ],
    items: [
      {
        id: '1',
        recordingId: 'nt-sl-1-r1',
        prompt: 'Mark is calling to',
        options: ['tell Julia that her files have been lost.', 'ask Julia to choose what to do next.', 'tell Julia that her laptop is ready.'],
        answer: 'B',
        evidence: 'Please call us back and let us know which you prefer.',
        explanation: {
          pl: 'Mark przedstawia dwie możliwości (czekać na nową klawiaturę albo odebrać laptop od razu) i prosi o decyzję (II.3, intencja nadawcy). Pliki są bezpieczne, a laptop nie będzie gotowy w piątek.',
          ru: 'Марк предлагает два варианта (ждать новую клавиатуру или забрать ноутбук сразу) и просит решить. Файлы целы, а к пятнице ноутбук готов не будет.',
        },
      },
      {
        id: '2',
        recordingId: 'nt-sl-1-r1',
        prompt: 'What is wrong with Julia’s laptop?',
        options: ['The hard drive has stopped working.', 'The battery won’t charge.', 'Part of the keyboard is damaged.'],
        answer: 'C',
        evidence: 'The problem is the keyboard: someone must have spilt a drink on it, and several keys don’t work.',
        explanation: {
          pl: 'Ktoś wylał napój na klawiaturę i kilka klawiszy nie działa. Dysk i bateria są w porządku: „The hard drive is fine”, „it charges normally”.',
          ru: 'На клавиатуру пролили напиток, несколько клавиш не работают. Диск и батарея в порядке.',
        },
      },
      {
        id: '3',
        recordingId: 'nt-sl-1-r2',
        prompt: 'Where can you hear this announcement?',
        options: ['In a cinema.', 'In a science centre.', 'In a school.'],
        answer: 'B',
        evidence: 'All the other exhibits, including the robot workshop, are open as usual.',
        explanation: {
          pl: 'Planetarium, sale z eksponatami, kamień z kosmosu i warsztat robotów wskazują na centrum nauki (II.4, kontekst). Słowo „show” nie oznacza tu kina: to pokaz w planetarium.',
          ru: 'Планетарий, залы с экспонатами, камень из космоса и мастерская роботов указывают на научный центр. «Show» здесь — показ в планетарии, а не кино.',
        },
      },
      {
        id: '4',
        recordingId: 'nt-sl-1-r2',
        prompt: 'What does the speaker say about the virtual reality Mars walk?',
        options: ['It is only for children over six.', 'Visitors can’t use it today.', 'It is free with the entrance ticket.'],
        answer: 'B',
        evidence: 'the virtual reality Mars walk on the first floor is closed today because of a technical problem',
        explanation: {
          pl: 'Atrakcja jest dziś zamknięta z powodu awarii. Informacje o dzieciach powyżej sześciu lat i o bilecie dotyczą pokazu w planetarium.',
          ru: 'Аттракцион сегодня закрыт из-за поломки. Про детей старше шести лет и билет говорится о шоу в планетарии.',
        },
      },
      {
        id: '5',
        recordingId: 'nt-sl-1-r3',
        prompt: 'What is Amy worried about?',
        options: ['Leo’s essay may contain wrong information.', 'Leo hasn’t started his essay yet.', 'Mr Grant has told the class not to use computers.'],
        answer: 'A',
        evidence: 'it makes things up sometimes. My cousin used one for a project and half the dates were wrong.',
        explanation: {
          pl: 'Amy ostrzega, że chatbot czasem zmyśla, a Leo przyznaje, że nie sprawdził dat (II.7, wnioskowanie). Leo skończył wypracowanie, a nauczyciel pozwala używać AI do szukania pomysłów.',
          ru: 'Эми предупреждает, что чат-бот иногда выдумывает, а Лео признаётся, что не проверил даты. Сочинение он закончил, а учитель разрешает искать идеи с помощью ИИ.',
        },
      },
      {
        id: '6',
        recordingId: 'nt-sl-1-r3',
        prompt: 'What will Leo do after school?',
        options: ['Go to Amy’s house to get her notes.', 'Talk to Mr Grant about his essay.', 'Hand in his essay.'],
        answer: 'A',
        evidence: 'I’ll come round to your place after school to get them.',
        explanation: {
          pl: 'Leo przyjdzie do Amy po jej notatki z lekcji. Wypracowanie trzeba oddać dopiero w piątek.',
          ru: 'Лео зайдёт к Эми за её конспектом. Сочинение сдавать только в пятницу.',
        },
      },
    ],
  },
  {
    id: 'nt-sl-2',
    level: 'R',
    format: 'speakers',
    title: 'Cyfrowy detoks',
    instructionPl:
      'Usłyszysz dwukrotnie cztery wypowiedzi na temat ograniczania czasu spędzanego przed ekranem. Do każdej wypowiedzi (1–4) dopasuj odpowiadające jej zdanie (A–E). Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.',
    requirements: ['II.3', 'II.5', 'II.7'],
    readingSeconds: 50,
    options: [
      { id: 'A', text: 'The speaker mentions a benefit of spending less time online that they had not expected.' },
      { id: 'B', text: 'The speaker gave up an attempt to limit screen time because of their work.' },
      { id: 'C', text: 'The speaker doubts whether a fashionable solution really works.' },
      { id: 'D', text: 'The speaker uses technology to control the time they spend on their phone.' },
      { id: 'E', text: 'The speaker mentions problems caused by losing a phone.' },
    ],
    recordings: [
      {
        id: 'nt-sl-2-r1',
        label: 'Wypowiedzi 1–4',
        lines: [
          {
            speaker: 'Speaker 1',
            voice: 'gb-m-1',
            text: 'I know it sounds ridiculous, but I use an app to stop me using apps. After thirty minutes on social media, it locks them for the rest of the day, and the only way to unlock them is to ask my girlfriend for the password. I tried just relying on willpower first, and I lasted about two days. With the app, I’ve cut my screen time by more than half. It’s a bit like hiding the biscuits on the top shelf – you still could get them, but it’s just enough effort to make you stop.',
          },
          {
            speaker: 'Speaker 2',
            voice: 'us-f-1',
            text: 'In January I deleted Instagram for a month. Everyone said I’d feel calmer and happier. Honestly? Not really – I mostly felt like I was missing out on what my friends were doing. But something else happened that I didn’t see coming at all. I started reading again. Proper books, on the bus, in bed, in the bath. I got through six novels that month, which is more than I’d read in the previous two years. I’m back on Instagram now, but the books have stayed.',
          },
          {
            speaker: 'Speaker 3',
            voice: 'gb-f-2',
            text: 'Last summer I decided to spend a whole weekend without my phone. I put it in a drawer on Friday evening and planned to take it out on Monday morning. The thing is, I’m a freelance photographer, and clients often send jobs at the last minute. On Saturday a wedding planner called me four times about a shoot the next day, and when she couldn’t reach me, she booked someone else. That was a big job, and I lost it. So that was the end of my little experiment.',
          },
          {
            speaker: 'Speaker 4',
            voice: 'us-m-1',
            text: 'Everybody’s talking about digital detox retreats these days – you hand in your phone at the door and spend a week doing yoga in the woods. I’m not convinced. You pay a fortune, you feel wonderful for seven days, and then you come back to five hundred emails and spend twice as long online catching up. Maybe it works for some people, I don’t know. But before I spent that kind of money, I’d want to see some proof that the effect lasts longer than the suntan.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Wypowiedź 1',
        answer: 'D',
        evidence: 'I use an app to stop me using apps',
        explanation: {
          pl: 'Mówiący ogranicza korzystanie z telefonu za pomocą aplikacji, która blokuje media społecznościowe po 30 minutach.',
          ru: 'Он ограничивает время в телефоне с помощью приложения, которое блокирует соцсети через 30 минут.',
        },
      },
      {
        id: '2',
        prompt: 'Wypowiedź 2',
        answer: 'A',
        evidence: 'But something else happened that I didn’t see coming at all. I started reading again.',
        explanation: {
          pl: 'Oczekiwany spokój nie przyszedł, ale niespodziewanie mówiąca znów zaczęła czytać książki.',
          ru: 'Ожидаемого спокойствия не было, но неожиданно она снова начала читать книги.',
        },
      },
      {
        id: '3',
        prompt: 'Wypowiedź 3',
        answer: 'B',
        evidence: 'That was a big job, and I lost it. So that was the end of my little experiment.',
        explanation: {
          pl: 'Fotografka straciła zlecenie, bo nie odbierała telefonu, i przerwała eksperyment (II.7, wniosek). Zdanie E nie pasuje: telefon nie zginął, leżał w szufladzie.',
          ru: 'Фотограф потеряла заказ, потому что не отвечала на звонки, и прекратила эксперимент. E не подходит: телефон не пропал, он лежал в ящике.',
        },
      },
      {
        id: '4',
        prompt: 'Wypowiedź 4',
        answer: 'C',
        evidence: 'Everybody’s talking about digital detox retreats these days – you hand in your phone at the door and spend a week doing yoga in the woods. I’m not convinced.',
        explanation: {
          pl: 'Mówiący wątpi, czy modne obozy „cyfrowego detoksu” dają trwały efekt, i chciałby zobaczyć dowody (II.3, postawa).',
          ru: 'Он сомневается, что модные ретриты «цифрового детокса» дают долгий эффект, и хотел бы увидеть доказательства.',
        },
      },
    ],
  },
];
