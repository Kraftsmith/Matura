import type { ReviewLink } from '../../../../src/exam/types.js';
import { assemble } from '../build.js';
import type { ExamPaper } from '../paper.js';

// Arkusz 2, extended level. Every text is written for this paper and appears nowhere in the modules (src/exam/content.test.ts).

const link = (moduleId: string, page: string, titlePl: string): ReviewLink => ({ moduleId, target: `${moduleId}/${page}`, titlePl });

const INTERVIEW = link('miejsce-zamieszkania', 'sluchanie/dom-sl-2', 'Miejsce zamieszkania: słuchanie, wybór odpowiedzi');
const SPEAKERS = link('czlowiek', 'sluchanie/czl-sl-4', 'Człowiek: słuchanie, pięć wypowiedzi');
const SENTENCES = link('podroze', 'sluchanie/pod-sl-2', 'Podróżowanie: słuchanie, uzupełnianie zdań');
const STORY = link('kultura', 'czytanie/kul-czyt-2', 'Kultura: czytanie, wybór odpowiedzi');
const REMOVED = link('edukacja', 'czytanie/edu-czyt-3', 'Edukacja: wstawianie zdań w tekst');
const MATCHING = link('zakupy', 'czytanie/zak-czyt-3', 'Zakupy i usługi: czytanie, dobieranie');
const POLISH_GAPS = link('przyroda', 'czytanie/prz-czyt-1', 'Świat przyrody: czytanie z uzupełnianiem luk');
const PAST_PERFECT = link('zycie-prywatne', 'gramatyka/zp-g1', 'Życie prywatne: Past Perfect');
const HIGH_TIME = link('zdrowie', 'gramatyka/zd-g1', 'Zdrowie: it’s high time');
const THE_MORE = link('sport', 'gramatyka/sp-g1', 'Sport: the more… the more…');
const PASSIVE = link('kultura', 'gramatyka/kul-g1', 'Kultura: strona bierna z is believed to');

const { tasks, keys } = assemble([
  {
    part: 'listening',
    title: 'A roof for strangers',
    instructionPl: 'Usłyszysz dwukrotnie wywiad z kobietą, która odnawia opuszczone schroniska górskie. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania.',
    items: [
      { prompt: 'Isla decided to repair her first hut because', options: ['one of her friends had been hurt there.', 'she wanted a more exciting job than accounting.', 'the state of the building had made her angry.', 'she had always been interested in old houses.'], answer: 'C', evidence: 'somebody built this to keep people dry, and somebody else just let it fall down', why: 'Isla leżała całą noc zła, że ktoś pozwolił schronisku popaść w ruinę. Nikomu nic się tam nie stało.', review: INTERVIEW },
      { prompt: 'Isla’s first wall fell down because', options: ['her method did not suit the conditions.', 'the shepherd had given her bad advice.', 'she had used the stones from the old walls.', 'she had not read enough about building.'], answer: 'A', evidence: 'water gets into everything and freezes, and a wall has to be able to move a little', why: 'Mur z cementem był zbyt sztywny na górskie mrozy. Książek Isla przeczytała aż czterdzieści, a pasterz odezwał się dopiero wtedy, gdy mur już stał.', review: INTERVIEW },
      { prompt: 'Isla has come to like the way materials are transported now because it', options: ['allows her to plan the work precisely.', 'is quicker than using ponies.', 'gives jobs to local people.', 'makes walkers respect the huts.'], answer: 'D', evidence: 'whoever has carried a plank for three hours will never scratch their name on it', why: 'Kto sam niósł deskę, ten jej nie zniszczy. Ten sposób jest powolny i nieprzewidywalny, więc odpowiedzi A i B są sprzeczne z nagraniem.', review: INTERVIEW },
      { prompt: 'The woman who spoke at the village meeting was upset because', options: ['she hoped to live in the hut again.', 'the locals had not been told in time.', 'she had not been paid for the hut.', 'the landowners had supported the plan.'], answer: 'B', evidence: 'She was against being the last to hear about it.', why: 'Kobieta nie sprzeciwiała się remontowi, tylko temu, że dowiedziała się o nim ostatnia.', review: INTERVIEW },
      { prompt: 'What was the problem with last summer’s visitors to the smallest hut?', options: ['They had not booked their stay.', 'They left their rubbish behind.', 'They took some equipment away.', 'Far too many of them came at once.'], answer: 'D', evidence: 'there were sixty people queueing for a place that sleeps six', why: 'Goście byli uprzejmi i zabrali śmieci, ale przyszło ich dziesięć razy więcej, niż jest miejsc. Rezerwacji w ogóle się tam nie prowadzi.', review: INTERVIEW },
      { prompt: 'What are Isla’s plans for the future?', options: ['to let younger people make the decisions', 'to give up working on the huts', 'to open a school for builders', 'to describe her experience in a book'], answer: 'A', evidence: 'each hut gets two keepers, people in their twenties mostly, and they decide', why: 'O książce i szkole mówią inni. Isla oddaje decyzje młodym opiekunom, ale nadal będzie pomagać.', review: INTERVIEW },
    ],
  },
  {
    part: 'listening',
    title: 'Good advice, ignored',
    instructionPl: 'Usłyszysz dwukrotnie pięć wypowiedzi na temat rady, której ktoś nie posłuchał. Do każdej wypowiedzi (2.1–2.5) dopasuj odpowiadające jej zdanie (A–F). Jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.',
    options: [
      'This speaker gained something other than what they had planned.',
      'This speaker admits that the advice was right.',
      'This speaker discovered that the adviser had once made a similar choice.',
      'This speaker ignored the advice in order to help someone.',
      'This speaker now gives the same advice to other people.',
      'This speaker got the advice from people who knew little about the matter.',
    ],
    items: [
      { prompt: 'Speaker 1', answer: 'D', evidence: 'I drove him to his front door', why: 'Kierowca zjechał z trasy, żeby starszy pan nie musiał iść w śniegu. Stracił dniówkę, ale rady wcale nie uznaje za słuszną.', review: SPEAKERS },
      { prompt: 'Speaker 2', answer: 'A', evidence: 'that’s the band I play in now', why: 'Mówczyni chciała nauczyć się fińskiego, a zyskała zespół. Rada pochodziła od ciotki, która uczy języków, więc zdanie F nie pasuje.', review: SPEAKERS },
      { prompt: 'Speaker 3', answer: 'C', evidence: 'He’d walked out of the post office at twenty-four', why: 'Ojciec, który odradzał rzucenie pracy, sam zrobił to w młodości.', review: SPEAKERS },
      { prompt: 'Speaker 4', answer: 'F', evidence: 'not one of them had ever been further north than Newcastle', why: 'Doradcy straszyli północą, a żaden z nich tam nie był.', review: SPEAKERS },
      { prompt: 'Speaker 5', answer: 'B', evidence: 'If I’d listened, I’d still have a best friend.', why: 'Mówiący przyznaje, że wspólne mieszkanie zniszczyło przyjaźń. Zdanie E myli: bratu nie powtórzył tej rady, tylko odmówił odpowiedzi.', review: SPEAKERS },
    ],
  },
  {
    part: 'listening',
    title: 'An orchestra on the road',
    instructionPl: 'Usłyszysz dwukrotnie wypowiedź kierownika technicznego orkiestry. Na podstawie informacji zawartych w nagraniu uzupełnij luki 3.1–3.4 w poniższych zdaniach. Luki należy uzupełnić w języku angielskim, używając maksymalnie pięciu wyrazów.',
    items: [
      { prompt: 'Instead of the names of the instruments, there are now ___ on the cases.', open: { maxWords: 5, lang: 'en' }, answer: ['coloured circles', 'colored circles', 'circles', 'coloured stickers', 'colored stickers', 'circles in different colours', 'circles in different colors', 'circles of different colours', 'circles of different colors', 'stickers', 'colourful circles', 'colorful circles', 'colours', 'colors', 'round stickers', 'coloured round stickers', 'different coloured circles', 'different colours', 'different colors'], evidence: 'Now we stick a coloured circle on each case', why: 'Napisów nie rozumiały ekipy za granicą, dlatego skrzynie oznacza się teraz kolorowymi kółkami.', review: SENTENCES },
      { prompt: 'When the orchestra travels by plane, the crew have to buy ___ for every cello.', open: { maxWords: 5, lang: 'en' }, answer: ['a ticket', 'a seat', 'a plane ticket', 'a passenger ticket', 'a separate ticket', 'a separate seat', 'an extra ticket', 'an extra seat', 'an additional ticket', 'an additional seat', 'another ticket', 'one ticket', 'one seat', 'tickets', 'seats', 'a ticket and a seat', 'a seat and a ticket', 'its own ticket', 'its own seat', 'a window seat', 'a seat by the window', 'a normal ticket', 'an ordinary ticket'], evidence: 'we have to buy a ticket for each of them', why: 'Wiolonczela leci w kabinie na miejscu obok właściciela, więc trzeba jej kupić bilet. Obiadu nie dostaje.', review: SENTENCES },
      { prompt: 'After a winter journey, the crew have to wait three hours before they can ___ .', open: { maxWords: 5, lang: 'en' }, answer: ['open the cases', 'open cases', 'open them', 'open the instrument cases', 'open the instruments’ cases', 'open the cases with instruments', 'open any cases', 'open any case', 'open a case', 'open the case', 'open any of the cases', 'open all the cases', 'unpack the instruments', 'unpack instruments', 'unpack the cases', 'unpack', 'unpack them', 'start unpacking', 'start unpacking the instruments', 'start opening the cases', 'take the instruments out', 'take out the instruments', 'touch the cases', 'touch the instruments'], evidence: 'nobody is allowed to open a single case for three hours', why: 'Zimne drewno mogłoby pęknąć w ciepłej sali, dlatego skrzynie stoją trzy godziny zamknięte.', review: SENTENCES },
      { prompt: 'One concert took place thanks to instruments borrowed from ___ .', open: { maxWords: 5, lang: 'en' }, answer: ['a music school', 'music school students', 'students of a music school', 'students from a music school', 'pupils of a music school', 'pupils from a music school', 'the music school', 'a local music school', 'the local music school', 'music students', 'music school pupils', 'students', 'local students', 'pupils', 'teenagers', 'local teenagers', 'forty teenagers', 'teenagers from a music school', 'teenagers from the music school', 'students from the music school', 'students of the music school', 'pupils from the music school', 'pupils of the music school', 'young musicians', 'a school', 'a local school', 'the nearest music school', 'a nearby music school'], evidence: 'forty teenagers were queueing at the stage door, each with an instrument', why: 'Ciężarówki utknęły w śniegu, a instrumenty pożyczyli uczniowie pobliskiej szkoły muzycznej.', review: SENTENCES },
    ],
  },
  {
    part: 'reading',
    title: 'The green dog',
    instructionPl: 'Przeczytaj tekst. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią tekstu.',
    texts: [
      {
        body: `It was raining in the half-hearted way that keeps nobody at home, and Ruth had come to the market for a lamp. She was about to leave without one when a dog stopped her. It was green, it was running, and it had five legs.

She knew it at once, the way you know your own coat in a pile of other people’s. The paper had turned the colour of weak tea, and somebody had given it a frame, a good one, far better than anything on the walls of her flat. In the corner, in capitals that leaned over like tired fence posts, stood her name and her age. She had been seven.

“You’ve got an eye,” said the man behind the stall, who had noticed her noticing. “That’s no child’s work, whatever it says there. That’s a grown-up artist pretending. Very sought after these days. Forty pounds, and I’m robbing myself.”

Ruth considered telling him. She even opened her mouth. But he was so happy with his story that it seemed a pity to spoil it, and besides, she was curious what else he would come up with.

“Where did you get it?” she asked instead.

“A house in Marsh Lane. Old teacher, lived alone. The family sold the lot, furniture, books, everything. This was hanging over the kitchen table.”

Ruth put her hand on the edge of the stall. Only one teacher had ever lived in Marsh Lane. She could still see Mr Pell holding the green dog up in front of the class, between two fingers. “How many legs does a dog have, Ruth?” he had asked, and twenty-eight children had shouted the answer for her. She had tried to explain, but there was so much laughter that she sat down again with the explanation still in her mouth. He put the drawing away in his desk, and that was the last she saw of it. Nobody forbade her to draw after that. She simply found that she had other things to do, and went on having them for forty-one years, most of which she spent checking other people’s tax forms.

“Can I see the back?” she said.

The man turned the frame over. On a strip of brown paper, in the small upright handwriting that had once filled the margins of all her exercise books, were two lines. The first was a date, eleven years after she had left the school. The second said: “I have counted again. It is running.”

Ruth read it until the letters began to swim. He could have written to her, she thought. He would only have had to ask at the post office, where her mother worked. But Mr Pell had been the sort of man who could admit a mistake only to a wall, and so he had hung it where he would have to look at it over every breakfast for the rest of his life.

“Thirty,” said the man, who had misunderstood her silence. “And that’s my last word.”

She gave him two twenties and wouldn’t take the change. While he was wrapping the dog in newspaper, she looked over the rest of the table, the cups without saucers, the watches that had each stopped at an hour of their own choosing. Next to them stood a tin of coloured pencils, most of them worn down to the length of a finger. The green one was almost new.

“And how much,” asked Ruth, “are those?”`,
      },
    ],
    items: [
      { prompt: 'When the man at the stall talked about the drawing, Ruth', options: ['tried to convince him that he was wrong.', 'decided not to tell him what she knew.', 'suspected that he had recognised her.', 'was offended by his opinion of it.'], answer: 'B', evidence: 'it seemed a pity to spoil it', why: 'Ruth miała już powiedzieć prawdę, ale nie chciała psuć sprzedawcy jego historii i była ciekawa, co jeszcze wymyśli.', review: STORY },
      { prompt: 'After what happened in Mr Pell’s class, Ruth', options: ['was not allowed to draw any more.', 'chose a job that required imagination.', 'stopped drawing without really planning to.', 'kept trying to explain what she had drawn.'], answer: 'C', evidence: 'She simply found that she had other things to do', why: 'Nikt jej nie zabronił rysować. Po prostu zawsze znajdowało się coś innego, i tak przez czterdzieści jeden lat.', review: STORY },
      { prompt: 'The words on the back of the frame show that Mr Pell', options: ['had finally understood the drawing.', 'was planning to return the drawing.', 'had found one more mistake in it.', 'had forgotten who had drawn the dog.'], answer: 'A', evidence: 'I have counted again. It is running.', why: 'Nauczyciel po latach zrozumiał, że piąta noga pokazuje ruch: pies biegnie.', review: STORY },
      { prompt: 'Ruth believes that Mr Pell did not contact her because he', options: ['had been unable to find out where she was living.', 'had never thought about her again.', 'was afraid of what her mother would say.', 'found it hard to say that he had been wrong.'], answer: 'D', evidence: 'Mr Pell had been the sort of man who could admit a mistake only to a wall', why: 'Potrafił przyznać się do błędu tylko przed ścianą. Adres łatwo mógł zdobyć na poczcie, gdzie pracowała matka Ruth.', review: STORY },
      { prompt: 'The end of the story suggests that Ruth', options: ['regrets having paid so much for the drawing.', 'has found what she had come to the market for.', 'is thinking of taking up an old interest again.', 'wants to find out more about Mr Pell’s family.'], answer: 'C', evidence: 'Next to them stood a tin of coloured pencils', why: 'Ruth pyta o cenę kredek, więc chyba chce znowu rysować. Na targ przyszła po lampę, a reszty sama nie chciała.', review: STORY },
    ],
  },
  {
    part: 'reading',
    title: 'Games that don’t exist yet',
    instructionPl: 'Przeczytaj tekst, z którego usunięto pięć zdań. Wpisz w luki 5.1–5.5 litery, którymi oznaczono brakujące zdania (A–F), tak aby otrzymać spójny i logiczny tekst. Jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej luki.',
    options: [
      'Even when the players get everything wrong, no explanation is allowed.',
      'After half an hour, the designer tells them what they have misunderstood.',
      'That is why Gwen would rather watch than listen.',
      'The rest will end up in the bin or, with luck, in a drawer.',
      'For some of them, this is worth more than any fee.',
      'What she is looking for is people who get confused.',
    ],
    texts: [
      {
        body: `On the second Tuesday of every month, nineteen people meet in a former bakery in Sheffield to play games that nobody has ever heard of. The boards are cut out of old boxes, the pieces are buttons and dried beans, and the rules may change before the tea gets cold. Perhaps one in ten of these games will reach a shop one day. [[5.1]] Yet without evenings like this one, hardly any game would be worth opening.

You don’t have to be good at games to join the group. In fact Gwen Abbott, a former nurse who has been running it for twelve years, is rather suspicious of people who always win. [[5.2]] “An expert will find a way round a bad rule without even noticing it,” she says. “A beginner falls straight into the hole, and then we all know where the hole is.” Her favourite tester is a retired postman called Len, who has never in his life read a set of instructions to the end. When Len puts a card in the wrong place, five people reach for their pens.

The first law of the bakery is that the author of a game must keep silent. Designers may sit at the table, hand out the pieces and take notes, but that is all. [[5.3]] After all, nobody is going to find the author in the box when they open it at home on a wet Sunday afternoon. Most designers describe their first test as torture. One of them used to sit on his hands. Another brought her knitting with her, and in a single winter produced a scarf that was nearly three metres long.

What the testers say afterwards isn’t always useful. People are polite, especially when the author is sitting opposite them with a hopeful smile, and “interesting” can mean almost anything. [[5.4]] Do the players lean forward? Do they reach for their phones when it isn’t their turn? Does anybody ask for another round, although the last bus leaves in ten minutes? Once, a game about lighthouses received nothing but praise, and Gwen wrote a single word in her notebook: “yawning”. The designer was deeply hurt. A week later he threw out half of the cards, and the game has since been translated into six languages.

Nobody gets paid for all this. The testers are given sandwiches and, if a game is published, their names are printed in very small letters on the last page of the rules. [[5.5]] “My grandchildren have found me in four different boxes,” says Len. “They’re convinced that I’m famous.” He doesn’t own a single one of those games, though. By the time a game is finished, he explains, he has played it about forty times, in thirty-nine versions that didn’t work, and he never wants to see it again. What he does keep, in a shoebox under his bed, is a collection of buttons and beans.`,
      },
    ],
    items: [
      { answer: 'D', evidence: 'Perhaps one in ten of these games will reach a shop one day.', why: '„The rest” to pozostałe dziewięć gier na dziesięć, które do sklepu nie trafią.', review: REMOVED },
      { answer: 'F', evidence: 'A beginner falls straight into the hole, and then we all know where the hole is.', why: 'Gwen nie ufa mistrzom, a w cytacie wyjaśnia, dlaczego potrzebuje ludzi, którzy się gubią.', review: REMOVED },
      { answer: 'A', evidence: 'nobody is going to find the author in the box', why: 'Autor musi milczeć, bo w domu też nikt graczom niczego nie wyjaśni. Zdanie B przeczy tej zasadzie.', review: REMOVED },
      { answer: 'C', evidence: 'What the testers say afterwards isn’t always useful.', why: 'Słowa testerów są zbyt uprzejme, więc Gwen patrzy, jak się zachowują. O tym mówią kolejne pytania.', review: REMOVED },
      { answer: 'E', evidence: 'their names are printed in very small letters on the last page of the rules', why: '„This” to nazwisko w instrukcji, a „fee” nawiązuje do tego, że nikt nie dostaje pieniędzy.', review: REMOVED },
    ],
  },
  {
    part: 'reading',
    title: 'Old roots, new meat',
    instructionPl: 'Przeczytaj trzy teksty (A–C) o jedzeniu. Do zdań 6.1–6.4 dopasuj właściwy tekst. Jeden tekst pasuje do dwóch zdań. Następnie uzupełnij luki 6.5–6.8 w notatce zgodnie z treścią tekstów. Luki należy uzupełnić w języku polskim, używając maksymalnie sześciu wyrazów.',
    options: ['The vegetable nobody wanted to wash', 'Dinner with Doris', 'From nets to ropes'],
    texts: [
      {
        label: 'A',
        title: 'The vegetable nobody wanted to wash',
        body: 'I grow vegetables for restaurants, and three years ago a chef asked me for skirret. I had to look it up. Four hundred years ago, it turned out, it was served at the best tables in England. Imagine a bunch of thin white roots, sweeter than a carrot, with something peppery at the end. So why have you never tasted it? The answer lies in the kitchen sink. The roots grow in a tangle, like wet hair, and the soil sits deep between them. Once the smooth, easy potato had arrived, no cook was prepared to spend an hour with a brush any more. I can’t blame them: after my first harvest I couldn’t straighten my fingers for two days. I was ready to give up when my son pointed at the old washing machine in the barn. Cold water, no powder, eleven minutes, and the roots come out as white as shirts. The neighbours shake their heads when they hear it running at five in the morning. But the chef takes everything I grow, and last autumn he asked me, rather shyly, whether the machine was for sale too.',
      },
      {
        label: 'B',
        title: 'Dinner with Doris',
        body: 'The invitation said “chicken”, in inverted commas. Twelve of us, all food writers, were led past rows of steel tanks to a table with candles on it. I had come prepared to be polite. I had even eaten a sandwich on the train, just in case. What was put in front of me was golden, smelled of butter and thyme and came apart under the fork exactly as it should. By the third mouthful I had forgotten to take notes, and by the last I was wondering whether anyone would notice if I finished my neighbour’s. No animal had been killed for our dinner. The meat is grown from a few cells, which are fed in a tank for several weeks. The bird they came from, our host explained, was called Doris, and was at that very moment walking round an orchard in Kent. I asked when I could buy some. She smiled and said that a single portion currently cost about as much as a decent bicycle. So for the time being I’m back to lentils, and for the first time they taste as if something were missing.',
      },
      {
        label: 'C',
        title: 'From nets to ropes',
        body: 'When the last fishing boats in Port Ellary were sold, forty people lost their living. Nineteen of them are now back on the same water, but they don’t catch anything. They farm. In October they hang long ropes below the surface, covered with baby seaweed no bigger than an eyelash, and by April the plants are taller than the people who pull them out. All the growing is done in the months when farmers on land are sitting by the fire. Selling the crop is harder, because the word “seaweed” makes most of us think of something that sticks to our legs on the beach. Moira Kean, who cooks at the local primary school, knew this very well. She dried some, ground it into a green powder and put it into lasagne, soup and even bread. For three weeks she said nothing and watched the plates come back empty. Then she told the children, who were delighted, and their parents, who were not. The powder has stayed all the same. It does its job so well, she says, that she no longer needs to reach for the salt.',
      },
    ],
    items: [
      { prompt: 'The author enjoyed the food more than he or she had expected.', answer: 'B', evidence: 'by the last I was wondering whether anyone would notice if I finished my neighbour’s', why: 'Autor na wszelki wypadek zjadł wcześniej kanapkę, a potem miał ochotę na porcję sąsiada.', review: MATCHING },
      { prompt: 'Some people ate the product without being aware of it.', answer: 'C', evidence: 'For three weeks she said nothing and watched the plates come back empty.', why: 'Kucharka przez trzy tygodnie nie mówiła dzieciom, że jedzą wodorosty. Goście z tekstu B wiedzieli, co dostaną.', review: MATCHING },
      { prompt: 'The text explains why people stopped eating the product.', answer: 'A', evidence: 'no cook was prepared to spend an hour with a brush any more', why: 'Korzenie bardzo trudno umyć, więc kucharze woleli gładkie ziemniaki.', review: MATCHING },
      { prompt: 'The product has given some people the chance to work again.', answer: 'C', evidence: 'Nineteen of them are now back on the same water', why: 'Dawni rybacy stracili utrzymanie, a teraz dziewiętnastu z nich uprawia wodorosty.', review: MATCHING },
      { prompt: 'Urządzenie, w którym autor tekstu A myje zebrane warzywa, to ___ .', open: { maxWords: 6, lang: 'pl' }, answer: ['pralka', 'stara pralka', 'stara pralka w stodole', 'pralka w stodole', 'stara pralka ze stodoły', 'pralka ze stodoły', 'stara pralka stojąca w stodole', 'pralka automatyczna', 'stara pralka automatyczna', 'zwykła pralka', 'jego stara pralka'], evidence: 'my son pointed at the old washing machine in the barn', why: 'Washing machine to pralka. Zlew (sink) i szczotka (brush) to dawny, męczący sposób.', review: POLISH_GAPS },
      { prompt: 'Kura Doris, od której pobrano komórki do wyhodowania mięsa, ___ .', open: { maxWords: 6, lang: 'pl' }, answer: ['nadal żyje', 'żyje', 'wciąż żyje', 'ciągle żyje', 'dalej żyje', 'jeszcze żyje', 'żyje do dziś', 'żyje do dzisiaj', 'żyje nadal', 'żyje dalej', 'jest żywa', 'jest nadal żywa', 'nadal jest żywa', 'wciąż jest żywa', 'żyje i ma się dobrze', 'nie została zabita', 'nie zginęła', 'przeżyła', 'żyje w sadzie', 'żyje w Kent', 'żyje w hrabstwie Kent', 'żyje w sadzie w Kent', 'spaceruje po sadzie', 'spaceruje po sadzie w Kent', 'chodzi po sadzie', 'chodzi po sadzie w Kent', 'mieszka w Kent', 'mieszka w sadzie w Kent'], evidence: 'was at that very moment walking round an orchard in Kent', why: 'Podczas kolacji kura Doris spacerowała po sadzie, czyli żyje. Do wyhodowania mięsa wystarczyło kilka komórek.', review: POLISH_GAPS },
      { prompt: 'Pora roku, w której wodorosty w Port Ellary rosną najszybciej, to ___ .', open: { maxWords: 6, lang: 'pl' }, answer: ['zima', 'zima i wczesna wiosna', 'zima i wiosna', 'jesień i zima', 'właśnie zima', 'okres zimowy', 'miesiące zimowe', 'sezon zimowy'], evidence: 'All the growing is done in the months when farmers on land are sitting by the fire.', why: 'Rosną od października do kwietnia, gdy rolnicy na lądzie siedzą przy kominku. Ta pora roku to zima.', review: POLISH_GAPS },
      { prompt: 'Odkąd szkolna kucharka używa zielonego proszku, nie musi już ___ .', open: { maxWords: 6, lang: 'pl' }, answer: ['solić', 'solić potraw', 'solić jedzenia', 'solić dań', 'solić posiłków', 'dodawać soli', 'używać soli', 'sięgać po sól', 'dodawać soli do potraw', 'dodawać soli do jedzenia', 'dodawać soli do dań', 'dodawać soli do posiłków', 'używać soli do potraw', 'używać soli w kuchni', 'stosować soli', 'sypać soli', 'doprawiać solą', 'doprawiać potraw solą', 'doprawiać jedzenia solą', 'doprawiać dań solą', 'przyprawiać solą', 'przyprawiać potraw solą', 'przyprawiać jedzenia solą', 'przyprawiać dań solą', 'kupować soli', 'dosalać potraw', 'dosalać', 'dosalać jedzenia'], evidence: 'she no longer needs to reach for the salt', why: 'Reach for the salt to „sięgać po sól”. Proszek z wodorostów ją zastępuje.', review: POLISH_GAPS },
    ],
  },
  {
    part: 'language',
    title: 'Last on purpose',
    instructionPl: 'Przeczytaj tekst. Z podanych odpowiedzi wybierz właściwą, tak aby otrzymać logiczny i gramatycznie poprawny tekst.',
    texts: [
      {
        body: `Every marathon has a winner, but few spectators wait long enough to see Joan Tilley, who comes last on purpose. She is the official tail runner, which means that she [[7.1]] sure nobody is left behind on the course. The job [[7.2]] her to run slowly, to carry plasters and chocolate and, above all, to listen. Around the thirtieth kilometre, strangers tell her that they are changing careers, that they miss their mothers or that they can’t [[7.3]] the sight of another banana. Several of them would have dropped [[7.4]] if Joan hadn’t started to sing.

She used to be a fast runner herself. Not [[7.5]] she injured her knee did she discover how much there is to see at the back of a race. The organisers now [[7.6]] it for granted that she will come every year. She says she wouldn’t swap places with the winner. “He’s home by lunchtime,” she explains. “I get the whole story.”`,
      },
    ],
    items: [
      { options: ['does', 'makes', 'gets', 'takes'], answer: 'B', why: 'Stałe połączenie: make sure, „dopilnować, upewnić się”.' },
      { options: ['demands', 'insists', 'claims', 'requires'], answer: 'D', why: 'Require somebody to do something. Po demand i insist nie stawiamy osoby z bezokolicznikiem.' },
      { options: ['bear', 'carry', 'hold', 'support'], answer: 'A', why: 'Can’t bear the sight of something: nie móc na coś patrzeć. Pozostałe czasowniki też bywają tłumaczone jako „nosić, trzymać”, ale nie tworzą tego zwrotu.' },
      { options: ['off', 'by', 'out', 'in'], answer: 'C', why: 'Drop out to „wycofać się”. Drop off znaczy „zasnąć” lub „spaść”, a drop by i drop in „wpaść z wizytą”.' },
      { options: ['when', 'until', 'while', 'unless'], answer: 'B', why: 'Not until… did she…: „dopiero gdy”. Po takim początku zdania głównego następuje inwersja.' },
      { options: ['have', 'hold', 'keep', 'take'], answer: 'D', why: 'Take it for granted that…: uważać coś za oczywiste.' },
    ],
  },
  {
    part: 'language',
    title: 'Wyrazy w odpowiedniej formie',
    instructionPl: 'Uzupełnij zdania 8.1–8.4. Wybierz właściwe wyrazy z ramki i wpisz je w odpowiedniej formie, używając maksymalnie trzech wyrazów w każdej luce. Dwa wyrazy zostały podane dodatkowo. Wymagana jest pełna poprawność gramatyczna i ortograficzna.',
    box: ['decide', 'deep', 'high', 'lie', 'say', 'tell'],
    items: [
      { prompt: 'My brother is such an ___ person that choosing a sandwich takes him ten minutes.', open: { maxWords: 3, lang: 'en' }, answer: ['indecisive'], why: 'Od decide tworzymy przymiotnik decisive, a przeczenie to indecisive, „niezdecydowany”. Przed luką stoi an, więc wyraz zaczyna się od samogłoski.' },
      { prompt: 'The letter had ___ at the bottom of the drawer for years before anybody noticed it.', open: { maxWords: 3, lang: 'en' }, answer: ['lain', 'been lying', 'been lying there', 'lain there'], why: 'Lie w znaczeniu „leżeć” ma formy lay, lain. Po had pasuje też been lying. Forma lied pochodzi od „kłamać”.', review: PAST_PERFECT },
      { prompt: 'It’s a surprise, so I’d rather you ___ anybody about the party until Friday.', open: { maxWords: 3, lang: 'en' }, answer: ['didn’t tell', 'did not tell', 'not tell'], why: 'Po would rather + inna osoba używamy czasu przeszłego, choć mowa o przyszłości. Say nie łączy się bezpośrednio z osobą.' },
      { prompt: 'The bridge hangs at a ___ of almost two hundred metres above the river, so visitors often feel dizzy there.', open: { maxWords: 3, lang: 'en' }, answer: ['height'], why: 'Rzeczownik od high to height. Depth, od deep, oznacza głębokość, a most wisi nad rzeką.' },
    ],
  },
  {
    part: 'language',
    title: 'Tłumaczenie fragmentów',
    instructionPl: 'Przetłumacz na język angielski podane w nawiasach fragmenty zdań 9.1–9.4, tak aby otrzymać zdania logiczne i gramatycznie poprawne. W każdą lukę możesz wpisać maksymalnie pięć wyrazów. Wymagana jest pełna poprawność gramatyczna i ortograficzna.',
    items: [
      { prompt: 'It’s high time you ___ (przestał się martwić) about your exam results.', open: { maxWords: 5, lang: 'en' }, answer: ['stopped worrying', 'stopped being worried', 'quit worrying', 'gave up worrying', 'ceased to worry', 'ceased worrying'], why: 'Po it’s high time + osoba używamy Past Simple, a po stop w znaczeniu „przestać” formy z -ing.', review: HIGH_TIME },
      { prompt: 'If the taxi had come on time, we ___ (nie przegapilibyśmy) the beginning of the concert.', open: { maxWords: 5, lang: 'en' }, answer: ['wouldn’t have missed', 'would not have missed'], why: 'Trzeci okres warunkowy: if + Past Perfect, a w drugiej części would have + trzecia forma czasownika.' },
      { prompt: 'The older my grandfather gets, ___ (tym mniej śpi).', open: { maxWords: 5, lang: 'en' }, answer: ['the less he sleeps', 'the less sleep he gets', 'the less my grandfather sleeps'], why: 'W konstrukcji „im…, tym…” obie części zaczynają się od the + stopień wyższy, a szyk pozostaje twierdzący.', review: THE_MORE },
      { prompt: 'The tunnel under the castle is believed ___ (że został zbudowany) in the fourteenth century.', open: { maxWords: 5, lang: 'en' }, answer: ['to have been built', 'to have been constructed', 'to have been erected'], why: 'Po is believed stoi bezokolicznik. Mowa o przeszłości i o stronie biernej, stąd to have been built.', review: PASSIVE },
    ],
  },
]);

const line = (voice: string, speaker: string, text: string) => ({ voice, speaker, text });

export const r2: ExamPaper = {
  id: 'r2',
  level: 'R',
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
            line('gb-m-1', 'Presenter', 'My guest today has spent eleven years working on buildings that very few of us will ever see. Isla Renwick restores abandoned mountain huts. Isla, people must assume that you were a climber, or at least a builder.'),
            line('gb-f-1', 'Isla', 'Neither, I’m afraid. I was an accountant, and I used to get dizzy on a stepladder. What happened was that I went walking with two friends, the fog came down, and we lost the path. The map showed a hut nearby, and you can’t imagine how relieved we were when we saw the walls. Then we opened the door, and there was no roof. We spent the night under a sheet of plastic. Nobody was hurt, nobody even caught a cold. But I lay there thinking, somebody built this to keep people dry, and somebody else just let it fall down. I’d never been so furious about a building. In the morning my friends wanted a hot breakfast, and I was already outside, measuring the walls with my scarf.'),
            line('gb-m-1', 'Presenter', 'And you went straight back with a hammer?'),
            line('gb-f-1', 'Isla', 'I went home and read forty books. A whole winter of roofs and walls. Then in April I put up my first wall, with cement, nice and straight, and I was terribly proud of it. An old shepherd called Murdo walked past, looked at it and said, “That’ll be down by Christmas.” It was down by October. You see, up there water gets into everything and freezes, and a wall has to be able to move a little. The old walls had no cement in them at all, and they’d stood for two centuries, because whoever built them had understood the weather. None of my books had mentioned that. So I asked Murdo to teach me, and for two summers I carried stones and kept my mouth shut.'),
            line('gb-m-1', 'Presenter', 'Stones are already up there, but what about wood, windows, stoves? There are no roads.'),
            line('gb-f-1', 'Isla', 'That’s what everybody asks, and they always hope I’ll say “helicopter”. We did hire one once. It cost more than the whole roof, and in the wind it dropped our wood in the wrong valley. Ponies are wonderful, but only one of our huts has a pony anywhere near it. So what we do is leave everything at the car park with a sign that says, “Going up? Take a plank.” And people do. One window travelled up in the arms of a couple on their honeymoon. It’s slow, and you never know what will arrive or when, but I’ve come to prefer it, because whoever has carried a plank for three hours will never scratch their name on it.'),
            line('gb-m-1', 'Presenter', 'Not everyone was delighted with your work at first, were they?'),
            line('gb-f-1', 'Isla', 'No. I’d expected trouble from the landowners, and they were charming, all of them. The trouble came from a village. At a meeting there, a woman stood up and said, “My grandmother was born in that hut.” For months I’d been calling the place “abandoned”, in newspapers, everywhere, and to her it was a family home with nobody in. She didn’t mind the repairs. She was against being the last to hear about it. So now I drink a lot of tea in a lot of kitchens before I touch a single stone, and in every hut there’s a page on the wall about the people who used to live there, written by their families. That woman, by the way, is now one of our greatest friends. She makes all our curtains, and she’s told me off twice for hanging them badly.'),
            line('gb-m-1', 'Presenter', 'The huts have no locks, no fees and no booking. Isn’t that asking for trouble?'),
            line('gb-f-1', 'Isla', 'You’d think so. In eleven years we’ve lost one axe and one saucepan, and the saucepan came back by post, with an apology. What worries me is something else. Last summer somebody put a photo of our smallest hut on the internet, with directions, and the following weekend there were sixty people queueing for a place that sleeps six. They were perfectly nice. They took all their rubbish home. But a hut is there for the person who’s cold and wet and has run out of luck, and that person couldn’t have got through the door. So now we ask people to enjoy the huts and keep quiet about where they are.'),
            line('gb-m-1', 'Presenter', 'Fourteen huts are finished. What’s next? Number fifteen?'),
            line('gb-f-1', 'Isla', 'There’ll be a number fifteen, but I won’t be in charge of it. People keep telling me that I ought to write a book or open a school, and I always answer that one Murdo was worth all my forty books. So from this spring, each hut gets two keepers, people in their twenties mostly, and they decide. My job is to walk behind them and carry things. Last month one of them told me that I was holding my hammer the wrong way. She was right, too. I can’t tell you how happy I was.'),
            line('gb-m-1', 'Presenter', 'Isla Renwick, thank you very much for coming down to talk to us.'),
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
            line('gb-m-1', 'Speaker 1', 'The woman who taught me to drive a bus gave me one piece of advice: never leave the route, whatever the passengers tell you. For three years I never did. Then one January night, on the last bus, I noticed an elderly man looking out of the window in a panic. He’d got on the wrong bus, and the nearest stop to his village was four kilometres away, in deep snow. So I turned off the main road, and I drove him to his front door. It took twenty minutes, and the other two passengers actually clapped when he waved to us from his gate. My boss didn’t. I lost a day’s pay, and he reminded me that rules are there for a reason. Maybe they are, but if it snowed tonight, I’d turn off again.'),
            line('us-f-1', 'Speaker 2', 'My aunt teaches languages, so when she told me not to waste my evenings on Finnish, most people would have listened. She said I’d never use it. Well, I’ve still never been to Finland, and the numbers are all I can remember. But there were only five of us in that class, and one evening the teacher was ill and nobody told us. We were stuck there, waiting for the rain to stop, and it turned out that one of us had a guitar in his car and another one could really sing. And that’s the band I play in now. Our old teacher comes to every concert. The next one’s on Saturday, and not a single song is in Finnish.'),
            line('gb-f-2', 'Speaker 3', 'When I told my dad I was going to leave the bank and make furniture, he didn’t shout. He just said, very quietly, “Nobody walks out of a safe job, love. Give it five more years.” I left anyway, and for months we talked only about the weather. Then, last winter, I was helping my grandmother to clear her attic, and I found a box of letters from him. He’d walked out of the post office at twenty-four to travel around with a circus, and he’d never said a word about it! I put one of the letters on his plate at Sunday lunch. He went red, and then he asked me what kind of wood I was using.'),
            line('gb-f-3', 'Speaker 4', 'Everybody had something to say when I chose a university in the far north of Norway. I’d be depressed by November, they said. I’d live on dried fish. My cousin even sent me an article about polar bears. After a while I started asking a simple question: “And when were you there?” It turned out that not one of them had ever been further north than Newcastle. So I packed my jumpers and went. It is dark in winter, nobody lied about that, but it’s exactly the kind of life I’d imagined and wanted. The nearest polar bear, by the way, lives on an island hundreds of kilometres away.'),
            line('us-m-1', 'Speaker 5', '“Never share an apartment with your best friend.” My older brother told me that, and he’d learned it the hard way. I laughed, because Ben and I had known each other since we were five. What could go wrong? Dishes could go wrong. Then it was the heating, then his drum kit, and in the end we were leaving each other notes on the fridge. We lasted seven months, and we haven’t spoken since. If I’d listened, I’d still have a best friend. Last week my little brother asked me if he should move in with his best friend. I told him it was up to him. In our family, nobody takes advice anyway.'),
          ],
        },
      ],
    },
    {
      task: 3,
      readingSeconds: 45,
      texts: [
        {
          label: 'Wypowiedź',
          lines: [
            line('gb-m-2', 'Owen', 'Good evening. My name’s Owen, and I’m the stage manager of a symphony orchestra. When we go on tour, the audience sees eighty musicians dressed in black. What it doesn’t see is two lorries, a hundred and forty cases, and me with a list. Tonight I’d like to tell you how a double bass gets from one city to the next without losing its temper.'),
            line('gb-m-2', 'Owen', 'Let me begin with those cases. We used to write on each of them what was inside: “harp”, “trumpets” and so on. It was a perfectly good system until we went abroad. The local crews couldn’t read our labels, and one night the drums ended up where the violins should’ve been. Now we stick a coloured circle on each case, and we put the same colour on the floor of the stage. Blue goes to blue, red goes to red, and nobody needs a dictionary. We can empty a lorry in forty minutes that way, and it used to take us half the afternoon.'),
            line('gb-m-2', 'Owen', 'Most instruments go by road, but for concerts on other continents we have to fly. The violinists simply keep their violins above their heads, like any other bag. The cellos are the problem. They’re too big for that, and no cellist would ever let one travel with the suitcases. So we have to buy a ticket for each of them. The cello sits by the window, next to its owner, with its seat belt on. It doesn’t get any lunch, though. We’ve asked.'),
            line('gb-m-2', 'Owen', 'People often want to know what I’m most afraid of. Thieves? Traffic jams? No, it’s the weather. Wood hates sudden changes. In winter an instrument may spend ten hours in a freezing lorry, and if you took it straight into a warm hall, it could crack. That’s why nobody is allowed to open a single case for three hours after we arrive. The musicians walk up and down and look at their watches, but I sit on the biggest case and read my newspaper. I’ve been offered chocolate, and once even a watch, but the answer is always the same.'),
            line('gb-m-2', 'Owen', 'And sometimes even that isn’t enough. Two years ago both lorries got stuck in the snow, sixty kilometres from the town where we were supposed to play. The musicians had come by train, so they were there, but without a single instrument. We thought of cancelling. Then somebody remembered that there was a music school round the corner. An hour later, forty teenagers were queueing at the stage door, each with an instrument they were ready to lend us. Our first violinist played on a violin with a dinosaur sticker on it. To be honest, I’ve never heard the orchestra play better, and those teenagers, of course, had the best seats in the house.'),
          ],
        },
      ],
    },
  ],
  writing: {
    level: 'R',
    promptPl: 'Wypowiedz się na jeden z poniższych tematów. Wypowiedź powinna zawierać od 200 do 250 wyrazów i spełniać wszystkie wymogi typowe dla formy wskazanej w poleceniu.',
    topics: [
      { type: 'Rozprawka', title: 'Niektóre szkoły organizują wycieczki, podczas których uczniom nie wolno korzystać z telefonów komórkowych. Napisz rozprawkę, w której przedstawisz dobre i złe strony takiego rozwiązania.' },
      { type: 'List formalny', title: 'Dyrekcja muzeum w Twoim mieście poprosiła mieszkańców o opinie na temat działalności tej placówki. Napisz list do dyrekcji, w którym wyjaśnisz, dlaczego młodzi ludzie rzadko odwiedzają muzeum, oraz zaproponujesz wydarzenie, które mogłoby ich do tego zachęcić. Podpisz list jako XYZ.' },
    ],
  },
  models: [
    `More and more schools organise trips during which nobody is allowed to use a mobile phone. Although such a rule helps young people to enjoy the journey and each other’s company, it also has some serious drawbacks.

On the one hand, a trip without phones can be far more valuable. First of all, students who are not staring at screens start talking to one another. On a long coach journey, even those who barely know each other may end up playing cards or sharing stories. What is more, they notice more of the places they visit. Instead of looking at a mountain lake through a camera, they can simply admire it and remember it for years.

On the other hand, the ban can cause real problems. The most important one is safety. If a student gets lost in an unfamiliar city, he or she has no way of contacting the teacher or checking a map. Furthermore, the rule may seem unfair to people who are almost adults. Teenagers who are treated like small children often rebel, and they do not learn to use technology responsibly, since the decision has been made for them.

To sum up, trips without phones bring classmates closer together and allow them to experience new places fully, but they also put safety at risk and show little trust in young people. Perhaps the best solution would be to keep phones switched off in backpacks and use them only in an emergency.`,
    `Dear Sir or Madam,

Having read your request for opinions about the Town Museum, I have decided to share the views of my generation. In this letter I will explain why people of my age rarely visit the museum and suggest an event which could change this.

In my opinion, there are two main reasons for the lack of interest. Firstly, the exhibition has not been changed for years, so most of us saw it in primary school and see no point in coming back. Secondly, the museum closes at four o’clock, when many students are still on their way home from school.

To encourage young people to visit you, I would suggest organising an evening event called “The Missing Chain”. Visitors would be divided into teams and given a torch and a set of clues hidden among the exhibits. In order to find out who once stole the mayor’s golden chain, they would have to examine old maps, letters and photographs carefully. Not only would such a game be exciting, but it would also teach the participants a great deal about the history of our town. My classmates and I would gladly help you prepare the tasks and advertise the event.

I hope that you will find my suggestion worth considering. I would be glad to discuss the details in person, and I hope to receive your reply soon.

Yours faithfully,
XYZ`,
  ],
  topics: ['miejsce-zamieszkania', 'podroze', 'przyroda', 'praca', 'zycie-prywatne', 'czlowiek', 'kultura', 'zywienie', 'nauka-technika', 'sport', 'edukacja', 'zakupy'],
};
