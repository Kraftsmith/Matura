import type { ReadingSet } from '../../types/index.ts';

/** Reading sets for „nauka-technika” (Spec - Egzamin i luki §8, stage 4.7). Texts written for this course, not taken from CKE papers. */
export const sets: ReadingSet[] = [
  {
    id: 'nt-czyt-1',
    level: 'P',
    format: 'matching',
    title: 'Technologia na co dzień',
    instructionPl:
      'Przeczytaj teksty (1–4). Do każdego tekstu dobierz zdanie (A–E), które najlepiej oddaje intencję jego autora. Wpisz odpowiednią literę obok numeru tekstu. Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnego tekstu.',
    requirements: ['III.2'],
    texts: [
      {
        title: 'COMPUTER ROOM – NEW RULES',
        body: 'From Monday, students can use the computers in Room 12 only after booking a place at the library desk. Each booking is for a maximum of one hour. Please do not eat or drink near the computers, and remember to log out when you finish. Anyone who downloads games or changes the settings will not be allowed to use the room for a month.',
      },
      {
        title: 'FOR SALE',
        body: 'Tablet, two years old, in very good condition – just a small scratch on the back. Comes with a charger and a cover. The battery lasts about eight hours. I got a laptop for my birthday, so I don’t really need two devices. 400 zł or best offer. Call Marek after 4 p.m. on 600 123 456.',
      },
      {
        body: 'Hi Gran, please don’t worry about the video call on Sunday – it’s really easy! I’ll send you a link by email on Saturday evening. When it’s time, just click on it and then press the green button. If you can’t hear us, check that the sound on your tablet is switched on. Mum will phone you first, just in case. Love, Zosia',
      },
      {
        body: 'Everyone talks about how clever chatbots are, but I’m not impressed. Last month I spent forty minutes trying to explain a simple problem to my bank’s chatbot. It kept sending me links that had nothing to do with my question. In the end I phoned the bank and spoke to a real person, who solved the problem in two minutes. Technology should make life easier, not more frustrating.',
      },
    ],
    options: [
      { id: 'A', text: 'The writer complains about a tool that proved less helpful than a real person.' },
      { id: 'B', text: 'The writer asks for advice about which device to buy.' },
      { id: 'C', text: 'The writer wants to help someone who is nervous about using technology.' },
      { id: 'D', text: 'The writer announces new conditions for using a place.' },
      { id: 'E', text: 'The writer offers something and explains why they no longer need it.' },
    ],
    items: [
      {
        id: '1',
        prompt: 'Tekst 1',
        answer: 'D',
        evidence: 'From Monday, students can use the computers in Room 12 only after booking a place at the library desk.',
        explanation: {
          pl: 'To ogłoszenie o nowych zasadach korzystania z sali komputerowej: od poniedziałku trzeba rezerwować miejsce, a za łamanie zasad grozi zakaz wstępu.',
          ru: 'Это объявление о новых правилах пользования компьютерным классом: с понедельника нужно бронировать место, а за нарушение правил запрещают туда приходить.',
        },
      },
      {
        id: '2',
        prompt: 'Tekst 2',
        answer: 'E',
        evidence: 'I got a laptop for my birthday, so I don’t really need two devices.',
        explanation: {
          pl: 'Marek sprzedaje tablet i podaje powód: dostał laptopa i nie potrzebuje dwóch urządzeń. Zdanie B nie pasuje: autor niczego nie kupuje i o nic nie pyta.',
          ru: 'Марек продаёт планшет и объясняет причину: ему подарили ноутбук, и два устройства ему не нужны. B не подходит: автор ничего не покупает и ни о чём не спрашивает.',
        },
      },
      {
        id: '3',
        prompt: 'Tekst 3',
        answer: 'C',
        evidence: 'please don’t worry about the video call on Sunday – it’s really easy!',
        explanation: {
          pl: 'Zosia uspokaja babcię („don’t worry”, „it’s really easy”) i tłumaczy, jak dołączyć do rozmowy wideo. Zdanie B kusi, bo pojawia się tablet, ale nikt tu nie prosi o radę.',
          ru: 'Зося успокаивает бабушку («don’t worry», «it’s really easy») и объясняет, как подключиться к видеозвонку. B соблазняет упоминанием планшета, но никто здесь не просит совета.',
        },
      },
      {
        id: '4',
        prompt: 'Tekst 4',
        answer: 'A',
        evidence: 'In the end I phoned the bank and spoke to a real person, who solved the problem in two minutes.',
        explanation: {
          pl: 'Autor narzeka na chatbota („I’m not impressed”, „not more frustrating”): przez czterdzieści minut nie pomógł, a pracownik banku rozwiązał problem w dwie minuty.',
          ru: 'Автор жалуется на чат-бота («I’m not impressed», «not more frustrating»): за сорок минут он не помог, а сотрудник банка решил проблему за две минуты.',
        },
      },
    ],
  },
  {
    id: 'nt-czyt-2',
    level: 'P',
    format: 'multiple-choice',
    title: 'Laska, która widzi',
    instructionPl: 'Przeczytaj tekst. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią tekstu. Zakreśl literę A, B, C albo D.',
    requirements: ['III.2', 'III.4', 'III.7'],
    texts: [
      {
        title: 'A stick that sees',
        body: [
          'When seventeen-year-old Julia Nowak’s grandfather lost his sight three years ago, the whole family had to learn how to help him. He had always been an active man who loved long walks by the sea, but suddenly he was afraid to leave the house alone. ‘He used a traditional white stick, but it only told him about things on the ground,’ Julia explains. ‘Once he walked straight into an open window at head height and cut his face. After that he stayed at home for weeks.’',
          'Julia, who had been interested in electronics since primary school, decided to do something about it. She spent her pocket money on small sensors, the kind that cars use for parking, and fixed them to an ordinary white stick. When the stick comes close to an obstacle, it vibrates – gently at first, then faster as the obstacle gets nearer. ‘My first version was terrible,’ she laughs. ‘It was heavy, the battery died after twenty minutes and it vibrated every time Grandad passed a tree, even one that was ten metres away.’',
          'It took her more than a year and eleven different versions to get it right. Her physics teacher let her use the school laboratory after lessons, and a local company that makes medical equipment gave her advice about batteries. The final stick weighs only a little more than a normal one and works for two days without charging.',
          'Last spring Julia’s invention won first prize in a national science competition for young people. Several companies have contacted her since then, but she is in no hurry to sell her idea. ‘First I want to finish school and study engineering,’ she says. ‘And the best prize isn’t the money anyway. It’s seeing Grandad go for his walks by the sea again.’',
        ].join('\n\n'),
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Why did Julia’s grandfather stop going out?',
        options: [
          'His doctor told him that walking alone was too dangerous.',
          'His family did not have time to go for walks with him.',
          'He refused to use a white stick.',
          'He had an accident that his stick could not warn him about.',
        ],
        answer: 'D',
        evidence: 'it only told him about things on the ground,’ Julia explains. ‘Once he walked straight into an open window at head height and cut his face. After that he stayed at home for weeks.',
        explanation: {
          pl: 'Zwykła biała laska wykrywa tylko przeszkody na ziemi, więc dziadek uderzył w okno na wysokości głowy i potem nie wychodził z domu. Odpowiedź C jest sprzeczna z tekstem: dziadek używał białej laski.',
          ru: 'Обычная белая трость сообщает только о препятствиях на земле, поэтому дедушка ударился об окно на уровне головы и после этого не выходил из дома. C противоречит тексту: дедушка пользовался белой тростью.',
        },
      },
      {
        id: '2',
        prompt: 'Which of the following was a problem with Julia’s first stick?',
        options: [
          'It cost much more than she had expected.',
          'It reacted to things that were still far away.',
          'It did not vibrate strongly enough.',
          'It was too light to hold steadily.',
        ],
        answer: 'B',
        evidence: 'it vibrated every time Grandad passed a tree, even one that was ten metres away',
        explanation: {
          pl: 'Pierwsza wersja wibrowała nawet przy drzewie oddalonym o dziesięć metrów, czyli reagowała na odległe przedmioty. Odpowiedź D jest odwrotnością tekstu: laska była ciężka („heavy”), a nie za lekka.',
          ru: 'Первая версия вибрировала даже возле дерева в десяти метрах, то есть реагировала на далёкие предметы. D противоположно тексту: трость была тяжёлой («heavy»), а не слишком лёгкой.',
        },
      },
      {
        id: '3',
        prompt: 'How did a local company help Julia?',
        options: [
          'It shared what it knew about batteries.',
          'It paid for the sensors she needed.',
          'It let her use its laboratory.',
          'It offered to buy her invention.',
        ],
        answer: 'A',
        evidence: 'a local company that makes medical equipment gave her advice about batteries',
        explanation: {
          pl: 'Firma doradziła Julii w sprawie baterii. Laboratorium (C) udostępnił jej nauczyciel fizyki, a czujniki kupiła za kieszonkowe. Firmy, które odezwały się po konkursie (D), to inne firmy i tekst nie mówi, że złożyły ofertę kupna.',
          ru: 'Компания дала Юлии советы насчёт батарей. Лабораторию (C) ей предоставил учитель физики, а датчики она купила на карманные деньги. Компании, которые связались с ней после конкурса (D), — другие, и в тексте не сказано, что они предлагали купить изобретение.',
        },
      },
      {
        id: '4',
        prompt: 'Why isn’t Julia going to sell her idea now?',
        options: [
          'She thinks the companies are not offering enough money.',
          'She wants to make the stick even better first.',
          'She has other plans for the next few years.',
          'Her grandfather does not want her to sell it.',
        ],
        answer: 'C',
        evidence: 'First I want to finish school and study engineering',
        explanation: {
          pl: 'Julia chce najpierw skończyć szkołę i studiować inżynierię, czyli ma inne plany na najbliższe lata. Odpowiedź A kusi zdaniem o pieniądzach, ale Julia mówi tylko, że pieniądze nie są dla niej najważniejsze.',
          ru: 'Юлия хочет сначала окончить школу и поступить на инженерную специальность, то есть у неё другие планы на ближайшие годы. A соблазняет фразой о деньгах, но Юлия говорит лишь, что деньги для неё не главное.',
        },
      },
      {
        id: '5',
        prompt: 'The main purpose of the text is to',
        options: [
          'explain how parking sensors in cars work.',
          'encourage young people to take part in science competitions.',
          'show how difficult everyday life is for blind people.',
          'describe how a teenager solved a problem for someone she loves.',
        ],
        answer: 'D',
        evidence: 'It’s seeing Grandad go for his walks by the sea again.',
        explanation: {
          pl: 'Cały tekst opowiada, jak Julia zbudowała laskę dla niewidomego dziadka, a kończy się tym, że dziadek znów spaceruje. Czujniki parkowania (A) i konkurs (B) to tylko szczegóły tej historii.',
          ru: 'Весь текст рассказывает, как Юлия сделала трость для слепого дедушки, и заканчивается тем, что дедушка снова гуляет. Парковочные датчики (A) и конкурс (B) — лишь детали этой истории.',
        },
      },
    ],
  },
];
