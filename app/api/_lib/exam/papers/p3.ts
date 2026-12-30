import type { ReviewLink } from '../../../../src/exam/types.js';
import { assemble } from '../build.js';
import type { ExamPaper } from '../paper.js';

// Arkusz 3, basic level. Every text is written for this paper and appears nowhere in the modules (src/exam/content.test.ts).

const link = (moduleId: string, page: string, titlePl: string): ReviewLink => ({ moduleId, target: `${moduleId}/${page}`, titlePl });

const SPEAKERS = link('zdrowie', 'sluchanie/zd-sl-1', 'Zdrowie: słuchanie, pięć wypowiedzi');
const CONVERSATIONS = link('miejsce-zamieszkania', 'sluchanie/dom-sl-3', 'Miejsce zamieszkania: słuchanie, wybór odpowiedzi');
const NOTES = link('sport', 'sluchanie/sp-sl-1', 'Sport: słuchanie, uzupełnianie notatki');
const HEADINGS = link('zywienie', 'czytanie/zyw-czyt-1', 'Żywienie: czytanie, dobieranie nagłówków');
const SHORT_TEXTS = link('miejsce-zamieszkania', 'czytanie/dom-czyt-1', 'Miejsce zamieszkania: czytanie, krótkie teksty');
const GAPS = link('zycie-prywatne', 'czytanie/zp-czyt-2', 'Życie prywatne: czytanie z uzupełnianiem luk');
const STORY = link('zywienie', 'czytanie/zyw-czyt-2', 'Żywienie: czytanie, wybór odpowiedzi');
const PEOPLE = link('praca', 'czytanie/praca-czyt-2', 'Praca: czytanie, dobieranie osób');
const DIALOGUES = link('zdrowie', 'srodki/zd-sj-3', 'Zdrowie: minidialogi');
const PERFECT = link('miejsce-zamieszkania', 'gramatyka/dom-g2', 'Miejsce zamieszkania: Present Perfect');
const RELATIVE = link('miejsce-zamieszkania', 'gramatyka/dom-g1', 'Miejsce zamieszkania: who, which, where, whose');
const HAVE_TO = link('edukacja', 'gramatyka/edu-g2', 'Edukacja: must, have to, don’t have to');
const GERUND = link('edukacja', 'gramatyka/edu-g4', 'Edukacja: czasownik + -ing czy to + czasownik');

const { tasks, keys } = assemble([
  {
    part: 'listening',
    title: 'I don’t do that any more',
    instructionPl: 'Usłyszysz dwukrotnie pięć wypowiedzi na temat nawyków, z którymi ktoś zerwał. Do każdej wypowiedzi (1.1–1.5) dopasuj właściwe zdanie (A–F). Jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.',
    options: [
      'This person changed for the good of someone in the family.',
      'This person followed a stranger’s advice.',
      'This person found the change easier than expected.',
      'This person did not plan to give up the habit.',
      'This person sometimes goes back to the old habit.',
      'This person saved some money.',
    ],
    items: [
      { prompt: 'Speaker 1', answer: 'D', evidence: 'It was never my idea to stop.', why: 'Mówiący zgubił słuchawki i dopiero po czasie zauważył, że ich nie potrzebuje. Zdanie C nie pasuje: pierwszy tydzień był okropny.', review: SPEAKERS },
      { prompt: 'Speaker 2', answer: 'F', evidence: 'now I ride to school on a bike that I bought with it', why: 'Mówczyni odkładała pieniądze na kawę do słoika i kupiła za nie rower. Mówi wprost, że nie było to łatwe.', review: SPEAKERS },
      { prompt: 'Speaker 3', answer: 'A', evidence: 'So I stopped, because she had to see me stop.', why: 'Mówiący przestał obgryzać paznokcie, żeby nie robiła tego jego pięcioletnia siostra.', review: SPEAKERS },
      { prompt: 'Speaker 4', answer: 'E', evidence: 'I told myself I’d watch one episode, and I watched six.', why: 'Mówczyni zwykle trzyma się swojej zasady, ale w zeszły piątek znowu oglądała serial do późna.', review: SPEAKERS },
      { prompt: 'Speaker 5', answer: 'B', evidence: 'I wrote his words on my bedroom door.', why: 'Radę dał jej nieznajomy na peronie, którego nigdy więcej nie spotkała. Zmiana zajęła pół roku, więc zdanie C odpada.', review: SPEAKERS },
    ],
  },
  {
    part: 'listening',
    title: 'Two recordings',
    instructionPl: 'Usłyszysz dwukrotnie dwa teksty. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania. Zadania 2.1–2.3 odnoszą się do tekstu 1, a zadania 2.4–2.6 do tekstu 2.',
    items: [
      { prompt: 'Ben is annoyed because his sister', options: ['has not done the washing-up.', 'has used something of his without asking.', 'has thrown away a present from their grandma.'], answer: 'B', evidence: 'Why didn’t you ask me first?', why: 'Julia posadziła bazylię w patelni Bena i nic mu nie powiedziała. Patelnia to prezent od babci, ale nikt jej nie wyrzucił.', review: CONVERSATIONS },
      { prompt: 'What does Julia complain about?', options: ['noise in the morning', 'the mess in the kitchen', 'the size of the flat'], answer: 'A', evidence: 'It goes off at six, you hit the button, and then it rings again every five minutes until seven.', why: 'Julię budzi budzik brata. O kuchni mówi, że wszystko jest w porządku.', review: CONVERSATIONS },
      { prompt: 'Ben is not going to move to Mark’s flat because', options: ['it is too expensive.', 'it is far from his university.', 'he likes his sister’s company.'], answer: 'C', evidence: 'With you, I can come home after a bad day and laugh about it five minutes later.', why: 'Pokój u Marka jest tańszy i bliżej uczelni, ale Benowi dobrze się mieszka z siostrą.', review: CONVERSATIONS },
      { prompt: 'Carol looked after a patient’s dog for the first time after', options: ['the dog’s owner had asked to go home.', 'she had been in hospital herself.', 'her own dog had died.'], answer: 'A', evidence: 'he kept asking to go home', why: 'Pacjent chciał wracać do domu, bo nikt nie karmił jego psa. Carol była pielęgniarką, a własnego psa nigdy nie miała.', review: CONVERSATIONS },
      { prompt: 'Thanks to the walks with Bruno, Carol', options: ['found a new place to live.', 'started playing cards.', 'got to know people in her area.'], answer: 'C', evidence: 'Everybody knew him, and nobody knew me', why: 'Bruno prowadził ją do ludzi, którzy go znali. Teraz Carol nie kupi tam chleba bez długiej rozmowy.', review: CONVERSATIONS },
      { prompt: 'What is Carol’s main aim?', options: ['to collect money for the hospital', 'to find more people who will help', 'to teach listeners how to train a dog'], answer: 'B', evidence: 'So if you’ve got a free hour, even once a fortnight, take one of the cards by the door.', why: 'Carol mówi, że pieniędzy ani wiedzy o szkoleniu psów nie potrzeba. Brakuje ludzi do spacerów.', review: CONVERSATIONS },
    ],
  },
  {
    part: 'listening',
    title: 'Health Day: what has changed',
    instructionPl: 'Usłyszysz dwukrotnie wiadomość dotyczącą zmian w programie szkolnego Dnia Zdrowia. Na podstawie informacji zawartych w nagraniu uzupełnij luki 3.1–3.4 w poniższej notatce. Luki należy uzupełnić w języku angielskim, używając maksymalnie pięciu wyrazów.',
    items: [
      { prompt: 'At nine o’clock everybody meets in ___ .', open: { maxWords: 5, lang: 'en' }, answer: ['the library', 'the school library', 'library', 'the school’s library', 'our school library', 'school library', 'our library'], evidence: 'Come to the library instead, at nine o’clock.', why: 'W sali gimnastycznej jest mokra podłoga, dlatego spotkanie przeniesiono do biblioteki.', review: NOTES },
      { prompt: 'In the cooking class students will make ___ instead of fruit smoothies.', open: { maxWords: 5, lang: 'en' }, answer: ['vegetable soup', 'a vegetable soup', 'soup', 'some vegetable soup', 'a soup', 'some soup', 'vegetable soups', 'soup from vegetables', 'soup with vegetables', 'vegetable soup for lunch', 'soup for lunch'], evidence: 'So this year you’ll learn to make vegetable soup', why: 'Koktajli owocowych nie będzie, bo zepsuł się jedyny blender.', review: NOTES },
      { prompt: 'The first-aid course is only for students who are ___ .', open: { maxWords: 5, lang: 'en' }, strict: true, answer: ['at least sixteen', 'at least 16', 'at least sixteen years old', 'at least 16 years old', 'sixteen or older', '16 or older', 'sixteen or over', '16 or over', 'sixteen or more', '16 or more', 'sixteen years old or older', '16 years old or older', 'sixteen and older', '16 and older', 'sixteen and over', '16 and over', 'sixteen or above', '16 or above', 'minimum sixteen', 'minimum 16', 'over fifteen', 'over 15', 'older than fifteen', 'older than 15', 'not younger than sixteen', 'not younger than 16', 'not under sixteen', 'not under 16'], evidence: 'you have to be at least sixteen', why: 'Rok temu kurs był dla wszystkich, teraz trzeba mieć co najmniej szesnaście lat.', review: NOTES },
      { prompt: 'The day will finish with ___ , not with a run.', open: { maxWords: 5, lang: 'en' }, answer: ['a silent walk', 'a walk by the river', 'a walk', 'silent walk', 'a quiet walk', 'walk', 'walk by the river', 'a walk along the river', 'a silent river walk', 'a river walk', 'a walk near the river', 'a walk in silence', 'a walk without talking', 'a walk without phones', 'a forty-minute walk', 'a 40-minute walk', 'a forty-minute silent walk', 'a 40-minute silent walk', 'walking by the river', 'a silent walk by river'], evidence: 'We’ll finish with a silent walk by the river.', why: 'Ponad połowa uczniów nie chciała biegu, więc zastąpi go spacer w ciszy.', review: NOTES },
    ],
  },
  {
    part: 'reading',
    title: 'Next stop: tomatoes',
    instructionPl: 'Przeczytaj tekst. Dobierz właściwy nagłówek (A–F) do każdego akapitu (4.1–4.4). Dwa nagłówki zostały podane dodatkowo i nie pasują do żadnego akapitu.',
    options: ['How to stop the thieves', 'Useful, not just pretty', 'Cheaper tickets for gardeners', 'The result of a long wait', 'Too polite to take any', 'More passengers than before'],
    texts: [
      {
        body: `[[4.1]]
On a cold Tuesday in March, the number 14 bus to Elmsworth hospital was forty minutes late. Rosa Field, who cleans offices in the mornings, had already read every advert at the stop twice. Next to the bench there was a concrete box full of dry soil, old tickets and one broken umbrella. “I had an onion in my bag, and it was already growing green leaves,” she remembers. “I pushed it into the soil, just to have something to do.” Three weeks later the onion was doing very well, and somebody had planted parsley next to it.

[[4.2]]
Today all twenty-six bus stops in the town have their own small garden. The council first suggested roses, because they look good in photographs, but people said no. The last greengrocer’s in Elmsworth had closed the year before, and fresh food was hard to find for anyone without a car. Now you can pick mint for your tea at the library stop, beans outside the school and strawberries in front of the police station. There is even a stop where everything you need for a pasta sauce grows in one box.

[[4.3]]
Before the first summer many residents were sure that the plants would be stolen at night. In fact, only one plant has ever disappeared. The trouble was just the opposite. People watered the vegetables, took pictures of them and walked away. Nobody wanted to look greedy, and in August kilos of ripe tomatoes fell onto the pavement. In the end, a class of seven-year-olds painted a small sign for every box. “I’m ready. Take me home!” the signs say, and since then very little has been wasted.

[[4.4]]
The gardens have also changed something that nobody had thought about. A ticket costs the same as it did before, and the buses are still late from time to time, but many more people use them. Some get off one stop early because they need some basil. Others leave their cars at home, because they have made friends at the stop and don’t want to miss the latest news. “I used to drive past empty benches,” says Omar, who has been a driver for nineteen years. “Now I sometimes have to ask people if they actually want to get on.”`,
      },
    ],
    items: [
      { answer: 'D', evidence: 'just to have something to do', why: 'Autobus spóźnił się czterdzieści minut, a Rosa z nudów wsadziła cebulę do ziemi. Tak zaczęły się ogródki.', review: HEADINGS },
      { answer: 'B', evidence: 'The council first suggested roses, because they look good in photographs, but people said no.', why: 'Mieszkańcy zamiast ozdobnych róż wybrali rośliny do jedzenia, bo w mieście brakowało świeżej żywności.', review: HEADINGS },
      { answer: 'E', evidence: 'Nobody wanted to look greedy', why: 'Ludzie wstydzili się zrywać warzywa i pomidory się marnowały. Nagłówek A myli: złodziei się bano, ale prawie ich nie było.', review: HEADINGS },
      { answer: 'F', evidence: 'many more people use them', why: 'Dzięki ogródkom więcej osób jeździ autobusami. Nagłówek C odpada: bilety kosztują tyle samo co wcześniej.', review: HEADINGS },
    ],
  },
  {
    part: 'reading',
    title: 'Where shall we eat?',
    instructionPl: 'Przeczytaj trzy recenzje (A–C). Do zdań 5.1–5.3 dopasuj właściwą recenzję. Następnie uzupełnij luki 5.4–5.7 w rozmowie dwojga znajomych zgodnie z treścią recenzji. Luki należy uzupełnić w języku angielskim, używając maksymalnie pięciu wyrazów.',
    options: ['Grandma’s Turn', 'The Quiet Fork', 'Boathouse Seven'],
    texts: [
      { label: 'A', title: 'Grandma’s Turn', body: 'Every day a different grandmother cooks here, and there is only one dish on the menu. On Monday it was Georgian dumplings, on Thursday a Portuguese fish stew. You can’t choose, and that’s the fun of it. The portions are huge, so come hungry. But when the pot is empty, they lock the door, and that happens fast: we got the last two plates at half past one. You can’t pay by card.' },
      { label: 'B', title: 'The Quiet Fork', body: 'All the waiters here are deaf, and you order with your hands. Don’t panic: the pictures on every table show you how to say “soup” or “more bread, please”. My children learned twenty signs in one evening and still use them at home. The food is simple and a little expensive for what you get, but I’ve never seen a whole restaurant smile so much. It’s popular, so book a table at least a week in advance.' },
      { label: 'C', title: 'Boathouse Seven', body: 'This restaurant stands on an island in the middle of a lake, and a small boat takes you there every half hour. There is no bridge. The fish was fresh and the view was wonderful. The service was a different story. We waited an hour for our main course, and then the waiter brought us somebody else’s dinner. He apologised and gave us free desserts. Take a jacket, because it gets windy after sunset.' },
    ],
    items: [
      { prompt: 'The staff made a mistake.', answer: 'C', evidence: 'the waiter brought us somebody else’s dinner', why: 'Kelner przyniósł gościom cudze danie, a potem ich za to przeprosił.', review: SHORT_TEXTS },
      { prompt: 'Guests can learn something useful there.', answer: 'B', evidence: 'My children learned twenty signs in one evening', why: 'Dzieci autora nauczyły się znaków języka migowego i używają ich w domu.', review: SHORT_TEXTS },
      { prompt: 'If you come too late, you may not get any food.', answer: 'A', evidence: 'when the pot is empty, they lock the door', why: 'Gdy danie się skończy, lokal się zamyka. Autor dostał jedne z ostatnich porcji już o wpół do drugiej.', review: SHORT_TEXTS },
      { prompt: 'Max: How about Grandma’s Turn for your birthday dinner?\nElla: I’m not sure. They serve only ___ a day, and what if I don’t like it?', open: { maxWords: 5, lang: 'en' }, answer: ['one dish', 'one meal', 'a single dish', 'one kind of dish', 'one main dish', 'one type of dish', 'a single meal', '1 dish', 'one course', 'one main course', 'one kind of meal', 'one type of meal', 'one kind of food', 'one type of food'], evidence: 'there is only one dish on the menu', why: 'W karcie jest każdego dnia tylko jedno danie i gość nie może wybrać innego.', review: GAPS },
      { prompt: 'Max: Then let’s try the Quiet Fork. The waiters can’t hear, so you order ___ .', open: { maxWords: 5, lang: 'en' }, answer: ['with your hands', 'using your hands', 'in sign language', 'using sign language', 'with sign language', 'by using your hands', 'by using sign language', 'with signs', 'using signs', 'by using signs', 'with hands', 'using hands', 'with the hands', 'with hand signs', 'using hand signs', 'with your own hands', 'with gestures', 'using gestures', 'by showing signs', 'by sign language', 'food with your hands', 'your food with your hands', 'food in sign language', 'food using your hands', 'food using sign language', 'food with signs', 'everything with your hands', 'everything in sign language'], evidence: 'you order with your hands', why: 'Kelnerzy nie słyszą, dlatego zamawia się znakami, które pokazują obrazki na stołach.', review: GAPS },
      { prompt: 'Ella: I’d love to, but my birthday is tomorrow, and you have to ___ a week ahead.', open: { maxWords: 5, lang: 'en' }, answer: ['book a table', 'book', 'reserve a table', 'make a reservation', 'book it', 'make a booking', 'book the table', 'reserve the table', 'reserve it', 'reserve', 'book a table there', 'book our table', 'book a place', 'reserve a place', 'book a table at least', 'book at least', 'book tables', 'book seats', 'book table', 'reserve table', 'reserve a table there', 'reserve a table at least', 'make a reservation at least'], evidence: 'book a table at least a week in advance', why: 'Stolik trzeba tam zarezerwować co najmniej tydzień wcześniej.', review: GAPS },
      { prompt: 'Max: So it’s Boathouse Seven. The only way to get there is ___ , so I hope you don’t mind water.', open: { maxWords: 5, lang: 'en' }, answer: ['by boat', 'by a small boat', 'on a boat', 'in a boat', 'by a boat', 'by small boat', 'on a small boat', 'in a small boat', 'by taking a boat', 'by taking a small boat', 'with a boat', 'with a small boat', 'using a boat', 'using a small boat', 'on the boat', 'by the boat', 'by water', 'across the lake by boat', 'by boat every half hour', 'a boat', 'a small boat', 'the boat', 'to take a boat', 'to take a small boat', 'taking a boat', 'to go by boat'], evidence: 'a small boat takes you there every half hour', why: 'Restauracja stoi na wyspie bez mostu, więc dopływa się tam łódką.', review: GAPS },
    ],
  },
  {
    part: 'reading',
    title: 'Three minutes',
    instructionPl: 'Przeczytaj tekst. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią tekstu.',
    texts: [
      {
        body: `Everybody in the family agreed that Daniel was the right person to give the speech. Everybody, that is, except Daniel. “You’re the oldest grandchild,” said his mother. “And you’ve got good marks in biology,” added his uncle, as if that helped. So for two weeks Daniel walked around with a sheet of paper in his pocket and a stone in his stomach.

It was not that he had nothing to say. He had too much. How do you put eighty years into three minutes? He had written about the farm, the four children, the evening school and the first prize for her apples. It was all true, and it sounded like the text on a museum wall. His sister Iga listened to it with her chin on her hand. “Well,” she said kindly, “it’s very… correct.”

On Saturday the hall was full of aunts who told him how tall he was. Grandma Helena sat at the top of the table in her blue dress and looked as if she was waiting for a train. “She’s tired, poor thing,” people whispered. Daniel knew better. She had told him once that cleaning the whole house was more fun than any party.

When his uncle hit a glass with a spoon, the room went silent. Daniel stood up, put his hand into his jacket pocket and found nothing there.

“I had a speech,” he said, and his voice came out higher than usual. “It was a good one. It had dates in it.” Somebody laughed. “But I’ve lost it, so I’ll tell you about the bicycle instead.”

He had been ten when he took Uncle Marek’s racing bicycle from Grandma’s garage and rode it straight into the river. He had walked back wet, ready for the end of the world. But Grandma hadn’t shouted. She had given him dry socks and a cup of tea, and at five the next morning she had woken him up. Together they had pulled the bicycle out of the water, and she had shown him how to clean every part of it. By the evening it was back in its place, and nobody ever knew.

“So that’s why it makes that noise!” shouted Uncle Marek, and the whole room burst out laughing. Daniel looked at the top of the table. Grandma Helena wasn’t waiting for a train any more. She was wiping her eyes and laughing louder than anyone.

Later, when people were dancing, she sat down next to him.

“I kept that secret for eight years,” she said. “And you’ve told sixty people.”

“I’m sorry, Grandma. I didn’t have my speech.”

“I know you didn’t.” She opened her handbag, just a little, so that only he could see the corner of a folded sheet of paper. “You left your jacket in my kitchen this morning. I’m old, but I’m not a museum.”

She closed the bag and held out her hand. “Come on. Now you owe me a dance.”`,
      },
    ],
    items: [
      { prompt: 'At the beginning of the story, Daniel', options: ['offers to give the speech.', 'is not happy with his family’s choice.', 'is proud of being the oldest grandchild.', 'asks his uncle for help with the speech.'], answer: 'B', evidence: 'Everybody, that is, except Daniel.', why: 'Rodzina wybrała Daniela, choć on sam nie chciał. „Stone in his stomach” pokazuje, że się denerwował.', review: STORY },
      { prompt: 'Iga’s reaction suggests that the speech', options: ['was much too long.', 'contained some mistakes.', 'made her laugh.', 'was not very interesting.'], answer: 'D', evidence: 'it’s very… correct', why: 'Iga chce być miła, więc mówi tylko, że tekst jest poprawny. Wcześniej czytamy, że brzmiał jak napis w muzeum.', review: STORY },
      { prompt: 'Unlike the other guests, Daniel knew that his grandmother', options: ['was very tired.', 'had to catch a train.', 'did not like parties.', 'was angry with him.'], answer: 'C', evidence: 'cleaning the whole house was more fun than any party', why: 'Goście myśleli, że babcia jest zmęczona. Pociąg to tylko porównanie: tak wyglądała jej mina.', review: STORY },
      { prompt: 'After Daniel’s accident with the bicycle, his grandmother', options: ['helped him to solve the problem.', 'told his uncle what had happened.', 'shouted at him.', 'cleaned the bicycle on her own.'], answer: 'A', evidence: 'she had shown him how to clean every part of it', why: 'Razem wyciągnęli rower z rzeki i go wyczyścili. Babcia nie krzyczała i nikomu nic nie powiedziała.', review: STORY },
      { prompt: 'At the end of the story, we find out that the grandmother', options: ['had already forgotten about the bicycle.', 'had taken the text of the speech.', 'was sorry that she had missed the speech.', 'wanted to leave the party early.'], answer: 'B', evidence: 'the corner of a folded sheet of paper', why: 'Kartka z przemówieniem jest w torebce babci. Zabrała ją rano, bo nie chciała słuchać o sobie jak o eksponacie w muzeum.', review: STORY },
    ],
  },
  {
    part: 'reading',
    title: 'Seven days without a phone',
    instructionPl: 'Przeczytaj wypowiedzi czterech osób (A–D) o tygodniu bez telefonu. Do każdego pytania (7.1–7.4) dopasuj właściwą osobę. Uwaga: jedna osoba pasuje do dwóch pytań, a jedna nie pasuje do żadnego.',
    options: ['Oskar', 'Filip', 'Maja', 'Hania'],
    texts: [
      { label: 'A', title: 'Oskar', body: 'Everyone says they slept better and read three books. Good for them. I was bored, and I didn’t see my cousin’s concert, because they changed the time and I was the only one who didn’t know. A phone is like a knife: it can be useful or dangerous, and it depends on you. I kept my promise, but would I do it again? Only if somebody paid me.' },
      { label: 'B', title: 'Filip', body: 'When our class voted, I was against the idea, and I still think that a week is too long for most people. But I’ve got two little brothers, and after a day they stopped asking for my phone and started asking for me. We built a ship out of boxes that takes up half of the living room. I’ve already chosen a week in spring when I’ll put my phone away again.' },
      { label: 'C', title: 'Maja', body: 'At first only two people in my class liked my plan. I needed a whole month of talking to change that, so of course I couldn’t give up. On Wednesday I got lost on my way to the dentist’s, and an old lady walked with me to the door and told me her life story. I was ten minutes late, but the dentist was even later. I can’t wait for the next time!' },
      { label: 'D', title: 'Hania', body: 'My phone spent the week in a drawer in my mum’s office, and I told everybody how easy it was. Well, it wasn’t. On Thursday evening I took my dad’s tablet to the bathroom and checked my messages there. There was nothing interesting in them, which made me feel even worse. Next year I’ll do it properly. My friends still don’t know, so I hope they won’t read this.' },
    ],
    items: [
      { prompt: 'Who broke the rules of the experiment?', answer: 'D', evidence: 'I took my dad’s tablet to the bathroom and checked my messages there', why: 'Hania oddała telefon, ale po kryjomu czytała wiadomości na tablecie taty.', review: PEOPLE },
      { prompt: 'Who does not want to repeat the experiment?', answer: 'A', evidence: 'Only if somebody paid me.', why: 'Oskar zrobiłby to jeszcze raz tylko za pieniądze. Filip był na początku przeciw, ale już wybrał następny termin.', review: PEOPLE },
      { prompt: 'Who persuaded others to take part?', answer: 'C', evidence: 'I needed a whole month of talking to change that', why: 'To był plan Mai i to ona przez miesiąc przekonywała klasę.', review: PEOPLE },
      { prompt: 'Who missed an event during the week without a phone?', answer: 'A', evidence: 'I didn’t see my cousin’s concert', why: 'Oskar nie wiedział o zmianie godziny koncertu. Maja tylko się spóźniła, ale do dentysty dotarła.', review: PEOPLE },
    ],
  },
  {
    part: 'language',
    title: 'Dialogi',
    instructionPl: 'Uzupełnij poniższe minidialogi (8.1–8.3). Wybierz spośród podanych odpowiedzi tę, która najlepiej uzupełnia lukę.',
    items: [
      { prompt: 'X: Do you fancy going to the climbing wall on Saturday?\nY: ___ I’m helping my aunt move house that day.', options: ['I can’t wait.', 'I’m afraid so.', 'I’m afraid I can’t.'], answer: 'C', why: 'Y ma już inne plany, więc grzecznie odmawia. I’m afraid so znaczy „obawiam się, że tak”.', review: DIALOGUES },
      { prompt: 'X: ___\nY: About twenty minutes on foot.', options: ['How far is it to the stadium?', 'How often do you go to the stadium?', 'How long have you been at the stadium?'], answer: 'A', why: 'On foot, czyli pieszo, wskazuje na pytanie o odległość. Odpowiedź na How often mówiłaby o częstotliwości.', review: DIALOGUES },
      { prompt: 'X: My brother has broken his arm again.\nY: ___ I hope he gets better soon.', options: ['Same to him.', 'Oh no, poor him!', 'It’s up to him.'], answer: 'B', why: 'Na złą wiadomość reagujemy współczuciem. It’s up to him znaczy „to zależy od niego”.', review: DIALOGUES },
    ],
  },
  {
    part: 'language',
    title: 'To samo znaczenie',
    instructionPl: 'Z podanych odpowiedzi (A–C) wybierz tę, która ma znaczenie najbliższe podkreślonemu fragmentowi zdania (9.1–9.4).',
    items: [
      { prompt: 'My parents {{let me stay}} at the party until midnight.', options: ['told me to stay', 'allowed me to stay', 'made me stay'], answer: 'B', why: 'Let somebody do something to „pozwolić”. Made me stay znaczyłoby, że rodzice kazali zostać.' },
      { prompt: 'You {{needn’t take}} a towel to the swimming pool.', options: ['mustn’t take', 'shouldn’t take', 'don’t have to take'], answer: 'C', why: 'Needn’t mówi, że coś nie jest konieczne. Mustn’t to zakaz.', review: HAVE_TO },
      { prompt: 'We had to {{put off}} the match because of the storm.', options: ['postpone', 'cancel', 'interrupt'], answer: 'A', why: 'Put off znaczy „przełożyć na później”. Odwołać to call off albo cancel.' },
      { prompt: 'Kuba {{gets on well with}} his new neighbour.', options: ['often visits', 'has a lot in common with', 'has a good relationship with'], answer: 'C', why: 'Get on well with somebody to „być z kimś w dobrych stosunkach”. Nie trzeba mieć przy tym wspólnych zainteresowań.' },
    ],
  },
  {
    part: 'language',
    title: 'Tekst z lukami',
    instructionPl: 'Przeczytaj tekst. Uzupełnij każdą lukę (10.1–10.3) jednym wyrazem, tak aby powstał spójny i logiczny tekst. Wymagana jest pełna poprawność gramatyczna i ortograficzna.',
    items: [
      { prompt: 'My neighbour Mrs Lis is seventy-four, and she has been keeping a diary ___ she was ten.', open: { maxWords: 1, lang: 'en' }, answer: ['since'], why: 'Present Perfect Continuous i początek czynności w przeszłości: od czasu, gdy miała dziesięć lat, czyli since.', review: PERFECT },
      { prompt: 'Every evening she writes down one thing ___ has made her laugh during the day.', open: { maxWords: 1, lang: 'en' }, answer: ['that', 'which'], why: 'Zaimek względny odnosi się do rzeczy (one thing) i jest podmiotem, więc nie można go pominąć.', review: RELATIVE },
      { prompt: 'She says that she notices many more funny things today ___ when she was young.', open: { maxWords: 1, lang: 'en' }, answer: ['than'], why: 'Po stopniu wyższym (many more) porównanie wprowadza wyraz than.' },
    ],
  },
  {
    part: 'language',
    title: 'Wyrazy z nawiasów',
    instructionPl: 'Uzupełnij zdania 11.1–11.3, wykorzystując w odpowiedniej formie wyrazy podane w nawiasach. Nie zmieniaj kolejności podanych wyrazów. Jeżeli jest to konieczne, dodaj inne wyrazy, tak aby otrzymać zdania logiczne i gramatycznie poprawne. W każdą lukę możesz wpisać maksymalnie cztery wyrazy, wliczając wyrazy już podane. Wymagana jest pełna poprawność gramatyczna i ortograficzna.',
    items: [
      { prompt: 'I ___ (not / be / abroad) for over a year, but next month I’m flying to Malta.', open: { maxWords: 4, lang: 'en' }, answer: ['haven’t been abroad', 'have not been abroad', '’ve not been abroad'], why: 'For over a year mówi, jak długo coś trwa aż do teraz, dlatego potrzebny jest Present Perfect.', review: PERFECT },
      { prompt: 'I’m really looking ___ (forward / see / you) at the airport next Friday!', open: { maxWords: 4, lang: 'en' }, answer: ['forward to seeing you'], why: 'W zwrocie look forward to wyraz to jest przyimkiem, dlatego czasownik po nim ma końcówkę -ing.', review: GERUND },
      { prompt: 'This is ___ (good / film / I) have ever seen!', open: { maxWords: 4, lang: 'en' }, answer: ['the best film I'], why: 'Have ever seen wymaga stopnia najwyższego: good, better, the best. Nie zapomnij o the.' },
    ],
  },
]);

const line = (voice: string, speaker: string, text: string) => ({ voice, speaker, text });

export const p3: ExamPaper = {
  id: 'p3',
  level: 'P',
  number: 3,
  free: false,
  // Shown to learners once a teacher has sat it against the clock.
  released: false,
  tasks,
  keys,
  pauses: { again: 30, next: 35 },
  recordings: [
    {
      task: 1,
      readingSeconds: 45,
      texts: [
        {
          label: 'Wypowiedzi 1–5',
          gapSeconds: 4,
          lines: [
            line('gb-m-2', 'Speaker 1', 'I used to put my headphones on before I put my shoes on. I had music in my ears on the way to school, in shops, everywhere. Then, in October, I left them on a train. I was going to ask for a new pair for my birthday, which was two months away. The first week was awful. But slowly I began to notice things, like the birds in our street and the funny conversations on the bus. When my birthday came, I asked for a guitar instead. It was never my idea to stop. It just happened.'),
            line('us-f-1', 'Speaker 2', 'Every morning I bought a big coffee on my way to school. It was part of my day, like brushing my teeth. One evening I got bored with my homework, and just for fun I worked out how much I was paying for it in a year. I checked the number three times. The next day I put the coffee money into an old jar. It wasn’t easy at all. I had headaches for a week, and I was rude to everybody. But by the end of June the jar was full, and now I ride to school on a bike that I bought with it.'),
            line('gb-m-1', 'Speaker 3', 'I’d bitten my nails since primary school. My mum tried everything, even a special liquid that tasted like old socks, but I just got used to the taste. Then one evening I was watching TV with my sister, who’s five and copies everything I do. I looked at her, and she had all her fingers in her mouth. She’d never done that before. I felt terrible. So I stopped, because she had to see me stop. For a month I sat on my hands in front of the TV. My nails look normal now and, more importantly, I’ve never seen my sister do that again.'),
            line('gb-f-2', 'Speaker 4', 'I used to watch series until two in the morning and then sleep through my first lesson. My marks were getting worse, so I made a rule: no screens after eleven. At first I just lay there and looked at the ceiling, but now I usually fall asleep in five minutes. I say “usually” because I’m not perfect. Last Friday a new season of my favourite show came out. I told myself I’d watch one episode, and I watched six. I slept till lunchtime. Well, on Monday I went back to my rule.'),
            line('gb-f-3', 'Speaker 5', 'I was late for everything: school, parties, even my own cousin’s wedding. One day I missed my train, and there was an old man on the platform, eating an apple. He said, “Don’t think about when you have to be there. Think about when you have to leave.” Then his train came, and I’ve never seen him since. I don’t even know his name. I wrote his words on my bedroom door. It took me half a year to change, but last week I was the first person at a party. It was very boring, actually.'),
          ],
        },
      ],
    },
    {
      task: 2,
      readingSeconds: 60,
      texts: [
        {
          label: 'Tekst 1',
          lines: [
            line('gb-m-1', 'Ben', 'Julia, have you seen my big pan? I wanted to make pancakes.'),
            line('gb-f-1', 'Julia', 'It’s on the balcony. I’ve planted some basil in it.'),
            line('gb-m-1', 'Ben', 'In my pan? Grandma gave it to me! Why didn’t you ask me first?'),
            line('gb-f-1', 'Julia', 'You never cook, so I thought you wouldn’t notice. Sorry. I’ll buy a pot tomorrow, and you’ll get your pan back. But can I say something too?'),
            line('gb-m-1', 'Ben', 'Is it about the washing-up? I did it last night.'),
            line('gb-f-1', 'Julia', 'No, the kitchen’s fine. It’s your alarm clock. It goes off at six, you hit the button, and then it rings again every five minutes until seven. You sleep through it, and I don’t. The walls here are like paper.'),
            line('gb-m-1', 'Ben', 'I had no idea. Why haven’t you told me before?'),
            line('gb-f-1', 'Julia', 'I didn’t want to argue. When we moved in together, Mum said we’d both be back home within a month, remember?'),
            line('gb-m-1', 'Ben', 'And it’s been half a year. Poor Mum. She’d already painted my old room.'),
            line('gb-f-1', 'Julia', 'Ben, is it true that Mark has offered you a room in his flat?'),
            line('gb-m-1', 'Ben', 'Who told you that? Yes, he has. It’s cheaper than this one, and it’s just round the corner from my university.'),
            line('gb-f-1', 'Julia', 'I see. So when are you moving?'),
            line('gb-m-1', 'Ben', 'I’m not. Mark’s a nice guy, but he doesn’t say a word before lunch. With you, I can come home after a bad day and laugh about it five minutes later.'),
            line('gb-f-1', 'Julia', 'That’s the nicest thing you’ve said to me since we were children.'),
            line('gb-m-1', 'Ben', 'Don’t get used to it. So, what do we do about the alarm clock?'),
            line('gb-f-1', 'Julia', 'Put it on the other side of your room. Then you’ll have to get out of bed to turn it off.'),
            line('gb-m-1', 'Ben', 'That’s cruel, but all right. And you’ll stop borrowing my things. Now, who wants pancakes?'),
            line('gb-f-1', 'Julia', 'Me! But what are you going to make them in?'),
            line('gb-m-1', 'Ben', 'Good point. Let’s order a pizza.'),
          ],
        },
        {
          label: 'Tekst 2',
          lines: [
            line('gb-f-3', 'Carol', 'Good evening, and thank you for inviting me. My name’s Carol, and four times a week I walk dogs that aren’t mine. Their owners are in hospital.'),
            line('gb-f-3', 'Carol', 'I was a nurse for thirty years. One winter an elderly man came in with a broken leg. He needed an operation, but he kept asking to go home. We thought he was afraid of the doctors. In fact, he had a big old dog called Bruno, and there was nobody to feed him. So I took the man’s keys, and after work I went to see Bruno. The next day I showed his owner a photo, and he finally agreed to stay.'),
            line('gb-f-3', 'Carol', 'I’d never had a dog in my life. I thought I’d take Bruno once round the park, but he had his own plan. He pulled me to the bakery, then to the flower shop, and then to a bench where four old ladies were playing cards. Everybody knew him, and nobody knew me, although I’d lived in the same street for twenty years. Now I can’t buy a loaf of bread there without talking for half an hour.'),
            line('gb-f-3', 'Carol', 'I’ve retired since then, and our group has looked after about sixty dogs, two parrots and a tortoise that escaped twice. People often ask how much they should give us. Please keep your money, because the hospital pays for the food. And you don’t have to know anything about training. These dogs usually know more than we do.'),
            line('gb-f-3', 'Carol', 'Our problem is that there are only nine of us, and last month we had to say no to eleven patients. So if you’ve got a free hour, even once a fortnight, take one of the cards by the door. You’ll come home wet, tired and covered in hair, and somebody on the third floor will sleep better.'),
          ],
        },
      ],
    },
    {
      task: 3,
      readingSeconds: 45,
      texts: [
        {
          label: 'Wiadomość',
          lines: [
            line('us-m-1', 'Mr Cole', 'Hello, this is Mr Cole, your PE teacher. This message is for everybody who’s taking part in our Health Day on Thursday. The plan on the school website is out of date, so take a pen and write down the changes.'),
            line('us-m-1', 'Mr Cole', 'First of all, we’re not starting in the sports hall. Somebody left the roof windows open last night, it rained, and the floor is still wet. Come to the library instead, at nine o’clock. And yes, for once you can go in there in your trainers.'),
            line('us-m-1', 'Mr Cole', 'Now, the cooking class. We were going to make fruit smoothies, but our only blender caught fire on Monday. Don’t worry, nobody was hurt. So this year you’ll learn to make vegetable soup, and then you’ll eat it for lunch. You don’t have to buy anything, because a local farmer is giving us everything we need.'),
            line('us-m-1', 'Mr Cole', 'A lot of you have asked about the first-aid course. Last year it was open to everybody. This time you have to be at least sixteen, because you’ll get a real certificate at the end. If you’re younger, go to the talk about sleep. The speaker is a doctor who works only at night, so she knows how important it is.'),
            line('us-m-1', 'Mr Cole', 'And finally, there won’t be a five-kilometre run at the end of the day. I know that some of you have been training for weeks, and I’m sorry, but more than half of the school voted against it. We’ll finish with a silent walk by the river. No talking, no phones, just forty minutes of peace. I tried it with my own class last week, and they asked me when we could do it again.'),
            line('us-m-1', 'Mr Cole', 'If anything else changes, I’ll leave another message on Wednesday evening. See you on Thursday!'),
          ],
        },
      ],
    },
  ],
  writing: {
    level: 'P',
    type: 'Wpis na forum',
    promptPl: 'Kilka miesięcy temu Ty i starsza osoba z Twojej rodziny znaleźliście wspólne hobby. Podziel się swoimi doświadczeniami we wpisie na forum internetowym.',
    bullets: [
      'Napisz, co to za hobby, i wyjaśnij, jak doszło do tego, że zajęliście się nim razem.',
      'Opisz trudność, z którą musieliście sobie poradzić na początku.',
      'Przedstaw, czego nauczyliście się od siebie nawzajem.',
      'Zachęć innych użytkowników forum, aby spróbowali czegoś podobnego, i poradź im, od czego zacząć.',
    ],
  },
  models: [
    `Hi everyone!

Four months ago I started repairing old radios with my grandfather. It all began when I found a broken one in his cellar and asked him how it worked. He smiled and said, “Let’s find out together.”

At the beginning it was really hard, because Grandpa can’t see small parts very well and I knew nothing about electronics. We even broke two radios! Finally, we bought a strong lamp and a magnifying glass, and that solved the problem.

Grandpa has taught me to be patient and to look after my tools. In return, I’ve shown him how to find instructions online, so now he sends me links every evening.

If you’ve never shared a hobby with an older relative, try it! First, ask them what they loved doing at your age. You may be surprised by the answer.

XYZ`,
  ],
  topics: ['czlowiek', 'zdrowie', 'zywienie', 'zycie-prywatne', 'miejsce-zamieszkania', 'edukacja', 'przyroda', 'nauka-technika', 'panstwo-spoleczenstwo'],
};
