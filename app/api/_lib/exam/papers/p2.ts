import type { ReviewLink } from '../../../../src/exam/types.js';
import { assemble } from '../build.js';
import type { ExamPaper } from '../paper.js';

// Arkusz 2, basic level. Every text is written for this paper and appears nowhere in the modules (src/exam/content.test.ts).

const link = (moduleId: string, page: string, titlePl: string): ReviewLink => ({ moduleId, target: `${moduleId}/${page}`, titlePl });

const INTERVIEW = link('kultura', 'sluchanie/kul-sl-1', 'Kultura: słuchanie, wybór odpowiedzi');
const CONVERSATIONS = link('zakupy', 'sluchanie/zak-sl-1', 'Zakupy: słuchanie, wybór odpowiedzi');
const NOTES = link('sport', 'sluchanie/sp-sl-1', 'Sport: słuchanie, uzupełnianie notatki');
const OFFERS = link('miejsce-zamieszkania', 'czytanie/dom-czyt-1', 'Miejsce zamieszkania: czytanie, dobieranie ogłoszeń');
const SHORT_TEXTS = link('sport', 'czytanie/sp-czyt-2', 'Sport: czytanie, krótkie teksty');
const POLISH_GAPS = link('edukacja', 'czytanie/edu-czyt-1', 'Edukacja: czytanie z uzupełnianiem luk');
const ARTICLE = link('nauka-technika', 'czytanie/nt-czyt-2', 'Nauka i technika: czytanie, wybór odpowiedzi');
const REMOVED = link('przyroda', 'czytanie/prz-czyt-2', 'Świat przyrody: wstawianie zdań w tekst');
const DIALOGUES = link('zywienie', 'srodki/zyw-sj-3', 'Żywienie: minidialogi');
const USED_TO = link('czlowiek', 'gramatyka/gram-2', 'Człowiek: used to, be used to');
const PERFECT = link('miejsce-zamieszkania', 'gramatyka/dom-g2', 'Miejsce zamieszkania: Present Perfect');
const FIRST_CONDITIONAL = link('edukacja', 'gramatyka/edu-g3', 'Edukacja: pierwszy okres warunkowy');

const { tasks, keys } = assemble([
  {
    part: 'listening',
    title: 'The boy who repairs music',
    instructionPl: 'Usłyszysz dwukrotnie wywiad z nastolatkiem, który naprawia stare instrumenty muzyczne. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania.',
    items: [
      { prompt: 'Jonah took the accordion home because he', options: ['wanted to give it to his family.', 'liked the box it was kept in.', 'was planning to repair it.'], answer: 'B', evidence: 'I took it home only because I liked the box', why: 'Jonah zabrał akordeon tylko ze względu na ładne pudełko. Chęć poznania mechanizmu przyszła dopiero po jego otwarciu.', review: INTERVIEW },
      { prompt: 'How did Mrs Bell help Jonah?', options: ['She repaired the accordion for him.', 'She found some useful videos for him.', 'She let him work at her place.'], answer: 'C', evidence: 'you can sit here until you’ve done it yourself', why: 'Pani Bell nie chciała naprawić akordeonu za Jonaha, ale pozwoliła mu pracować w swojej kuchni. Filmy oglądał wcześniej sam.', review: INTERVIEW },
      { prompt: 'What does Jonah find the most difficult?', options: ['giving people bad news', 'working slowly and carefully', 'paying for his tools'], answer: 'A', evidence: 'The worst moment is when I have to tell someone that their instrument can’t be saved.', why: 'Najtrudniej jest mu powiedzieć komuś, że instrumentu nie da się uratować. Żmudna praca go nie nudzi, a narzędzia kupuje używane.', review: INTERVIEW },
      { prompt: 'What does Jonah ask for in return for his work?', options: ['some old parts', 'a music lesson', 'a short performance'], answer: 'C', evidence: 'Everyone has to come back and play me one song.', why: 'Każdy właściciel musi wrócić i zagrać dla niego jeden utwór. To występ, a nie lekcja.', review: INTERVIEW },
      { prompt: 'After he leaves school, Jonah wants to', options: ['study violin making.', 'repair instruments in his free time.', 'open a workshop with a friend.'], answer: 'B', evidence: 'The instruments will stay for the weekends', why: 'Jonah będzie się uczył na pielęgniarza, a instrumenty zostawia sobie na weekendy. Szkoła lutnicza i warsztat to pomysły innych osób.', review: INTERVIEW },
    ],
  },
  {
    part: 'listening',
    title: 'Six recordings',
    instructionPl: 'Usłyszysz dwukrotnie sześć tekstów. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania. Zadanie 2.1 odnosi się do tekstu 1, zadanie 2.2 do tekstu 2 i tak dalej.',
    items: [
      { prompt: 'The man is phoning because he wants to', options: ['get his money back.', 'help another customer.', 'find out when his pizza will arrive.'], answer: 'B', evidence: 'there’s a little girl waiting for her cake', why: 'Mężczyzna dostał cudze zamówienie i chce, żeby tort trafił do Olivii. Zwrotu pieniędzy nie chce.', review: CONVERSATIONS },
      { prompt: 'The woman has left this message to', options: ['ask Mr Cole to bring an X-ray.', 'tell Mr Cole that the dentist is ill.', 'offer Mr Cole a different time.'], answer: 'C', evidence: 'Doctor Shah could see you at half past nine that morning instead', why: 'Wizyta nie może się odbyć o ustalonej godzinie, więc recepcjonistka proponuje inne terminy. Powodem jest brak wody, a nie choroba dentysty.', review: CONVERSATIONS },
      { prompt: 'The speaker’s main point is that the new coach', options: ['has been good for the team.', 'should be nicer to the players.', 'has put her in the wrong position.'], answer: 'A', evidence: 'Since then we’ve won six matches out of seven', why: 'Drużyna wygrywa, a mówczyni polubiła nową pozycję. Złościła się na trenera tylko na początku.', review: CONVERSATIONS },
      { prompt: 'This conversation takes place in', options: ['a café.', 'a lost property office.', 'a clothes shop.'], answer: 'C', evidence: 'I tried on three pairs of jeans over there', why: 'Chłopak przymierzał tu spodnie, a jego kurtka wisi z ceną wśród innych ubrań. W kawiarni i w biurze rzeczy znalezionych był wcześniej.', review: CONVERSATIONS },
      { prompt: 'The woman is talking to', options: ['her student.', 'her patient.', 'a member of her band.'], answer: 'B', evidence: 'I’d like you to get some good earplugs and come back in six months', why: 'Kobieta bada mężczyźnie słuch, daje mu zalecenia i umawia kontrolę. Mężczyzna gra w zespole, ale nie z nią.', review: CONVERSATIONS },
      { prompt: 'Marcus is phoning Ella to', options: ['suggest a job to her.', 'complain about his boss.', 'ask her to visit a sick friend.'], answer: 'A', evidence: 'They need somebody from Monday, and I’ve told my boss about you.', why: 'Marcus namawia Ellę, żeby zajęła miejsce koleżanki, która złamała rękę. O wypadku wspomina tylko po to, żeby wyjaśnić, skąd wolne miejsce.', review: CONVERSATIONS },
    ],
  },
  {
    part: 'listening',
    title: 'One Pot: a cooking competition',
    instructionPl: 'Usłyszysz dwukrotnie ogłoszenie radiowe dotyczące konkursu kulinarnego. Na podstawie informacji zawartych w nagraniu uzupełnij luki 3.1–3.4 w poniższej notatce. Luki należy uzupełnić w języku angielskim, używając maksymalnie pięciu wyrazów.',
    items: [
      { prompt: 'The competition will take place in the park ___ .', open: { maxWords: 5, lang: 'en' }, answer: ['behind the library', 'behind the town library', 'behind the city library', 'behind the local library', 'behind library', 'behind a library'], evidence: 'we’ll meet in the park behind the library', why: 'Konkurs miał być na rynku, ale trwa tam naprawa fontanny, dlatego odbędzie się w parku za biblioteką.', review: NOTES },
      { prompt: 'Each team has to bring ___ from home.', open: { maxWords: 5, lang: 'en' }, answer: ['a pot', 'their own pot', 'its own pot', 'their pot', 'its pot', 'own pot', 'a pot of their own', 'one pot', 'the pot', 'pot', 'a big pot', 'a large pot', 'one big pot', 'one large pot', 'their own big pot', 'their own large pot', 'a cooking pot', 'their own cooking pot'], evidence: 'one thing you must bring from home, and that’s your own pot', why: 'Warzywa i kuchenki zapewniają organizatorzy. Z domu trzeba przynieść tylko własny garnek.', review: NOTES },
      { prompt: 'One person in each team must be ___ .', open: { maxWords: 5, lang: 'en' }, answer: ['over sixty', 'over 60', 'over sixty years old', 'over 60 years old', 'over the age of sixty', 'over the age of 60', 'older than sixty', 'older than 60', 'older than sixty years old', 'older than 60 years old', 'older than sixty years', 'older than 60 years', 'more than sixty', 'more than 60', 'more than sixty years old', 'more than 60 years old', 'above sixty', 'above 60', 'above sixty years old', 'above 60 years old', 'above the age of sixty', 'above the age of 60', 'someone over sixty', 'someone over 60', 'somebody over sixty', 'somebody over 60', 'a person over sixty', 'a person over 60'], strict: true, evidence: 'one person in each team must be over sixty', why: 'W trzyosobowej drużynie jedna osoba musi mieć ponad sześćdziesiąt lat, na przykład babcia lub sąsiad.', review: NOTES },
      { prompt: 'The judges will be ___ .', open: { maxWords: 5, lang: 'en' }, answer: ['children from the primary school', 'children from a primary school', 'children from primary school', 'children from the local school', 'children from a local school', 'children from local primary school', 'primary school children', 'local primary school children', 'primary school pupils', 'primary school students', 'primary school kids', 'pupils from the primary school', 'pupils from a primary school', 'pupils from the local school', 'students from the primary school', 'students from a primary school', 'kids from the primary school', 'kids from a primary school', 'local children', 'local school children', 'local schoolchildren', 'schoolchildren', 'school children', 'children', 'the children', 'kids'], evidence: 'The judges will be children from the primary school', why: 'Oceniać będą dzieci z miejscowej podstawówki. Znany kucharz odmówił.', review: NOTES },
    ],
  },
  {
    part: 'reading',
    title: 'Workshops in town',
    instructionPl: 'Przeczytaj informacje o czterech osobach (4.1–4.4) oraz oferty warsztatów (A–F). Do każdej osoby dopasuj ofertę, która najlepiej odpowiada jej potrzebom. Dwie oferty zostały podane dodatkowo i nie pasują do żadnej osoby.',
    options: ['Bread Before Breakfast', 'Quick Hands', 'Five Dinners', 'Safe Plates', 'Green Medicine', 'Twelve Thirty'],
    texts: [
      { label: 'A', title: 'Bread Before Breakfast', body: 'Bakers start work while everyone else is asleep, and for one Saturday so will you. Come to the bakery in Hill Street at five in the morning and make a loaf from start to finish. At eight we sit down together and eat the first slices with butter. The price, £25, includes an apron that you can keep.' },
      { label: 'B', title: 'Quick Hands', body: 'A kitchen can be a dangerous place. At this two-hour meeting a paramedic will show you how to treat burns and cuts, and how to help somebody who can’t breathe because of a piece of food. You’ll practise everything on a special doll. It’s free, but please book early, as we take only twelve people.' },
      { label: 'C', title: 'Five Dinners', body: 'Tired of instant noodles? On five Tuesday evenings you’ll learn to make five dinners, each cheaper than a cup of coffee in town. We start with the basics, such as boiling rice and choosing the right knife, so nobody will laugh at your questions. One pan and one small cooker are all you’ll need at home.' },
      { label: 'D', title: 'Safe Plates', body: 'Eggs, milk, nuts, flour: for some people one slice of ordinary cake can mean a trip to hospital. Our cook, who has several food allergies herself, will teach you to replace such products without losing the taste. You watch her on your screen and work in your own kitchen. We’ll send you a shopping list three days before.' },
      { label: 'E', title: 'Green Medicine', body: 'Walk through Oakley Wood with a biologist and find out which plants people used to put in their tea when they had a cold or a stomach ache. We’ll pick some of them and make a hot drink over a fire. The walk takes four hours on Sunday, in any weather, so wear good shoes.' },
      { label: 'F', title: 'Twelve Thirty', body: 'Do you get up from your desk like a ninety-year-old? Every weekday at half past twelve our physiotherapist runs a short class for people who sit too much. In twenty-five minutes you’ll stretch your neck, shoulders and back. You don’t need sports clothes, and you’ll still have time for a sandwich.' },
    ],
    items: [
      { prompt: 'Natalie is moving into a student flat in September. The only thing she can make is toast, and she won’t have much money for food.', answer: 'C', evidence: 'each cheaper than a cup of coffee in town', why: 'Natalie potrzebuje podstaw i tanich dań. Oferta A też jest dla początkujących, ale uczy tylko pieczenia chleba i kosztuje 25 funtów.', review: OFFERS },
      { prompt: 'Ben wants to make a birthday cake for his sister, who can’t eat nuts or milk. He lives in a village and has no way of getting to town.', answer: 'D', evidence: 'You watch her on your screen and work in your own kitchen.', why: 'Zajęcia dotyczą alergii pokarmowych i odbywają się zdalnie, więc Ben nie musi nigdzie jechać.', review: OFFERS },
      { prompt: 'Olga works at a computer all day, and in the evening her back hurts. After work she looks after her baby, so she is only free at lunchtime.', answer: 'F', evidence: 'a short class for people who sit too much', why: 'Ćwiczenia pleców trwają 25 minut i zaczynają się o 12.30, czyli w przerwie na lunch.', review: OFFERS },
      { prompt: 'Mr Harris often cooks with his grandchildren. Last week one of them touched a hot pan, and he had no idea what to do.', answer: 'B', evidence: 'a paramedic will show you how to treat burns and cuts', why: 'Pan Harris chce umieć pomóc przy oparzeniu. Oferta E mówi o ziołach na przeziębienie i ból brzucha, a nie o wypadkach.', review: OFFERS },
    ],
  },
  {
    part: 'reading',
    title: 'Clubs you won’t find everywhere',
    instructionPl: 'Przeczytaj teksty o trzech szkolnych klubach (A–C). Do zdań 5.1–5.3 dopasuj właściwy tekst. Następnie uzupełnij luki 5.4–5.7 w wiadomości do kolegi zgodnie z treścią tekstów. Luki należy uzupełnić w języku polskim, używając maksymalnie sześciu wyrazów.',
    options: ['The Silent Club', 'The Cloud Club', 'The Bad Film Club'],
    texts: [
      { label: 'A', title: 'The Silent Club', body: 'Every Wednesday at lunchtime, thirty students walk into the old art room, put their phones in a basket and say nothing for forty minutes. They draw, knit, read or just look out of the window. Hana from Year 12 started the club because the canteen was so loud that she kept getting headaches. Teachers may come too, on one condition: they mustn’t mark any tests there. Last term the club had to move to a bigger room.' },
      { label: 'B', title: 'The Cloud Club', body: 'The members of this club meet on the school roof at a quarter past seven, before lessons. They photograph the sky, write down the temperature and try to say what the weather will be like. Every Friday they send their notes to a weather station in the next town, where scientists use them in their work. In winter there is free hot chocolate from the headteacher, who planned the last sports day with the club’s help.' },
      { label: 'C', title: 'The Bad Film Club', body: 'Why watch good films when there are so many terrible ones? Once a month the members choose the worst film they can find and show it in the gym. Laughing is allowed, but when the film is over, everyone has to name one thing they really liked, even if it was only somebody’s hat. There are no chairs in the gym, so take a cushion with you. You don’t need a ticket: just put a snack for everyone on the table by the door.' },
    ],
    items: [
      { prompt: 'The members have to say something positive.', answer: 'C', evidence: 'everyone has to name one thing they really liked', why: 'Po każdym złym filmie trzeba wymienić jedną rzecz, która się podobała.', review: SHORT_TEXTS },
      { prompt: 'The club was started because of a problem at school.', answer: 'A', evidence: 'the canteen was so loud that she kept getting headaches', why: 'Hana założyła klub, bo hałas w stołówce przyprawiał ją o ból głowy.', review: SHORT_TEXTS },
      { prompt: 'What the members do is useful to people outside the school.', answer: 'B', evidence: 'where scientists use them in their work', why: 'Z notatek uczniów korzystają naukowcy ze stacji meteorologicznej w sąsiednim mieście.', review: SHORT_TEXTS },
      { prompt: 'Cześć, Maks! W mojej nowej szkole są bardzo dziwne kluby. W jednym z nich uczniowie oddają telefony i przez czterdzieści minut muszą ___ .', open: { maxWords: 6, lang: 'pl' }, answer: ['milczeć', 'nic nie mówić', 'nie mówić', 'nie mówić ani słowa', 'nie mówić nic', 'nie rozmawiać', 'nie rozmawiać ze sobą', 'nie odzywać się', 'nie odzywać się do siebie', 'nie odzywać się ani słowem', 'się nie odzywać', 'być cicho', 'siedzieć cicho', 'zachować ciszę', 'zachowywać ciszę', 'zachować milczenie', 'siedzieć w ciszy', 'siedzieć w milczeniu', 'siedzieć w zupełnej ciszy', 'być w ciszy', 'pozostać w ciszy', 'wytrzymać w ciszy', 'spędzić w ciszy'], evidence: 'say nothing for forty minutes', why: 'Członkowie Silent Club przez czterdzieści minut nic nie mówią. Rysowanie czy czytanie nie jest obowiązkowe.', review: POLISH_GAPS },
      { prompt: 'Nauczyciele też mogą tam przyjść, ale nie wolno im ___ .', open: { maxWords: 6, lang: 'pl' }, answer: ['sprawdzać testów', 'sprawdzać sprawdzianów', 'sprawdzać klasówek', 'sprawdzać kartkówek', 'sprawdzać prac', 'sprawdzać prac uczniów', 'sprawdzać prac klasowych', 'sprawdzać żadnych testów', 'sprawdzać żadnych sprawdzianów', 'sprawdzać tam testów', 'sprawdzać tam sprawdzianów', 'sprawdzać tam żadnych testów', 'sprawdzać tam żadnych sprawdzianów', 'sprawdzać testy', 'sprawdzać sprawdziany', 'tam sprawdzać testów', 'tam sprawdzać sprawdzianów', 'tam sprawdzać klasówek', 'oceniać testów', 'oceniać sprawdzianów', 'oceniać klasówek', 'oceniać prac', 'oceniać prac uczniów', 'oceniać żadnych testów', 'oceniać żadnych sprawdzianów', 'oceniać tam testów', 'oceniać tam sprawdzianów', 'poprawiać testów', 'poprawiać sprawdzianów', 'poprawiać klasówek', 'poprawiać prac'], evidence: 'they mustn’t mark any tests there', why: 'Mark a test to „sprawdzać, oceniać test”, a mustn’t oznacza zakaz.', review: POLISH_GAPS },
      { prompt: 'Klub chmur nie jest dla mnie, bo spotyka się na dachu szkoły ___ , a ja lubię pospać.', open: { maxWords: 6, lang: 'pl' }, answer: ['przed lekcjami', 'kwadrans po siódmej', 'o 7:15', 'o 7.15', 'o siódmej piętnaście', 'piętnaście po siódmej', '15 po siódmej', '15 minut po siódmej', 'piętnaście minut po siódmej', 'kwadrans po 7', 'o kwadrans po siódmej', 'o 7:15 rano', 'o 7.15 rano', 'o siódmej piętnaście rano', 'kwadrans po siódmej rano', 'o 7:15 przed lekcjami', 'o 7.15 przed lekcjami', 'o 7:15, przed lekcjami', 'o 7.15, przed lekcjami', 'kwadrans po siódmej, przed lekcjami', 'kwadrans po siódmej przed lekcjami', 'rano przed lekcjami', 'rano, przed lekcjami', 'jeszcze przed lekcjami', 'przed rozpoczęciem lekcji', 'przed pierwszą lekcją', 'przed zajęciami', 'przed szkołą', 'wcześnie rano', 'bardzo wcześnie rano', 'bardzo wcześnie', 'wcześnie'], evidence: 'meet on the school roof at a quarter past seven, before lessons', why: 'Klub zbiera się przed lekcjami, o 7.15. A quarter past seven to kwadrans po siódmej, a nie za kwadrans siódma.', review: POLISH_GAPS },
      { prompt: 'Najbardziej podoba mi się klub złych filmów. W sali nie ma krzeseł, więc na każdy seans muszę zabrać ___ .', open: { maxWords: 6, lang: 'pl' }, answer: ['poduszkę', 'poduszkę do siedzenia', 'swoją poduszkę', 'własną poduszkę', 'ze sobą poduszkę', 'poduszkę ze sobą', 'z domu poduszkę', 'poduszkę z domu', 'jakąś poduszkę', 'jedną poduszkę', 'małą poduszkę', 'poduszkę na podłogę', 'poduszkę i przekąskę', 'poduszkę i przekąski', 'poduszkę i coś do jedzenia', 'poduszkę oraz przekąskę', 'przekąskę i poduszkę', 'poduszkę i przekąskę dla wszystkich', 'poduszkę, żeby na niej usiąść', 'poduszkę, na której usiądę'], evidence: 'There are no chairs in the gym, so take a cushion with you.', why: 'Cushion to poduszka do siedzenia. Przekąska jest zamiast biletu, a nie zamiast krzesła.', review: POLISH_GAPS },
    ],
  },
  {
    part: 'reading',
    title: 'Sixty sips before noon',
    instructionPl: 'Przeczytaj tekst. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią tekstu.',
    texts: [
      {
        body: `Most of us turn on the tap, fill a glass and don’t think about it any more. Elena Marsh takes a small sip, keeps it in her mouth for four seconds and spits it out. Then she writes down a number. She does this up to sixty times before noon, and she is paid for it. Elena works for a company that supplies tap water to three towns, and her tongue notices things that its machines sometimes miss.

She never planned to do it. After studying geography, she took a temporary job in the company’s call centre, where she talked to angry customers. One day a whole street complained that their water tasted of cucumber. The engineers found nothing wrong and wanted to forget about it. Elena asked for a glass, tried it and said, “It isn’t cucumber. It’s an old garden hose.” She was right: somebody had connected one to a pipe. The following week the company offered her a place in its laboratory.

The work changes your life more than you might think. On working days Elena can’t have coffee, garlic or spicy food until she has tasted the last glass, and she has given up perfume for good. “People feel sorry for me because of the coffee,” she says. “In fact, I stopped missing it after a month. What I really hate is catching a cold. With a blocked nose I’m no use to anybody, so in winter I run away from everyone who sneezes.”

Could anybody learn to do it? Every spring Elena visits schools with four bottles and asks people to describe what they taste. Teachers, she says, usually look at one another first and then answer, “It’s just water.” Children don’t wait for anyone’s opinion. They talk about coins, snow or an old swimming pool. “Their tongues are no better than ours,” she explains. “They simply aren’t afraid of sounding silly.”

Of course, she is often asked which water is the best, and people expect the name of something expensive. Elena once did a test at her own birthday party. She poured tap water into elegant glass bottles and costly mineral water into a plastic jug. Nearly all her friends praised the water from the bottles and left the jug almost full. “They were drinking with their eyes,” she laughs.

Elena knows that one day a machine may take her place, but she doesn’t lose any sleep over it. A new one arrives every few years, and for some months the company compares its results with hers. So far each of them has been excellent at finding what it was told to look for. “But nobody had told them about garden hoses,” says Elena and reaches for the next glass.`,
      },
    ],
    items: [
      { prompt: 'Elena was offered her present job because she had', options: ['finished a course in geography.', 'solved a problem for the company.', 'complained about the water in her street.', 'repaired a broken pipe.'], answer: 'B', evidence: 'The following week the company offered her a place in its laboratory.', why: 'Elena odgadła, skąd dziwny smak wody, i tydzień później dostała propozycję pracy w laboratorium. Po studiach pracowała najpierw w biurze obsługi klienta.', review: ARTICLE },
      { prompt: 'What does Elena like least about her work?', options: ['She has to do without coffee.', 'She can’t use perfume.', 'She can’t do it properly when she has a cold.', 'She can’t eat what she likes at weekends.'], answer: 'C', evidence: 'What I really hate is catching a cold.', why: 'Najgorsze jest dla niej przeziębienie: z zatkanym nosem nie czuje smaku i nie może pracować. Za kawą przestała tęsknić po miesiącu.', review: ARTICLE },
      { prompt: 'According to Elena, children', options: ['say what they really think.', 'can taste more than adults.', 'repeat what their friends say.', 'don’t like the taste of tap water.'], answer: 'A', evidence: 'They simply aren’t afraid of sounding silly.', why: 'Dzieci nie boją się powiedzieć czegoś dziwnego. Smak mają nie lepszy niż dorośli: „no better than ours”.', review: ARTICLE },
      { prompt: 'The test at the party showed that Elena’s friends', options: ['knew a lot about mineral water.', 'didn’t like drinking water.', 'recognised the tap water at once.', 'judged the water by the way it was served.'], answer: 'D', evidence: 'They were drinking with their eyes', why: 'Goście chwalili kranówkę, bo stała w eleganckich butelkach, a drogą wodę z plastikowego dzbanka zostawili.', review: ARTICLE },
      { prompt: 'In the last paragraph, Elena suggests that the machines', options: ['will soon take her job.', 'don’t notice unexpected things.', 'cost the company too much.', 'break down after a few months.'], answer: 'B', evidence: 'But nobody had told them about garden hoses', why: 'Maszyna znajduje tylko to, czego kazano jej szukać. Elena się nie boi, że szybko straci pracę.', review: ARTICLE },
    ],
  },
  {
    part: 'reading',
    title: 'Cold feet, warm hearts',
    instructionPl: 'Przeczytaj tekst, z którego usunięto cztery zdania. Wpisz w luki 7.1–7.4 litery, którymi oznaczono brakujące zdania (A–E), tak aby otrzymać spójny i logiczny tekst. Jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej luki.',
    options: ['That is exactly what happened three winters ago.', 'So they decided to let a football match give the answer.', 'For this reason it is now played in summer.', 'The goalkeeper of the west team, for example, is seventy-nine.', 'When it is all gone, they paint the lines with beetroot juice.'],
    texts: [
      {
        body: `For most of the year nothing much happens in Kaldvik, a village of two hundred people in the north of Norway. Then, on the first Sunday in February, somebody rings the church bell, and everyone walks down to the frozen lake with a shovel. They have two hours to clear away the snow. [[7.1]] By noon there is a real pitch on the ice, with goals made of old fishing nets.

The tradition is older than anyone in the village. In 1931 the people from the two sides of the lake couldn’t agree where to build a new school. They argued about it for a whole year. [[7.2]] The east side won, and the school stands there to this day. Nobody remembers the score, although people from the west still say that the last goal shouldn’t have counted.

The rules are a little unusual. The players wear ordinary winter boots, and the match has three parts instead of two, so that everybody can warm up twice with a bowl of fish soup. There is also no age limit. [[7.3]] “She hardly moves,” her grandson admits, “but she shouts so loudly that people are afraid to shoot.”

Of course, safety comes first. A week before the match two fishermen check the ice in thirty places, and if it is too thin in just one of them, nobody is allowed to step on it. [[7.4]] The villagers didn’t give up, though. They carried tables into the school and played the match with their fingers and a button. “It was the loudest game we have ever had,” says the mayor. “But I still prefer cold feet.”`,
      },
    ],
    items: [
      { answer: 'E', evidence: 'They have two hours to clear away the snow.', why: '„It” to śnieg z poprzedniego zdania. Gdy go nie ma, można namalować linie boiska.', review: REMOVED },
      { answer: 'B', evidence: 'The east side won, and the school stands there to this day.', why: 'Przed luką jest spór, po niej wynik meczu, więc brakuje zdania o tym, że mecz miał ten spór rozstrzygnąć.', review: REMOVED },
      { answer: 'D', evidence: 'There is also no age limit.', why: 'Wiek bramkarki to przykład na brak limitu wieku, a „she” w następnym zdaniu odnosi się właśnie do niej.', review: REMOVED },
      { answer: 'A', evidence: 'They carried tables into the school', why: '„That” to zbyt cienki lód. Dalej tekst opowiada w czasie przeszłym o tamtej zimie. Zdanie C nie pasuje: mecz nadal odbywa się w lutym.', review: REMOVED },
    ],
  },
  {
    part: 'language',
    title: 'Dialogi',
    instructionPl: 'Uzupełnij poniższe minidialogi (8.1–8.3). Wybierz spośród podanych odpowiedzi tę, która najlepiej uzupełnia lukę.',
    items: [
      { prompt: 'X: I’m taking my driving test tomorrow morning.\nY: ___ I’m sure you’ll pass.', options: ['I’ll keep my fingers crossed.', 'Congratulations!', 'It serves you right.'], answer: 'A', why: 'Egzamin dopiero będzie, więc życzymy powodzenia: „trzymam kciuki”. Congratulations mówimy po sukcesie.', review: DIALOGUES },
      { prompt: 'X: ___\nY: Go straight on and turn left at the chemist’s.', options: ['How far is the post office?', 'What’s the post office like?', 'How do I get to the post office?'], answer: 'C', why: 'Odpowiedź wskazuje drogę, więc pytanie brzmi: jak tam dojść? How far pyta o odległość.', review: DIALOGUES },
      { prompt: 'X: I can’t stand people who talk in the cinema.\nY: ___ It drives me mad.', options: ['I don’t mind it.', 'Neither can I.', 'So can I.'], answer: 'B', why: 'Zgadzamy się ze zdaniem przeczącym z can’t, dlatego Neither can I. So can I pasuje tylko do zdania twierdzącego.', review: DIALOGUES },
    ],
  },
  {
    part: 'language',
    title: 'Jeden wyraz, dwa zdania',
    instructionPl: 'Z podanych odpowiedzi (A–C) wybierz tę, która poprawnie uzupełnia luki w obydwu zdaniach (9.1–9.4).',
    items: [
      { prompt: 'Could you ___ the table, please? Dinner is almost ready.\nMy aunt gave us a ___ of six glasses as a wedding present.', options: ['lay', 'set', 'pack'], answer: 'B', why: 'Set the table to „nakryć do stołu”, a a set of glasses to „komplet szklanek”. Lay pasuje tylko do pierwszego zdania.' },
      { prompt: 'These brown shoes don’t ___ your black trousers.\nWe watched the ___ on a big screen in the park.', options: ['match', 'suit', 'game'], answer: 'A', why: 'Match jako czasownik to „pasować do czegoś”, a jako rzeczownik „mecz”. Game pasuje tylko do drugiego zdania.' },
      { prompt: 'What ___ of music do you usually listen to?\nIt was very ___ of you to carry my bags.', options: ['type', 'nice', 'kind'], answer: 'C', why: 'Kind jako rzeczownik to „rodzaj”, a jako przymiotnik „uprzejmy, miły”. Nice pasuje tylko do drugiego zdania.' },
      { prompt: 'Turn ___ at the traffic lights and you’ll see the museum.\nWe need to go shopping. There isn’t any milk ___ in the fridge.', options: ['right', 'left', 'back'], answer: 'B', why: 'Left to „w lewo”, ale też „pozostały”: there isn’t any milk left znaczy, że mleko się skończyło.' },
    ],
  },
  {
    part: 'language',
    title: 'Ciasto cioci Rosy',
    instructionPl: 'Przeczytaj tekst składający się z trzech kolejnych zdań (10.1–10.3). Uzupełnij każdą lukę jednym wyrazem, tak aby powstał spójny i logiczny tekst. Wymagana jest pełna poprawność gramatyczna i ortograficzna.',
    items: [
      { prompt: 'In our street, my aunt Rosa is famous ___ her delicious apple cake.', open: { maxWords: 1, lang: 'en' }, answer: ['for'], why: 'Famous łączy się z przyimkiem for: znany z czegoś.' },
      { prompt: 'She has been baking it every Sunday ___ 1995, when a neighbour gave her the recipe.', open: { maxWords: 1, lang: 'en' }, answer: ['since'], why: 'Przy Present Perfect Continuous since wskazuje początek: od 1995 roku. For podaje, jak długo coś trwa.', review: PERFECT },
      { prompt: 'Last winter she finally taught me how to make it, and now my cake is almost as good ___ hers.', open: { maxWords: 1, lang: 'en' }, answer: ['as'], why: 'Porównanie as + przymiotnik + as: prawie tak dobre jak jej. Than stoi po stopniu wyższym.' },
    ],
  },
  {
    part: 'language',
    title: 'Tłumaczenie fragmentów',
    instructionPl: 'Uzupełnij zdania 11.1–11.3. Przetłumacz na język angielski fragmenty podane w nawiasach, tak aby otrzymać zdania logiczne i gramatycznie poprawne. W każdą lukę możesz wpisać maksymalnie cztery wyrazy. Wymagana jest pełna poprawność gramatyczna i ortograficzna.',
    items: [
      { prompt: '___ (Czy kiedykolwiek byłeś) to Scotland?', open: { maxWords: 4, lang: 'en' }, answer: ['Have you ever been'], why: 'O doświadczenia bez podania czasu pytamy w Present Perfect: Have you ever been to…?', review: PERFECT },
      { prompt: 'My brother is not ___ (przyzwyczajony do wstawania) so early.', open: { maxWords: 4, lang: 'en' }, answer: ['used to getting up', 'accustomed to getting up', 'used to rising'], why: 'Po be used to, „być przyzwyczajonym do”, stoi czasownik z końcówką -ing.', review: USED_TO },
      { prompt: 'We’ll have lunch in the garden if it ___ (nie będzie padać).', open: { maxWords: 4, lang: 'en' }, answer: ['doesn’t rain', 'does not rain', 'isn’t raining', 'is not raining', 'isn’t going to rain'], why: 'Po if mówimy o przyszłości w czasie teraźniejszym, dlatego won’t rain jest tu błędem.', review: FIRST_CONDITIONAL },
    ],
  },
]);

const line = (voice: string, speaker: string, text: string) => ({ voice, speaker, text });

export const p2: ExamPaper = {
  id: 'p2',
  level: 'P',
  number: 2,
  free: false,
  // Shown to learners once a teacher has sat it against the clock.
  released: false,
  tasks,
  keys,
  pauses: { again: 30, next: 35 },
  recordings: [
    {
      task: 1,
      readingSeconds: 60,
      texts: [
        {
          label: 'Wywiad',
          lines: [
            line('gb-f-2', 'Presenter', 'My guest this afternoon is Jonah Reed. He’s seventeen, and if there’s a broken violin or a silent old guitar in your attic, he’s the person to call. Jonah, how did it all begin?'),
            line('gb-m-1', 'Jonah', 'People expect me to say that I come from a musical family, but nobody at home plays anything. When I was thirteen, I found an accordion next to the rubbish bins behind our block. I took it home only because I liked the box. It was red, with a golden lock. Then I opened the accordion, saw hundreds of tiny parts and wanted to know how they worked together.'),
            line('gb-f-2', 'Presenter', 'And did you manage to repair it?'),
            line('gb-m-1', 'Jonah', 'Not on my own. I took it to pieces on my bedroom floor and couldn’t put it back together. I’d found some videos, but they were all about different models. In the end I went to see Mrs Bell, who used to repair pianos in our town. She was eighty-one then. She said, “I’m not going to do it for you, but you can sit here until you’ve done it yourself.” So I sat in her kitchen every Saturday for three months. When the accordion finally made a sound, I ran out in my socks to tell the neighbours.'),
            line('gb-f-2', 'Presenter', 'You’ve repaired over forty instruments since then. What’s the hardest part?'),
            line('gb-m-1', 'Jonah', 'It isn’t the work itself. I can spend five hours on one tiny screw, and I don’t get bored. The tools aren’t a problem either, because I buy them second-hand. The worst moment is when I have to tell someone that their instrument can’t be saved. In May a man came with his grandfather’s trumpet. A car had driven over it. He just nodded and put it back in his bag, and I didn’t sleep well that night.'),
            line('gb-f-2', 'Presenter', 'Do people pay you?'),
            line('gb-m-1', 'Jonah', 'They pay for the new parts. For my work I ask for something different. Everyone has to come back and play me one song. It doesn’t have to be good. A lady of ninety played me the song from her wedding, on a banjo that nobody had touched for fifty years. That was better than money.'),
            line('gb-f-2', 'Presenter', 'You’re leaving school next summer. Will this become your job?'),
            line('gb-m-1', 'Jonah', 'Everybody asks me that. My music teacher has already given me the form for a college where they teach you to make violins, and a friend keeps saying that we should open a workshop together. But I’m going to train as a nurse. I like repairing things, but I like looking after people even more. The instruments will stay for the weekends. If I had to do it every day for money, I’d probably stop enjoying it.'),
            line('gb-f-2', 'Presenter', 'And the accordion?'),
            line('gb-m-1', 'Jonah', 'It’s on my shelf, in its red box. I still can’t play it.'),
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
            line('gb-f-3', 'Woman', 'Good evening, Corner Pizza. How can I help you?'),
            line('gb-m-2', 'Man', 'Hello. I ordered a small mushroom pizza an hour ago.'),
            line('gb-f-3', 'Woman', 'Oh, I’m sorry. Hasn’t it arrived yet?'),
            line('gb-m-2', 'Man', 'Well, something has. I’ve got four large pizzas here, and a birthday cake with the name Olivia on it.'),
            line('gb-f-3', 'Woman', 'Oh no! I’m terribly sorry. I can give you your money back right now.'),
            line('gb-m-2', 'Man', 'No, no, that’s not the reason I’m ringing. I’ve had a sandwich, so I’m fine. But somewhere in this town there’s a little girl waiting for her cake. Could you call the driver and tell him to come back here?'),
            line('gb-f-3', 'Woman', 'Of course, straight away. And he’ll bring you your mushroom pizza as well.'),
            line('gb-m-2', 'Man', 'There’s no hurry. Olivia first.'),
          ],
        },
        {
          label: 'Tekst 2',
          lines: [
            line('gb-f-1', 'Receptionist', 'Good morning. This is a message for Mr Daniel Cole from the Park Street dental surgery. You were going to see Doctor Shah on Wednesday at a quarter past two. I’m afraid the water in our building will be turned off that afternoon, so we can’t see anyone after twelve. Doctor Shah could see you at half past nine that morning instead, or at a quarter past two on Friday. We know that your tooth hurts, so we don’t want you to wait any longer than that. Please ring us before five o’clock today and tell us which day you prefer. And you needn’t bring your X-ray, because we’ve already got it. Thank you, and goodbye.'),
          ],
        },
        {
          label: 'Tekst 3',
          lines: [
            line('us-f-1', 'Girl', 'When our volleyball coach moved to another city, some of us cried. She brought us biscuits, she remembered our birthdays, and she never raised her voice. The new one, Mr Grant, doesn’t smile much. At his first training session he made us run for twenty minutes, and then he changed everybody’s position. I’d always played at the front, and he put me at the back. I was furious. That was in September. Since then we’ve won six matches out of seven, and I actually love it at the back, because I can see the whole game from there. I still miss the biscuits. But I’ve learned that the nicest coach isn’t always the best one.'),
          ],
        },
        {
          label: 'Tekst 4',
          lines: [
            line('gb-m-1', 'Boy', 'Excuse me, have you found a green jacket? I was here about an hour ago.'),
            line('gb-f-2', 'Woman', 'I don’t think so. Where did you leave it?'),
            line('gb-m-1', 'Boy', 'I tried on three pairs of jeans over there, and I hung my jacket on the door. I’ve already been back to the café and to the lost property office at the station, and nobody has seen it.'),
            line('gb-f-2', 'Woman', 'Let me think. My colleague cleared that corner at four o’clock and put everything back in its place.'),
            line('gb-m-1', 'Boy', 'But my jacket isn’t new. It’s got a hole in the sleeve!'),
            line('gb-f-2', 'Woman', 'Wait a minute. Is that yours, by the window, between the two raincoats?'),
            line('gb-m-1', 'Boy', 'Yes! And look, somebody has put a price on it. Forty pounds!'),
            line('gb-f-2', 'Woman', 'Oh dear, I’m so sorry. You’re lucky that nobody’s bought it.'),
            line('gb-m-1', 'Boy', 'I only paid fifteen for it. Maybe I should leave it there!'),
          ],
        },
        {
          label: 'Tekst 5',
          lines: [
            line('gb-f-1', 'Woman', 'You can take the headphones off now. Thank you. You pressed the button at almost all the right moments.'),
            line('us-m-1', 'Man', 'Almost?'),
            line('gb-f-1', 'Woman', 'You missed the highest sounds on the left side. You told me that you play the drums, didn’t you?'),
            line('us-m-1', 'Man', 'Yes, since I was ten. Our band practises three times a week in my uncle’s garage.'),
            line('gb-f-1', 'Woman', 'And do you ever wear anything in your ears?'),
            line('us-m-1', 'Man', 'No. The others would laugh at me.'),
            line('gb-f-1', 'Woman', 'Then they need to come here as well. It’s nothing serious yet, but it could get worse. I’d like you to get some good earplugs and come back in six months, so that I can check you again.'),
            line('us-m-1', 'Man', 'Can I still play at concerts?'),
            line('gb-f-1', 'Woman', 'Of course. I’m not telling you to stop. I just want you to hear the applause.'),
          ],
        },
        {
          label: 'Tekst 6',
          lines: [
            line('gb-m-2', 'Marcus', 'Hi, Ella, it’s Marcus. I’ve just finished my second week at the adventure park. The pay isn’t great, I get up at six, and yesterday a little boy was sick on my shoes. And you know what? I’ve never laughed so much in my life. Listen, the girl I work with has broken her arm. She’s all right, but she won’t be back this summer. They need somebody from Monday, and I’ve told my boss about you. He’s really nice, and he’d like to meet you on Saturday. You don’t need any experience, because they train everyone, and lunch is free. Think about it and call me tonight, OK? Oh, and if you come, wear old shoes.'),
          ],
        },
      ],
    },
    {
      task: 3,
      readingSeconds: 45,
      texts: [
        {
          label: 'Ogłoszenie',
          lines: [
            line('us-m-1', 'Presenter', 'Good morning! You’re listening to Riverside Radio, and this is for everyone who has ever said, “My soup is better than the soup in that restaurant.” Now you can prove it. On Sunday, the fifteenth of June, our town is holding its first One Pot cooking competition.'),
            line('us-m-1', 'Presenter', 'The rules are simple. You cook a meal for six people, in one pot, in ninety minutes. We wanted to do it in the market square, but the fountain there is being repaired, so we’ll meet in the park behind the library. The cookers will be ready at ten o’clock.'),
            line('us-m-1', 'Presenter', 'You don’t have to buy any food. When you arrive, you’ll get a box of vegetables from local farmers. Every box is the same, and nobody knows what will be inside. But there’s one thing you must bring from home, and that’s your own pot. The bigger, the better!'),
            line('us-m-1', 'Presenter', 'You can’t enter alone. We’re looking for teams of three, and here’s the interesting part: one person in each team must be over sixty. So talk to your grandparents, or knock on a neighbour’s door.'),
            line('us-m-1', 'Presenter', 'And who will choose the winners? We asked a famous chef, but he was too busy, and we’ve found somebody more honest. The judges will be children from the primary school. So be careful with the onions!'),
            line('us-m-1', 'Presenter', 'The winning dish will be on the menu of the Blue Door café for a whole month. If you’d like to take part, send us an email with the three names by Friday, the sixth of June. We’ve only got room for twenty teams. Good luck!'),
          ],
        },
      ],
    },
  ],
  writing: {
    level: 'P',
    type: 'Wpis na blogu',
    promptPl: 'Niedawno zgubiłeś(-aś) ważną dla siebie rzecz i odzyskałeś(-aś) ją dzięki pomocy nieznajomej osoby. Opowiedz o tym we wpisie na blogu.',
    bullets: [
      'Napisz, co zgubiłeś(-aś), i wyjaśnij, dlaczego ta rzecz jest dla Ciebie ważna.',
      'Opisz, jak szukałeś(-aś) tej rzeczy.',
      'Przedstaw osobę, która Ci pomogła, i okoliczności, w jakich odzyskałeś(-aś) zgubę.',
      'Doradź czytelnikom bloga, co mogą zrobić, aby nie stracić ważnych dla siebie rzeczy.',
    ],
  },
  models: [
    `Hi everyone!

Last Tuesday I lost my grandfather’s watch. It’s old and it doesn’t even show the right time, but he wore it every day, so for me it’s the most important thing I own.

I looked everywhere. First I checked all my pockets and my school bag, and then I walked all the way back to the swimming pool. In the end I put up notices at three bus stops.

On Thursday a woman who had read one of them called me. She drives the number 8 bus, and she had found the watch under a seat. She brought it to my house after work and didn’t want any money, only a cup of tea!

So here’s my advice: always look at your seat before you get off, and put a piece of paper with your phone number next to the things you love.

XYZ`,
  ],
  topics: ['kultura', 'zywienie', 'zdrowie', 'sport', 'zakupy', 'praca', 'edukacja', 'zycie-prywatne', 'przyroda', 'nauka-technika'],
};
