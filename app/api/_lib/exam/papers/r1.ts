import type { ReviewLink } from '../../../../src/exam/types.js';
import { assemble } from '../build.js';
import type { ExamPaper } from '../paper.js';

// Arkusz 1, extended level. Every text is written for this paper and appears nowhere in the modules (src/exam/content.test.ts).

const link = (moduleId: string, page: string, titlePl: string): ReviewLink => ({ moduleId, target: `${moduleId}/${page}`, titlePl });

const CONVERSATIONS = link('praca', 'sluchanie/praca-sl-2', 'Praca: słuchanie, wybór odpowiedzi');
const SPEAKERS = link('zakupy', 'sluchanie/zak-sl-2', 'Zakupy i usługi: słuchanie, pięć wypowiedzi');
const SENTENCES = link('podroze', 'sluchanie/pod-sl-2', 'Podróżowanie: słuchanie, uzupełnianie zdań');
const PEOPLE = link('zycie-prywatne', 'czytanie/zp-czyt-3', 'Życie prywatne: czytanie, dobieranie');
const REMOVED = link('podroze', 'czytanie/pod-czyt-3', 'Podróżowanie: wstawianie zdań w tekst');
const CHOICE = link('kultura', 'czytanie/kul-czyt-3', 'Kultura: czytanie, wybór odpowiedzi');
const GAPS = link('zycie-prywatne', 'czytanie/zp-czyt-2', 'Życie prywatne: czytanie z uzupełnianiem luk');
const WISH = link('zakupy', 'gramatyka/zak-g1', 'Zakupy i usługi: wish i if only');
const PASSIVE = link('kultura', 'gramatyka/kul-g1', 'Kultura: is believed to, is said to');
const INVERSION = link('podroze', 'gramatyka/pod-g1', 'Podróżowanie: No sooner… than');
const MODALS = link('edukacja', 'gramatyka/edu-g1', 'Edukacja: should have, needn’t have');

/** Every beginning with every ending. */
const pairs = (first: string[], second: string[]): string[] => first.flatMap((a) => second.map((b) => `${a} ${b}`));

const { tasks, keys } = assemble([
  {
    part: 'listening',
    title: 'Three recordings',
    instructionPl: 'Usłyszysz dwukrotnie trzy teksty. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania. Zadania 1.1 i 1.2 odnoszą się do tekstu 1, zadania 1.3 i 1.4 do tekstu 2, a zadania 1.5 i 1.6 do tekstu 3.',
    items: [
      { prompt: 'Working with the cellist taught Ingrid that she should', options: ['make her devices as light as possible.', 'observe musicians before designing anything.', 'use more advanced electronic parts.'], answer: 'B', evidence: 'Now I spend the first week just sitting in on rehearsals with my mouth shut.', why: 'Pierwszy projekt powstał przy biurku i się nie sprawdził, dlatego teraz Ingrid zaczyna od obserwowania prób. Lekkość okazała się wadą, a elektronika zawiodła wcześniej.', review: CONVERSATIONS },
      { prompt: 'How does Ingrid feel about the way journalists present her work?', options: ['flattered that her inventions move people to tears', 'worried that they promise too much to disabled people', 'annoyed that they overlook the musicians’ effort'], answer: 'C', evidence: 'What they leave out is the next two years of dull scales.', why: 'Dziennikarze pokazują wzruszającą chwilę, a pomijają lata ćwiczeń. Ingrid wolałaby, żeby podziwiano grę, a nie jej urządzenie.', review: CONVERSATIONS },
      { prompt: 'The curator removed the labels because she wanted visitors to', options: ['pay more attention to the exhibits.', 'share their knowledge with one another.', 'help the staff to correct mistakes.'], answer: 'A', evidence: 'She wanted to find out what their eyes would do with nothing to lean on.', why: 'Zwiedzający dłużej czytali podpisy, niż patrzyli na przedmioty. Rozmowy i wykryty błąd to skutki, których nikt nie planował.', review: CONVERSATIONS },
      { prompt: 'The reporter mentions the visit with her daughter in order to', options: ['complain about the lack of information there.', 'explain why children usually dislike museums.', 'show that the new arrangement is successful.'], answer: 'C', evidence: 'We stayed for three hours.', why: 'Córka, która zwykle biegnie prosto do kawiarni, tym razem spędziła w muzeum trzy godziny. To dowód, że pomysł z szufladami działa.', review: CONVERSATIONS },
      { prompt: 'Priya believes that the robot', options: ['has had a good influence on Ben.', 'saves them a great deal of time.', 'should be allowed to work every day.'], answer: 'A', evidence: 'You tidy up because you don’t want him to choke on your socks.', why: 'Według Priyi Ben zaczął sprzątać właśnie dzięki robotowi. O oszczędności czasu nikt nie mówi, a w niedziele robot ma zostać w szafie.', review: CONVERSATIONS },
      { prompt: 'What is the real reason why Ben is unhappy with the robot?', options: ['It collects information about their flat.', 'It has ended something he enjoyed doing with Priya.', 'It makes too much noise in the morning.'], answer: 'B', evidence: 'We’d put some awful music on, you’d do the kitchen, I’d do the hall, and we’d actually talk.', why: 'Hałas i mapa też mu przeszkadzają, ale sam przyznaje, że nie o to chodzi. Brakuje mu wspólnych niedziel.', review: CONVERSATIONS },
    ],
  },
  {
    part: 'listening',
    title: 'Going back',
    instructionPl: 'Usłyszysz dwukrotnie pięć wypowiedzi na temat powrotu do miejsca, które się kiedyś opuściło. Do każdej wypowiedzi (2.1–2.5) dopasuj właściwe zdanie (A–F). Jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.',
    options: [
      'This speaker stayed in the place far longer than expected.',
      'This speaker was needed there because of what he or she knew.',
      'This speaker was upset to see how much the place had changed.',
      'This speaker went back to own up to something.',
      'This speaker realised what he or she had really been missing.',
      'This speaker found out that a memory was false.',
    ],
    items: [
      { prompt: 'Speaker 1', answer: 'F', evidence: 'The neighbour, who’d seen it all, told me I hadn’t even fallen.', why: 'Z drzewa spadł kuzyn, a nie mówiący, który przez lata opowiadał cudzą historię jako własną.', review: SPEAKERS },
      { prompt: 'Speaker 2', answer: 'E', evidence: 'I’d been homesick for a table with five chairs round it.', why: 'Mówczyni tęskniła za przyjaciółmi, a nie za miastem. Zdanie C nie pasuje, bo na miejscu nic się nie zmieniło.', review: SPEAKERS },
      { prompt: 'Speaker 3', answer: 'A', evidence: 'It was supposed to take an afternoon.', why: 'Mówiący przyjechał w maju na jedno popołudnie, a w listopadzie nadal tam mieszka.', review: SPEAKERS },
      { prompt: 'Speaker 4', answer: 'B', evidence: 'The big machine had stopped, and none of their engineers could understand why.', why: 'Fabryka wezwała dawną pracownicę, bo tylko ona znała tę maszynę. Zdanie D myli: to firma przeprosiła ją, a nie ona firmę.', review: SPEAKERS },
      { prompt: 'Speaker 5', answer: 'D', evidence: 'The owner blamed a boy called Sean, who was never asked back.', why: 'Mówiący wziął kiedyś pieniądze z kasy i po latach pojechał się do tego przyznać.', review: SPEAKERS },
    ],
  },
  {
    part: 'listening',
    title: 'The uses of darkness',
    instructionPl: 'Usłyszysz dwukrotnie wykład na temat ciemności w miastach. Na podstawie informacji zawartych w nagraniu uzupełnij luki w zdaniach 3.1–3.4, tak aby jak najbardziej precyzyjnie oddać sens wysłuchanego tekstu. Luki należy uzupełnić w języku angielskim, używając maksymalnie pięciu wyrazów.',
    items: [
      {
        prompt: 'In the Norwegian town, the number of lamps that the residents were ready to give up was ___ the number that the council had to remove.',
        open: { maxWords: 5, lang: 'en' },
        answer: [...pairs(['higher', 'greater', 'bigger', 'larger', 'much higher', 'much greater', 'much bigger', 'much larger', 'far higher', 'far greater', 'far bigger', 'far larger', 'a lot higher', 'a lot greater', 'a lot bigger', 'a lot larger', 'even higher', 'even greater', 'even bigger', 'even larger', 'more', 'much more'], ['than']), 'above', 'well above'],
        evidence: 'What it got was a list of more than six hundred.',
        why: 'Rada musiała usunąć czterysta pięćdziesiąt lamp, a mieszkańcy wskazali ponad sześćset, czyli więcej, niż było trzeba.',
        review: SENTENCES,
      },
      {
        prompt: 'A strong lamp may be a problem because it prevents our eyes from getting used to ___ .',
        open: { maxWords: 5, lang: 'en' },
        answer: ['the dark', 'darkness', 'the darkness', 'dark', 'being in the dark', 'seeing in the dark', 'dark places', 'the night', 'low light', 'weak light', 'dim light', 'poor light', 'natural light', 'moonlight', 'the moonlight', 'a lack of light', 'the lack of light', 'lack of light'],
        evidence: 'After about twenty minutes without artificial light, our eyes become far more sensitive',
        why: 'Wzrok po pewnym czasie przyzwyczaja się do ciemności, a jedna jasna lampa niszczy ten efekt w sekundę.',
        review: SENTENCES,
      },
      {
        prompt: 'The school in the Spanish village has not been closed because some of the tourists decided to ___ .',
        open: { maxWords: 5, lang: 'en' },
        answer: ['live there', 'move there', 'stay there', 'settle there', 'stay', 'settle', 'move in', 'settle down', 'settle down there', ...pairs(['live', 'stay', 'settle'], ['in the village', 'there permanently', 'permanently', 'there for good', 'for good']), 'move to the village', 'move there permanently', 'move there for good', 'live there forever', 'stay there forever', 'stay forever', 'live there for ever', 'stay for ever', 'move', 'buy houses there', 'buy a house there', 'make it their home', 'remain there', 'remain', 'remain in the village', 'not go home', 'never go home', 'not go back home', 'not return home', 'never return home', 'never leave', 'not leave', 'never leave the village', 'not leave the village', 'never leave again', 'stay on', 'stay on there'],
        evidence: 'Three families who’d come for one night have never really gone home again',
        why: 'Trzy rodziny przyjechały na jedną noc i zostały na stałe, więc w szkole przybyło uczniów.',
        review: SENTENCES,
      },
      {
        prompt: 'At night, a street lamp in the French city comes on only when ___ .',
        open: { maxWords: 5, lang: 'en' },
        answer: [
          ...pairs(['someone', 'somebody', 'a person', 'a pedestrian', 'a walker', 'anyone', 'anybody'], ['walks past', 'walks past it', 'walks by', 'walks near it', 'passes', 'passes by', 'passes it', 'approaches', 'approaches it', 'comes', 'comes near', 'comes near it', 'comes close', 'appears', 'is near', 'is near it', 'is nearby', 'is there', 'is walking', 'is walking past', 'is walking by', 'is passing', 'is passing by', 'is approaching', 'is coming', 'needs it']),
          ...pairs(['people'], ['walk past', 'walk past it', 'walk by', 'pass', 'pass by', 'pass it', 'approach', 'approach it', 'come', 'come near', 'come near it', 'are near', 'are near it', 'are nearby', 'are walking', 'are walking past', 'are passing', 'are passing by', 'are approaching', 'need it']),
          ...pairs(['someone', 'somebody', 'anyone', 'anybody'], ['walks on the pavement', 'walks along the pavement']), ...pairs(['people'], ['walk on the pavement', 'walk along the pavement']), 'someone is on the pavement', 'somebody is on the pavement', 'people are on the pavement', 'someone steps onto the pavement', 'somebody steps onto the pavement', 'someone steps on the pavement', 'somebody steps on the pavement', ...pairs(['someone', 'somebody', 'a person', 'a pedestrian'], ['walks under it', 'is under it']), 'there is someone nearby', 'there is somebody nearby', 'it is needed', 'it’s needed', 'needed',
        ],
        evidence: 'When somebody steps onto the pavement, the lamp in front of them wakes up',
        why: 'Lampy są zwykle zgaszone i zapalają się tylko wtedy, gdy ktoś idzie chodnikiem.',
        review: SENTENCES,
      },
    ],
  },
  {
    part: 'reading',
    title: 'Starting again',
    instructionPl: 'Przeczytaj cztery teksty (A–D), których autorzy zmienili zawód. Do każdego pytania (4.1–4.5) dopasuj właściwą osobę. Uwaga: jedna osoba pasuje do dwóch pytań.',
    options: ['Hannah', 'Marek', 'Dolores', 'Theo'],
    texts: [
      { label: 'A', title: 'Hannah', body: 'For eleven years I told pilots when to land, and I was good at it. What I could never do was stop. I’d be at my niece’s birthday party, silently putting the children in a safe order. Then a man came to tune my mother’s piano. He worked for two hours without saying a word, and I remember thinking that I had never seen anyone so calm. I rang him the next day. My friends are convinced that I was exhausted, but I wasn’t; I still miss the night shifts and the jokes over the radio. The funny thing is that both jobs come down to listening for things that are about to collide. When I get it wrong now, though, somebody plays a slightly sad waltz, and nobody ends up on the news.' },
      { label: 'B', title: 'Marek', body: 'My father was a dentist, and so was his father. Nobody ever asked me what I wanted to be, and it took me years to notice that nobody had asked. I was forty-four when I carved a puppet for my son with the instruments from my surgery. It had excellent teeth. A year later I was making puppets for a theatre, first at weekends, then on Fridays as well, and I handed over my patients only when I had enough orders for the next two years. I’m not a brave man, you see. My father hasn’t said much about it. But last month he came to a premiere without telling anyone, and afterwards I saw him bending over the crocodile, checking my work.' },
      { label: 'C', title: 'Dolores', body: 'I used to run a hotel with two hundred beds, and I had an assistant, a driver and strong opinions about curtains. At fifty-one I sat down in a classroom with people who were younger than my shoes and failed the signals exam twice. The instructor, who was twenty-six, wondered politely whether I might be happier selling tickets. I passed the third time, and I’ve been driving trains ever since. Those months taught me how it feels to be the slowest person in the room. I’m ashamed to say that I had never given it a thought when I was shouting at new waiters. I earn about half of what I used to. On the other hand, I see the sun rise over the river four times a week, and no guest has ever complained to me about it.' },
      { label: 'D', title: 'Theo', body: 'I’ve never been short of words. For nine seasons I commentated on basketball for a local radio station, and when it closed down overnight, I was left with a loan to pay off and a voice that nobody needed. I applied for everything with the word “communication” in it, and that’s how I ended up, by mistake, on a sign language course. I’d meant to slip out during the break. These days I interpret in hospitals, in courts and, twice a year, at rock concerts. The difficult part wasn’t training my hands but keeping myself out of it. A commentator is paid for his opinions; an interpreter has to swallow them. Old listeners sometimes ask when I’m coming back. I tell them I’ve never talked so much in my life.' },
    ],
    items: [
      { prompt: 'Which person regrets the way he or she once treated others?', answer: 'C', evidence: 'I’m ashamed to say that I had never given it a thought when I was shouting at new waiters.', why: 'Dopiero jako najsłabsza uczennica Dolores zrozumiała, co czuli kelnerzy, na których krzyczała.', review: PEOPLE },
      { prompt: 'Which person says that others are wrong about the reason for the change?', answer: 'A', evidence: 'My friends are convinced that I was exhausted, but I wasn’t', why: 'Znajomi sądzą, że Hannah była wyczerpana pracą, a ona temu zaprzecza. Słuchacze Thea pytają tylko, kiedy wróci.', review: PEOPLE },
      { prompt: 'Which person was forced by circumstances to look for something new?', answer: 'D', evidence: 'when it closed down overnight, I was left with a loan to pay off and a voice that nobody needed', why: 'Stacja radiowa nagle przestała działać i Theo stracił pracę. Pozostałe osoby odeszły z własnej woli.', review: PEOPLE },
      { prompt: 'Which person did not give up the old job until the new one was secure?', answer: 'B', evidence: 'I handed over my patients only when I had enough orders for the next two years', why: 'Marek przechodził do nowego zawodu stopniowo i zostawił gabinet, dopiero gdy miał zamówienia na dwa lata.', review: PEOPLE },
      { prompt: 'Which person believes that the old and the new job require the same skill?', answer: 'A', evidence: 'both jobs come down to listening for things that are about to collide', why: 'Zdaniem Hannah w obu zawodach chodzi o uważne słuchanie. Theo podkreśla różnicę: tłumacz musi zachować opinie dla siebie.', review: PEOPLE },
    ],
  },
  {
    part: 'reading',
    title: 'A library for the nose',
    instructionPl: 'Przeczytaj tekst, z którego usunięto pięć zdań. Wpisz w luki 5.1–5.5 litery, którymi oznaczono brakujące zdania (A–F), tak aby otrzymać spójny i logiczny tekst. Jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej luki.',
    options: [
      'It was the first time that she had been allowed inside.',
      'The machine, however, never has the last word.',
      '“They never let us sing,” she said suddenly.',
      'Instead, there are rows of small brown bottles, almost seven thousand of them.',
      'In fact, these are the ones that she is proudest of.',
      'It took her an hour to understand what was missing.',
    ],
    texts: [
      {
        body: `The shelves are made of steel, the light is dim, and nobody is allowed to wear perfume. At first sight the Archive of Smells, which occupies a former cheese warehouse on the edge of Ghent, looks like the least exciting library in Europe. You will not find a single book in it. [[5.1]] Each holds a few drops of liquid and has a handwritten label, such as “Grandmother’s wardrobe, 1961” or “School bus, wet Monday”.

Its founder, the chemist Lotte Maes, began collecting after a visit to the house where she had grown up. The new owners had kept the wallpaper, the stove and even the door handles, and yet she felt like a stranger there. [[5.2]] Somebody had replaced the old wooden floor, and with it had gone the mixture of wax, dust and apples that had always meant home to her. “We take photographs of everything,” she says, “and we let the most powerful memory of all escape through the window.”

Catching a smell is harder than it sounds. The team places a glass dome over an object, for example an old saddle or a school atlas, and pumps the air out through a filter. A computer then analyses what has been caught and prints a recipe, sometimes with two hundred ingredients. [[5.3]] Before a bottle is given its place on the shelf, someone who knew the original has to close their eyes, breathe in and say yes. One retired fisherman rejected the smell of his own harbour eleven times.

Not everything in the collection is pleasant. There is a wet dog, a hospital corridor and the inside of a football boot, and Maes refuses to apologise for any of them. [[5.4]] An archive that kept only roses and fresh bread would, in her opinion, be telling lies about the past. For the same reason she turned down a hotel chain which wanted to fill its lobbies with the smell of a village bakery.

The most frequent visitors are not scientists but nurses, who borrow small sets of bottles for patients with memory problems. One of these patients, a woman who had hardly spoken for weeks, was given the smell of a printing works where she had been employed as a girl. [[5.5]] Then she went on to describe the noise, the heat and the young man at the next machine, whom she had nearly married. Maes does not claim that a bottle can cure anybody. What it can do, she says, is open a door for a moment.

She is still trying to open her own. The mixture of wax, dust and apples has been tested thirty-four times. Every time she closes her eyes, smiles politely and shakes her head.`,
      },
    ],
    items: [
      { answer: 'D', evidence: 'Each holds a few drops of liquid', why: '„Instead” przeciwstawia butelki książkom, a „each” w następnym zdaniu to każda z tych butelek.', review: REMOVED },
      { answer: 'F', evidence: 'Somebody had replaced the old wooden floor', why: 'Brakowało zapachu starej podłogi, o czym mówi następne zdanie. Zdanie A odpada: Lotte wychowała się w tym domu.', review: REMOVED },
      { answer: 'B', evidence: 'someone who knew the original has to close their eyes, breathe in and say yes', why: 'Komputer podaje przepis, ale ostateczna decyzja należy do człowieka, który znał ten zapach.', review: REMOVED },
      { answer: 'E', evidence: 'There is a wet dog, a hospital corridor and the inside of a football boot', why: '„These” to nieprzyjemne zapachy z poprzedniego zdania. Maes się ich nie wstydzi, tylko jest z nich dumna.', review: REMOVED },
      { answer: 'C', evidence: 'Then she went on to describe the noise', why: '„Went on to describe” znaczy, że pacjentka już zaczęła mówić. Zdanie A odpada, bo kobieta pracowała w tej drukarni.', review: REMOVED },
    ],
  },
  {
    part: 'reading',
    title: 'Waiting',
    instructionPl: 'Przeczytaj dwa teksty na temat czekania. W zadaniach 6.1–6.4 z podanych odpowiedzi wybierz właściwą, zgodną z treścią tekstów. Zadania 6.1 i 6.2 odnoszą się do tekstu 1, zadanie 6.3 do tekstu 2, a zadanie 6.4 do obu tekstów. Następnie uzupełnij luki 6.5–6.8 w streszczeniu zgodnie z treścią tekstów, tak aby jak najbardziej precyzyjnie oddać ich sens. Luki należy uzupełnić w języku angielskim, używając maksymalnie pięciu wyrazów.',
    texts: [
      {
        label: 'Text 1',
        title: 'Number forty-three',
        body: `The corridor had eleven chairs and one clock, and by noon Jonah had learned to hate the clock. It did not tick. It clicked, once a minute, as though somebody behind the wall were switching off his future. He was number forty-three. A girl in a yellow dress had just gone in as number thirty-six.

He took the sheet of paper out of his pocket, although he had known the speech by heart since April, and put it back without unfolding it. Everyone else seemed to have found something to do with their faces. A boy in a velvet jacket was laughing at his phone a little too loudly. Two sisters were breathing in and out together with their eyes shut. Only the old woman in the corner looked comfortable. She was knitting something long and green, and from time to time she glanced up, not at the door, as the others did, but at them.

“Who are you with?” Jonah asked, mainly to hear whether his voice still worked.

“Nobody,” she said. “I clean the second floor. I finish at eleven.”

He waited for the rest of the explanation, but she was counting stitches.

“So why are you still here?”

“Because of this.” She pointed a needle at the row of chairs. “I’ve seen the plays, you know. They give us tickets. Very nice, all those lights. But in there you’re always somebody else. Out here not one of you is any good at pretending, and you don’t even notice, because you’re so busy wishing it were over.”

Jonah looked along the corridor. The boy in velvet had put his phone away and was rubbing one shoe against the other, like a child outside a headmaster’s office. One of the sisters was staring at her own hands as if they had been delivered to the wrong address. It struck him that he had been sitting among these people for four hours and could not have said what colour their hair was.

The door opened. “Thirty-seven!” The boy in velvet jumped up, dropped his phone, left it where it was and went in. Without thinking, Jonah picked it up, wiped it on his sleeve and laid it on the empty chair, where it would be the first thing the boy saw.

“There you are,” said the old woman to her knitting.

The clock clicked. Jonah realised, with some surprise, that he had missed the last few.`,
      },
      {
        label: 'Text 2',
        title: 'In defence of the gap',
        body: `At some point in the last fifteen years we stopped waiting. We still stand in queues, of course, but the moment nothing is happening, a hand slides into a pocket and the gap is filled.

I am not a patient person. I once walked for fifty minutes in the rain because I refused to wait twelve for a bus. So when this magazine asked me to spend a week waiting without a phone, a book or headphones, my colleagues gave me two days.

On Monday I thought I would go mad. At the post office I read the same notice about parcels nine times. On Wednesday something shifted. With nothing to look at, I began to hear things: a couple quarrelling in whispers about a lamp, a child explaining the moon to a smaller child with impressive confidence. And on Friday, in the longest queue of the week, I suddenly knew how to end a chapter that I had been stuck on since the spring. It simply walked in, as if it had been standing outside all that time, waiting for me to be quiet.

There is an obvious objection. Those who have money can jump the queue; those who haven’t may spend half a day in a corridor to get one signature. It would be shameless to tell them that boredom is good for the imagination, and I am not going to. The wait itself should be as short and as fair as possible. All I am defending is what we do with the minutes that are left.

Those minutes frighten us more than we realise. My dentist used to get a complaint a day about the time her patients spent in the waiting room. Then she put a huge jigsaw puzzle on the table. People still wait for exactly as long as they did before, but nobody has complained since. It was never the length that bothered them. It was being left alone with it.

I have gone back to my phone, naturally. But wherever there is a queue, the first five minutes now belong to nobody. You would be amazed at what turns up.`,
      },
    ],
    items: [
      { prompt: 'The old woman stays in the corridor after work because she', options: ['wants to support somebody who is taking part.', 'hopes that she will be given a free ticket.', 'finds the people there more genuine than the actors on stage.', 'is waiting for a chance to perform herself.'], answer: 'C', evidence: 'Out here not one of you is any good at pretending', why: 'Na scenie każdy kogoś gra, a na korytarzu nikt nie umie udawać i to ją ciekawi. Bilety już dostaje, a przyszła sama.', review: CHOICE },
      { prompt: 'At the end of the extract, Jonah', options: ['has stopped thinking only about himself.', 'has decided not to go in after all.', 'has become friends with the other boy.', 'is even more impatient than before.'], answer: 'A', evidence: 'he had been sitting among these people for four hours and could not have said what colour their hair was', why: 'Jonah zaczął dostrzegać innych, zatroszczył się o cudzy telefon i przestał słyszeć zegar, którego nienawidził.', review: CHOICE },
      { prompt: 'In the fourth paragraph, the author', options: ['complains about how long it takes to get a signature.', 'encourages poorer people to use waiting time creatively.', 'suggests that paying to avoid a queue should be banned.', 'admits that the praise of waiting has its limits.'], answer: 'D', evidence: 'There is an obvious objection.', why: 'Autor sam podaje zarzut wobec swojej tezy i zawęża ją: broni tylko tego, co robimy z czasem, którego nie da się skrócić.', review: CHOICE },
      { prompt: 'Which idea can be found in both texts?', options: ['Waiting may bring the answer to a creative problem.', 'Waiting can make us more aware of those around us.', 'People who are waiting try to hide their emotions.', 'Some people can avoid waiting more easily than others.'], answer: 'B', evidence: 'With nothing to look at, I began to hear things', why: 'Jonah zaczyna widzieć ludzi na korytarzu, a autor artykułu słyszy rozmowy w kolejce. Odpowiedzi A i D dotyczą tylko tekstu 2, a C tylko tekstu 1.', review: CHOICE },
      {
        prompt: 'In the first text, Jonah is waiting in a corridor with several other people. They try to look relaxed, but it is clear that they really feel ___ .',
        open: { maxWords: 5, lang: 'en' },
        answer: ['nervous', 'very nervous', 'really nervous', 'anxious', 'very anxious', 'stressed', 'very stressed', 'really stressed', 'stressed out', 'under stress', 'tense', 'very tense', 'worried', 'very worried', 'scared', 'very scared', 'frightened', 'afraid', 'terrified', 'uneasy'],
        evidence: 'was rubbing one shoe against the other, like a child outside a headmaster’s office',
        why: 'Zbyt głośny śmiech, pocieranie butem o but i wpatrywanie się w dłonie zdradzają zdenerwowanie. Tekst nie nazywa go wprost.',
        review: GAPS,
      },
      {
        prompt: 'Jonah only starts to notice them after he has talked to a woman who works in the building as ___ .',
        open: { maxWords: 5, lang: 'en' },
        answer: ['a cleaner', 'cleaner', 'the cleaner', 'a cleaning lady', 'the cleaning lady', 'cleaning lady', 'a cleaning woman', 'a cleaning person', 'a janitor', 'the janitor', 'a second floor cleaner', 'a second-floor cleaner'],
        evidence: 'I clean the second floor.',
        why: 'Kobieta mówi, że sprząta drugie piętro. W luce potrzebna jest nazwa zawodu.',
        review: GAPS,
      },
      {
        prompt: 'The author of the second text, who spent a week waiting with nothing to do, unexpectedly found the right ___ for a chapter.',
        open: { maxWords: 5, lang: 'en' },
        answer: ['ending', 'end', 'conclusion', 'final part', 'last part', 'final scene', 'last scene', 'last sentence', 'final sentence', 'last sentences', 'last lines', 'final lines', 'last paragraph', 'final paragraph', 'finish'],
        evidence: 'I suddenly knew how to end a chapter that I had been stuck on since the spring',
        why: 'Autor nagle wiedział, jak zakończyć rozdział. W tekście jest czasownik (end), w luce potrzebny rzeczownik.',
        review: GAPS,
      },
      {
        prompt: 'The author also describes some patients who stopped complaining although their wait had not become ___ .',
        open: { maxWords: 5, lang: 'en' },
        answer: ['shorter', 'any shorter', 'any shorter than before', 'shorter than before', 'less long', 'any less long', 'shorter at all', 'any shorter at all'],
        evidence: 'People still wait for exactly as long as they did before',
        why: 'Pacjenci czekają tak samo długo jak dawniej, tylko mają zajęcie. „As long as before” trzeba wyrazić inaczej: „not shorter”.',
        review: GAPS,
      },
    ],
  },
  {
    part: 'language',
    title: 'Thirty new employees',
    instructionPl: 'Przeczytaj tekst. Z podanych odpowiedzi wybierz właściwą, tak aby otrzymać logiczny i gramatycznie poprawny tekst (7.1–7.6).',
    texts: [
      {
        body: `When bushes started to block a small railway line in Wales, nobody expected the solution to have horns. The slopes along the track were too steep for machines, and the company was not in a [[7.1]] to employ professional climbers all year round. Then a ticket inspector whose parents kept goats [[7.2]] up with a simple idea. A month later thirty animals were on the job, and people began to catch earlier trains just to watch them.

The goats work from dawn till dusk, whatever the weather, and take no [[7.3]] of the trains. [[7.4]] their excellent reputation, there have been a few surprises. One of them walked into a station café and ate the menu, and another had to be rescued from the roof of a waiting room. “I’d rather they [[7.5]] my timetables,” says the inspector, “but nobody else would do this job for grass.” Next spring the herd will move to a line in the north, [[7.6]] the passengers there promise not to share their sandwiches.`,
      },
    ],
    items: [
      { options: ['position', 'situation', 'condition', 'chance'], answer: 'A', why: 'Be in a position to do something znaczy „móc sobie na coś pozwolić, mieć możliwość”. Situation i condition też opisują położenie, ale nie tworzą tego zwrotu.' },
      { options: ['put', 'kept', 'came', 'caught'], answer: 'C', why: 'Come up with an idea to „wpaść na pomysł”. Put up with znaczy „znosić coś”, a keep up with i catch up with „nadążać” i „doganiać”.' },
      { options: ['attention', 'notice', 'interest', 'remark'], answer: 'B', why: 'Take no notice of something to „nie zwracać na coś uwagi”. Attention łączy się z pay i to, a interest z in: take no interest in.' },
      { options: ['Despite', 'Although', 'However', 'Even'], answer: 'A', why: 'Po luce stoi rzeczownik (their excellent reputation), więc pasuje tylko despite. Po although potrzebne byłoby zdanie z orzeczeniem.' },
      { options: ['don’t eat', 'won’t eat', 'haven’t eaten', 'didn’t eat'], answer: 'D', why: 'Po would rather z inną osobą używamy czasu Past Simple, choć mowa o teraźniejszości: I’d rather they didn’t…' },
      { options: ['as though', 'in case', 'provided', 'whereas'], answer: 'C', why: 'Provided znaczy „pod warunkiem że”: kozy przyjadą, jeśli pasażerowie nie będą ich dokarmiać. In case to „na wypadek gdyby”.' },
    ],
  },
  {
    part: 'language',
    title: 'Słowotwórstwo',
    instructionPl: 'Uzupełnij zdania 8.1–8.4. Utwórz właściwe wyrazy od słów podanych w nawiasach i wpisz je w luki. W każdą lukę możesz wpisać tylko jeden wyraz. Wymagana jest pełna poprawność gramatyczna i ortograficzna.',
    items: [
      { prompt: 'Nobody knows the exact ___ (DEEP) of the lake, as it has never been measured.', open: { maxWords: 1, lang: 'en' }, answer: ['depth'], why: 'Po przymiotniku exact stoi rzeczownik. Od deep tworzymy depth.' },
      { prompt: 'Last year engineers ___ (STRONG) the old bridge, so now even heavy lorries can use it.', open: { maxWords: 1, lang: 'en' }, answer: ['strengthened'], why: 'Brakuje orzeczenia, a last year wymaga czasu Past Simple. Od strong powstaje rzeczownik strength, a od niego czasownik strengthen.' },
      { prompt: 'It was extremely ___ (RESPONSIBILITY) of him to leave the children alone by the river.', open: { maxWords: 1, lang: 'en' }, answer: ['irresponsible'], why: 'Zachowanie jest naganne, więc potrzebny jest przymiotnik z przedrostkiem przeczącym ir-.' },
      { prompt: 'We ran all the way to the station. ___ (FORTUNE), the last train had already left, so we had to spend the night there.', open: { maxWords: 1, lang: 'en' }, answer: ['Unfortunately'], why: 'Cały opis dotyczy pecha, dlatego przysłówek musi mieć przeczący przedrostek un-.' },
    ],
  },
  {
    part: 'language',
    title: 'Przekształcenia',
    instructionPl: 'Uzupełnij zdania 9.1–9.4, wykorzystując podane wyrazy w niezmienionej formie, tak aby zachować znaczenie zdania wyjściowego. W każdą lukę możesz wpisać maksymalnie pięć wyrazów, wliczając wyraz już podany. Wymagana jest pełna poprawność gramatyczna i ortograficzna.',
    items: [
      { source: 'People believe that the painter spent his last years in Gdańsk.', keyword: 'BELIEVED', prompt: 'The painter ___ his last years in Gdańsk.', open: { maxWords: 5, lang: 'en' }, answer: ['is believed to have spent'], why: 'Malarz spędził tam ostatnie lata dawniej, niż ludzie tak sądzą, dlatego po is believed stoi to have + trzecia forma.', review: PASSIVE },
      { source: 'I regret not telling Emma the truth.', keyword: 'WISH', prompt: 'I ___ Emma the truth.', open: { maxWords: 5, lang: 'en' }, answer: ['wish I had told', 'wish I’d told', 'wish that I had told', 'wish that I’d told'], why: 'Żal z powodu przeszłości wyraża wish + Past Perfect.', review: WISH },
      { source: 'As soon as we sat down, the lights went out.', keyword: 'SOONER', prompt: 'No ___ down than the lights went out.', open: { maxWords: 5, lang: 'en' }, answer: ['sooner had we sat', 'sooner did we sit'], why: 'Po No sooner na początku zdania jest inwersja: najpierw had, potem podmiot.', review: INVERSION },
      { source: 'You bought so much food, but it wasn’t necessary.', keyword: 'NEEDN’T', prompt: 'You ___ so much food.', open: { maxWords: 5, lang: 'en' }, answer: ['needn’t have bought', 'needn’t have purchased', 'needn’t have got', 'needn’t have gotten'], why: 'Needn’t have + trzecia forma mówi o czymś, co zrobiono niepotrzebnie.', review: MODALS },
    ],
  },
]);

const line = (voice: string, speaker: string, text: string) => ({ voice, speaker, text });

export const r1: ExamPaper = {
  id: 'r1',
  level: 'R',
  number: 1,
  // Open to every account while the users are testers (owner, 2026-12-31); full access only again before payments start.
  free: true,
  released: true,
  tasks,
  keys,
  pauses: { again: 20, next: 30 },
  recordings: [
    {
      task: 1,
      readingSeconds: 60,
      texts: [
        {
          label: 'Tekst 1',
          lines: [
            line('gb-m-1', 'Presenter', 'Most people who design artificial hands want them to do everything. Ingrid Vale builds hands that can do just one thing. Ingrid, why?'),
            line('gb-f-2', 'Ingrid', 'Because a hand that does everything does nothing really well. My first client was a cellist who’d lost two fingers and part of her palm in an accident. She already owned a wonderful electronic hand. She could tie her shoelaces with it, pour tea, even pick up an egg. But it reacted a fraction of a second too late, and in music that’s an eternity. So she’d put it in a drawer and stopped playing.'),
            line('gb-m-1', 'Presenter', 'And what did you give her?'),
            line('gb-f-2', 'Ingrid', 'Something embarrassingly simple. A piece of leather and carbon that holds the bow. No motors, no battery. My colleagues at the lab thought I was joking.'),
            line('gb-m-1', 'Presenter', 'Did it work straight away?'),
            line('gb-f-2', 'Ingrid', 'Not at all. I’d been terribly proud of how light it was, and that turned out to be the problem. She said it felt as if she were holding nothing. Musicians listen with their skin, you see. They need to feel the string tremble. So we added weight and took out all the soft padding I’d spent months perfecting. It hurt, but I’ve never started with drawings since. Now I spend the first week just sitting in on rehearsals with my mouth shut.'),
            line('gb-m-1', 'Presenter', 'Some newspapers have called your work a miracle.'),
            line('gb-f-2', 'Ingrid', 'I wish they wouldn’t. Journalists love the moment when somebody plays the first note and the whole room is in tears. What they leave out is the next two years of dull scales. The hand doesn’t play. She does. And whenever people clap for my gadget and not for her, I feel I’ve failed somehow.'),
            line('gb-m-1', 'Presenter', 'So what are you working on now?'),
            line('gb-f-2', 'Ingrid', 'I’ve got a drummer who wants a stick that bounces faster than any human wrist would allow. He isn’t trying to get back what he had. He’s after a sound nobody has ever made before, and I must admit I’ve no idea whether it’s possible.'),
          ],
        },
        {
          label: 'Tekst 2',
          lines: [
            line('gb-f-3', 'Reporter', 'The Museum of Everyday Life in Harford has just ended the strangest month in its history. On the first of March, the staff took down every label in the building, over four hundred little cards with names, dates and explanations, and visitors found themselves alone with the objects.'),
            line('gb-f-3', 'Reporter', 'The idea didn’t come from an artist, as many people assumed, nor was it an attempt to save money. The curator, Joan Pell, had been watching visitors in the galleries, and she’d noticed that most of them gave the card about ten seconds and the object itself about two. It was, she says, like watching people read a menu and leave without eating. She wanted to find out what their eyes would do with nothing to lean on.'),
            line('gb-f-3', 'Reporter', 'The first days weren’t encouraging. Several people asked for their money back, and one gentleman followed a guard around for an hour, demanding to know whether a certain iron tool was meant for sheep or for hair. But then something happened that nobody had planned. Strangers started talking to one another. They stood in front of a wooden box with holes in it and argued. And a retired baker recognised a machine that the museum itself had labelled wrongly for thirty years.'),
            line('gb-f-3', 'Reporter', 'So have the labels gone for good? No. They came back on Monday, and I suspect that even Mrs Pell was relieved, since she’d answered more questions in four weeks than in the previous ten years. But they aren’t where they used to be. You’ll find them in small drawers under the objects, so you have to look first and read second. I went along yesterday with my ten-year-old daughter, who normally races through museums in search of the café. We stayed for three hours. She hasn’t opened all the drawers yet. She says she’s saving some for next week.'),
          ],
        },
        {
          label: 'Tekst 3',
          lines: [
            line('gb-f-1', 'Priya', 'Ben, why is Gerald in the cupboard again?'),
            line('us-m-1', 'Ben', 'Because Gerald woke me up at six this morning by banging his head against my door. For twenty minutes, Priya. And please stop calling it Gerald. It’s a vacuum cleaner.'),
            line('gb-f-1', 'Priya', 'You’re the one who said you hated crumbs on the floor.'),
            line('us-m-1', 'Ben', 'I do. But now we clean the flat for the robot. Before it can even start, I have to lift the chairs, roll up the rug and rescue every cable we own. By then I could have swept the whole place twice.'),
            line('gb-f-1', 'Priya', 'Well, exactly. Before he came, when did you last see the floor of your own room? You tidy up because you don’t want him to choke on your socks. He’s the best thing that’s ever happened to you.'),
            line('us-m-1', 'Ben', 'So I’m the one who’s being trained?'),
            line('gb-f-1', 'Priya', 'I wouldn’t have put it so rudely, but yes.'),
            line('us-m-1', 'Ben', 'Fine. But have you looked at the app? It’s drawn a map of our flat. It knows where my bed is. Who’s looking at that?'),
            line('gb-f-1', 'Priya', 'Somebody terribly bored, I should think. Look, if the map bothers you, I’ll switch it off. It’s one click.'),
            line('us-m-1', 'Ben', 'It isn’t really the map. Or the noise. It’s just that this used to be our Sunday thing. We’d put some awful music on, you’d do the kitchen, I’d do the hall, and we’d actually talk. Last Sunday you went out, and I sat on the sofa with my feet up so that a machine could get past.'),
            line('gb-f-1', 'Priya', 'Oh. You could have just said that, you know.'),
            line('us-m-1', 'Ben', 'I’ve just said it.'),
            line('gb-f-1', 'Priya', 'All right, here’s the deal. Gerald works on weekdays, after nine, while we’re both out. On Sundays he stays in his cupboard, and you choose the music.'),
            line('us-m-1', 'Ben', 'And who rolls up the rug?'),
            line('gb-f-1', 'Priya', 'You do. Don’t push your luck.'),
          ],
        },
      ],
    },
    {
      task: 2,
      readingSeconds: 45,
      texts: [
        {
          label: 'Wypowiedzi 1–5',
          gapSeconds: 4,
          lines: [
            line('gb-m-2', 'Speaker 1', 'For years I’d entertained my friends with the story of the enormous tree I fell out of in my grandparents’ village. As tall as a church, I used to say. When I finally drove there last autumn with my daughter, I walked straight past it. It was a plum tree, and not a big one either. The neighbour, who’d seen it all, told me I hadn’t even fallen. I’d climbed down, very slowly, crying. It was my cousin who fell and broke his wrist. I must have heard his story so often that I’d moved into it. I haven’t dared to tell him yet. My daughter, on the other hand, has told everyone.'),
            line('gb-f-1', 'Speaker 2', 'I spent two years in Lisbon as a student, and for the next ten I kept telling everybody that I’d go back. Last spring I finally rented a flat for a month, in the very same street. The café was there, the yellow trams, even the same grumpy waiter. And I was bored to tears. Nothing had changed, which was exactly what I’d hoped for, so it took me a while to work out what was wrong. The people I used to sit there with live in Oslo, Toronto and Leeds now. I’d been homesick for a table with five chairs round it. I left after a week and spent the rest of my money on three plane tickets.'),
            line('us-m-1', 'Speaker 3', 'My mother was selling her old house by the lake, and somebody had to go up there and sign the papers. It was supposed to take an afternoon. I had a ticket for the six o’clock bus in my pocket. But the office was closed for lunch, so I went for a walk, and the man who owns the boatyard recognised my father’s nose on my face. He showed me a boat that my dad had started and never finished, and I thought, well, I’ll just clean one side of it. That was in May. The house was sold long ago. It’s November now, and I’m talking to you from the room above the boatyard.'),
            line('gb-f-3', 'Speaker 4', 'I’d worked at the paper mill for nineteen years, and I can’t say we parted as friends. The new owners brought in computers and told us older ones that we were no longer required. Two years later my phone rang. The big machine had stopped, and none of their engineers could understand why. I could, of course. You have to kick it in a certain place and then listen. My husband told me to say no, but I went in, gave it one kick, and charged them what I used to earn in a month. They did say sorry, by the way, and offered me my job back. I told them I’d think about it. I’m still thinking.'),
            line('gb-m-1', 'Speaker 5', 'When I was fifteen, I used to help in a bookshop on Saturdays, and one Saturday twenty pounds disappeared from the till. It was me. The owner blamed a boy called Sean, who was never asked back. I told myself it didn’t matter, and for thirty years I almost believed it. Then last month I took a day off and caught the train. I’d practised a whole speech, but I only got as far as the word “till”. “Oh, I know,” she said. “Sean told me ages ago. He’s my son-in-law.” Then she made me a cup of tea. I’m having lunch with both of them on Sunday, and I’m far more nervous about that.'),
          ],
        },
      ],
    },
    {
      task: 3,
      readingSeconds: 45,
      texts: [
        {
          label: 'Wykład',
          lines: [
            line('us-f-1', 'Lecturer', 'Good evening, and thank you for coming out on such a dark night. It suits my subject. When engineers plan a city, they usually treat darkness as an empty space that’s waiting to be filled with lamps. Tonight I’d like to persuade you that it’s a material, just like stone or water, and that some places have already learned to build with it.'),
            line('us-f-1', 'Lecturer', 'Let me start with a small harbour town in Norway. A few years ago it could no longer afford to keep all its street lamps, and four hundred and fifty of them had to go. The council didn’t simply switch off every second one. It invited the residents to walk around at night with an engineer and point at the lamps they could live without. The council was prepared for a long quarrel. What it got was a list of more than six hundred.'),
            line('us-f-1', 'Lecturer', 'Why were people so generous? One reason is something we’ve all experienced. After about twenty minutes without artificial light, our eyes become far more sensitive, and even moonlight is enough to recognise a face. A single bright lamp ruins that in a second. That’s why a park with three powerful lamps can be more frightening than a park with none at all. You see the circle of light perfectly, and beyond it, a black wall.'),
            line('us-f-1', 'Lecturer', 'Darkness can also be a treasure. In the hills of northern Spain there’s a village that had been losing its young people for decades. It has no beach, no castle and no famous church. What it does have is a perfectly black sky. So now the villagers turn everything off at eleven, and guests pay to lie on the roof of the school, wrapped in blankets, and look at the stars. Three families who’d come for one night have never really gone home again, and the school, which was going to shut its doors last summer, has six new pupils.'),
            line('us-f-1', 'Lecturer', 'Of course, not everybody is enthusiastic. Doctors remind us that older people fall more easily when they can’t see the pavement, and they’re right. But I’ve seen a clever answer to that in a city in the south of France. All night long its lamps are asleep. When somebody steps onto the pavement, the lamp in front of them wakes up, and a moment later it goes back to sleep. The walker is never in the dark, but the street is, and so are the bedrooms above it.'),
            line('us-f-1', 'Lecturer', 'So on your way home tonight, try a little experiment. Stop somewhere safe, away from the lamps, wait for a few minutes and look up. You may find that the light has been hiding more than it’s been showing you. Thank you.'),
          ],
        },
      ],
    },
  ],
  writing: {
    level: 'R',
    promptPl: 'Wypowiedz się na jeden z poniższych tematów. Wypowiedź powinna zawierać od 200 do 250 wyrazów i spełniać wszystkie wymogi typowe dla formy wskazanej w poleceniu.',
    topics: [
      { type: 'Rozprawka', title: 'Coraz więcej miast zamyka swoje centra dla samochodów. Napisz rozprawkę, w której wyrazisz opinię o tej zmianie, odnosząc się do codziennego życia mieszkańców oraz do sytuacji miejscowych sklepów i firm.' },
      { type: 'Artykuł', title: 'Anglojęzyczne czasopismo zachęca młodych czytelników do nadsyłania artykułów o umiejętnościach, których nauczyli się od starszych osób. Napisz artykuł, w którym opiszesz, jak zdobyłeś/zdobyłaś taką umiejętność, oraz wyjaśnisz, dlaczego młodzi ludzie powinni uczyć się od starszych pokoleń.' },
    ],
  },
  models: [
    `In recent years, a number of European cities have closed their centres to cars. In my opinion, this is a good idea, because it makes the daily life of residents more pleasant and, in the long run, it helps local shops and businesses as well.

To begin with, residents benefit from the very first day. Not only does the air become cleaner, but the streets also get much quieter, so people can sleep with their windows open. Moreover, parents no longer have to worry every time a child runs ahead on the pavement. It is true that bringing home heavy shopping or taking an elderly relative to the doctor may be harder. However, this problem can be solved if taxis and residents’ cars are let in at certain hours.

Secondly, the change is good for shops and companies, even though their owners often protest against it. A driver who is looking for a parking space does not notice shop windows, whereas a person on foot stops, looks around and comes in. What is more, cafés can put tables where cars used to stand. Admittedly, deliveries have to be organised differently, but if they arrive early in the morning, nobody suffers.

To sum up, I firmly believe that closing city centres to cars is worth the initial trouble. Provided that sensible exceptions are made, both the people who live there and those who run businesses there will gain far more than they lose.`,
    `A Needle, a Jacket and My Grandmother

Have you ever tried to repair something and made it ten times worse? That is exactly how my adventure with sewing began.

Last winter I tore my favourite jacket. I was about to throw it away when my grandmother took it out of my hands. “Sit down,” she said. “You’re going to mend it yourself.” The first evening was a disaster. I pricked my finger six times and sewed the jacket to my own sleeve! Yet Grandma neither laughed nor took over. She just handed me the scissors and told me to start again. By spring I had learned to replace a zip, and now half my class bring me their torn rucksacks.

So why should we learn from older people when there is a video for everything? First of all, no video will ever notice that you are holding the needle the wrong way. What is more, together with the skill you get the stories. If it hadn’t been for those evenings, I would never have found out that my grandmother once made a wedding dress out of a parachute. Finally, unless somebody asks, all this knowledge will simply disappear.

Next time you visit your grandparents, leave your phone in your pocket and ask one simple question: “How do you do that?” You may or may not come home with a new skill, but you will certainly come home with a good story.`,
  ],
  topics: ['praca', 'kultura', 'nauka-technika', 'miejsce-zamieszkania', 'zycie-prywatne', 'czlowiek', 'podroze', 'zdrowie', 'panstwo-spoleczenstwo', 'przyroda'],
};
