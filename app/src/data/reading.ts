// The extension is spelled out because vite.config.ts imports this file to check the data at build time.
import type { ReadingSet } from '../types/index.ts';
import { sets as miejsceZamieszkania } from './readingSets/miejsce-zamieszkania.ts';
import { sets as edukacja } from './readingSets/edukacja.ts';
import { sets as praca } from './readingSets/praca.ts';
import { sets as zyciePrywatne } from './readingSets/zycie-prywatne.ts';
import { sets as zywienie } from './readingSets/zywienie.ts';
import { sets as zakupy } from './readingSets/zakupy.ts';
import { sets as podroze } from './readingSets/podroze.ts';
import { sets as kultura } from './readingSets/kultura.ts';
import { sets as sport } from './readingSets/sport.ts';
import { sets as zdrowie } from './readingSets/zdrowie.ts';
import { sets as naukaTechnika } from './readingSets/nauka-technika.ts';
import { sets as przyroda } from './readingSets/przyroda.ts';
import { sets as panstwoSpoleczenstwo } from './readingSets/panstwo-spoleczenstwo.ts';

/**
 * Reading sets by module (Spec - Egzamin i luki §8). Texts are written for this course, not taken from CKE papers.
 * Formats as in the PP paper: headings A–F to four paragraphs (two extra), matching and open gaps, multiple choice
 * A–D on a literary text, a gapped text with sentences A–E removed (one extra). R sets come after the 2027 exam.
 */

/** Requirement III of the podstawa, III.1.P, in Polish: shown as „Co sprawdza” (Dz.U. 2024 poz. 1019). */
export const readingRequirements: Record<string, string> = {
  'III.1': 'określanie głównej myśli tekstu lub fragmentu tekstu',
  'III.2': 'określanie intencji nadawcy lub autora tekstu',
  'III.3': 'określanie kontekstu wypowiedzi (nadawcy, odbiorcy, formy tekstu, czasu, miejsca, sytuacji)',
  'III.4': 'znajdowanie w tekście określonych informacji',
  'III.5': 'rozpoznawanie związków między poszczególnymi częściami tekstu',
  'III.6': 'układanie informacji w określonym porządku',
  'III.7': 'wyciąganie wniosków wynikających z informacji zawartych w tekście',
  'III.8': 'odróżnianie informacji o faktach od opinii',
  'III.9': 'rozróżnianie formalnego i nieformalnego stylu tekstu',
};

const czlowiek: ReadingSet[] = [
  {
    id: 'czl-czyt-1',
    level: 'P',
    format: 'headings',
    title: 'Wzory do naśladowania',
    instructionPl:
      'Przeczytaj tekst, z którego usunięto nagłówki akapitów. Dobierz właściwy nagłówek (A–F) do każdego akapitu (1–4). Wpisz odpowiednią literę obok numeru akapitu. Uwaga: dwa nagłówki zostały podane dodatkowo i nie pasują do żadnego akapitu.',
    requirements: ['III.1'],
    texts: [
      {
        title: 'Who do you look up to?',
        body: [
          'When people hear the words ‘role model’, many of them think of famous footballers, singers or film stars. But when our school magazine asked 200 students who they admired most, the answers were very different. Almost two thirds named someone from their own family, most often a mother, a father or a grandparent. Teachers and sports coaches came next. Only a handful of students chose a celebrity, and most of them could not say much about that person’s real life.',
          'There is a good reason to be careful with famous heroes. On social media, stars show us only what they want us to see: the perfect body, the expensive holiday, the moment of victory. We rarely see the hours of boring training, the injuries or the days when they feel sad and lonely. ‘If you compare your ordinary life with someone else’s best photos, you will always feel like a failure,’ says psychologist Anna Webb. It is hard to learn from people when you only know half of their story.',
          'So what makes a good role model? According to Webb, it is not someone who never fails, but someone who is honest about their failures. Seventeen-year-old Kuba agrees. His hero is his uncle, who lost his job at fifty and decided to train as a nurse. ‘He failed one of his exams twice, and he told the whole family about it,’ Kuba says. ‘He didn’t hide it or make excuses. He just studied harder and passed the third time. That taught me more than any success story.’',
          'Finally, remember that you don’t have to be rich or famous to be a role model. Younger brothers and sisters, cousins and neighbours are probably watching you more closely than you think. The way you speak to a shop assistant, how you behave when you lose a game, whether you keep your promises: all these small things send a message. You may already be somebody’s hero without knowing it.',
        ].join('\n\n'),
      },
    ],
    options: [
      { id: 'A', text: 'Never too old to start a new career' },
      { id: 'B', text: 'Family first, celebrities last' },
      { id: 'C', text: 'You could be the example someone follows' },
      { id: 'D', text: 'A perfect picture, but not the whole truth' },
      { id: 'E', text: 'Stars who use social media wisely' },
      { id: 'F', text: 'Honest about getting it wrong' },
    ],
    items: [
      {
        id: '1',
        prompt: 'Akapit 1',
        answer: 'B',
        evidence: 'Almost two thirds named someone from their own family, most often a mother, a father or a grandparent. Teachers and sports coaches came next. Only a handful of students chose a celebrity',
        explanation: {
          pl: 'Akapit mówi o tym, kogo uczniowie podziwiają: najczęściej członków rodziny, a gwiazdy tylko nieliczni.',
          ru: 'Абзац о том, кем восхищаются ученики: чаще всего членами семьи, а знаменитостей выбрали единицы.',
        },
      },
      {
        id: '2',
        prompt: 'Akapit 2',
        answer: 'D',
        evidence: 'On social media, stars show us only what they want us to see: the perfect body, the expensive holiday, the moment of victory. We rarely see the hours of boring training, the injuries or the days when they feel sad and lonely.',
        explanation: {
          pl: 'Gwiazdy pokazują w sieci tylko idealny obraz, a resztę ukrywają. Nagłówek E nie pasuje: tekst nie mówi, że gwiazdy korzystają z mediów społecznościowych mądrze, tylko że pokazują pół prawdy.',
          ru: 'Звёзды показывают в сети только идеальную картинку и скрывают остальное. E не подходит: в тексте не сказано, что звёзды разумно пользуются соцсетями, а только что они показывают полправды.',
        },
      },
      {
        id: '3',
        prompt: 'Akapit 3',
        answer: 'F',
        evidence: 'it is not someone who never fails, but someone who is honest about their failures',
        explanation: {
          pl: 'Główna myśl: dobry autorytet otwarcie mówi o swoich porażkach. Historia wujka, który w wieku pięćdziesięciu lat został pielęgniarzem, to tylko przykład, dlatego nagłówek A nie pasuje.',
          ru: 'Главная мысль: хороший пример для подражания честно говорит о своих неудачах. История дяди, ставшего медбратом в пятьдесят лет, — лишь пример, поэтому A не подходит.',
        },
      },
      {
        id: '4',
        prompt: 'Akapit 4',
        answer: 'C',
        evidence: 'You may already be somebody’s hero without knowing it.',
        explanation: {
          pl: 'Akapit zwraca się do czytelnika: młodsze rodzeństwo i sąsiedzi obserwują twoje zachowanie, więc sam możesz być dla kogoś wzorem.',
          ru: 'Абзац обращается к читателю: младшие братья, сёстры и соседи наблюдают за тобой, так что ты сам можешь быть для кого-то примером.',
        },
      },
    ],
  },
  {
    id: 'czl-czyt-2',
    level: 'P',
    format: 'multiple-choice',
    title: 'Żółty parasol',
    instructionPl: 'Przeczytaj tekst. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią tekstu. Zakreśl literę A, B, C albo D.',
    requirements: ['III.1', 'III.2', 'III.4', 'III.7'],
    texts: [
      {
        title: 'The Yellow Umbrella',
        literary: true,
        body: [
          'Gran hadn’t told me much about her old friend. His name was Mr Pratt, he used to be a dancer, and he would be carrying a yellow umbrella. ‘You can’t miss him,’ she said, as she put her bad leg up on the sofa.',
          'So I stood at the station entrance, looking for a small, elegant gentleman with grey hair and a neat suit. That was how I imagined an old dancer. Trains came and went. A businessman hurried past, then a family with three noisy children. None of the smartly dressed older men I saw had a yellow umbrella.',
          'Then I noticed a huge man leaning against the wall by the ticket machines. He had a shaved head, a long white beard and a leather jacket covered in metal badges. Both of his arms were covered in tattoos. He kept looking at me, so I moved a few steps away and held my bag a little tighter. When he started walking towards me, my heart was beating so fast that I could hear it.',
          '‘Excuse me,’ he said in a surprisingly soft voice. ‘Are you Margaret’s granddaughter? You have her nose.’ Then he held up a small folded yellow umbrella that had been hanging from his wrist the whole time.',
          'I felt my face go hot. ‘Mr Pratt?’ I managed to say. ‘I’m so sorry. I thought … I mean, I was looking for someone else.’',
          'He laughed, a big, warm laugh. ‘Someone in a suit, I suppose. Don’t worry. Your gran made the same mistake in 1970. She refused to dance with me for a whole month because of my long hair and my motorbike.’',
          'On the bus home he told me stories about the competitions they had won together, and by the time we reached Gran’s street, I had stopped noticing the tattoos. When Gran opened the door, she cried out with joy, and the two of them hugged like teenagers. I stood on the doorstep and wondered how many people I had judged in the same way without ever discovering that I was wrong.',
        ].join('\n\n'),
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Why didn’t the narrator recognise Mr Pratt at first?',
        options: [
          'Gran had given her the wrong description.',
          'He was waiting in a different part of the station.',
          'He arrived on a later train than she expected.',
          'She had expected a man who looked completely different.',
        ],
        answer: 'D',
        evidence: 'looking for a small, elegant gentleman with grey hair and a neat suit. That was how I imagined an old dancer.',
        explanation: {
          pl: 'Narratorka sama wyobraziła sobie eleganckiego starszego pana w garniturze i szukała parasola tylko u takich mężczyzn. Odpowiedź A nie pasuje: babcia podała prawdziwe informacje (imię, taniec, żółty parasol), a parasol przez cały czas wisiał panu Prattowi na nadgarstku; o garniturze babcia nic nie mówiła.',
          ru: 'Рассказчица сама представила себе элегантного пожилого господина в костюме и искала зонт только у таких мужчин. A не подходит: бабушка сказала правду (имя, танцы, жёлтый зонт), и зонт всё это время висел у мистера Пратта на запястье; о костюме бабушка не говорила.',
        },
      },
      {
        id: '2',
        prompt: 'How did the narrator feel when the man started walking towards her?',
        options: [
          'Excited, because she thought he was Mr Pratt.',
          'Frightened, because she did not trust him.',
          'Embarrassed, because she had made a mistake.',
          'Annoyed, because he kept looking at her.',
        ],
        answer: 'B',
        evidence: 'He kept looking at me, so I moved a few steps away and held my bag a little tighter. When he started walking towards me, my heart was beating so fast that I could hear it.',
        explanation: {
          pl: 'Odsunęła się i mocniej ścisnęła torbę, a serce biło jej szybko: bała się nieznajomego. Wstyd (C) przyszedł dopiero chwilę później, gdy zrozumiała, że to pan Pratt („I felt my face go hot”).',
          ru: 'Она отошла и крепче сжала сумку, сердце колотилось: она боялась незнакомца. Стыд (C) пришёл чуть позже, когда она поняла, что это мистер Пратт («I felt my face go hot»).',
        },
      },
      {
        id: '3',
        prompt: 'What does Mr Pratt mean when he says ‘You have her nose’?',
        options: [
          'The narrator looks like her grandmother.',
          'The narrator is as curious as her grandmother.',
          'He finds the narrator’s face funny.',
          'He thinks the narrator is being impolite.',
        ],
        answer: 'A',
        evidence: 'Are you Margaret’s granddaughter? You have her nose.',
        explanation: {
          pl: 'Pan Pratt rozpoznaje wnuczkę Margaret po podobieństwie do babci: ma taki sam nos. Odpowiedź B kusi skojarzeniem z „wtykaniem nosa” w cudze sprawy, ale tu chodzi o wygląd.',
          ru: 'Мистер Пратт узнаёт внучку Маргарет по сходству с бабушкой: у неё такой же нос. B соблазняет ассоциацией с «совать нос не в своё дело», но речь о внешности.',
        },
      },
      {
        id: '4',
        prompt: 'Mr Pratt mentions the year 1970 in order to',
        options: [
          'show how long ago he last saw Margaret.',
          'tell the narrator when he and Margaret won their first competition.',
          'explain that Margaret also once judged him by his appearance.',
          'complain that young people were more polite in the past.',
        ],
        answer: 'C',
        evidence: 'Your gran made the same mistake in 1970. She refused to dance with me for a whole month because of my long hair and my motorbike.',
        explanation: {
          pl: 'W 1970 roku babcia też oceniła go po wyglądzie (długie włosy, motocykl), tak jak teraz wnuczka. O zawodach (B) jest mowa dopiero w ostatnim akapicie i bez żadnej daty.',
          ru: 'В 1970 году бабушка тоже судила о нём по внешности (длинные волосы, мотоцикл), как теперь внучка. О соревнованиях (B) говорится только в последнем абзаце и без даты.',
        },
      },
      {
        id: '5',
        prompt: 'What is the main message of the story?',
        options: [
          'Old friends should try to meet more often.',
          'It is easy to judge people wrongly by the way they look.',
          'Young people should spend more time helping their grandparents.',
          'Dancing helps people to stay young.',
        ],
        answer: 'B',
        evidence: 'I stood on the doorstep and wondered how many people I had judged in the same way without ever discovering that I was wrong.',
        explanation: {
          pl: 'Całe opowiadanie i jego ostatnie zdanie dotyczą błędnej oceny po wyglądzie. Spotkanie starych przyjaciół (A) i pomoc babci (C) to tylko tło wydarzeń.',
          ru: 'Весь рассказ и его последняя фраза — об ошибочном суждении по внешности. Встреча старых друзей (A) и помощь бабушке (C) — лишь фон.',
        },
      },
    ],
  },
];

/** Reading sets per topic (Spec - Egzamin i luki §8). P first; R after the 2027 exam. */
export const readingSetsByModule: Record<string, ReadingSet[]> = Object.fromEntries(
  Object.entries({
    czlowiek,
    'miejsce-zamieszkania': miejsceZamieszkania,
    'edukacja': edukacja,
    'praca': praca,
    'zycie-prywatne': zyciePrywatne,
    'zywienie': zywienie,
    'zakupy': zakupy,
    'podroze': podroze,
    'kultura': kultura,
    'sport': sport,
    'zdrowie': zdrowie,
    'nauka-technika': naukaTechnika,
    'przyroda': przyroda,
    'panstwo-spoleczenstwo': panstwoSpoleczenstwo,
  }).filter(([, list]) => list.length),
);
