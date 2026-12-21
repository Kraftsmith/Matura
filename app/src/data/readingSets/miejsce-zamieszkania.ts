import type { ReadingSet } from '../../types/index.ts';

/** Reading sets for „miejsce-zamieszkania” (Spec - Egzamin i luki §8, stage 4.7). Texts written for this course, not taken from CKE papers. */
export const sets: ReadingSet[] = [
  {
    id: 'dom-czyt-1',
    level: 'P',
    format: 'matching',
    title: 'Ogłoszenia o wynajmie',
    instructionPl:
      'Przeczytaj ogłoszenia (A–D) oraz pytania (1–5). Do każdego pytania dobierz właściwe ogłoszenie. Wpisz odpowiednią literę obok numeru pytania. Uwaga: jedno ogłoszenie pasuje do dwóch pytań.',
    requirements: ['III.4'],
    texts: [
      {
        title: 'Rooms and flats to rent',
        body: [
          'A – ROOM IN A STUDENT FLAT. We are three second-year students looking for a fourth person to share our flat, ten minutes’ walk from the university. Your room is small but bright, and you will share the kitchen and bathroom with us. We’re quiet during the week, but we often cook dinner together at weekends, and you’re welcome to join us. The rent is £420 a month, and that includes electricity, heating and fast internet. Text Kasia on 07700 900123.',
          'B – FLAT FOR THE SUMMER. We are going to work abroad in July and August and need someone to look after our flat while we’re away. It’s a sunny one-bedroom flat on the fourth floor, with a small balcony overlooking the park. The rent is very low, but in return you will need to water our plants and empty the post box every few days. We’ll be back on 1 September. Email Tom and Anna at ta.flat@mailbox.co.uk.',
          'C – STUDIO FLAT IN THE CENTRE. Modern studio flat above a bakery in the Old Town, perfect for one person. It has a sofa bed, a small kitchen and a new shower room. Shops, cafés and the main bus station are just around the corner. Rent: £650 a month; bills are not included. The minimum contract is twelve months. Please note that smoking is not allowed anywhere in the building, and pets cannot be kept in the flat. Call Mr Harris on 01632 960452.',
          'D – COTTAGE IN THE COUNTRY. Small two-bedroom cottage in Little Hadley, a quiet village fifteen kilometres from the city. It has a large garden with apple trees and a wood stove in the living room. There is a bus to the city every half hour, and the journey takes about twenty-five minutes. Pets are welcome. The owner has moved abroad, so the cottage is available for a long time. Rent: £700 a month plus bills. Contact Green Homes Agency on 01632 960871.',
        ].join('\n\n'),
      },
    ],
    options: [
      { id: 'A', text: 'Room in a student flat' },
      { id: 'B', text: 'Flat for the summer' },
      { id: 'C', text: 'Studio flat in the centre' },
      { id: 'D', text: 'Cottage in the country' },
    ],
    items: [
      {
        id: '1',
        prompt: 'Which advert offers accommodation for a limited time only?',
        answer: 'B',
        evidence: 'We are going to work abroad in July and August and need someone to look after our flat while we’re away.',
        explanation: {
          pl: 'Mieszkanie jest dostępne tylko na lipiec i sierpień, bo właściciele wracają 1 września. W ogłoszeniu C dwanaście miesięcy to minimalny okres umowy, a nie ograniczenie.',
          ru: 'Квартира сдаётся только на июль и август: хозяева вернутся 1 сентября. В объявлении C двенадцать месяцев — минимальный срок договора, а не ограничение.',
        },
      },
      {
        id: '2',
        prompt: 'In which advert are readers told that the rent includes the cost of the internet?',
        answer: 'A',
        evidence: 'The rent is £420 a month, and that includes electricity, heating and fast internet.',
        explanation: {
          pl: 'Czynsz w ogłoszeniu A obejmuje prąd, ogrzewanie i internet. W ogłoszeniach C i D rachunki płaci się osobno („bills are not included”, „plus bills”).',
          ru: 'В объявлении A в аренду входят электричество, отопление и интернет. В C и D счета оплачиваются отдельно («bills are not included», «plus bills»).',
        },
      },
      {
        id: '3',
        prompt: 'Which advert says what the tenant will not be allowed to do?',
        answer: 'C',
        evidence: 'smoking is not allowed anywhere in the building, and pets cannot be kept in the flat',
        explanation: {
          pl: 'W ogłoszeniu C nie wolno palić ani trzymać zwierząt. W ogłoszeniu B podlewanie kwiatów to obowiązek, a nie zakaz, a w D zwierzęta są mile widziane.',
          ru: 'В объявлении C нельзя курить и держать животных. В B полив цветов — это обязанность, а не запрет, а в D животные приветствуются.',
        },
      },
      {
        id: '4',
        prompt: 'Which advert describes a home outside the city?',
        answer: 'D',
        evidence: 'a quiet village fifteen kilometres from the city',
        explanation: {
          pl: 'Domek stoi we wsi piętnaście kilometrów od miasta. Ogłoszenie C mówi o dworcu autobusowym, ale mieszkanie jest na Starym Mieście, czyli w centrum.',
          ru: 'Домик находится в деревне в пятнадцати километрах от города. В C упоминается автовокзал, но квартира в Старом городе, то есть в центре.',
        },
      },
      {
        id: '5',
        prompt: 'In which advert do the writers say they will live together with the new tenant?',
        answer: 'A',
        evidence: 'We are three second-year students looking for a fourth person to share our flat',
        explanation: {
          pl: 'Studenci szukają czwartej osoby do wspólnego mieszkania i dzielą z nią kuchnię i łazienkę. Właściciele z ogłoszenia B w tym czasie wyjeżdżają, więc nie będą mieszkać z lokatorem.',
          ru: 'Студенты ищут четвёртого соседа и делят с ним кухню и ванную. Хозяева из объявления B в это время уезжают, так что жить с жильцом не будут.',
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
      'Przeczytaj tekst, z którego usunięto cztery zdania. Wpisz w luki (1–4) litery, którymi oznaczono brakujące zdania (A–E), tak aby otrzymać logiczny i spójny tekst. Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej luki.',
    requirements: ['III.5'],
    texts: [
      {
        title: 'From the eleventh floor to the end of a muddy road',
        body: [
          'Two years ago my parents announced that they had bought an old farmhouse in a village forty kilometres from Kraków and that we were going to leave our flat on the eleventh floor. I was fifteen, and I was furious. All my friends lived within walking distance of our block, and I couldn’t imagine life without them. [[1]] I refused to help with the packing and spent our last week in the city in my room, listening to sad music.',
          'The house itself didn’t help. Nobody had lived in it for years, the roof leaked and there was no central heating. [[2]] So for the first few weeks the four of us slept on mattresses in the living room, next to an old stove that Dad had to light every morning.',
          'Then, slowly, things began to change. My parents gave me the attic and said I could decorate it however I wanted. I painted the walls dark blue, built a bed out of old wooden boxes and hung fairy lights along the beams. [[3]] When my old friends came to stay in the autumn, they couldn’t believe it was the same dusty space I had sent them photos of in the spring.',
          'I still miss some things about the city, especially being able to go to the cinema whenever I want. The bus to town only runs every two hours, so I have to plan everything. [[4]] I have also made new friends at my school in the village, and two of them live just down the road. Would I move back? Probably not.',
        ].join('\n\n'),
      },
    ],
    options: [
      { id: 'A', text: 'It took me the whole summer, but in the end it was the room I had always dreamed of.' },
      { id: 'B', text: 'I told my parents it was the worst decision they had ever made.' },
      { id: 'C', text: 'The landlord promised to repair it, but nothing happened for months.' },
      { id: 'D', text: 'On the other hand, I have learnt to enjoy the silence and the view of the fields from my window.' },
      { id: 'E', text: 'Worse, the bedrooms upstairs were so cold that nobody could sleep in them.' },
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
    ],
  },
];
