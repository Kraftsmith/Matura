import type { ReviewLink } from '../../../../src/exam/types.js';
import { assemble } from '../build.js';
import type { ExamPaper } from '../paper.js';

// Arkusz 1, basic level. Every text is written for this paper and appears nowhere in the modules (src/exam/content.test.ts).

const link = (moduleId: string, page: string, titlePl: string): ReviewLink => ({ moduleId, target: `${moduleId}/${page}`, titlePl });

const SPEAKERS = link('czlowiek', 'sluchanie/czl-sl-1', 'Człowiek: słuchanie, pięć wypowiedzi');
const CONVERSATIONS = link('czlowiek', 'sluchanie/czl-sl-2', 'Człowiek: słuchanie, wybór odpowiedzi');
const NOTES = link('czlowiek', 'sluchanie/czl-sl-3', 'Człowiek: słuchanie, uzupełnianie notatki');
const HEADINGS = link('czlowiek', 'czytanie/czl-czyt-1', 'Człowiek: czytanie, dobieranie nagłówków');
const SHORT_TEXTS = link('czlowiek', 'czytanie/czl-czyt-4', 'Człowiek: czytanie, krótkie teksty');
const GAPS = link('edukacja', 'czytanie/edu-czyt-1', 'Edukacja: czytanie z uzupełnianiem luk');
const STORY = link('czlowiek', 'czytanie/czl-czyt-2', 'Człowiek: czytanie, wybór odpowiedzi');
const REMOVED = link('podroze', 'czytanie/pod-czyt-1', 'Podróżowanie: wstawianie zdań w tekst');
const DIALOGUES = link('czlowiek', 'srodki/czl-sj-3', 'Człowiek: minidialogi');
const USED_TO = link('czlowiek', 'gramatyka/gram-2', 'Człowiek: used to');
const PERFECT = link('miejsce-zamieszkania', 'gramatyka/dom-g2', 'Miejsce zamieszkania: Present Perfect');
const HAVE_TO = link('edukacja', 'gramatyka/edu-g2', 'Edukacja: must, have to, don’t have to');

const { tasks, keys } = assemble([
  {
    part: 'listening',
    title: 'When the lights went out',
    instructionPl: 'Usłyszysz dwukrotnie pięć wypowiedzi na temat przerwy w dostawie prądu. Do każdej wypowiedzi (1.1–1.5) dopasuj właściwe zdanie (A–F). Jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.',
    options: [
      'This person managed to finish an important task.',
      'This person could not leave a certain place for some time.',
      'This person got to know someone better.',
      'This person’s family lost money.',
      'This person ignored other people’s advice.',
      'This person would like to have such an evening again.',
    ],
    items: [
      { prompt: 'Speaker 1', answer: 'C', evidence: 'Now I take her dog out every Thursday.', why: 'Mówczyni przez sześć lat mówiła sąsiadce tylko „dzień dobry”, a po tym wieczorze ją poznała. Zdanie F nie pasuje: samego wieczoru nie wspomina dobrze.', review: SPEAKERS },
      { prompt: 'Speaker 2', answer: 'B', evidence: 'the lift stopped between the fifth and the sixth floor', why: 'Mówiący utknął w windzie i wyszedł z niej dopiero po półtorej godziny.', review: SPEAKERS },
      { prompt: 'Speaker 3', answer: 'D', evidence: 'It cost my parents more than we usually earn in a week.', why: 'Lody się rozpuściły, a rodzice mówczyni stracili więcej, niż zarabiają przez tydzień.', review: SPEAKERS },
      { prompt: 'Speaker 4', answer: 'A', evidence: 'I took a pen and wrote eight pages by hand', why: 'Mimo braku prądu mówiący skończył projekt z historii i oddał go na czas.', review: SPEAKERS },
      { prompt: 'Speaker 5', answer: 'E', evidence: 'my neighbour even told me to buy a torch and some water', why: 'Mówczyni była uprzedzona i dostała radę, ale nic z nią nie zrobiła.', review: SPEAKERS },
    ],
  },
  {
    part: 'listening',
    title: 'Three recordings',
    instructionPl: 'Usłyszysz dwukrotnie trzy teksty. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania. Zadania 2.1 i 2.2 odnoszą się do tekstu 1, zadania 2.3 i 2.4 do tekstu 2, a zadania 2.5 i 2.6 do tekstu 3.',
    items: [
      { prompt: 'The man thinks that his dog is ill because it', options: ['has eaten some paper.', 'has swallowed a piece of the man’s clothing.', 'was hurt during a football match.'], answer: 'B', evidence: 'One of my football socks is missing.', why: 'Zginęła skarpeta, więc właściciel sądzi, że pies ją połknął. Papier pies zjadł kiedy indziej.', review: CONVERSATIONS },
      { prompt: 'The vet decides to', options: ['give the dog some medicine.', 'operate on the dog.', 'keep the dog for the night.'], answer: 'C', evidence: 'I’d like to keep him here until tomorrow', why: 'Lekarka chce obserwować psa do jutra. Leków ani operacji nie potrzeba.', review: CONVERSATIONS },
      { prompt: 'What is the speaker’s main aim?', options: ['to warn listeners against visiting an island', 'to recommend an unusual place to stay', 'to explain how a lighthouse works'], answer: 'B', evidence: 'I’ve already booked a room for next spring', why: 'Mówczyni wymienia też wady, ale zachęca do pobytu w latarni i sama tam wraca.', review: CONVERSATIONS },
      { prompt: 'The speaker got home later than she had planned because', options: ['the weather was bad.', 'she wanted to stay longer.', 'she had missed the ferry.'], answer: 'A', evidence: 'the ferry doesn’t run in bad weather', why: 'Prom nie pływa przy złej pogodzie, więc zamiast w poniedziałek wróciła w środę.', review: CONVERSATIONS },
      { prompt: 'Leah started describing matches', options: ['to help someone in her family.', 'after she had read a job advert.', 'because she wanted to become a journalist.'], answer: 'A', evidence: 'With my granddad.', why: 'Zaczęła od dziadka, który tracił wzrok, a nadal chciał chodzić na mecze.', review: CONVERSATIONS },
      { prompt: 'What is the most difficult thing for Leah?', options: ['speaking very fast', 'remembering the players’ names', 'controlling her emotions'], answer: 'C', evidence: 'the most difficult thing is staying calm when my team scores', why: 'Szybkie mówienie można wyćwiczyć. Najtrudniej jest jej zachować spokój po golu.', review: CONVERSATIONS },
    ],
  },
  {
    part: 'listening',
    title: 'Night at the Planetarium',
    instructionPl: 'Usłyszysz dwukrotnie ogłoszenie dotyczące szkolnej wycieczki. Na podstawie informacji zawartych w nagraniu uzupełnij luki 3.1–3.4 w poniższej notatce. Luki należy uzupełnić w języku angielskim, używając maksymalnie pięciu wyrazów.',
    items: [
      { prompt: 'The place where the coach will be waiting is ___ .', open: { maxWords: 5, lang: 'en' }, answer: ['behind the sports hall', 'behind the school sports hall', 'behind the sport hall', 'behind the gym', 'behind the school gym', 'behind sports hall', 'behind a sports hall'], evidence: 'the coach will be waiting for us behind the sports hall', why: 'Główne wejście jest w remoncie, dlatego autokar stanie za halą sportową.', review: NOTES },
      { prompt: 'The food is paid for by ___ .', open: { maxWords: 5, lang: 'en' }, answer: ['the parents’ association', 'parents’ association', 'the parents association', 'parents association', 'the parent association', 'parent association', 'the parents’ organisation', 'parents’ organisation', 'the parents’ organization', 'parents’ organization', 'the parents organisation', 'parents organisation', 'the parents organization', 'parents organization'], evidence: 'paid for by the parents’ association', why: 'Zupę i kanapki opłaca rada rodziców.', review: NOTES },
      { prompt: 'Every student should take ___ .', open: { maxWords: 5, lang: 'en' }, answer: ['a warm blanket', 'a blanket', 'warm blanket', 'blanket', 'warm blankets', 'their blanket', 'their warm blanket', 'their own blanket', 'their own warm blanket', 'a blanket to keep warm', 'a blanket to stay warm', 'something warm like a blanket'], evidence: 'What you do need is a warm blanket.', why: 'Na dachu bywa zimno. Jedzenia ani teleskopu nie trzeba zabierać.', review: NOTES },
      { prompt: 'If the sky is cloudy, they will ___ instead.', open: { maxWords: 5, lang: 'en' }, answer: ['watch a film about Mars', 'watch a film', 'see a film about Mars', 'see a film', 'watch a movie about Mars', 'watch a movie', 'see a movie about Mars', 'see a movie', 'watch a Mars film', 'watch a film on Mars', 'see a film on Mars', 'watch a movie on Mars', 'see a movie on Mars', 'see a Mars film', 'watch a film inside', 'stay inside', 'stay indoors', 'stay in', 'stay inside the planetarium'], evidence: 'We’ll stay inside and watch a film about Mars instead.', why: 'Wycieczka się odbędzie, ale zamiast obserwować niebo uczniowie obejrzą film.', review: NOTES },
    ],
  },
  {
    part: 'reading',
    title: 'The bees next door',
    instructionPl: 'Przeczytaj tekst. Dobierz właściwy nagłówek (A–F) do każdego akapitu (4.1–4.4). Dwa nagłówki zostały podane dodatkowo i nie pasują do żadnego akapitu.',
    options: ['A mistake nobody will repeat', 'Why the city suits them', 'Too many of them?', 'A gift for the neighbours', 'An unusual view from the office', 'How to build a hive'],
    texts: [
      {
        body: `[[4.1]]
When Marta Nowicka opens the window of her office on the sixth floor, she doesn’t look at the traffic below. She looks at the roof opposite, where thousands of bees fly in and out of six yellow boxes. Marta is a lawyer, and her clients often stop in the middle of a sentence to ask what is going on there. “I used to have a picture of a forest on the wall,” she laughs. “I’ve taken it down, because nobody was looking at it any more.”

[[4.2]]
You might think that a busy town is a terrible place for insects. In fact, it offers them something that the countryside often can’t. Gardens, balconies and parks are full of flowers from early spring to late autumn, while many fields outside the city bloom for only a few weeks a year. There are also fewer chemicals here, because nobody sprays the trees in front of a school or a cinema. Besides, buildings are warm, so the bees can start working earlier in the year.

[[4.3]]
The first summer on the roof was not easy. The two students who looked after the bees went on holiday in August, and each of them thought that the other had asked somebody to leave water for the insects. Nobody had. The temperature on the roof reached forty degrees, and when the students came back, half of the bees were gone. Since then there has been a list on the door, with a name next to every day of the year, including Christmas.

[[4.4]]
In September the honey is ready. There is never very much of it, so it doesn’t go to any shop. Instead, every family in the building gets a small jar with a handwritten label. The tradition began when some of them complained that the bees would sting their children. Nobody has been stung so far, and the people who once wrote angry letters to the owner of the building now ask when the next jars are coming.`,
      },
    ],
    items: [
      { answer: 'E', evidence: 'She looks at the roof opposite', why: 'Akapit opisuje, co prawniczka i jej klienci widzą z okna biura.', review: HEADINGS },
      { answer: 'B', evidence: 'it offers them something that the countryside often can’t', why: 'Akapit podaje powody, dla których pszczołom dobrze w mieście: kwiaty, mało chemii, ciepło.', review: HEADINGS },
      { answer: 'A', evidence: 'half of the bees were gone', why: 'Pszczoły zostały bez wody. Od tego czasu jest lista dyżurów, więc to się nie powtórzy.', review: HEADINGS },
      { answer: 'D', evidence: 'every family in the building gets a small jar', why: 'Miodu się nie sprzedaje, dostają go mieszkańcy budynku. Nagłówek C myli: skargi dotyczyły użądleń, nie liczby pszczół.', review: HEADINGS },
    ],
  },
  {
    part: 'reading',
    title: 'Ideas for the weekend',
    instructionPl: 'Przeczytaj trzy ogłoszenia (A–C). Do zdań 5.1–5.3 dopasuj właściwe ogłoszenie. Następnie uzupełnij luki 5.4–5.7 w e-mailu do koleżanki zgodnie z treścią ogłoszeń. Luki należy uzupełnić w języku angielskim, używając maksymalnie pięciu wyrazów.',
    options: ['Night at the Railway Museum', 'River clean-up by kayak', 'Street photography walk'],
    texts: [
      { label: 'A', title: 'Night at the Railway Museum', body: 'Have you ever wanted to sleep in a real train carriage from the 1930s? Once a month the museum lets forty visitors stay after closing time. The ticket includes a tour by torchlight, breakfast in the old restaurant car and a chance to sit in the driver’s seat. Children under twelve must come with an adult. Bring a warm sleeping bag, because the carriages are not heated.' },
      { label: 'B', title: 'River clean-up by kayak', body: 'Spend Saturday morning on the water and help us take rubbish out of the river. Last year we filled ninety bags and even found a piano! We provide kayaks, gloves and a hot lunch, so you don’t pay anything. You don’t need any experience of kayaking, but you must be able to swim. Meet us under the stone bridge at nine.' },
      { label: 'C', title: 'Street photography walk', body: 'Photographer Ewa Lis will take you through the back streets of the old town and teach you to notice what others walk past. Leave your professional equipment at home: a phone is enough. The walk lasts three hours, and we stop for coffee on the way. In June the best pictures will be shown in the city library. Tickets cost £12, or £8 for students.' },
    ],
    items: [
      { prompt: 'This event is free of charge.', answer: 'B', evidence: 'you don’t pay anything', why: 'Organizatorzy dają kajaki, rękawice i obiad, uczestnik nic nie płaci.', review: SHORT_TEXTS },
      { prompt: 'Other people may see what the participants have made.', answer: 'C', evidence: 'the best pictures will be shown in the city library', why: 'Najlepsze zdjęcia uczestników trafią na wystawę w bibliotece.', review: SHORT_TEXTS },
      { prompt: 'You should be ready for a cold night.', answer: 'A', evidence: 'the carriages are not heated', why: 'Wagony nie są ogrzewane, dlatego trzeba mieć ciepły śpiwór.', review: SHORT_TEXTS },
      { prompt: 'Hi Zosia! I’ve found something for our weekend. We could sleep in ___ at the Railway Museum!', open: { maxWords: 5, lang: 'en' }, answer: ['an old train carriage', 'a real train carriage', 'a train carriage', 'an old carriage', 'a carriage', 'a 1930s train carriage', 'a real 1930s train carriage', 'an old railway carriage', 'a real railway carriage', 'a railway carriage', 'a real carriage', 'a 1930s carriage', 'a train', 'an old train', 'a real train'], evidence: 'sleep in a real train carriage from the 1930s', why: 'Uczestnicy śpią w prawdziwym wagonie z lat trzydziestych.', review: GAPS },
      { prompt: 'We don’t need to take any food for the morning, because ___ in the price.', open: { maxWords: 5, lang: 'en' }, answer: ['breakfast is included', 'the breakfast is included', 'breakfast is already included', 'breakfast’s included', 'breakfast is', 'there is breakfast', 'there’s breakfast', 'it is included', 'it’s included'], evidence: 'The ticket includes a tour by torchlight, breakfast in the old restaurant car', why: 'Bilet obejmuje śniadanie. W tekście jest strona czynna (includes), w luce potrzebna bierna (is included).', review: GAPS },
      { prompt: 'Your brother is only ten, so he can’t go without ___ .', open: { maxWords: 5, lang: 'en' }, answer: ['an adult', 'an adult person', 'a grown-up', 'adult'], evidence: 'Children under twelve must come with an adult.', why: 'Dzieci poniżej dwunastu lat przychodzą z osobą dorosłą.', review: GAPS },
      { prompt: 'I like the river idea too, but it isn’t for me, because I ___ .', open: { maxWords: 5, lang: 'en' }, answer: ['can’t swim', 'cannot swim', 'can not swim', 'am not able to swim', 'don’t know how to swim', 'am unable to swim', 'have never learned to swim', 'have never learnt to swim', 'never learned to swim', 'never learnt to swim', 'haven’t learned to swim', 'haven’t learnt to swim'], evidence: 'you must be able to swim', why: 'Jedyny warunek udziału w spływie to umiejętność pływania.', review: GAPS },
    ],
  },
  {
    part: 'reading',
    title: 'Your turn',
    instructionPl: 'Przeczytaj tekst. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią tekstu.',
    texts: [
      {
        body: `The letter had been under the door since the morning, but Nina stepped over it twice before she finally picked it up. She didn’t need to look at the back of the envelope. Only one person in the world wrote her name like that, with a long tail on the last letter, as if he were drawing it and not writing it.

She made some tea first. Then she washed a cup that was already clean and watered a plant that didn’t need it. Uncle Victor hadn’t written for two years, and people who write after two years usually want something. When there was really nothing left to do, she sat down and opened the envelope. There was no letter inside. A small key fell onto the table and, after it, an old photograph of a boat.

“He can’t be serious,” she said to the empty kitchen.

The last time she had been on that boat, she was nine years old and the engine had stopped in the middle of the lake. It was getting dark, and there was nobody else on the water. Nina had waited for her uncle to start shouting, because that was what her father did when something broke down. But Victor only looked at the engine, shrugged and took a sandwich out of his pocket. He gave her the bigger half and began to tell her about a fish that had learned to whistle. The story was so long and so silly that she was almost disappointed when a fisherman noticed them and pulled them back to the shore before the end.

Later, when she was studying for exams she hated or sitting in meetings that could have been emails, she sometimes thought about that fish. She had never found out what happened to it.

Now she turned the photograph over. On the back there were seven words: “I’m too old for her. Your turn.” Nina read them twice. She thought of the boat, covered with leaves, waiting at the end of the wooden pier, and of her uncle, who would never ask for help in a normal way.

Then she looked at the calendar on the wall. Next week was full: a presentation on Monday, two reports, a dinner with people whose names she kept forgetting. She reached for her phone and rang her boss.

“I won’t be in next week,” she said. “No, I’m not ill. I have to find out about a fish.”`,
      },
    ],
    items: [
      { prompt: 'When Nina saw the envelope, she', options: ['opened it at once.', 'didn’t know who had sent it.', 'put off opening it.', 'wanted to throw it away.'], answer: 'C', evidence: 'She made some tea first.', why: 'Nina wiedziała, od kogo jest list, i znajdowała sobie inne zajęcia, żeby go nie otwierać.', review: STORY },
      { prompt: 'When the engine stopped, Nina’s uncle', options: ['repaired it quickly.', 'stayed calm.', 'got angry.', 'shouted for help.'], answer: 'B', evidence: 'Victor only looked at the engine, shrugged and took a sandwich out of his pocket', why: 'Nina spodziewała się krzyku, jak u ojca, a wujek spokojnie wyjął kanapkę.', review: STORY },
      { prompt: 'Nina was almost disappointed when the fisherman came because', options: ['she wanted to hear the rest of the story.', 'she had just caught a fish.', 'she hoped to spend the night on the lake.', 'she didn’t trust the man.'], answer: 'A', evidence: 'she was almost disappointed when a fisherman noticed them and pulled them back to the shore before the end', why: 'Rybak przerwał opowieść o rybie, a Nina nigdy nie poznała jej zakończenia.', review: STORY },
      { prompt: 'With the words on the photograph, the uncle', options: ['shows that he is angry with Nina.', 'invites Nina to a party.', 'says that he has bought a new boat.', 'asks Nina to take care of the boat.'], answer: 'D', evidence: 'I’m too old for her. Your turn.', why: '„Her” to łódź. Wujek przysłał też klucz: teraz kolej na Ninę.', review: STORY },
      { prompt: 'At the end of the story, Nina decides to', options: ['look for a new job.', 'take some time off work.', 'finish her reports first.', 'go to see a doctor.'], answer: 'B', evidence: 'I won’t be in next week', why: 'Nina dzwoni do szefa i mówi, że w przyszłym tygodniu nie przyjdzie do pracy. Nie jest chora.', review: STORY },
    ],
  },
  {
    part: 'reading',
    title: 'Anything but books',
    instructionPl: 'Przeczytaj tekst, z którego usunięto cztery zdania. Wpisz w luki 7.1–7.4 litery, którymi oznaczono brakujące zdania (A–E), tak aby otrzymać spójny i logiczny tekst. Jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej luki.',
    options: ['After that, it stood in his garage for three years.', 'Some visitors come only for these short lessons.', 'For this price they can take home up to five things at a time.', 'That is why he decided to close it.', 'Within a month, people had given him over two hundred objects.'],
    texts: [
      {
        body: `In a narrow street in Leeds there is a shop where you can borrow almost anything except books. On its shelves you will find drills, tents, cake tins, a sewing machine and even a chocolate fountain. Members pay three pounds a month. [[7.1]] If they bring something back late, they don’t pay a fine, but they have to make tea for the volunteers.

The idea came from Tom Hargreaves, a primary school teacher. A few years ago he needed a ladder to change one light bulb, so he bought a very expensive one. [[7.2]] “I looked at it one day and realised that every house in my street probably had a ladder like that,” he says. “All of them were sleeping.”

He wrote a short letter to his neighbours and asked what was lying in their garages. The answers were surprising. [[7.3]] Tom kept them all in his living room until his wife asked him, very politely, to find another place.

Today the shop is open four days a week and has over nine hundred members. Everything that people bring is checked first, and broken things are repaired, not thrown away. On Saturday mornings the volunteers also show people how to use a drill or how to put up a shelf. [[7.4]] “Last week a woman of eighty hung up her first picture,” Tom says proudly. “She doesn’t need us any more. That’s exactly the point.”`,
      },
    ],
    items: [
      { answer: 'C', evidence: 'Members pay three pounds a month.', why: '„This price” to trzy funty z poprzedniego zdania.', review: REMOVED },
      { answer: 'A', evidence: 'he bought a very expensive one', why: '„It” to drabina, której Tom użył tylko raz.', review: REMOVED },
      { answer: 'E', evidence: 'Tom kept them all in his living room', why: '„Them all” w następnym zdaniu to ponad dwieście przedmiotów od sąsiadów.', review: REMOVED },
      { answer: 'B', evidence: 'show people how to use a drill or how to put up a shelf', why: '„These short lessons” to sobotnie pokazy. Zdanie D nie pasuje: sklep działa i rośnie.', review: REMOVED },
    ],
  },
  {
    part: 'language',
    title: 'Dialogi',
    instructionPl: 'Uzupełnij poniższe minidialogi (8.1–8.3). Wybierz spośród podanych odpowiedzi tę, która najlepiej uzupełnia lukę.',
    items: [
      { prompt: 'X: I’m so sorry, I’ve spilled juice on your notes.\nY: ___ I’ve got another copy.', options: ['You’re welcome.', 'Never mind.', 'Neither do I.'], answer: 'B', why: 'Na przeprosiny odpowiadamy Never mind, „nic nie szkodzi”. You’re welcome to odpowiedź na podziękowanie.', review: DIALOGUES },
      { prompt: 'X: Would you mind if I took this chair?\nY: ___ Nobody is sitting here.', options: ['Not at all.', 'Yes, I would.', 'That’s right.'], answer: 'A', why: 'Would you mind pyta, czy komuś coś przeszkadza. Not at all znaczy, że nie, więc krzesło można zabrać.', review: DIALOGUES },
      { prompt: 'X: ___\nY: It was brilliant, but the queue for tickets was terribly long.', options: ['How long was the exhibition?', 'What does the exhibition look like?', 'How did you like the exhibition?'], answer: 'C', why: 'Odpowiedź It was brilliant to opinia, więc pytanie brzmi: jak ci się podobało?', review: DIALOGUES },
    ],
  },
  {
    part: 'language',
    title: 'To samo znaczenie',
    instructionPl: 'Z podanych odpowiedzi (A–C) wybierz tę, która ma znaczenie najbliższe podkreślonemu fragmentowi zdania (9.1–9.4).',
    items: [
      { prompt: 'We {{ran out of}} petrol ten kilometres from home.', options: ['had no more', 'had to pay for', 'started to look for'], answer: 'A', why: 'Run out of something znaczy, że coś się skończyło.' },
      { prompt: 'Could you {{give me a hand with}} these boxes?', options: ['bring me', 'help me with', 'show me'], answer: 'B', why: 'Give somebody a hand to „pomóc komuś”, a nie „podać rękę”.' },
      { prompt: 'This small castle {{is worth visiting}}.', options: ['is difficult to reach', 'is expensive to visit', 'is a good place to visit'], answer: 'C', why: 'Worth + czasownik z -ing: warto to zrobić.' },
      { prompt: 'My grandmother {{used to work}} in a bakery.', options: ['is working', 'worked in the past', 'has just started working'], answer: 'B', why: 'Used to + czasownik mówi o tym, co było dawniej, a teraz już nie jest.', review: USED_TO },
    ],
  },
  {
    part: 'language',
    title: 'Wyrazy w odpowiedniej formie',
    instructionPl: 'Uzupełnij zdania 10.1–10.3. Wybierz właściwe wyrazy z ramki i wpisz je w odpowiedniej formie, używając maksymalnie dwóch wyrazów w każdej luce. Dwa wyrazy zostały podane dodatkowo. Wymagana jest pełna poprawność ortograficzna.',
    box: ['build', 'easy', 'happy', 'knife', 'write'],
    items: [
      { prompt: 'Be careful with those ___ . They are really sharp.', open: { maxWords: 2, lang: 'en' }, answer: ['knives'], why: 'Knife ma nieregularną liczbę mnogą: -fe zmienia się w -ves.' },
      { prompt: 'This exercise is much ___ than the previous one, so I finished it in two minutes.', open: { maxWords: 2, lang: 'en' }, answer: ['easier'], why: 'Przymiotnik zakończony na -y dostaje w stopniu wyższym końcówkę -ier.' },
      { prompt: 'The stone bridge ___ in 1910, so it is over a hundred years old.', open: { maxWords: 2, lang: 'en' }, answer: ['was built', 'got built'], why: 'Most nie zbudował się sam, więc potrzebna jest strona bierna: was + trzecia forma czasownika.' },
    ],
  },
  {
    part: 'language',
    title: 'Przekształcenia',
    instructionPl: 'Uzupełnij zdania 11.1–11.3, wykorzystując podane wyrazy w niezmienionej formie, tak aby zachować znaczenie zdania wyjściowego. W każdą lukę możesz wpisać maksymalnie pięć wyrazów, wliczając wyraz już podany. Wymagana jest pełna poprawność gramatyczna i ortograficzna.',
    items: [
      { source: 'I haven’t seen Kate for two years.', keyword: 'LAST', prompt: 'The ___ Kate was two years ago.', open: { maxWords: 5, lang: 'en' }, answer: ['last time I saw', 'last time that I saw', 'last time I met', 'last time that I met', 'last time when I saw', 'last time when I met'], why: 'Two years ago to zakończona przeszłość, dlatego po last time stoi Past Simple.', review: PERFECT },
      { source: 'It isn’t necessary to book a table.', keyword: 'HAVE', prompt: 'You ___ a table.', open: { maxWords: 5, lang: 'en' }, answer: ['don’t have to book', 'do not have to book', 'don’t have to reserve', 'do not have to reserve', 'have no need to book', 'have no need to reserve', 'have not got to book', 'have not got to reserve', 'have no obligation to book', 'have no obligation to reserve'], why: 'Brak konieczności to don’t have to. Mustn’t oznaczałoby zakaz.', review: HAVE_TO },
      { source: 'This bag is too small for my laptop.', keyword: 'ENOUGH', prompt: 'This bag ___ for my laptop.', open: { maxWords: 5, lang: 'en' }, answer: ['isn’t big enough', 'is not big enough', 'isn’t large enough', 'is not large enough', 'isn’t spacious enough', 'is not spacious enough', 'isn’t roomy enough', 'is not roomy enough', 'doesn’t have enough room', 'does not have enough room', 'doesn’t have enough space', 'does not have enough space', 'hasn’t got enough room', 'has not got enough room', 'hasn’t got enough space', 'has not got enough space', 'hasn’t enough room', 'has not enough room', 'hasn’t enough space', 'has not enough space', 'doesn’t offer enough room', 'does not offer enough room', 'doesn’t offer enough space', 'does not offer enough space', 'doesn’t provide enough room', 'does not provide enough room', 'doesn’t provide enough space', 'does not provide enough space'], why: 'Enough stoi po przymiotniku: big enough.' },
    ],
  },
]);

const line = (voice: string, speaker: string, text: string) => ({ voice, speaker, text });

export const p1: ExamPaper = {
  id: 'p1',
  level: 'P',
  number: 1,
  free: true,
  released: true,
  tasks,
  keys,
  // 15 minutes of speech and 10 of silence.
  pauses: { again: 30, next: 35 },
  recordings: [
    {
      task: 1,
      readingSeconds: 75,
      texts: [
        {
          label: 'Wypowiedzi 1–5',
          gapSeconds: 4,
          lines: [
            line('gb-f-1', 'Speaker 1', 'We’d lived in the same building for six years, and I’d never said more than “good morning” to the woman upstairs. When the lights went out, she knocked on my door with two candles and a chocolate cake. We sat in my kitchen till midnight. It turned out that she used to sing in an opera house, and that her son goes to my school. Now I take her dog out every Thursday. I don’t miss that evening, because my flat was freezing, but I’m glad she knocked.'),
            line('gb-m-1', 'Speaker 2', 'I was on my way to a job interview on the ninth floor when the lift stopped between the fifth and the sixth floor. I was alone, and my phone had no signal. For the first ten minutes I pressed every button I could see. Then I sat down on the floor and ate my sandwich. A firefighter opened the doors an hour and a half later. The funny thing is that nobody at the company was angry. They’d been sitting in the dark too, so they simply asked me to come back the next day.'),
            line('us-f-1', 'Speaker 3', 'My parents have an ice-cream shop by the beach, and I help them in the summer. The power went off on the hottest Saturday in July. At first it was quite fun. People were joking, and we were writing every price on paper because the till didn’t work. But after three hours everything in the freezers was soft. We gave away as much as we could to the children on the beach, and we had to throw away the rest. It cost my parents more than we usually earn in a week.'),
            line('gb-m-2', 'Speaker 4', 'I had to send in my history project by midnight, and I’d written only half of it. Then my laptop died. So I did something I hadn’t done since primary school. I took a pen and wrote eight pages by hand, first next to the window, while it was still light, and later with a torch between my teeth. My dad took photos of the pages, and we sent them from his phone at half past eleven. My teacher said that my handwriting was terrible, but I got a good mark.'),
            line('gb-f-2', 'Speaker 5', 'They had warned us. There was a message from the town council a week earlier, and my neighbour even told me to buy a torch and some water. I just thought, it’s never happened here, so why should it happen now? Then the storm came, and there I was, walking around the flat and hitting my knees on the furniture. I had no light and no hot food, because my cooker is electric. My neighbour, of course, was reading a book by a lamp. I felt really stupid.'),
          ],
        },
      ],
    },
    {
      task: 2,
      readingSeconds: 90,
      texts: [
        {
          label: 'Tekst 1',
          lines: [
            line('gb-f-3', 'Vet', 'Good afternoon. So this is Biscuit. What’s the matter with him?'),
            line('gb-m-1', 'Man', 'He hasn’t eaten anything since yesterday morning, and normally he eats everything. That’s probably the problem. One of my football socks is missing.'),
            line('gb-f-3', 'Vet', 'And you think he’s swallowed it?'),
            line('gb-m-1', 'Man', 'I’m almost sure. I left my sports bag open in the hall, and when I came back, there was only one sock in it. He’s done something like that before, but it was only a piece of paper then.'),
            line('gb-f-3', 'Vet', 'Let me feel his stomach. Yes, there’s something in there. The good news is that he isn’t in pain, so I don’t think he’ll need an operation.'),
            line('gb-m-1', 'Man', 'What a relief! So what do we do? Should I give him some medicine?'),
            line('gb-f-3', 'Vet', 'No, he doesn’t need any. I’d like to keep him here until tomorrow, take some pictures of his stomach and watch him carefully. I hope the sock will come out on its own.'),
            line('gb-m-1', 'Man', 'Can I stay with him?'),
            line('gb-f-3', 'Vet', 'I’m afraid not, but you can ring us this evening, any time before ten. And please, buy a bag that you can close.'),
            line('gb-m-1', 'Man', 'I will. I’m never leaving my things on the floor again.'),
          ],
        },
        {
          label: 'Tekst 2',
          lines: [
            line('gb-f-2', 'Woman', 'If you’re tired of hotels that all look the same, listen to this. Last month I spent three nights in a lighthouse on a small Scottish island. The light itself works automatically now, so nobody has to climb the stairs every evening, and the keeper’s old house has become a guest house with only two rooms.'),
            line('gb-f-2', 'Woman', 'Don’t expect luxury. There’s no television, the shower is tiny, and the nearest shop is a forty-minute walk away. On the first night the wind was so loud that I thought the roof was going to fly off. But in the morning I opened the curtains and saw seals lying on the rocks, just below my window. The owner bakes bread for her guests and knows a story about every ship that has ever sunk there.'),
            line('gb-f-2', 'Woman', 'One thing you should remember is that the ferry doesn’t run in bad weather. I was supposed to leave on Monday, and I got home on Wednesday. So don’t plan anything important for the day after. And if you ask me whether it was worth it, well, I’ve already booked a room for next spring.'),
          ],
        },
        {
          label: 'Tekst 3',
          lines: [
            line('us-m-1', 'Presenter', 'My guest today is Leah Morris. She’s nineteen, and at every home match of her local football club she talks for ninety minutes without a break. Leah, who are you talking to?'),
            line('gb-f-1', 'Leah', 'To fans who can’t see the pitch. They come to the stadium because they love the noise and the singing, and they listen to me through headphones. I tell them where the ball is, who’s running, and even what colour boots the new player is wearing.'),
            line('us-m-1', 'Presenter', 'How did it start?'),
            line('gb-f-1', 'Leah', 'With my granddad. He’s been a fan all his life, but a few years ago he began to lose his sight. He still wanted to go, so I went with him and described everything. One day a man in front of us turned round. I thought he was going to ask me to be quiet. Instead, he said that he worked for the club and asked if I could do it for more people.'),
            line('us-m-1', 'Presenter', 'It sounds exhausting. What’s the hardest part?'),
            line('gb-f-1', 'Leah', 'People think it’s speaking fast, but you can practise that. For me, the most difficult thing is staying calm when my team scores. I want to scream like everyone else, but then nobody would know what has happened.'),
            line('us-m-1', 'Presenter', 'And do you get paid for it?'),
            line('gb-f-1', 'Leah', 'Only for my train tickets, and I get a free scarf every season. I don’t mind. Next year I’m going to university in another city, so right now I’m training two people who will take my place.'),
          ],
        },
      ],
    },
    {
      task: 3,
      readingSeconds: 75,
      texts: [
        {
          label: 'Ogłoszenie',
          lines: [
            line('gb-m-2', 'Teacher', 'Good morning, everyone. This is Mr Harris, with some information for all of you who have signed up for the Night at the Planetarium this Friday. Please listen carefully, because a few things have changed since last week.'),
            line('gb-m-2', 'Teacher', 'First, the meeting point. The main entrance of the school is being repaired, so the coach will be waiting for us behind the sports hall. We’re leaving at half past five, and we can’t wait for anyone who’s late.'),
            line('gb-m-2', 'Teacher', 'You don’t have to bring any food. There’ll be hot soup and sandwiches for everybody, paid for by the parents’ association. What you do need is a warm blanket. We’ll spend the second part of the evening on the roof, and it can get really cold up there, even in May. The telescopes are ready for you, so please don’t bring your own.'),
            line('gb-m-2', 'Teacher', 'Now, the best part. Our guest this year isn’t an astronomer. Doctor Ellen Shaw designs clothes for astronauts. She’ll show us a glove that has really been in space, and you’ll be able to try it on.'),
            line('gb-m-2', 'Teacher', 'And finally, if the sky is cloudy on Friday, we won’t cancel the trip. We’ll stay inside and watch a film about Mars instead. If you have any questions, come and see me in room twelve before Thursday afternoon. Thank you.'),
          ],
        },
      ],
    },
  ],
  writing: {
    level: 'P',
    type: 'E-mail',
    promptPl: 'W zeszłym tygodniu Twoja klasa pojechała na wycieczkę rowerową. Napisz e-mail do kolegi z Anglii, Toma, w którym opowiesz mu o tym dniu.',
    bullets: [
      'Napisz, dokąd pojechaliście i dlaczego wybraliście to miejsce.',
      'Opisz problem, który pojawił się w drodze.',
      'Przedstaw, jak uczestnicy ocenili wycieczkę.',
      'Zaproponuj Tomowi wspólny wyjazd i poproś go, aby coś ze sobą zabrał.',
    ],
  },
  models: [
    `Hi Tom,

How are you? I have to tell you about our class trip. Last week we cycled to a small lake near my town. We chose it because it isn’t far from our school and the road is quiet, so it’s safe even for people who rarely ride a bike.

Unfortunately, after an hour I got a flat tyre and I didn’t have any tools with me. Luckily, our PE teacher knew how to repair it, so we lost only twenty minutes.

In the end, everyone was tired but happy. Most of my classmates said it was the best trip of the year, although Ola’s legs hurt for two days!

Would you like to go there with me in July? We could sleep in a tent. If you come, please bring your guitar, because evenings by the lake are long.

Best wishes,
XYZ`,
  ],
  topics: ['nauka-technika', 'miejsce-zamieszkania', 'praca', 'przyroda', 'podroze', 'sport', 'edukacja', 'kultura', 'zycie-prywatne', 'zakupy', 'panstwo-spoleczenstwo'],
};
