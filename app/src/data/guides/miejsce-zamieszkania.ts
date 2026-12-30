import type { RuleGuide } from '../../types';

/** The rules of Miejsce zamieszkania that are not about a tense. */

export const relativeClauses: RuleGuide = {
  introPl: 'Zdanie przydawkowe mówi, o kogo lub o co chodzi. Zwykle stoi zaraz po rzeczowniku i zaczyna się od słowa who, which, that, where albo whose. Czasem to słowo można pominąć.',
  sections: [
    {
      titlePl: 'Jak budujemy',
      scheme: {
        legend: [['noun', 'rzeczownik'], ['link', 'who, which, that…'], ['clause', 'zdanie przydawkowe'], ['rest', 'reszta zdania']],
        rows: [
          { blocks: [['noun', 'The woman'], ['link', 'who'], ['clause', 'lives next door'], ['rest', 'is a doctor.']], pl: 'Kobieta, która mieszka obok, jest lekarką.' },
          { blocks: [['noun', 'The house'], ['link', 'which'], ['clause', 'we rented'], ['rest', 'had a big garden.']], pl: 'Dom, który wynajęliśmy, miał duży ogród.' },
          { blocks: [['rest', 'This is'], ['noun', 'the street'], ['link', 'where'], ['clause', 'I grew up.']], pl: 'To jest ulica, na której dorastałem.' },
          { blocks: [['rest', 'I know'], ['noun', 'the man'], ['link', 'whose'], ['clause', 'car is blocking the gate.']], pl: 'Znam mężczyznę, którego samochód blokuje bramę.' },
        ],
      },
    },
    {
      titlePl: 'Które słowo wybrać',
      cards: [
        { word: 'who', notePl: 'osoby', en: 'The people **who** live upstairs are very noisy.', pl: 'Ludzie, którzy mieszkają na górze, są bardzo głośni.' },
        { word: 'which', notePl: 'rzeczy i zwierzęta', en: 'The sofa **which** we bought is too big.', pl: 'Kanapa, którą kupiliśmy, jest za duża.' },
        { word: 'that', notePl: 'osoby i rzeczy, nigdy po przecinku', en: 'The flat **that** I liked was too expensive.', pl: 'Mieszkanie, które mi się podobało, było za drogie.' },
        { word: 'where', notePl: 'miejsca, w których coś się dzieje', en: 'The village **where** she was born is tiny.', pl: 'Wieś, w której się urodziła, jest maleńka.' },
        { word: 'whose', notePl: 'przynależność: czyj dom, czyj pies', en: 'The neighbour **whose** dog barks all night has moved out.', pl: 'Sąsiad, którego pies szczeka całą noc, wyprowadził się.' },
      ],
    },
    {
      titlePl: 'Z przecinkami czy bez przecinków',
      notePl: 'Po polsku przecinek stoi zawsze. Po angielsku zależy od znaczenia.',
      cards: [
        { word: 'bez przecinków', notePl: 'bez tej informacji nie wiadomo, o co chodzi', en: 'The room **which is next to the kitchen** is mine.', pl: 'Pokój, który jest obok kuchni, jest mój.' },
        { word: 'z przecinkami', notePl: 'to tylko dodatkowa informacja', en: 'Our flat**, which is on the top floor,** has a great view.', pl: 'Nasze mieszkanie, które jest na ostatnim piętrze, ma świetny widok.' },
      ],
    },
    {
      titlePl: 'Kiedy można pominąć who, which i that',
      notePl: 'W zdaniu bez przecinków możesz opuścić who, which i that, gdy zaraz po nich stoi podmiot, np. we, I, my parents.',
      cards: [
        { word: 'można', notePl: 'po zaimku stoi podmiot „we”', en: 'The house **(which) we rented** was near the beach.', pl: 'Dom, który wynajęliśmy, był blisko plaży.' },
        { word: 'nie można', notePl: 'po zaimku od razu stoi czasownik', en: 'The man **who lives** next door is a teacher.', pl: 'Mężczyzna, który mieszka obok, jest nauczycielem.' },
      ],
    },
  ],
  mistakes: [
    {
      notePl: 'Po przecinku nie używamy „that”.',
      good: [['noun', 'My room,'], ['link', 'which'], ['clause', 'is tiny,'], ['rest', 'has no window.']],
      bad: [['noun', 'My room,'], ['link', 'that'], ['clause', 'is tiny,'], ['rest', 'has no window.']],
    },
    {
      notePl: 'Zaimek względny zastępuje dopełnienie, więc nie dodajemy „it”. Mieszkanie to rzecz, którą kupiliśmy, dlatego „which”, a nie „where”.',
      good: [['rest', 'This is'], ['noun', 'the flat'], ['link', 'which'], ['clause', 'we bought.']],
      bad: [['rest', 'This is'], ['noun', 'the flat'], ['link', 'which'], ['clause', 'we bought it.']],
    },
  ],
};

export const thereIsAndPlaces: RuleGuide = {
  introPl: 'Gdy mówisz, że coś gdzieś jest, użyj „there is” albo „there are”. Miejsce zwykle stoi na końcu. Tak opiszesz pokój, mieszkanie i zdjęcie na egzaminie ustnym.',
  sections: [
    {
      titlePl: 'Jak budujemy',
      notePl: '„There is” łączy się z liczbą pojedynczą i z rzeczownikami niepoliczalnymi (there is water), „there are” z liczbą mnogą. W pytaniu „is” i „are” stoją przed „there”.',
      scheme: {
        legend: [['link', 'there + be'], ['noun', 'co jest'], ['place', 'gdzie']],
        rows: [
          { blocks: [['link', 'There is'], ['noun', 'a desk'], ['place', 'by the window.']], pl: 'Przy oknie jest biurko.' },
          { blocks: [['link', 'There are'], ['noun', 'two armchairs'], ['place', 'in the corner.']], pl: 'W rogu są dwa fotele.' },
          { blocks: [['link', 'There isn’t'], ['noun', 'a lift'], ['place', 'in our block.']], pl: 'W naszym bloku nie ma windy.' },
          { blocks: [['link', 'There aren’t'], ['noun', 'any shelves'], ['place', 'in the bathroom.']], pl: 'W łazience nie ma żadnych półek.' },
          { blocks: [['link', 'Is there'], ['noun', 'a washing machine'], ['place', 'in the flat?']], pl: 'Czy w mieszkaniu jest pralka?' },
          { blocks: [['link', 'Are there'], ['noun', 'any shops'], ['place', 'near your house?']], pl: 'Czy blisko twojego domu są jakieś sklepy?' },
        ],
      },
    },
    {
      titlePl: 'There is czy it is',
      cards: [
        { word: 'There is', notePl: 'mówimy o czymś pierwszy raz', en: '**There is** a new café in our street.', pl: 'Na naszej ulicy jest nowa kawiarnia.' },
        { word: 'It is', notePl: 'wiadomo już, o czym mowa', en: '**It is** next to the bakery.', pl: 'Jest obok piekarni.' },
      ],
    },
    {
      titlePl: 'Przyimki miejsca',
      notePl: 'Niebieskozielona kulka pokazuje, gdzie coś jest.',
      places: [
        { kind: 'in', word: 'in', pl: 'w' },
        { kind: 'on', word: 'on', pl: 'na' },
        { kind: 'under', word: 'under', pl: 'pod' },
        { kind: 'above', word: 'above', pl: 'nad' },
        { kind: 'next-to', word: 'next to', pl: 'obok' },
        { kind: 'between', word: 'between', pl: 'między' },
        { kind: 'behind', word: 'behind', pl: 'za' },
        { kind: 'in-front-of', word: 'in front of', pl: 'przed' },
        { kind: 'opposite', word: 'opposite', pl: 'naprzeciwko' },
        { kind: 'corner', word: 'in the corner', pl: 'w rogu' },
      ],
    },
  ],
  mistakes: [
    {
      notePl: 'Nie pomijaj „there”. W zwykłym opisie używaj go także wtedy, gdy zaczynasz od miejsca: On the left, there is a table.',
      good: [['link', 'There is'], ['noun', 'a table'], ['place', 'in the kitchen.']],
      bad: [['rest', 'Is'], ['noun', 'a table'], ['place', 'in the kitchen.']],
    },
    {
      notePl: '„In front of” znaczy „przed”. Po drugiej stronie ulicy to „opposite”.',
      good: [['noun', 'The school'], ['rest', 'is'], ['place', 'opposite our house,'], ['rest', 'across the street.']],
      bad: [['noun', 'The school'], ['rest', 'is'], ['place', 'in front of our house,'], ['rest', 'across the street.']],
    },
  ],
};
