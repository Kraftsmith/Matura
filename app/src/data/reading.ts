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
 * A–D on a literary text, a gapped text with sentences A–E removed (one extra). R sets (one per topic): questions to
 * paragraphs (matching), a gapped text A–F, two texts with multiple choice and open items (owner's decision 2026-12-21).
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

/** Requirement III of the podstawa, III.1.R: R words III.2 differently, adds III.9 and moves the style to III.10. */
export const readingRequirementsR: Record<string, string> = {
  ...readingRequirements,
  'III.2': 'określanie intencji, nastawienia i postaw nadawcy lub autora tekstu',
  'III.9': 'rozpoznawanie informacji wyrażonych pośrednio oraz znaczeń przenośnych',
  'III.10': 'rozróżnianie formalnego i nieformalnego stylu tekstu',
};

/** The requirement list of a set's level. */
export const readingRequirementsOf = (level: 'P' | 'R'): Record<string, string> => (level === 'R' ? readingRequirementsR : readingRequirements);

const czlowiek: ReadingSet[] = [
  {
    id: 'czl-czyt-1',
    level: 'P',
    format: 'headings',
    title: 'Wzory do naśladowania',
    instructionPl:
      'Przeczytaj tekst, z którego usunięto nagłówki akapitów. Dobierz właściwy nagłówek (A–G) do każdego akapitu (1–5). Wpisz odpowiednią literę obok numeru akapitu. Uwaga: dwa nagłówki zostały podane dodatkowo i nie pasują do żadnego akapitu.',
    requirements: ['III.1'],
    texts: [
      {
        title: 'Who do you look up to?',
        body: [
          'When people hear the words ‘role model’, many of them think of famous footballers, singers or film stars. But when our school magazine asked 200 students who they admired most, the answers were very different. Almost two thirds named someone from their own family, most often a mother, a father or a grandparent. Teachers and sports coaches came next. Only a handful of students chose a celebrity, and most of them could not say much about that person’s real life.',
          'There is a good reason to be careful with famous heroes. On social media, stars show us only what they want us to see: the perfect body, the expensive holiday, the moment of victory. We rarely see the hours of boring training, the injuries or the days when they feel sad and lonely. ‘If you compare your ordinary life with someone else’s best photos, you will always feel like a failure,’ says psychologist Anna Webb. It is hard to learn from people when you only know half of their story.',
          'So what makes a good role model? According to Webb, it is not someone who never fails, but someone who is honest about their failures. Seventeen-year-old Kuba agrees. His hero is his uncle, who lost his job at fifty and decided to train as a nurse. ‘He failed one of his exams twice, and he told the whole family about it,’ Kuba says. ‘He didn’t hide it or make excuses. He just studied harder and passed the third time. That taught me more than any success story.’',
          'Remember, too, that you don’t have to be rich or famous to be a role model. Younger brothers and sisters, cousins and neighbours are probably watching you more closely than you think. The way you speak to a shop assistant, how you behave when you lose a game, whether you keep your promises: all these small things send a message. You may already be somebody’s hero without knowing it.',
          'Finally, don’t worry if you can’t name one single hero. Some people never find a person they want to be like in every way, and that is perfectly normal. Webb gives teenagers a simple tip: choose one quality from each person you know. It could be your grandmother’s patience, your friend’s courage or your teacher’s sense of humour. ‘Nobody has all the best qualities, so learn something different from each person,’ she says. In this way, you can put together a role model of your own.',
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
      { id: 'G', text: 'Take a little from everyone' },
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
          pl: 'Główna myśl: dobry autorytet otwarcie mówi o swoich porażkach. Historia wujka, który w wieku pięćdziesięciu lat stracił pracę i postanowił zostać pielęgniarzem, to tylko przykład, dlatego nagłówek A nie pasuje.',
          ru: 'Главная мысль: хороший пример для подражания честно говорит о своих неудачах. История дяди, который в пятьдесят лет потерял работу и решил стать медбратом, — лишь пример, поэтому A не подходит.',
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
      {
        id: '5',
        prompt: 'Akapit 5',
        answer: 'G',
        evidence: 'choose one quality from each person you know',
        explanation: {
          pl: 'Nie trzeba mieć jednego bohatera: od każdej osoby, którą znasz, można nauczyć się czegoś innego. Nagłówek B nie pasuje: babcia, przyjaciel i nauczyciel to tylko przykłady, a akapit nie mówi, kto jest ważniejszy.',
          ru: 'Не обязательно иметь одного героя: у каждого знакомого можно научиться чему-то своему. B не подходит: бабушка, друг и учитель — лишь примеры, а абзац не говорит, кто важнее.',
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
  {
    id: 'czl-czyt-3',
    level: 'R',
    format: 'multiple-choice',
    title: 'Cisi ludzie',
    instructionPl:
      'Przeczytaj dwa teksty związane z osobowością. W zadaniach 1–4, dotyczących tekstu 1, z podanych odpowiedzi wybierz właściwą, zgodną z treścią tekstu. Zakreśl jedną z liter: A, B, C albo D. Uzupełnij luki w zdaniach 5–8, dotyczących tekstu 2, zgodnie z treścią tekstu, tak aby jak najbardziej precyzyjnie oddać jego sens. Luki należy uzupełnić w języku angielskim. W każdą lukę możesz wpisać maksymalnie cztery wyrazy.',
    requirements: ['III.2', 'III.4', 'III.7', 'III.9'],
    texts: [
      {
        title: 'The Speech',
        literary: true,
        body: [
          'When Mr Doyle announced that I would be giving the end-of-year speech, the whole class turned round to stare at me, as if he had read out the wrong name. I could hardly blame them. In four years I had said perhaps a hundred words in his lessons, most of them ‘present’ and ‘sorry’.',
          '‘There must be some mistake,’ I told him after the bell, clutching my bag like a shield. ‘Tom loves talking. Ask Tom.’',
          '‘Tom loves talking,’ Mr Doyle agreed. ‘That isn’t quite the same thing as having something to say.’ He handed me back my essay on loneliness, the one I had almost not handed in. Across the top, in his tiny green handwriting, he had written: People need to hear this.',
          'For the next three weeks I lived on a diet of nerves and toast. I wrote the speech eleven times. I practised it in front of the bathroom mirror, to the cat and to my little brother, who fell asleep halfway through the second paragraph and later claimed he had only been ‘resting his eyes’.',
          'On the night itself, the hall was packed. My knees were shaking so badly that I was sure the front row could hear them. I unfolded my notes, looked up and, for one terrible moment, could not remember a single word. Then I spotted Mum near the back, giving me two thumbs up and mouthing something that looked suspiciously like ‘breathe’.',
          'So I breathed. And I talked, not loudly, not brilliantly, but honestly. When I finished, there was a silence long enough for me to wish the floor would swallow me up. Then the applause started, and it went on and on.',
          'Afterwards, a boy I had never spoken to came up to me. ‘I thought I was the only one who felt like that,’ he said quietly.',
        ].join('\n\n'),
      },
      {
        title: 'The quiet power of introverts',
        body: [
          'Ask people to describe an introvert, and you will probably hear words like ‘shy’, ‘antisocial’ or even ‘unfriendly’. Yet psychologists insist that these labels miss the point. Introversion, they explain, is not about fear of people but about energy. While extroverts tend to recharge their batteries in company, introverts recover by spending time alone. An introvert may enjoy a party just as much as anyone else; it is simply that they will need a quiet evening afterwards.',
          'Shyness is a different matter altogether. A shy person wants to join in but is held back by anxiety about what others might think. Many introverts are not shy at all, and some extroverts are, which explains why the loudest person in the room is not always the most confident one.',
          'Schools and workplaces, however, often seem to have been designed with extroverts in mind. Open-plan offices, group projects and marks for ‘class participation’ all reward those who think out loud. Teachers sometimes mistake silence for a lack of interest, when in fact a quiet student may simply be thinking before speaking. ‘Some of my best ideas came from students who hardly ever put their hands up,’ admits Rachel Moore, a secondary school teacher with twenty years’ experience. ‘I just had to learn to give them time, or ask them to write their answers down first.’',
          'Not that introverts should hide away. Experts agree that they can learn to speak in public, lead teams and make useful contacts, as long as they do it on their own terms. Preparing carefully, taking short breaks somewhere quiet and choosing one-to-one conversations over large groups can all help. Rather than trying to turn into somebody else, introverts are better off playing to their strengths: listening, concentrating and thinking deeply.',
        ].join('\n\n'),
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Tekst 1: Why did the class turn round to stare at the narrator?',
        options: [
          'They thought she had done something wrong.',
          'They were surprised that such a quiet student had been chosen.',
          'They wanted to congratulate her on her essay.',
          'They knew she had written the best essay in the class.',
        ],
        answer: 'B',
        evidence: 'as if he had read out the wrong name. I could hardly blame them. In four years I had said perhaps a hundred words in his lessons, most of them ‘present’ and ‘sorry’.',
        explanation: {
          pl: 'Klasa patrzy na narratorkę, „jakby nauczyciel przeczytał złe nazwisko”: przez cztery lata prawie się nie odzywała, więc nikt nie spodziewał się, że to ona wygłosi przemówienie. Odpowiedź D nie pasuje: tekst nie mówi, że klasa znała jej wypracowanie, a zdziwienie pokazuje, że nikt się tego wyboru nie spodziewał.',
          ru: 'Класс смотрит на рассказчицу, «как будто учитель прочитал не то имя»: за четыре года она почти ничего не говорила, поэтому никто не ожидал, что речь поручат ей. D не подходит: в тексте не сказано, что класс знал её сочинение, а удивление показывает, что такого выбора никто не ждал.',
        },
      },
      {
        id: '2',
        prompt: 'Tekst 1: What does Mr Doyle suggest when he says ‘That isn’t quite the same thing as having something to say’?',
        options: [
          'Tom would give a better speech than the narrator.',
          'Talking a lot does not mean that a person’s ideas are worth hearing.',
          'The narrator should take a more active part in his lessons.',
          'He has not decided yet who will give the speech.',
        ],
        answer: 'B',
        evidence: 'That isn’t quite the same thing as having something to say.',
        explanation: {
          pl: 'Nauczyciel przyznaje, że Tom lubi mówić, ale dodaje, że to co innego niż mieć coś do powiedzenia: wiele mówić nie znaczy mówić rzeczy warte wysłuchania. Odpowiedź A powtarza imię Toma, ale pan Doyle sugeruje coś przeciwnego i oddaje narratorce wypracowanie z dopiskiem „People need to hear this”.',
          ru: 'Учитель соглашается, что Том любит поговорить, но добавляет, что это не то же самое, что иметь что сказать: много говорить не значит говорить то, что стоит слушать. A повторяет имя Тома, но мистер Дойл имеет в виду обратное и возвращает рассказчице сочинение с пометкой «People need to hear this».',
        },
      },
      {
        id: '3',
        prompt: 'Tekst 1: The narrator mentions her little brother in order to',
        options: [
          'show that he did not like her speech.',
          'explain why she could not practise at home.',
          'add a humorous detail about how she prepared.',
          'show that her family did not support her.',
        ],
        answer: 'C',
        evidence: 'who fell asleep halfway through the second paragraph and later claimed he had only been ‘resting his eyes’',
        explanation: {
          pl: 'Brat zasnął w połowie drugiego akapitu, a potem twierdził, że tylko „dawał odpocząć oczom”: to zabawny szczegół z przygotowań. Odpowiedź A nie pasuje: brat nie ocenił przemówienia, po prostu zasnął. Rodzina ją wspierała (D odpada): mama dodaje jej otuchy na sali.',
          ru: 'Брат уснул на середине второго абзаца, а потом утверждал, что только «давал глазам отдохнуть»: это забавная деталь подготовки. A не подходит: брат речь не оценивал, он просто уснул. Семья её поддерживала (D отпадает): мама подбадривает её в зале.',
        },
      },
      {
        id: '4',
        prompt: 'Tekst 1: At the end of the story the narrator',
        options: [
          'learns that her speech meant a lot to someone.',
          'regrets that she did not speak more loudly.',
          'is disappointed by the reaction of the audience.',
          'decides to make friends with Tom.',
        ],
        answer: 'A',
        evidence: '‘I thought I was the only one who felt like that,’ he said quietly.',
        explanation: {
          pl: 'Nieznajomy chłopiec mówi, że myślał, iż tylko on tak się czuje: przemówienie o samotności do niego trafiło. Odpowiedź C kusi zdaniem o ciszy, w której narratorka chciała zapaść się pod ziemię, ale potem były długie oklaski. B też nie pasuje: mówiła cicho („not loudly”), lecz niczego nie żałuje.',
          ru: 'Незнакомый мальчик говорит, что думал, будто только он так себя чувствует: речь об одиночестве его тронула. C соблазняет фразой о тишине, когда рассказчице хотелось провалиться сквозь землю, но потом были долгие аплодисменты. B тоже не подходит: она говорила негромко («not loudly»), но ни о чём не жалеет.',
        },
      },
      {
        id: '5',
        prompt: 'Tekst 2: After spending time with other people, introverts usually need ___ to recover.',
        answer: ['time alone', 'some time alone', 'alone time', 'time on their own', 'time by themselves', 'some time by themselves', 'to be alone', 'to spend time alone', 'solitude', 'a quiet evening', 'a quiet evening alone', 'quiet time', 'some quiet time', 'peace and quiet', 'time to themselves', 'some time to themselves', 'some alone time', 'a little time alone', 'quiet time alone', 'some quiet time alone', 'some solitude', 'a little solitude', 'to be by themselves', 'to relax alone', 'to rest alone', 'time away from others'],
        answerLanguage: 'en',
        maxWords: 4,
        evidence: 'introverts recover by spending time alone',
        explanation: {
          pl: 'Introwertycy odzyskują energię, spędzając czas w samotności („by spending time alone”); po imprezie potrzebują spokojnego wieczoru. To ekstrawertycy ładują baterie w towarzystwie.',
          ru: 'Интроверты восстанавливают силы, проводя время в одиночестве («by spending time alone»); после вечеринки им нужен спокойный вечер. Это экстраверты заряжаются в компании.',
        },
      },
      {
        id: '6',
        prompt: 'Tekst 2: The author points out that the most confident person in a group is not necessarily ___.',
        answer: ['the loudest', 'the loudest one', 'the loudest person', 'the loudest member', 'the noisiest', 'the noisiest one', 'the noisiest person', 'the noisiest member', 'the loudest person there', 'the noisiest person there', 'the loudest person present'],
        answerLanguage: 'en',
        maxWords: 4,
        evidence: 'the loudest person in the room is not always the most confident one',
        explanation: {
          pl: 'Nieśmiałość i introwersja to różne rzeczy, dlatego najgłośniejsza osoba w pokoju nie zawsze jest najbardziej pewna siebie. W luce trzeba odwrócić zdanie z tekstu: najpewniejszy nie musi być najgłośniejszy.',
          ru: 'Застенчивость и интроверсия — разные вещи, поэтому самый громкий человек в комнате не всегда самый уверенный. В пропуске нужно перевернуть фразу текста: самый уверенный не обязательно самый громкий.',
        },
      },
      {
        id: '7',
        prompt: 'Tekst 2: Some teachers wrongly believe that a student who says nothing ___.',
        answer: ['is not interested', 'isn’t interested', 'is uninterested', 'lacks interest', 'has no interest', 'shows no interest', 'has little interest', 'takes no interest', 'is not engaged', 'isn’t engaged', 'is indifferent', 'is not very interested', 'isn’t very interested', 'shows little interest', 'does not show interest', 'doesn’t show interest', 'is showing no interest', 'is not showing interest', 'isn’t showing interest'],
        answerLanguage: 'en',
        maxWords: 4,
        evidence: 'Teachers sometimes mistake silence for a lack of interest',
        explanation: {
          pl: 'Nauczyciele czasem biorą milczenie za brak zainteresowania („mistake silence for a lack of interest”), a cichy uczeń może po prostu myśleć, zanim się odezwie. W luce potrzebne jest orzeczenie, np. „is not interested”.',
          ru: 'Учителя иногда принимают молчание за отсутствие интереса («mistake silence for a lack of interest»), а тихий ученик может просто думать, прежде чем говорить. В пропуске нужно сказуемое, например «is not interested».',
        },
      },
      {
        id: '8',
        prompt: 'Tekst 2: According to the author, instead of trying to become somebody else, introverts should ___.',
        answer: ['play to their strengths', 'use their strengths', 'focus on their strengths', 'build on their strengths', 'rely on their strengths', 'use their natural strengths', 'use their strong points', 'draw on their strengths', 'concentrate on their strengths', 'capitalise on their strengths', 'capitalize on their strengths', 'utilise their strengths', 'utilize their strengths', 'exploit their strengths'],
        answerLanguage: 'en',
        maxWords: 4,
        evidence: 'introverts are better off playing to their strengths',
        explanation: {
          pl: '„Play to your strengths” znaczy wykorzystywać swoje mocne strony (tu: słuchanie, koncentrację, głębokie myślenie). Tekst nie radzi introwertykom, żeby unikali wystąpień: mogą się ich nauczyć „on their own terms”.',
          ru: '«Play to your strengths» значит опираться на свои сильные стороны (здесь: умение слушать, сосредоточенность, глубокое мышление). Текст не советует интровертам избегать выступлений: они могут научиться им «on their own terms».',
        },
      },
    ],
  },
  {
    id: 'czl-czyt-4',
    level: 'P',
    format: 'matching',
    title: 'Nie oceniaj po wyglądzie',
    instructionPl:
      'Przeczytaj wypowiedzi pięciu osób (1–5) oraz zdania (A–F). Do każdej wypowiedzi dobierz właściwe zdanie. Wpisz odpowiednią literę obok numeru wypowiedzi. Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.',
    requirements: ['III.4'],
    texts: [
      {
        title: 'Don’t judge by appearances',
        body: [
          '1 – HANIA. I wear black clothes, heavy boots and a silver nose ring, and strangers often think I’m angry or rude. On the bus, older people sometimes choose to stand rather than sit next to me. Last month I saw a woman with three heavy bags and carried them home for her. At her door she said, ‘You’re so kind! I was a little afraid of you at first.’ I just laughed. I’m not going to change my style, because in these clothes I feel like myself.',
          '2 – FILIP. Every day I carry my books in an old brown leather briefcase. New people at school think I’m very serious, or that I want to look like a teacher. The truth is simple: it belonged to my grandfather, who was a doctor in a small village and took it with him to every patient. When he died, my grandmother gave it to me. It’s heavy and the lock is broken, but I wouldn’t swap it for the most expensive backpack in the world.',
          '3 – ZUZA. I’ve got big round glasses, so everyone thinks I must be the best student in the class. When I started at my new school, three people asked me to help them with maths on the first day! It was quite embarrassing because maths is my worst subject. I’m much better at sport: I play handball for my town. Now, when somebody asks me for help with homework, I invite them to one of my matches instead.',
          '4 – IGOR. My watch looks very expensive, so some people in my class decided that I was rich and spoilt. They stopped talking when I came into the room. In fact, I bought it for thirty zlotys at a flea market. One day I finally told them the story, and we all laughed about it. The next Saturday we went to the flea market together. It was a mistake to wait three months before I said anything.',
          '5 – LENA. My hair is bright red, just like my mum’s. It’s completely natural, but people never believe it. ‘What colour do you use?’ they ask me at parties, at school, even at the dentist’s. I used to explain everything politely, but I’ve heard those words so many times that they just make me yawn. My cousin says I should dye my hair brown and then I’d have some peace. No way! I like it the way it is.',
        ].join('\n\n'),
      },
    ],
    options: [
      { id: 'A', text: 'People expect this person to be good at something because of their appearance.' },
      { id: 'B', text: 'This person values an object because of its family history.' },
      { id: 'C', text: 'This person admits that they explained the truth too late.' },
      { id: 'D', text: 'This person changed their look because of other people’s opinions.' },
      { id: 'E', text: 'This person’s behaviour surprised a stranger.' },
      { id: 'F', text: 'This person is bored with a question that people keep asking.' },
    ],
    items: [
      {
        id: '1',
        prompt: 'Wypowiedź 1',
        answer: 'E',
        evidence: 'You’re so kind! I was a little afraid of you at first.',
        explanation: {
          pl: 'Nieznajoma przyznaje, że trochę się bała Hani, a ta okazała się bardzo miła. Zdanie D nie pasuje: Hania mówi, że nie zmieni swojego stylu.',
          ru: 'Незнакомка признаётся, что немного боялась Хани, а та оказалась очень доброй. D не подходит: Ханя говорит, что не станет менять свой стиль.',
        },
      },
      {
        id: '2',
        prompt: 'Wypowiedź 2',
        answer: 'B',
        evidence: 'When he died, my grandmother gave it to me. It’s heavy and the lock is broken, but I wouldn’t swap it for the most expensive backpack in the world.',
        explanation: {
          pl: 'Teczka należała do dziadka Filipa, dlatego jest dla niego cenniejsza niż najdroższy plecak. Igor też mówi o przedmiocie, ale zegarek kupił na pchlim targu.',
          ru: 'Портфель принадлежал дедушке Филипа, поэтому он для него ценнее самого дорогого рюкзака. Игорь тоже говорит о вещи, но часы он купил на блошином рынке.',
        },
      },
      {
        id: '3',
        prompt: 'Wypowiedź 3',
        answer: 'A',
        evidence: 'I’ve got big round glasses, so everyone thinks I must be the best student in the class.',
        explanation: {
          pl: 'Z powodu okularów wszyscy uważają Zuzę za najlepszą uczennicę i proszą ją o pomoc z matematyki, choć to jej najsłabszy przedmiot.',
          ru: 'Из-за очков все считают Зузу лучшей ученицей и просят помочь с математикой, хотя это её самый слабый предмет.',
        },
      },
      {
        id: '4',
        prompt: 'Wypowiedź 4',
        answer: 'C',
        evidence: 'It was a mistake to wait three months before I said anything.',
        explanation: {
          pl: 'Igor przyznaje, że czekał za długo: dopiero po trzech miesiącach powiedział, skąd ma zegarek.',
          ru: 'Игорь признаёт, что ждал слишком долго: только через три месяца он рассказал, откуда у него часы.',
        },
      },
      {
        id: '5',
        prompt: 'Wypowiedź 5',
        answer: 'F',
        evidence: 'I’ve heard those words so many times that they just make me yawn',
        explanation: {
          pl: 'Lenę ciągle pytają, jakiej farby używa, i to pytanie już ją nudzi. Zdanie D nie pasuje: Lena nie chce farbować włosów.',
          ru: 'Лену постоянно спрашивают, какой краской она пользуется, и этот вопрос ей надоел. D не подходит: Лена не хочет красить волосы.',
        },
      },
    ],
  },
];

/** Reading sets per topic (Spec - Egzamin i luki §8): two P sets and one R set per topic. */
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
