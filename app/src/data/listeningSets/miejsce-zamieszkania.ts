import type { ListeningSet } from '../../types/index.ts';

/** Listening sets for „miejsce-zamieszkania” (Spec - Egzamin i luki §9, stage 5.7). Texts written for this course, not taken from CKE papers. */
export const sets: ListeningSet[] = [
  {
    id: 'dom-sl-1',
    level: 'P',
    format: 'speakers',
    title: 'Gdzie mieszkam',
    instructionPl:
      'Usłyszysz dwukrotnie pięć wypowiedzi związanych z miejscem zamieszkania. Do każdej wypowiedzi (1–5) dopasuj odpowiadające jej zdanie (A–F). Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.',
    requirements: ['II.2'],
    readingSeconds: 45,
    options: [
      { id: 'A', text: 'This person intends to move away from the place where they live.' },
      { id: 'B', text: 'This person helped to improve their home with their own hands.' },
      { id: 'C', text: 'This person regrets choosing the home they live in now.' },
      { id: 'D', text: 'This person accepts a disadvantage of their home because of where it is.' },
      { id: 'E', text: 'This person describes how a problem with household chores was solved.' },
      { id: 'F', text: 'This person had a disagreement with the owner of their home.' },
    ],
    recordings: [
      {
        id: 'dom-sl-1-r1',
        label: 'Wypowiedzi 1–5',
        lines: [
          {
            speaker: 'Speaker 1',
            voice: 'gb-f-1',
            text: 'My flat is right in the city centre, on the second floor above a little café. On Friday and Saturday nights it gets really noisy outside, with people laughing and shouting until two in the morning. I’ve bought some good earplugs, though, and I sleep fine. The thing is, I can walk to work in ten minutes, the cinema is round the corner and I don’t need a car at all. For that, I can live with a bit of noise. I wouldn’t swap it for a quiet house in the suburbs.',
          },
          {
            speaker: 'Speaker 2',
            voice: 'us-m-1',
            text: 'I share an apartment with three other students. At the beginning, it was a disaster. Nobody took out the trash, the dishes stayed in the sink for days and we argued about it all the time. In the end, we sat down together and made a list of jobs on the fridge. Every week each of us has different tasks, like vacuuming or cleaning the bathroom. It sounds boring, but it really works. The kitchen’s actually clean now, and we haven’t had an argument for months.',
          },
          {
            speaker: 'Speaker 3',
            voice: 'gb-m-1',
            text: 'Last year my parents bought an old house on the edge of town. It was in a terrible state: the walls were dark brown and the kitchen was from the nineteen-seventies. A builder told us it would cost a fortune to repair everything, so we decided to do most of it ourselves. I spent the whole summer holiday painting walls and fixing the floor in my room with my dad. It was hard work, but now when I look at my bedroom I feel proud.',
          },
          {
            speaker: 'Speaker 4',
            voice: 'us-f-1',
            text: 'I live in a tiny village in the mountains. It’s beautiful, and I had a great childhood here, climbing trees and swimming in the lake. But now I’m seventeen and, honestly, there’s nothing to do. The bus to town only goes twice a day, and the last one leaves at six. All my friends from school live far away. As soon as I finish school, I’m going to rent a room in the city and study there. I’ll miss the views, but I need more life around me.',
          },
          {
            speaker: 'Speaker 5',
            voice: 'gb-f-2',
            text: 'I rent a small flat from an older man who lives downstairs. In November the heating stopped working, and I rang him at least five times. He kept saying he’d send someone, but nobody came. I was wearing two jumpers and a hat indoors! In the end I told him I wouldn’t pay the rent until it was fixed. He was furious, and we had a big argument on the stairs. The heating was repaired the next day, but we still don’t really speak to each other.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Wypowiedź 1',
        answer: 'D',
        evidence: 'The thing is, I can walk to work in ten minutes, the cinema is round the corner and I don’t need a car at all. For that, I can live with a bit of noise.',
        explanation: {
          pl: 'Hałas to wada mieszkania, ale mówiąca go akceptuje, bo wszędzie ma blisko: „For that, I can live with a bit of noise”. Zdanie C nie pasuje: nie zamieniłaby mieszkania na dom na przedmieściach.',
          ru: 'Шум — минус квартиры, но она с ним мирится, потому что всё рядом. C не подходит: она не променяла бы квартиру на дом в пригороде.',
        },
      },
      {
        id: '2',
        prompt: 'Wypowiedź 2',
        answer: 'E',
        evidence: 'In the end, we sat down together and made a list of jobs on the fridge. Every week each of us has different tasks, like vacuuming or cleaning the bathroom. It sounds boring, but it really works.',
        explanation: {
          pl: 'Współlokatorzy kłócili się o sprzątanie, a potem ustalili listę obowiązków i problem zniknął. Zdanie F nie pasuje: kłótnie były ze współlokatorami, nie z właścicielem.',
          ru: 'Соседи ссорились из-за уборки, потом составили список обязанностей, и проблема ушла. F не подходит: ссорились с соседями, а не с хозяином.',
        },
      },
      {
        id: '3',
        prompt: 'Wypowiedź 3',
        answer: 'B',
        evidence: 'I spent the whole summer holiday painting walls and fixing the floor in my room with my dad.',
        explanation: {
          pl: 'Mówiący sam malował ściany i naprawiał podłogę. Zdanie C nie pasuje: dom był w złym stanie, ale chłopak nie żałuje, jest dumny ze swojego pokoju.',
          ru: 'Он сам красил стены и чинил пол. C не подходит: дом был в плохом состоянии, но он не жалеет, а гордится своей комнатой.',
        },
      },
      {
        id: '4',
        prompt: 'Wypowiedź 4',
        answer: 'A',
        evidence: 'As soon as I finish school, I’m going to rent a room in the city and study there.',
        explanation: {
          pl: 'Po szkole mówiąca wyprowadzi się do miasta. Zdanie C nie pasuje: miała we wsi szczęśliwe dzieciństwo i nie żałuje, że tam mieszka.',
          ru: 'После школы она переедет в город. C не подходит: детство в деревне было счастливым, о жизни там она не жалеет.',
        },
      },
      {
        id: '5',
        prompt: 'Wypowiedź 5',
        answer: 'F',
        evidence: 'He was furious, and we had a big argument on the stairs.',
        explanation: {
          pl: '„A big argument” to kłótnia z właścicielem mieszkania, od którego mówiąca je wynajmuje. Zdanie E nie pasuje: problemem było ogrzewanie, nie obowiązki domowe.',
          ru: '«A big argument» — ссора с хозяином квартиры, которую она снимает. E не подходит: проблема была с отоплением, а не с домашними делами.',
        },
      },
    ],
  },
  {
    id: 'dom-sl-2',
    level: 'R',
    format: 'multiple-choice',
    title: 'Szukając miejsca do życia',
    instructionPl:
      'Usłyszysz dwukrotnie cztery teksty. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania. W zadaniach 1–2 zaznacz jedną z liter: A, B albo C. W zadaniach 3–6 zaznacz jedną z liter: A, B, C albo D.',
    requirements: ['II.3', 'II.4', 'II.5', 'II.7', 'II.8', 'II.9'],
    readingSeconds: 90,
    recordings: [
      {
        id: 'dom-sl-2-r1',
        label: 'Tekst 1',
        lines: [
          {
            speaker: 'Karen',
            voice: 'gb-f-1',
            text: 'Hi, it’s Karen from Brookside Lettings, about the flat on Elm Street you’re due to see on Thursday. The landlord has just had an offer from another couple, and he’s asked us to move all the remaining viewings to tomorrow at half past five. I know it’s very short notice, and if you can’t make it, I completely understand. But to be honest, if I were you, I’d drop everything and come. Flats like this don’t stay on the market for long. Give me a ring back when you can.',
          },
        ],
      },
      {
        id: 'dom-sl-2-r2',
        label: 'Tekst 2',
        lines: [
          { speaker: 'Woman', voice: 'us-f-1', text: 'Look at this one. A cottage with three bedrooms, and the rent is less than we pay for this flat.' },
          { speaker: 'Man', voice: 'gb-m-2', text: 'That’s because it’s miles from anywhere. Forty minutes to the nearest station.' },
          { speaker: 'Woman', voice: 'us-f-1', text: 'Thirty-five, it says here. And I’d be working from home most days anyway.' },
          { speaker: 'Man', voice: 'gb-m-2', text: 'You’d go mad out there. There’s nothing to do in the evenings.' },
          { speaker: 'Woman', voice: 'us-f-1', text: 'You always say that. It’s got a garden twice the size of this whole flat.' },
          { speaker: 'Man', voice: 'gb-m-2', text: 'And twice the work, I bet.' },
        ],
      },
      {
        id: 'dom-sl-2-r3',
        label: 'Tekst 3',
        lines: [
          { speaker: 'Interviewer', voice: 'gb-f-3', text: 'Owen, for the last four years your home has been a narrowboat on a London canal. Why?' },
          {
            speaker: 'Owen',
            voice: 'gb-m-1',
            text: 'People assume I did it for the romance – the ducks, the sunsets, the freedom. The truth is much less poetic. Rents in London had gone through the roof, and I was spending two-thirds of my salary on one room in a shared house. The boat cost less than a year’s rent.',
          },
          { speaker: 'Interviewer', voice: 'gb-f-3', text: 'And what’s it like in winter?' },
          {
            speaker: 'Owen',
            voice: 'gb-m-1',
            text: 'Let’s just say you learn to love wool. I chop wood for the stove every evening, and when the water tank freezes, I shower at the gym. Would I go back to living in a flat? Ask me in February.',
          },
        ],
      },
      {
        id: 'dom-sl-2-r4',
        label: 'Tekst 4',
        lines: [
          {
            speaker: 'Speaker',
            voice: 'us-m-1',
            text: 'Good evening, ladies and gentlemen, and thank you for attending tonight’s consultation. I’m here on behalf of the council’s planning department to present the proposals for the former brickworks site. I’m aware that many of you have concerns, particularly about traffic on Station Road, so I’d like to address those first. The plans include a new access road from the bypass, which means that construction vehicles will not use Station Road at all. I should also stress that nothing has been decided yet. The design of the green space, the playground and the number of homes, currently two hundred and forty, are all open to comment until the end of March. After the presentation there will be time for questions.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        recordingId: 'dom-sl-2-r1',
        prompt: 'Karen is calling mainly to',
        options: ['cancel the viewing because the flat has already been rented.', 'persuade the listener to see the flat earlier than planned.', 'apologise for a mistake in the advertisement.'],
        answer: 'B',
        evidence: 'But to be honest, if I were you, I’d drop everything and come.',
        explanation: {
          pl: 'Karen przenosi oglądanie na jutro i namawia, żeby przyjść (II.3, intencja nadawcy). Mieszkanie nie jest jeszcze wynajęte, jest tylko inna oferta, więc A nie pasuje.',
          ru: 'Карен переносит просмотр на завтра и уговаривает прийти. Квартира ещё не сдана, есть только другое предложение, поэтому A не подходит.',
        },
      },
      {
        id: '2',
        recordingId: 'dom-sl-2-r2',
        prompt: 'Which of the following is stated in the dialogue as a fact, not an opinion?',
        options: ['The rent for the cottage is lower than for their flat.', 'Living in the cottage would be boring.', 'Looking after the garden would be too much work.'],
        answer: 'A',
        evidence: 'the rent is less than we pay for this flat',
        explanation: {
          pl: 'Niższy czynsz wynika z ogłoszenia, to fakt (II.8). B i C to opinie mężczyzny: „You’d go mad out there”, „I bet”.',
          ru: 'Более низкая аренда указана в объявлении — это факт. B и C — мнения мужчины: «You’d go mad out there», «I bet».',
        },
      },
      {
        id: '3',
        recordingId: 'dom-sl-2-r3',
        prompt: 'Why did Owen start living on a boat?',
        options: ['He wanted a more romantic lifestyle.', 'His landlord had sold the shared house.', 'Renting in London was too expensive for him.', 'He wanted to travel around the country.'],
        answer: 'C',
        evidence: 'Rents in London had gone through the roof, and I was spending two-thirds of my salary on one room in a shared house.',
        explanation: {
          pl: 'Powodem były wysokie czynsze. Romantyzm to tylko to, co „people assume”, a Owen temu zaprzecza.',
          ru: 'Причина — высокая аренда. Романтика — лишь то, что «people assume», а Оуэн это опровергает.',
        },
      },
      {
        id: '4',
        recordingId: 'dom-sl-2-r3',
        prompt: 'What does Owen suggest about winter on the boat?',
        options: ['It sometimes makes him doubt his decision.', 'It is his favourite time of year on the canal.', 'He spends it in a flat with friends.', 'It is easy because the boat has central heating.'],
        answer: 'A',
        evidence: 'Would I go back to living in a flat? Ask me in February.',
        explanation: {
          pl: '„Ask me in February” sugeruje, że w środku zimy Owen ma wątpliwości, czy dobrze wybrał (II.9). Ogrzewa łódź piecem na drewno, nie centralnym ogrzewaniem.',
          ru: '«Ask me in February» намекает, что посреди зимы Оуэн сомневается в своём выборе. Лодку он топит печкой на дровах.',
        },
      },
      {
        id: '5',
        recordingId: 'dom-sl-2-r4',
        prompt: 'The speaker is most probably',
        options: ['a resident complaining about a new building project.', 'an estate agent advertising new homes.', 'a journalist reporting on local news.', 'a council official speaking at a public meeting.'],
        answer: 'D',
        evidence: 'I’m here on behalf of the council’s planning department to present the proposals for the former brickworks site.',
        explanation: {
          pl: 'Mówca reprezentuje wydział planowania rady miasta i przedstawia plany na konsultacjach (II.4, uczestnicy). Formalny styl („ladies and gentlemen”, „I should also stress”) pasuje do zebrania publicznego.',
          ru: 'Говорящий представляет отдел планирования горсовета и выступает на общественных слушаниях. Формальный стиль подходит для публичного собрания.',
        },
      },
      {
        id: '6',
        recordingId: 'dom-sl-2-r4',
        prompt: 'What can be concluded from the speaker’s presentation?',
        options: ['Lorries will drive along Station Road during the building work.', 'The number of new homes may still change.', 'The playground is no longer part of the plans.', 'Residents can comment on the plans until the end of the year.'],
        answer: 'B',
        evidence: 'I should also stress that nothing has been decided yet. The design of the green space, the playground and the number of homes, currently two hundred and forty, are all open to comment until the end of March.',
        explanation: {
          pl: 'Nic nie jest przesądzone, a liczbę domów można jeszcze komentować, więc może się zmienić (II.7, wniosek). Uwagi zbiera się do końca marca, nie roku, a ciężarówki nie pojadą Station Road.',
          ru: 'Ничего не решено, а число домов ещё можно обсуждать, значит, оно может измениться. Замечания принимают до конца марта, а грузовики по Station Road не поедут.',
        },
      },
    ],
  },
  {
    id: 'dom-sl-3',
    level: 'P',
    format: 'multiple-choice',
    title: 'Mieszkanie do wynajęcia',
    instructionPl:
      'Usłyszysz dwukrotnie trzy teksty. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania. Zaznacz literę A, B albo C.',
    requirements: ['II.3', 'II.5'],
    readingSeconds: 60,
    recordings: [
      {
        id: 'dom-sl-3-r1',
        label: 'Tekst 1',
        lines: [
          { speaker: 'Man', voice: 'gb-m-1', text: 'Hello, I’m calling about the room in Park Street. Is it still free?' },
          { speaker: 'Landlady', voice: 'gb-f-2', text: 'Yes, it is. It’s on the first floor, it’s got a bed, a desk and a big wardrobe, and you’d share the kitchen with two other students.' },
          { speaker: 'Man', voice: 'gb-m-1', text: 'Sounds good. The advert says four hundred pounds a month. Does that include bills?' },
          { speaker: 'Landlady', voice: 'gb-f-2', text: 'Gas and water, yes. You’d have to pay for electricity yourself, I’m afraid. The internet is free.' },
          { speaker: 'Man', voice: 'gb-m-1', text: 'That’s fine. The thing is, I’ve got a cat. Would that be a problem?' },
          { speaker: 'Landlady', voice: 'gb-f-2', text: 'Not for me, I love cats. But one of the students is allergic to them, so I’m sorry, no animals.' },
          { speaker: 'Man', voice: 'gb-m-1', text: 'Oh, I see. Well, my sister could look after him. Can I come and see the room tomorrow?' },
          { speaker: 'Landlady', voice: 'gb-f-2', text: 'Of course. Shall we say five o’clock?' },
        ],
      },
      {
        id: 'dom-sl-3-r2',
        label: 'Tekst 2',
        lines: [
          { speaker: 'Agent', voice: 'us-m-1', text: 'So, this is the living room. As you can see, the big windows face the park.' },
          { speaker: 'Emma', voice: 'gb-f-3', text: 'It’s lovely, and so bright! It looked much smaller in the photos. What’s that noise, though?' },
          { speaker: 'Agent', voice: 'us-m-1', text: 'That’s the tram. There’s a stop just outside the building.' },
          { speaker: 'Emma', voice: 'gb-f-3', text: 'Oh, I don’t mind trams. I grew up next to a railway station. But I’m not happy with the kitchen. The cooker looks older than I am, and the fridge doesn’t close.' },
          { speaker: 'Agent', voice: 'us-m-1', text: 'You’re right. The owner is going to buy new ones next month.' },
          { speaker: 'Emma', voice: 'gb-f-3', text: 'Could he do it before I move in? I cook every day, so I can’t wait a month.' },
          { speaker: 'Agent', voice: 'us-m-1', text: 'I can’t promise anything, but I’ll call him as soon as we finish here.' },
          { speaker: 'Emma', voice: 'gb-f-3', text: 'Great. If he agrees, I’ll take the flat.' },
        ],
      },
      {
        id: 'dom-sl-3-r3',
        label: 'Tekst 3',
        lines: [
          {
            speaker: 'Julia',
            voice: 'us-f-1',
            text: 'Good morning, Mr Harris. This is Julia from flat twelve. I’m sorry to call so early, but there’s water on my bathroom floor again. I’ve checked the washing machine and it’s fine, so I think it’s the pipe under the sink. I’ve turned the water off, so nothing has got into the flat below. The thing is, I can’t wash or cook now. Last time the plumber came after three days, and I really can’t wait that long. Could you send somebody today, please? I’m at home until two, and after that my neighbour, Mrs Bell, can open the door. She’s got my keys. Thank you.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        recordingId: 'dom-sl-3-r1',
        prompt: 'What is not included in the rent?',
        options: ['gas', 'electricity', 'the internet'],
        answer: 'B',
        evidence: 'You’d have to pay for electricity yourself, I’m afraid.',
        explanation: { pl: 'Gaz i woda są w cenie, internet jest bezpłatny. Za prąd trzeba płacić osobno.', ru: 'Газ и вода входят в цену, интернет бесплатный. За электричество нужно платить отдельно.' },
      },
      {
        id: '2',
        recordingId: 'dom-sl-3-r1',
        prompt: 'The man can’t bring his cat because',
        options: ['the landlady doesn’t like animals.', 'the room is too small for a pet.', 'another person has an allergy.'],
        answer: 'C',
        evidence: 'But one of the students is allergic to them',
        explanation: { pl: 'Właścicielka lubi koty, ale jeden ze studentów ma na nie alergię.', ru: 'Хозяйка любит кошек, но у одного из студентов на них аллергия.' },
      },
      {
        id: '3',
        recordingId: 'dom-sl-3-r2',
        prompt: 'What does Emma dislike about the flat?',
        options: ['the noise from the street', 'the size of the living room', 'the appliances in the kitchen'],
        answer: 'C',
        evidence: 'The cooker looks older than I am, and the fridge doesn’t close.',
        explanation: { pl: 'Tramwaje jej nie przeszkadzają, a salon jest większy niż na zdjęciach. Nie podobają jej się stara kuchenka i zepsuta lodówka.', ru: 'Трамваи ей не мешают, а гостиная больше, чем на фото. Ей не нравятся старая плита и сломанный холодильник.' },
      },
      {
        id: '4',
        recordingId: 'dom-sl-3-r2',
        prompt: 'What is the agent going to do next?',
        options: ['show Emma another flat', 'contact the owner', 'buy a new cooker'],
        answer: 'B',
        evidence: 'I’ll call him as soon as we finish here.',
        explanation: { pl: 'Pośrednik zadzwoni do właściciela. Sprzęt ma kupić właściciel, nie pośrednik.', ru: 'Агент позвонит владельцу. Технику должен купить владелец, а не агент.' },
      },
      {
        id: '5',
        recordingId: 'dom-sl-3-r3',
        prompt: 'Julia is calling to',
        options: ['ask for a quick repair.', 'apologise for damage to another flat.', 'complain about the washing machine.'],
        answer: 'A',
        evidence: 'Could you send somebody today, please?',
        explanation: { pl: 'Julia prosi, żeby ktoś przyszedł jeszcze dziś. Pralka działa, a do mieszkania niżej woda się nie dostała.', ru: 'Джулия просит прислать кого-нибудь сегодня. Стиральная машина работает, а в квартиру ниже вода не попала.' },
      },
      {
        id: '6',
        recordingId: 'dom-sl-3-r3',
        prompt: 'Julia says that',
        options: ['she has already called a plumber.', 'she will be at home all day.', 'her neighbour can let the plumber in.'],
        answer: 'C',
        evidence: 'after that my neighbour, Mrs Bell, can open the door',
        explanation: { pl: 'Julia jest w domu tylko do drugiej. Później drzwi otworzy sąsiadka, która ma klucze.', ru: 'Джулия дома только до двух. Потом дверь откроет соседка, у которой есть ключи.' },
      },
    ],
  },
  {
    id: 'dom-sl-4',
    level: 'P',
    format: 'open-gaps',
    title: 'Porządek bez wysiłku',
    instructionPl:
      'Usłyszysz dwukrotnie fragment audycji radiowej. Uzupełnij luki 1–5 w notatce zgodnie z treścią nagrania. Luki należy uzupełnić w języku angielskim.',
    requirements: ['II.5'],
    readingSeconds: 30,
    recordings: [
      {
        id: 'dom-sl-4-r1',
        label: 'Audycja',
        lines: [
          {
            speaker: 'Ben',
            voice: 'gb-m-2',
            text: 'Hello, and welcome to Home Hour. I’m Ben, and today I’ve got some tips for people who hate cleaning. First, don’t try to clean the whole flat in one day. Choose one room and set a timer for twenty minutes. When it rings, stop, even if you haven’t finished. Now, the bedroom. Always start with the bed. It takes two minutes, and the whole room looks tidier at once. What about the kitchen? You don’t need expensive sprays. My grandmother always cleaned her sink with lemon and salt, and I still do it today. And finally, clothes. Once a year, take everything out of your wardrobe. If you haven’t worn something for twelve months, take it to a charity shop. Have you got a good tip of your own? Write to us by Friday. The person who sends in the best one will win a robot vacuum cleaner.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Clean one room at a time: only ___ minutes',
        answer: ['twenty', '20'],
        strict: true,
        evidence: 'Choose one room and set a timer for twenty minutes.',
        explanation: { pl: 'Dwie minuty zajmuje tylko pościelenie łóżka.', ru: 'Две минуты нужны только на то, чтобы заправить кровать.' },
      },
      {
        id: '2',
        prompt: 'Bedroom: first make the ___',
        answer: ['bed'],
        strict: true,
        evidence: 'Always start with the bed.',
        explanation: { pl: '„Make the bed” znaczy pościelić łóżko. Od tego trzeba zacząć sprzątanie sypialni.', ru: '«Make the bed» — заправить кровать. С этого начинают уборку в спальне.' },
      },
      {
        id: '3',
        prompt: 'Kitchen sink: use salt and ___',
        answer: ['lemon', 'a lemon', 'lemons', 'lemon juice'],
        evidence: 'My grandmother always cleaned her sink with lemon and salt',
        explanation: { pl: 'W zdaniu do uzupełnienia jest już sól, więc brakuje drugiego składnika: cytryny.', ru: 'Соль в предложении уже есть, не хватает второго средства: лимона.' },
      },
      {
        id: '4',
        prompt: 'Clothes you haven’t worn for a year: take them to a ___',
        answer: ['charity shop', 'charity', 'charity store', 'thrift shop', 'thrift store'],
        evidence: 'take it to a charity shop',
        explanation: { pl: '„Charity shop” to sklep, który sprzedaje używane rzeczy i przeznacza zysk na cele dobroczynne.', ru: '«Charity shop» — магазин подержанных вещей, доход которого идёт на благотворительность.' },
      },
      {
        id: '5',
        prompt: 'Send in your own tip by ___',
        answer: ['Friday', 'this Friday', 'Friday this week'],
        strict: true,
        evidence: 'Write to us by Friday.',
        explanation: { pl: '„By Friday” znaczy najpóźniej w piątek.', ru: '«By Friday» — не позднее пятницы.' },
      },
    ],
  },
];
