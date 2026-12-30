import type { ReadingSet } from '../../types/index.ts';

/** Reading sets for „miejsce-zamieszkania” (Spec - Egzamin i luki §8, stage 4.7). Texts written for this course, not taken from CKE papers. */
export const sets: ReadingSet[] = [
  {
    id: 'dom-czyt-1',
    level: 'P',
    format: 'matching',
    title: 'Ogłoszenia o wynajmie',
    instructionPl:
      'Przeczytaj ogłoszenia (1–5) oraz zdania (A–F). Do każdego ogłoszenia dobierz właściwe zdanie. Wpisz odpowiednią literę obok numeru ogłoszenia. Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnego ogłoszenia.',
    requirements: ['III.4'],
    texts: [
      {
        title: 'Rooms and flats to rent',
        body: [
          '1 – ROOM IN A STUDENT FLAT. We are three second-year students looking for a fourth person to share our flat, ten minutes’ walk from the university. Your room is small but bright, and you will share the kitchen and bathroom with us. We’re quiet during the week, but we often cook dinner together at weekends, and you’re welcome to join us. The rent is £420 a month, and that includes electricity, heating and fast internet. Text Kasia on 07700 900123.',
          '2 – FLAT FOR THE SUMMER. We are going to work abroad in July and August and need someone to look after our flat while we’re away. It’s a sunny one-bedroom flat on the fourth floor, with a small balcony overlooking the park. The rent is very low, but in return you will need to water our plants and empty the letterbox every few days. We’ll be back on 1 September. Email Tom and Anna at ta.flat@mailbox.co.uk.',
          '3 – STUDIO FLAT IN THE CENTRE. Modern studio flat above a bakery in the Old Town, perfect for one person. It has a sofa bed, a small kitchen and a new shower room. Shops, cafés and the main bus station are just around the corner. Rent: £650 a month; bills are not included. The minimum contract is twelve months. Please note that smoking is not allowed anywhere in the building, and pets cannot be kept in the flat. Call Mr Harris on 01632 960452.',
          '4 – COTTAGE IN THE COUNTRY. Small two-bedroom cottage in Little Hadley, a quiet village fifteen kilometres from the city. It has a large garden with apple trees and a wood stove in the living room. There is a bus to the city every half hour, and the journey takes about twenty-five minutes. Pets are welcome. The owner has moved abroad, so the cottage is available for a long time. Rent: £700 a month plus bills. Contact Green Homes Agency on 01632 960871.',
          '5 – ROOM WITH A FAMILY. We are a family of four with a spare room on the top floor of our house, five minutes from the city centre. The room has a desk, a double bed and its own bathroom. The rent is £300 a month plus bills. We speak Spanish at home, and our children need to practise their English, so we’re looking for somebody who can talk to them for an hour a day. You can stay for as long as you like. Call Marta on 01632 960318.',
        ].join('\n\n'),
      },
    ],
    options: [
      { id: 'A', text: 'The home is outside the city.' },
      { id: 'B', text: 'The rent includes the cost of the internet.' },
      { id: 'C', text: 'The tenant will not be allowed to do certain things.' },
      { id: 'D', text: 'The owners are looking for someone to take care of their animal.' },
      { id: 'E', text: 'The place is available for a limited time only.' },
      { id: 'F', text: 'The tenant will be expected to help with a language.' },
    ],
    items: [
      {
        id: '1',
        prompt: 'Ogłoszenie 1',
        answer: 'B',
        evidence: 'The rent is £420 a month, and that includes electricity, heating and fast internet.',
        explanation: {
          pl: 'Czynsz w ogłoszeniu 1 obejmuje prąd, ogrzewanie i internet. W ogłoszeniach 3, 4 i 5 rachunki płaci się osobno („bills are not included”, „plus bills”).',
          ru: 'В объявлении 1 в аренду входят электричество, отопление и интернет. В объявлениях 3, 4 и 5 счета оплачиваются отдельно («bills are not included», «plus bills»).',
        },
      },
      {
        id: '2',
        answer: 'E',
        prompt: 'Ogłoszenie 2',
        evidence: 'We are going to work abroad in July and August and need someone to look after our flat while we’re away.',
        explanation: {
          pl: 'Mieszkanie jest dostępne tylko na lipiec i sierpień, bo właściciele wracają 1 września. Zdanie D nie pasuje: trzeba podlewać kwiaty, a nie opiekować się zwierzęciem.',
          ru: 'Квартира сдаётся только на июль и август: хозяева вернутся 1 сентября. D не подходит: нужно поливать цветы, а не ухаживать за животным.',
        },
      },
      {
        id: '3',
        prompt: 'Ogłoszenie 3',
        answer: 'C',
        evidence: 'smoking is not allowed anywhere in the building, and pets cannot be kept in the flat',
        explanation: {
          pl: 'W ogłoszeniu 3 nie wolno palić ani trzymać zwierząt. Dwanaście miesięcy to minimalny okres umowy, więc zdanie E (tylko na ograniczony czas) nie pasuje.',
          ru: 'В объявлении 3 нельзя курить и держать животных. Двенадцать месяцев — минимальный срок договора, поэтому E (только на время) не подходит.',
        },
      },
      {
        id: '4',
        prompt: 'Ogłoszenie 4',
        answer: 'A',
        evidence: 'a quiet village fifteen kilometres from the city',
        explanation: {
          pl: 'Domek stoi we wsi piętnaście kilometrów od miasta. Zwierzęta są tu mile widziane, ale nikt nie prosi o opiekę nad zwierzęciem, więc zdanie D nie pasuje.',
          ru: 'Домик находится в деревне в пятнадцати километрах от города. Животные здесь приветствуются, но никто не просит за ними ухаживать, поэтому D не подходит.',
        },
      },
      {
        id: '5',
        prompt: 'Ogłoszenie 5',
        answer: 'F',
        evidence: 'our children need to practise their English, so we’re looking for somebody who can talk to them for an hour a day',
        explanation: {
          pl: 'Rodzina szuka kogoś, kto będzie codziennie rozmawiać z dziećmi po angielsku. Zdanie A nie pasuje, bo dom stoi pięć minut od centrum.',
          ru: 'Семья ищет человека, который будет каждый день говорить с детьми по-английски. A не подходит: дом в пяти минутах от центра.',
        },
      },
    ],
  },
  {
    id: 'dom-czyt-2',
    level: 'P',
    format: 'gapped-text',
    title: 'Przeprowadzka na wieś',
    instructionPl:
      'Przeczytaj tekst, z którego usunięto pięć zdań. Wpisz w luki (1–5) litery, którymi oznaczono brakujące zdania (A–F), tak aby otrzymać logiczny i spójny tekst. Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej luki.',
    requirements: ['III.5'],
    texts: [
      {
        title: 'From the eleventh floor to the end of a muddy road',
        body: [
          'Two years ago my parents announced that they had bought an old farmhouse in a village forty kilometres from Kraków and that we were going to leave our flat on the eleventh floor. I was fifteen, and I was furious. All my friends lived within walking distance of our block, and I couldn’t imagine life without them. [[1]] I refused to help with the packing and spent our last week in the city in my room, listening to sad music.',
          'The house itself didn’t help. Nobody had lived in it for years, the roof leaked and there was no central heating. [[2]] So for the first few weeks the four of us slept on mattresses in the living room, next to an old stove that Dad had to light every morning.',
          'Then, slowly, things began to change. My parents gave me the attic and said I could decorate it however I wanted. I painted the walls dark blue, built a bed out of old wooden boxes and hung fairy lights along the beams. [[3]] When my old friends came to stay in the autumn, they couldn’t believe it was the same dusty space I had sent them photos of in the spring.',
          'I still miss some things about the city, especially being able to go to the cinema whenever I want. The bus to town only runs every two hours, so I have to plan everything. [[4]] I have also made new friends at my school in the village, and two of them live just down the road. [[5]] Would I move back? Probably not.',
        ].join('\n\n'),
      },
    ],
    options: [
      { id: 'A', text: 'It took me the whole summer, but in the end it was the room I had always dreamed of.' },
      { id: 'B', text: 'I told my parents it was the worst decision they had ever made.' },
      { id: 'C', text: 'The landlord promised to repair it, but nothing happened for months.' },
      { id: 'D', text: 'On the other hand, I have learnt to enjoy the silence and the view of the fields from my window.' },
      { id: 'E', text: 'Worse, the bedrooms upstairs were so cold that nobody could sleep in them.' },
      { id: 'F', text: 'In the evenings we often sit on the old wall outside and talk until it gets dark.' },
    ],
    items: [
      {
        id: '1',
        answer: 'B',
        evidence: 'I was fifteen, and I was furious.',
        explanation: {
          pl: 'Autorka jest wściekła i nie wyobraża sobie życia bez przyjaciół, więc mówi rodzicom, że to ich najgorsza decyzja. Potem odmawia pomocy przy pakowaniu, co kontynuuje ten sam bunt.',
          ru: 'Автор в ярости и не представляет жизни без друзей, поэтому говорит родителям, что это их худшее решение. Затем она отказывается помогать с упаковкой — тот же протест.',
        },
      },
      {
        id: '2',
        answer: 'E',
        evidence: 'So for the first few weeks the four of us slept on mattresses in the living room',
        explanation: {
          pl: 'Słowo „Worse” dodaje kolejny problem domu, a zimne sypialnie wyjaśniają, dlaczego („So”) rodzina spała w salonie. Zdanie C nie pasuje: rodzice kupili dom, więc nie ma żadnego wynajmującego (landlord).',
          ru: '«Worse» добавляет ещё одну проблему дома, а холодные спальни объясняют, почему («So») семья спала в гостиной. C не подходит: родители купили дом, так что арендодателя нет.',
        },
      },
      {
        id: '3',
        answer: 'A',
        evidence: 'When my old friends came to stay in the autumn, they couldn’t believe it was the same dusty space',
        explanation: {
          pl: 'Zdanie A podsumowuje urządzanie strychu („it” to pokój) i wskazuje lato, po którym jesienią przyjeżdżają przyjaciele i nie poznają pokoju.',
          ru: 'Предложение A подводит итог обустройства чердака («it» — комната) и называет лето, после которого осенью приезжают друзья и не узнают комнату.',
        },
      },
      {
        id: '4',
        answer: 'D',
        evidence: 'The bus to town only runs every two hours, so I have to plan everything.',
        explanation: {
          pl: '„On the other hand” wprowadza zalety wsi po wadach (rzadki autobus, brak kina), a następne zdanie dodaje kolejną zaletę słowem „also”.',
          ru: '«On the other hand» вводит плюсы деревни после минусов (редкий автобус, нет кино), а следующее предложение добавляет ещё один плюс словом «also».',
        },
      },
      {
        id: '5',
        answer: 'F',
        evidence: 'I have also made new friends at my school in the village, and two of them live just down the road',
        explanation: {
          pl: '„We” to autorka i nowi przyjaciele z sąsiedztwa, o których mówi poprzednie zdanie: mieszkają blisko, więc wieczorami spotykają się przed domem.',
          ru: '«We» — это автор и новые друзья из предыдущего предложения: они живут по соседству, поэтому по вечерам встречаются у дома.',
        },
      },
    ],
  },
  {
    id: 'dom-czyt-3',
    level: 'R',
    format: 'matching',
    title: 'Osobno, ale razem',
    instructionPl:
      'Przeczytaj tekst, który został podzielony na cztery części (A–D), oraz pytania go dotyczące (1–5). Do każdego pytania dopasuj właściwą część tekstu. Wpisz odpowiednią literę obok numeru pytania. Uwaga: w jednej części tekstu znajdują się odpowiedzi na dwa pytania.',
    requirements: ['III.4', 'III.7', 'III.9'],
    texts: [
      {
        title: 'Living together, apart',
        body: [
          'A – From the street, Fenwick Green looks like any other new housing development: red-brick buildings, balconies full of flowerpots, bicycles leaning against the railings. Look more closely, however, and you will notice that there are no garages and no fences between the gardens. At the centre stands a common house with a big kitchen, a dining hall, a laundry and two guest rooms that any of the twenty-four households can book. Visitors often ask whether this is some kind of commune where everything is shared, bank accounts included. ‘That’s the first thing people get wrong,’ laughs Ellen Bright, who has lived here from the start. ‘Every family has its own front door, its own kitchen and its own bills. We simply choose to share some things.’',
          'B – The idea was born fifteen years ago around a kitchen table, when four couples realised that they barely knew the names of their own neighbours. Turning that conversation into bricks and mortar took far longer than any of them had expected. It took three years to find a suitable plot of land, and two banks turned them down before a third finally agreed to lend them the money. One of the group’s earliest decisions was to leave all cars in a car park at the edge of the site. ‘We wanted the paths between the houses to belong to children and neighbours, not to traffic,’ Ellen explains. ‘And if you have to walk to your car, you bump into people on the way.’',
          'C – Life at Fenwick Green is organised by the residents themselves, who meet once a month to decide everything from the colour of the new benches to whether a second lawnmower is really necessary. Decisions are made by consensus, so a single objection can send everyone back to the drawing board. ‘Some of our meetings have gone on until midnight over the price of a dishwasher,’ admits Tom Okafor, who moved in four years ago. ‘There are evenings when I’d happily trade democracy for a quiet night in front of the TV.’',
          'D – Living like this does not come cheap at first: because the land and the common house are owned jointly, buying into Fenwick Green costs about as much as an ordinary flat in town. In the long run, though, the savings add up. The flats are smaller than average, so heating bills are lower, and instead of each family owning a drill, a ladder and a lawnmower, there is one well-stocked tool shed for everybody. Two shared electric cars have allowed several households to sell their own. Perhaps that is why more than sixty names are now on the waiting list.',
        ].join('\n\n'),
      },
    ],
    options: [
      { id: 'A', text: 'Akapit A' },
      { id: 'B', text: 'Akapit B' },
      { id: 'C', text: 'Akapit C' },
      { id: 'D', text: 'Akapit D' },
    ],
    items: [
      {
        id: '1',
        prompt: 'In which paragraph does the author mention difficulties that delayed the project?',
        answer: 'B',
        evidence: 'Turning that conversation into bricks and mortar took far longer than any of them had expected. It took three years to find a suitable plot of land, and two banks turned them down before a third finally agreed to lend them the money.',
        explanation: {
          pl: 'Szukanie działki trwało trzy lata, a dwa banki odmówiły kredytu; całość trwała dłużej, niż ktokolwiek się spodziewał. W akapicie D też jest mowa o pieniądzach, ale o kosztach zamieszkania, a nie o przeszkodach przy budowie.',
          ru: 'Поиск участка занял три года, а два банка отказали в кредите; всё заняло больше времени, чем кто-либо ожидал. В абзаце D тоже говорится о деньгах, но о стоимости жизни там, а не о препятствиях при строительстве.',
        },
      },
      {
        id: '2',
        prompt: 'In which paragraph does the author describe how sharing things reduces the residents’ expenses?',
        answer: 'D',
        evidence: 'instead of each family owning a drill, a ladder and a lawnmower, there is one well-stocked tool shed for everybody',
        explanation: {
          pl: 'Wspólna szopa z narzędziami i dwa wspólne samochody elektryczne pozwalają oszczędzać (część rodzin sprzedała własne auta). W akapicie C też pada słowo „lawnmower”, ale chodzi tam o długą dyskusję na zebraniu, nie o oszczędności.',
          ru: 'Общий сарай с инструментами и две общие электромашины помогают экономить (некоторые семьи продали свои автомобили). В абзаце C тоже есть слово «lawnmower», но там речь о долгом обсуждении на собрании, а не об экономии.',
        },
      },
      {
        id: '3',
        prompt: 'In which paragraph does the author correct a common misunderstanding about the way the community works?',
        answer: 'A',
        evidence: 'Visitors often ask whether this is some kind of commune where everything is shared, bank accounts included. ‘That’s the first thing people get wrong,’ laughs Ellen Bright, who has lived here from the start. ‘Every family has its own front door, its own kitchen and its own bills.',
        explanation: {
          pl: 'Goście pytają, czy to komuna, w której wszystko jest wspólne, a Ellen wyjaśnia, że każda rodzina ma własne drzwi, kuchnię i rachunki. Akapit B opowiada o początkach, ale nie prostuje żadnego błędnego wyobrażenia.',
          ru: 'Гости спрашивают, не коммуна ли это, где всё общее, а Эллен объясняет, что у каждой семьи своя дверь, кухня и свои счета. Абзац B рассказывает о начале проекта, но никакого ошибочного представления не исправляет.',
        },
      },
      {
        id: '4',
        prompt: 'In which paragraph does the author suggest that reaching an agreement can be slow and tiring?',
        answer: 'C',
        evidence: 'Some of our meetings have gone on until midnight over the price of a dishwasher',
        explanation: {
          pl: 'Decyzje zapadają jednomyślnie, więc jeden sprzeciw każe zaczynać od nowa („back to the drawing board”), a zebrania trwają do północy. Tom żartuje, że chętnie zamieniłby demokrację na wieczór przed telewizorem: informacja wyrażona pośrednio.',
          ru: 'Решения принимаются единогласно, поэтому одно возражение заставляет начинать сначала («back to the drawing board»), а собрания тянутся до полуночи. Том шутит, что охотно променял бы демократию на вечер у телевизора: мысль выражена косвенно.',
        },
      },
      {
        id: '5',
        prompt: 'In which paragraph does the author explain the reason behind a decision about the layout of the site?',
        answer: 'B',
        evidence: 'We wanted the paths between the houses to belong to children and neighbours, not to traffic',
        explanation: {
          pl: 'Samochody zostawia się na parkingu na skraju osiedla, żeby ścieżki należały do dzieci i sąsiadów, a ludzie spotykali się po drodze. Akapit A tylko stwierdza, że nie ma garaży, ale nie podaje powodu.',
          ru: 'Машины оставляют на парковке на краю участка, чтобы дорожки принадлежали детям и соседям, а люди встречались по пути. В абзаце A только сказано, что гаражей нет, но причина не названа.',
        },
      },
    ],
  },
];
