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
          'Julia, who had been interested in electronics since primary school, decided to do something about it. She spent her pocket money on small sensors, the kind that cars use for parking, and fixed them to an ordinary white stick. When the stick comes close to an obstacle, it vibrates – slowly at first, then faster as the obstacle gets nearer. ‘My first version was terrible,’ she laughs. ‘It was heavy, the battery died after twenty minutes and it vibrated every time Grandad passed a tree, even one that was ten metres away.’',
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
          pl: 'Firma doradziła Julii w sprawie baterii. Laboratorium (C) udostępnił jej nauczyciel fizyki, a czujniki kupiła za kieszonkowe. Po konkursie skontaktowało się z Julią kilka firm, ale tekst nie mówi, że złożyły ofertę kupna (D).',
          ru: 'Компания дала Юлии советы насчёт батарей. Лабораторию (C) ей предоставил учитель физики, а датчики она купила на карманные деньги. После конкурса с Юлией связались несколько компаний, но в тексте не сказано, что они предлагали купить изобретение (D).',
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
  {
    id: 'nt-czyt-3',
    level: 'R',
    format: 'multiple-choice',
    title: 'Robot w domu opieki',
    instructionPl:
      'Przeczytaj dwa teksty związane z robotem w domu opieki. W zadaniach 1–4, dotyczących tekstu 1, z podanych odpowiedzi wybierz właściwą, zgodną z treścią tekstu. Zakreśl jedną z liter: A, B, C albo D. Uzupełnij luki w zdaniach 5–8, dotyczących tekstu 2, zgodnie z treścią tekstu, tak aby jak najbardziej precyzyjnie oddać jego sens. Luki należy uzupełnić w języku angielskim. W każdą lukę możesz wpisać maksymalnie cztery wyrazy.',
    requirements: ['III.2', 'III.4', 'III.7', 'III.9'],
    texts: [
      {
        title: 'A robot called Pip keeps lonely residents talking',
        body: [
          'For the past six months, the residents of Willow Court, a care home on the edge of a small northern town, have had an unusual new companion. Pip is about the size of a cat, has large blinking eyes on a screen and speaks in a warm, slightly slow voice. It can remind people to take their medicine, play quizzes and old songs, and hold simple conversations about the weather, the news or a resident’s grandchildren, whose names it learns and remembers.',
          'The home’s manager, Helen Ashby, admits she was sceptical when the company that makes Pip offered a free trial. ‘I imagined our residents would either be frightened of it or ignore it completely,’ she says. Neither happened. Several residents who rarely spoke to anyone now chat to Pip every morning, and staff have noticed that they are more talkative with people, too. ‘It seems to get the ball rolling,’ Ashby says.',
          'The company behind the robot argues that machines like Pip could help to solve a growing problem. Populations in many countries are ageing, and care homes are struggling to find enough staff. A robot, it says, never gets tired or impatient, and it can answer the same question twenty times without sighing.',
          'Not all residents are fans, however. Ninety-one-year-old Arthur Bell calls Pip ‘a talking toaster’ and refuses to have it in his room. And when the trial ends next month, the home will have to decide whether it can afford to keep the robots, each of which costs about as much as a small car.',
        ].join('\n\n'),
      },
      {
        title: 'Letter to the editor: Robots can’t hold a hand',
        body: [
          'I read your article about Pip the robot with a mixture of interest and unease. I have worked as a nurse in care homes for twenty years, and I do not doubt that the residents of Willow Court enjoy their new friend. Anything that brings a smile to someone who spends most of the day alone has some value.',
          'My worry is what happens next. Care homes are under enormous financial pressure, and I can easily imagine a manager deciding that if a robot keeps residents ‘company’, one carer fewer is needed on the afternoon shift. The company insists that Pip is meant to support staff, not replace them. I would find that more reassuring if the people who decide how the money is spent had ever worked a night shift.',
          'There is also something uncomfortable about a machine pretending to care. When Pip asks a resident how her grandson’s football match went, it is not interested in the answer; it is simply following a program. Some people with dementia may not realise this at all. Is it really kind to let them believe they have a friend who does not exist?',
          'What older people need most is not a cleverer gadget but more time from human beings: someone to hold their hand, to notice that they have not eaten, or simply to sit with them in silence. No robot, however charming, can do that. If there is money to spend, let us spend it on people.',
        ].join('\n\n'),
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Tekst 1: Before the trial, Helen Ashby expected that the residents would',
        options: [
          'enjoy playing quizzes with the robot.',
          'react to the robot badly or not at all.',
          'talk to the robot more than to the staff.',
          'ask the company to take the robot away.',
        ],
        answer: 'B',
        evidence: '‘I imagined our residents would either be frightened of it or ignore it completely,’',
        explanation: {
          pl: 'Ashby sądziła, że mieszkańcy będą się robota bać albo całkiem go zignorują, czyli zareagują źle albo wcale. Odpowiedź C nie pasuje: Ashby tego nie przewidywała, a tekst nie mówi też, że tak się stało. Mieszkańcy zaczęli rozmawiać z Pipem, ale stali się też bardziej rozmowni wobec ludzi.',
          ru: 'Эшби думала, что жильцы будут бояться робота или совсем не будут обращать на него внимания, то есть отреагируют плохо или никак. C не подходит: Эшби этого не ожидала, и в тексте не сказано, что так произошло. Жильцы стали разговаривать с Пипом, но и с людьми стали общительнее.',
        },
      },
      {
        id: '2',
        prompt: 'Tekst 1: When Helen Ashby says that Pip ‘seems to get the ball rolling’, she means that the robot',
        options: [
          'encourages residents to take more exercise.',
          'helps quiet residents to communicate more.',
          'entertains residents with games and quizzes.',
          'makes the staff’s work faster and easier.',
        ],
        answer: 'B',
        evidence: 'Several residents who rarely spoke to anyone now chat to Pip every morning, and staff have noticed that they are more talkative with people, too.',
        explanation: {
          pl: '„Get the ball rolling” to idiom: „rozkręcić coś, dać czemuś początek”. Mieszkańcy, którzy rzadko z kimkolwiek rozmawiali, gadają z Pipem, a potem częściej rozmawiają też z ludźmi. Gry i quizy (C) Pip rzeczywiście prowadzi, ale o nich mowa w akapicie 1, a nie w wypowiedzi Ashby.',
          ru: '«Get the ball rolling» — идиома: «сдвинуть дело с места, дать начало». Жильцы, которые почти ни с кем не говорили, болтают с Пипом, а потом чаще разговаривают и с людьми. Игры и викторины (C) Пип действительно проводит, но о них речь в первом абзаце, а не в словах Эшби.',
        },
      },
      {
        id: '3',
        prompt: 'Tekst 1: The company that makes Pip claims that robots like it',
        options: [
          'cost less than employing carers.',
          'could help care homes that are short of workers.',
          'will soon replace most care home staff.',
          'are popular with all elderly people.',
        ],
        answer: 'B',
        evidence: 'care homes are struggling to find enough staff',
        explanation: {
          pl: 'Firma przekonuje, że roboty pomogą rozwiązać rosnący problem: domom opieki brakuje pracowników. O cenie (A) firma nic nie mówi, a z ostatniego akapitu wynika, że robot kosztuje tyle co mały samochód.',
          ru: 'Фирма утверждает, что роботы помогут решить растущую проблему: домам престарелых не хватает персонала. О цене (A) фирма ничего не говорит, а из последнего абзаца следует, что робот стоит как небольшой автомобиль.',
        },
      },
      {
        id: '4',
        prompt: 'Tekst 1: Which of the following is true about the trial at Willow Court?',
        options: [
          'It has already cost the care home a lot of money.',
          'Every resident has agreed to take part in it.',
          'Whether the robots stay depends partly on their price.',
          'It was the manager’s idea to try the robots.',
        ],
        answer: 'C',
        evidence: 'the home will have to decide whether it can afford to keep the robots',
        explanation: {
          pl: 'Po zakończeniu próby dom opieki zdecyduje, czy stać go na roboty, które kosztują tyle co mały samochód. Odpowiedź A nie pasuje, bo próba była darmowa („a free trial”), B, bo Arthur Bell nie chce robota w pokoju, a D, bo próbę zaproponowała firma.',
          ru: 'После окончания испытания дом престарелых решит, может ли он позволить себе роботов, которые стоят как небольшой автомобиль. A не подходит: испытание бесплатное («a free trial»), B — Артур Белл не пускает робота в комнату, D — испытание предложила фирма.',
        },
      },
      {
        id: '5',
        prompt: 'Tekst 2: The writer accepts that anything which makes a lonely person ___ has some value.',
        answer: ['smile', 'happy', 'happier', 'smile a little', 'feel happier', 'feel better', 'feel happy', 'feel good', 'a little happier', 'a bit happier', 'feel a little happier', 'feel a bit happier'],
        answerLanguage: 'en',
        maxWords: 4,
        evidence: 'Anything that brings a smile to someone who spends most of the day alone has some value.',
        explanation: {
          pl: 'Pielęgniarka przyznaje, że wszystko, co wywołuje uśmiech u kogoś, kto większość dnia spędza sam, ma jakąś wartość („brings a smile to someone”).',
          ru: 'Медсестра признаёт, что всё, что вызывает улыбку у человека, который большую часть дня проводит один, имеет ценность («brings a smile to someone»).',
        },
      },
      {
        id: '6',
        prompt: 'Tekst 2: The writer fears that, because of robots, a manager might employ ___ on the afternoon shift.',
        answer: ['one carer fewer', 'one fewer carer', 'one less carer', 'one carer less', 'fewer carers', 'fewer staff', 'less staff', 'fewer staff members', 'fewer workers', 'fewer employees', 'fewer people', 'one person fewer', 'one fewer person', 'one worker fewer', 'one fewer worker', 'one less person', 'one person less', 'one less worker', 'one worker less', 'one fewer employee', 'one employee fewer', 'one less employee', 'one fewer staff member', 'one staff member fewer', 'fewer members of staff', 'fewer care workers', 'one fewer care worker', 'one care worker fewer', 'fewer caregivers', 'a smaller staff', 'a smaller team'],
        answerLanguage: 'en',
        maxWords: 4,
        evidence: 'one carer fewer is needed on the afternoon shift',
        explanation: {
          pl: 'Pielęgniarka wyobraża sobie kierownika, który uzna, że skoro robot dotrzymuje mieszkańcom towarzystwa, na popołudniowej zmianie wystarczy o jednego opiekuna mniej („one carer fewer”).',
          ru: 'Медсестра представляет себе руководителя, который решит, что раз робот составляет жильцам компанию, на послеобеденной смене хватит на одну сиделку меньше («one carer fewer»).',
        },
      },
      {
        id: '7',
        prompt: 'Tekst 2: The writer feels uneasy because Pip only ___, while in fact it is just following a program.',
        answer: ['pretends to care', 'pretends it cares', 'pretends to be interested', 'acts like it cares', 'fakes interest', 'feigns interest', 'seems to care', 'appears to care', 'pretends that it cares', 'pretends to be caring', 'pretends to show interest', 'feigns concern', 'fakes concern', 'pretends to be concerned', 'acts interested', 'acts concerned', 'seems interested', 'appears interested', 'seems to be interested', 'appears to be interested'],
        answerLanguage: 'en',
        maxWords: 4,
        evidence: 'There is also something uncomfortable about a machine pretending to care.',
        explanation: {
          pl: 'Autorce przeszkadza, że maszyna udaje troskę („pretending to care”): gdy pyta o mecz wnuka, odpowiedź wcale jej nie interesuje, tylko wykonuje program.',
          ru: 'Автору неприятно, что машина изображает заботу («pretending to care»): спрашивая о матче внука, она не интересуется ответом, а просто выполняет программу.',
        },
      },
      {
        id: '8',
        prompt: 'Tekst 2: In the writer’s opinion, instead of a cleverer gadget, what older people need most is more ___.',
        answer: ['time from human beings', 'time from people', 'time from humans', 'time with people', 'time with human beings', 'time with humans', 'human contact', 'human time', 'attention from people', 'attention from humans', 'time with other people', 'time from other people', 'human attention', 'human company', 'contact with people', 'contact with other people', 'contact with human beings', 'human interaction', 'interaction with people', 'interaction with other people', 'human companionship', 'time with real people'],
        answerLanguage: 'en',
        maxWords: 4,
        evidence: 'What older people need most is not a cleverer gadget but more time from human beings',
        explanation: {
          pl: 'Według autorki starszym ludziom najbardziej brakuje czasu, który poświęcają im inni ludzie: kogoś, kto potrzyma za rękę albo posiedzi w ciszy.',
          ru: 'По мнению автора, пожилым людям больше всего не хватает времени, которое им уделяют другие люди: кого-то, кто подержит за руку или посидит рядом молча.',
        },
      },
    ],
  },
];
