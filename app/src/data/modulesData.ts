import type { MaturaModule, TestPassage, TestQuestion } from '../types';
import { module1Czlowiek } from './modules/module1_czlowiek';
import { withGlossaryFlashcards } from './glossaryFlashcards';
import * as miejsceZamieszkaniaTest from './topicTests/miejsce-zamieszkania';
import { homeFlashcards } from './flashcards/miejsce-zamieszkania';
import { relativeClauses, thereIsAndPlaces } from './guides/miejsce-zamieszkania';
import { movingPicture, streetPicture } from './pictures/miejsce-zamieszkania';
import { presentPerfect } from './tenses/presentPerfect';
import { educationFlashcards } from './flashcards/edukacja';
import { firstConditional, ingOrTo, modalsInThePast, obligation } from './guides/edukacja';
import { clubPicture, libraryPicture } from './pictures/edukacja';
import * as edukacjaTest from './topicTests/edukacja';
import * as pracaTest from './topicTests/praca';
import * as zyciePrywatneTest from './topicTests/zycie-prywatne';
import * as zywienieTest from './topicTests/zywienie';
import * as zakupyTest from './topicTests/zakupy';
import * as podrozeTest from './topicTests/podroze';
import * as kulturaTest from './topicTests/kultura';
import * as sportTest from './topicTests/sport';
import * as zdrowieTest from './topicTests/zdrowie';
import * as naukaTechnikaTest from './topicTests/nauka-technika';
import * as przyrodaTest from './topicTests/przyroda';
import * as panstwoSpoleczenstwoTest from './topicTests/panstwo-spoleczenstwo';

/** Hand-written module content; the exported list below adds the key words of the topic texts to every deck. */
const baseModules: MaturaModule[] = [
  module1Czlowiek,
  {
    id: 'miejsce-zamieszkania',
    number: 2,
    titlePl: 'Miejsce zamieszkania',
    titleEn: 'Home & Living Environment',
    shortDescription: 'Dom i jego okolica, rodzaje domów i mieszkań, wyposażenie wnętrz, wynajem, prace domowe.',
    iconName: 'Home',
    level: 'P',
    subtopics: [
      'Rodzaje budynków mieszkalnych',
      'Pokoje i wyposażenie wnętrz',
      'Lokalizacja i sąsiedztwo (urban, suburban, rural)',
      'Wynajem, kupno i koszty utrzymania',
      'Prace i obowiązki domowe'
    ],
    grammarSummary: 'There is / There are i przyimki miejsca, Present Perfect, zdania przydawkowe (who, which, where, whose), strona bierna w opisie wnętrz i remontu.',
    flashcards: [
      {
        id: 'dom-1',
        front: 'spacious',
        phonetic: '/ˈspeɪ.ʃəs/',
        partOfSpeech: 'adjective',
        backMeaningPl: 'przestronny, pojemny', backMeaningRu: 'просторный, вместительный',
        backMeaningEn: 'large and with a lot of space for people or things',
        exampleSentence: 'The modern apartment has a spacious living room overlooking the park.',
        category: 'Wyposażenie i opis'
      },
      {
        id: 'dom-2',
        front: 'cramped',
        phonetic: '/kræmpt/',
        partOfSpeech: 'adjective',
        backMeaningPl: 'ciasny', backMeaningRu: 'тесный, набитый',
        backMeaningEn: 'not having enough space or room for movement',
        exampleSentence: 'They lived in a cramped studio flat before buying a house.',
        category: 'Wyposażenie i opis'
      },
      {
        id: 'dom-3',
        front: 'semi-detached house',
        phonetic: '/ˌsem.i.dɪˈtætʃt haʊs/',
        partOfSpeech: 'noun',
        backMeaningPl: 'bliźniak (dom połączony jedną ścianą)', backMeaningRu: 'дом на две семьи (с общей стеной)',
        backMeaningEn: 'a house that is joined to another house on one side only',
        exampleSentence: 'They recently purchased a charming semi-detached house in the suburbs.',
        category: 'Rodzaje domów'
      },
      {
        id: 'dom-4',
        front: 'landlord',
        phonetic: '/ˈlænd.lɔːd/',
        partOfSpeech: 'noun',
        backMeaningPl: 'właściciel mieszkania / wynajmujący', backMeaningRu: 'владелец квартиры / арендодатель',
        backMeaningEn: 'a person who owns a building and rents it to tenants',
        exampleSentence: 'The landlord agreed to replace the broken refrigerator immediately.',
        category: 'Wynajem i kupno'
      },
      {
        id: 'dom-5',
        front: 'convert into',
        phonetic: '/kənˈvɜːt ˈɪn.tuː/',
        partOfSpeech: 'phrasal_verb',
        backMeaningPl: 'przekształcić w (np. strych na sypialnię)', backMeaningRu: 'переоборудовать в (напр. чердак в спальню)',
        backMeaningEn: 'to change something so that it can have a different use',
        exampleSentence: 'We plan to convert the dusty attic into a cosy guest bedroom.',
        category: 'Remont'
      },
      ...homeFlashcards
    ],
    pictureDescriptions: [{
      imageSrc: '/images/matura_12_home.webp',
      imageAlt: 'Bright modern open-plan living room with a dining area',
      title: 'Nowoczesne wnętrze i życie domowe (Modern Home & Living Room)',
      situation: 'Mieszkańcy spędzają czas w przestronnym, zmodernizowanym salonie połączonym z jadalnią.',
      steps: [
        {
          stepName: 'Introduction',
          stepNamePl: 'Wprowadzenie', stepNameRu: 'Вступление',
          description: 'Określenie typu pomieszczenia i ogólnego wystroju.',
          recommendedPhrases: ['In the picture, I can see a bright, well-furnished living room...'],
          modelExample: 'In the picture, I can see a spacious modern living room decorated with stylish wooden furniture, bookshelves and houseplants.'
        },
        {
          stepName: 'Where & Details',
          stepNamePl: 'Miejsce i szczegóły wyposażenia', stepNameRu: 'Место и детали обстановки',
          description: 'Wskazanie elementów wyposażenia wnętrza i aranżacji.',
          recommendedPhrases: ['In the foreground, there is a large wooden dining table...'],
          modelExample: 'In the foreground, there is a large wooden dining table being laid for a meal, while a grey sofa, tall bookshelves and floor-to-ceiling windows can be seen in the background.'
        },
        {
          stepName: 'Atmosphere',
          stepNamePl: 'Klimat i wygoda', stepNameRu: 'Атмосфера и уют',
          description: 'Opis atmosfery panującej we wnętrzu (przytulne, funkcjonalne).',
          recommendedPhrases: ['The space looks exceptionally cosy, welcoming and tidy...'],
          modelExample: 'The atmosphere looks very cosy and homely, striking a balance between modern aesthetics and practical convenience.'
        }
      ],
      examQuestions: [
        {
          questionNumber: 1,
          questionText: 'Would you prefer to live in a modern apartment in a city centre or a detached house in the countryside? Why?',
          questionTextPl: 'Czy wolał(a)byś mieszkać w nowoczesnym mieszkaniu w centrum miasta, czy w domu jednorodzinnym na wsi? Dlaczego?', questionTextRu: 'Ты бы хотел(а) жить в современной квартире в центре города или в частном доме за городом? Почему?',
          hints: ['Commuting and infrastructure vs quietness and fresh air', 'Maintenance and costs'],
          usefulPhrases: ['I would personally lean towards...', 'While city centres offer a vibrant life...'],
          modelAnswer: 'I would definitely prefer living in a city centre flat. Having schools, shops, and public transport within walking distance saves countless hours each week, even if city flats are somewhat smaller.'
        },
        {
          questionNumber: 2,
          questionText: 'Tell me about a time when you or your family renovated a room or rearranged the furniture.',
          questionTextPl: 'Opowiedz o sytuacji, kiedy Ty lub Twoja rodzina remontowaliście pokój albo przestawialiście meble.', questionTextRu: 'Расскажи о случае, когда ты или твоя семья ремонтировали комнату или переставляли мебель.',
          hints: ['What room was changed', 'Painting walls, assembling furniture', 'Final result'],
          usefulPhrases: ['Last year, we decided to give my room a makeover...', 'It was exhausting but deeply rewarding...'],
          modelAnswer: 'Last spring, my parents and I decided to renovate our living room. We spent a whole weekend repainting the walls light grey and assembling a new bookcase. Although it was tiring, the room now feels much brighter and more spacious.'
        },
        {
          questionNumber: 3,
          questionText: 'Why do so many young adults choose to share a flat with flatmates instead of renting alone?',
          questionTextPl: 'Dlaczego tak wielu młodych dorosłych decyduje się na wynajem mieszkania ze współlokatorami zamiast mieszkać samemu?', questionTextRu: 'Почему так много молодых людей решают снимать жильё с соседями, а не в одиночку?',
          hints: ['Financial burden of sky-high rents and utilities', 'Loneliness vs social companionship'],
          usefulPhrases: ['The primary driver is undeniably financial...', 'Splitting utility bills relieves pressure...'],
          modelAnswer: 'The primary reason is undoubtedly financial. Sharing a flat allows young people to split steep monthly rents, internet bills, and utilities. In addition, living with peers prevents loneliness when moving away from home.'
        }
      ],
      fullModelAnswer: 'The picture presents a spacious and beautifully designed open-plan living room. In the foreground, a young woman is laying a solid timber dining table, while a young man is watering the plants by the window. The natural light, wooden floor and bookshelves create an inviting and comfortable living space. Personally, I would love to live in a flat like this because it feels like the beating heart of a home.'
    }, streetPicture, movingPicture],
    testQuestions: [
      {
        id: 'dom-t1',
        type: 'word-formation',
        prompt: 'Uzupełnij lukę poprawną formą wyrazu w nawiasie:',
        sentencePrefix: 'The hotel provides comfortable ',
        sentenceSuffix: ' for over three hundred guests. (ACCOMMODATE)',
        targetWord: 'ACCOMMODATE',
        correctAnswers: ['accommodation', 'accommodations'],
        explanation: 'Od czasownika "accommodate" tworzymy rzeczownik "accommodation" (zakwaterowanie). W brytyjskim angielskim jest niepoliczalny; w amerykańskim spotyka się też "accommodations".',
        level: 'P'
      },
      {
        id: 'dom-t2',
        type: 'key-word-transformation',
        prompt: 'Przekształć zdanie z użyciem słowa kluczowego (2 do 5 słów):',
        sentencePrefix: 'They are redecorating the old cottage right now. (BEING)\nThe old cottage ',
        sentenceSuffix: ' right now.',
        targetWord: 'BEING',
        correctAnswers: ['is being redecorated'],
        explanation: 'Czas Present Continuous w stronie biernej: is/are being + 3. forma (is being redecorated).',
        level: 'R'
      },
      {
        id: 'dom-t3',
        type: 'multiple-choice',
        prompt: 'Wybierz poprawny zaimek względny:',
        sentencePrefix: 'This is the peaceful suburban neighbourhood ',
        sentenceSuffix: ' my grandparents spent their retirement.',
        options: ['where', 'which', 'that', 'whose'],
        correctAnswers: ['where'],
        explanation: 'Określamy miejsce, w którym ktoś spędził czas -> zaimek "where".',
        level: 'P',
        grammarRef: { topic: 'Zaimki względne: where', ruleId: 'dom-g1' }
      }
    ],
    grammarRules: [
      {
        id: 'dom-g1',
        title: 'Zdania przydawkowe (Relative Clauses): defining vs non-defining',
        level: 'P/R',
        formula: 'who (ludzie), which/that (rzeczy), where (miejsca), whose (przynależność)',
        ruleSummary: 'W zdaniach definiujących (bez przecinków) "that" może zastąpić "which" i "who". W zdaniach niedefiniujących (z przecinkami) NIE WOLNO używać "that".',
        examples: [
          {
            english: 'The house that we rented last summer was very close to the beach.',
            polish: 'Dom, który wynajęliśmy zeszłego lata, był bardzo blisko plaży.', russian: 'Дом, который мы снимали прошлым летом, был совсем рядом с пляжем.'
          },
          {
            english: 'Our flat, which is on the top floor, has a great view.',
            polish: 'Nasze mieszkanie, które jest na ostatnim piętrze, ma świetny widok.', russian: 'Из нашей квартиры, которая находится на последнем этаже, открывается прекрасный вид.'
          },
          {
            english: 'The village where she was born is tiny.',
            polish: 'Wieś, w której się urodziła, jest maleńka.', russian: 'Деревня, где она родилась, совсем крошечная.'
          },
          {
            english: 'The neighbour whose dog barks all night has moved out.',
            polish: 'Sąsiad, którego pies szczeka całą noc, wyprowadził się.', russian: 'Сосед, чья собака лает всю ночь, съехал.'
          }
        ],
        lessonTitle: 'Zdania przydawkowe: who, which, where, whose',
        guide: relativeClauses
      },
      {
        id: 'dom-g2',
        title: 'Present Perfect',
        level: 'P/R',
        tense: presentPerfect,
        formula: 'have / has + III forma czasownika | for + okres | since + początek',
        ruleSummary: 'Present Perfect łączy przeszłość z teraźniejszością: coś trwa do dziś, zdarzyło się kiedyś w życiu albo ma skutek teraz. Gdy podajesz, kiedy to było (yesterday, last week, in 2020), użyj Past Simple.',
        examples: [
          {
            english: 'We have lived in this house for ten years.',
            polish: 'Mieszkamy w tym domu od dziesięciu lat.', russian: 'Мы живём в этом доме десять лет.'
          },
          {
            english: 'Have you ever lived in a big city?',
            polish: 'Czy mieszkałeś kiedyś w dużym mieście?', russian: 'Ты когда-нибудь жил в большом городе?'
          },
          {
            english: 'I have lost my keys.',
            polish: 'Zgubiłem klucze.', russian: 'Я потерял ключи.'
          },
          {
            english: 'I will call you as soon as I have found a flat.',
            polish: 'Zadzwonię, gdy tylko znajdę mieszkanie.', russian: 'Я позвоню, как только найду квартиру.',
            level: 'R'
          }
        ],
        maturaTrap: '„For” łączy się z okresem (for two years), a „since” z początkiem (since 2015, since I was ten).'
      },
      {
        id: 'dom-g3',
        title: 'There is / there are i przyimki miejsca',
        level: 'P',
        guide: thereIsAndPlaces,
        formula: 'There is + liczba pojedyncza lub rzeczownik niepoliczalny | There are + liczba mnoga | Is there…? Are there…?',
        ruleSummary: 'Gdy mówisz, że coś gdzieś jest, użyj „there is” (liczba pojedyncza i rzeczowniki niepoliczalne) albo „there are” (liczba mnoga). Miejsce zwykle stoi na końcu: in, on, under, above, next to, between, behind, in front of, opposite.',
        examples: [
          {
            english: 'There is a desk by the window.',
            polish: 'Przy oknie jest biurko.', russian: 'У окна стоит письменный стол.'
          },
          {
            english: 'There are two armchairs in the corner.',
            polish: 'W rogu są dwa fotele.', russian: 'В углу стоят два кресла.'
          },
          {
            english: 'Are there any shops near your house?',
            polish: 'Czy blisko twojego domu są jakieś sklepy?', russian: 'Рядом с твоим домом есть магазины?'
          }
        ],
        maturaTrap: 'Nie pomijaj „there”: w zwykłym opisie mówimy „There is a table in the kitchen”. Dosłowne „In the kitchen is a table” brzmi nienaturalnie.'
      }
    ],
    vocabularyList: [
      { id: 'dv-1', english: 'tenant', polish: 'lokator, najemca', russian: 'жилец, арендатор', category: 'Wynajem', level: 'P', example: 'The tenant pays rent on the first day of every month.' },
      { id: 'dv-2', english: 'utility bills', polish: 'opłaty za media (prąd, woda, gaz)', russian: 'коммунальные платежи (электричество, вода, газ)', category: 'Utrzymanie domu', level: 'P', example: 'Heating bills can be high in winter.' }
    ]
  },
  {
    id: 'edukacja',
    number: 3,
    titlePl: 'Edukacja',
    titleEn: 'Education & School Life',
    shortDescription: 'Szkoła, przedmioty, uczenie się, egzaminy, życie studenckie i relacje szkolne.',
    iconName: 'GraduationCap',
    level: 'P',
    subtopics: ['System oświaty i przedmioty', 'Życie szkoły i zajęcia pozalekcyjne', 'Egzaminy i ocenianie', 'Uczenie się i technologie w edukacji'],
    grammarSummary: 'Must, have to, mustn’t i don’t have to, pierwszy okres warunkowy, czasownik + -ing lub to + czasownik, modals in the past (should have, needn’t have; R).',
    flashcards: [
      {
        id: 'edu-1',
        front: 'curriculum',
        phonetic: '/kəˈrɪk.jə.ləm/',
        partOfSpeech: 'noun',
        backMeaningPl: 'program nauczania', backMeaningRu: 'учебная программа',
        backMeaningEn: 'the subjects comprising a course of study in a school or college',
        exampleSentence: 'The modern school curriculum should include financial literacy.',
        category: 'System edukacji'
      },
      {
        id: 'edu-2',
        front: 'pass with flying colours',
        phonetic: '/pɑːs wɪð ˈflaɪ.ɪŋ ˈkʌl.əz/',
        partOfSpeech: 'idiom',
        backMeaningPl: 'zdać śpiewająco / z wyróżnieniem', backMeaningRu: 'сдать блестяще / с отличием',
        backMeaningEn: 'to pass an exam with a very high mark or score',
        exampleSentence: 'With her diligent revision, she passed her Matura with flying colours.',
        category: 'Egzaminy'
      },
      {
        id: 'edu-3',
        front: 'fall behind',
        phonetic: '/fɔːl bɪˈhaɪnd/',
        partOfSpeech: 'phrasal_verb',
        backMeaningPl: 'mieć zaległości, zostawać w tyle', backMeaningRu: 'отставать, накапливать долги по учёбе',
        backMeaningEn: 'fail to keep up with work, studies, or deadlines',
        exampleSentence: 'After missing two weeks of classes due to illness, he fell behind in physics.',
        category: 'Nauka'
      },
      ...educationFlashcards
    ],
    pictureDescriptions: [{
      imageSrc: '/images/matura_01_education.webp',
      imageAlt: 'Students laughing and working together on a laptop in a library',
      title: 'Wspólna nauka w bibliotece (Collaborative Study in Library)',
      situation: 'Grupa studentów pracuje razem przy laptopie w bibliotece i dobrze się przy tym bawi.',
      steps: [
        {
          stepName: 'Introduction',
          stepNamePl: 'Wprowadzenie', stepNameRu: 'Вступление',
          description: 'Określenie grupy studentów i miejsca nauki.',
          recommendedPhrases: ['In this picture, I can see a group of students studying together...'],
          modelExample: 'In this picture, I can see several students sitting together at a table in what appears to be a library.'
        },
        {
          stepName: 'Action & Atmosphere',
          stepNamePl: 'Czynności i nastrój', stepNameRu: 'Действия и настроение',
          description: 'Studenci patrzą na ekran laptopa, rozmawiają i śmieją się.',
          recommendedPhrases: ['They are working on a project together...'],
          modelExample: 'They are looking at a laptop screen, talking and laughing. The atmosphere seems relaxed and friendly.'
        }
      ],
      examQuestions: [
        {
          questionNumber: 1,
          questionText: 'Why do you think the students decided to study together rather than on their own?',
          questionTextPl: 'Dlaczego Twoim zdaniem uczniowie postanowili uczyć się razem, a nie samodzielnie?', questionTextRu: 'Почему, по-твоему, ученики решили заниматься вместе, а не поодиночке?',
          hints: ['Sharing notes and explaining tricky questions', 'Motivation and social support'],
          usefulPhrases: ['Studying in a group fosters brainstorming...', 'They can clarify doubts instantly...'],
          modelAnswer: 'Studying in a group allows students to explain confusing topics to one another and keep each other accountable and motivated.'
        },
        {
          questionNumber: 2,
          questionText: 'Tell me about a school project or presentation you worked on.',
          questionTextPl: 'Opowiedz o projekcie lub prezentacji szkolnej, którą realizowałeś/aś.', questionTextRu: 'Расскажи о школьном проекте или презентации, которые ты делал(а).',
          hints: ['Subject', 'Teamwork', 'Result'],
          usefulPhrases: ['Last term, we were assigned a project on...', 'We divided the workload...'],
          modelAnswer: 'Last term, my classmates and I designed a presentation on renewable energy. We divided the research, created slides, and got the highest mark in the class.'
        },
        {
          questionNumber: 3,
          questionText: 'Do you believe digital textbooks will ever completely replace paper books in schools?',
          questionTextPl: 'Czy wierzysz, że cyfrowe podręczniki całkowicie zastąpią książki papierowe w szkołach?', questionTextRu: 'Веришь ли ты, что цифровые учебники полностью заменят бумажные книги в школах?',
          hints: ['Portability and updates vs screen fatigue and concentration'],
          usefulPhrases: ['While digital materials offer interactive features...', 'Physical books minimize screen distractions...'],
          modelAnswer: 'I believe paper books will continue to coexist with digital tools. Paper books reduce eye strain and help students focus without notification distractions.'
        }
      ],
      fullModelAnswer: 'In the picture, I can see a group of students at a table in a library. They are looking at a laptop and laughing, so they may be working on a project or watching something funny. One of them, who has got a beard, is leaning over the table. In the background, there are shelves full of books and folders. The atmosphere is friendly and relaxed, so I think they enjoy working together.'
    }, clubPicture, libraryPicture],
    testQuestions: [
      {
        id: 'edu-t1',
        type: 'key-word-transformation',
        prompt: 'Przekształć zdanie z użyciem słowa kluczowego (2 do 5 słów):',
        sentencePrefix: 'It was a mistake for you to stay up late before the exam. (SHOULD)\nYou ',
        sentenceSuffix: ' up late before the exam.',
        targetWord: 'SHOULD',
        correctAnswers: ['should not have stayed', "shouldn't have stayed"],
        explanation: 'Modal w przeszłości do wyrażenia ubolewania lub krytyki: should not have + 3. forma (should not have stayed).',
        level: 'R',
        grammarRef: { topic: 'Modals in the Past: should have + V3', ruleId: 'edu-g1' }
      }
    ],
    grammarRules: [
      {
        id: 'edu-g1',
        title: 'Czasowniki modalne w przeszłości (Modals in the Past)',
        level: 'R',
        formula: 'should have + V3 (należało, trzeba było) | needn\'t have + V3 (niepotrzebnie zrobiono)',
        ruleSummary: 'Służą do oceniania tego, co już się stało: coś było błędem (should have, shouldn’t have) albo było niepotrzebne (needn’t have).',
        examples: [
          { english: 'She needn\'t have revised the whole chapter; it wasn\'t in the test.', polish: 'Niepotrzebnie powtarzała cały rozdział; nie było go w teście.', russian: 'Она зря повторяла всю главу: её не было в тесте.' },
          { english: 'You should have started earlier.', polish: 'Trzeba było zacząć wcześniej.', russian: 'Надо было начать раньше.' },
          { english: 'I shouldn’t have gone to bed so late.', polish: 'Nie powinienem był kłaść się tak późno.', russian: 'Не надо было ложиться так поздно.' }
        ],
        lessonTitle: 'Should have, needn’t have',
        guide: modalsInThePast
      },
      {
        id: 'edu-g2',
        title: 'Must, have to, mustn’t, don’t have to',
        level: 'P',
        guide: obligation,
        formula: 'must / have to + czasownik (muszę) | mustn’t + czasownik (nie wolno) | don’t have to + czasownik (nie trzeba)',
        ruleSummary: '„Must” i „have to” wyrażają obowiązek, „mustn’t” zakaz, a „don’t have to” brak obowiązku. O obowiązku w przeszłości mówimy „had to”, a o przyszłym zwykle „will have to”.',
        examples: [
          { english: 'We have to wear a uniform.', polish: 'Musimy nosić mundurki.', russian: 'Мы должны носить форму.' },
          { english: 'You mustn’t use your phone in class.', polish: 'Na lekcji nie wolno używać telefonu.', russian: 'На уроке нельзя пользоваться телефоном.' },
          { english: 'You don’t have to join a club.', polish: 'Nie musisz zapisywać się do kółka.', russian: 'Ты не обязан записываться в кружок.' }
        ],
        maturaTrap: '„Mustn’t” nie znaczy „nie muszę”. „Nie muszę” to „I don’t have to”.'
      },
      {
        id: 'edu-g3',
        title: 'Pierwszy okres warunkowy (First Conditional)',
        level: 'P',
        guide: firstConditional,
        lessonTitle: 'Pierwszy okres warunkowy',
        formula: 'If + Present Simple, will + czasownik',
        ruleSummary: 'Mówi o tym, co naprawdę może się wydarzyć w przyszłości, jeśli spełni się warunek. Zamiast „will” może stać tryb rozkazujący, can, may, might lub should.',
        examples: [
          { english: 'If you revise every day, you will pass.', polish: 'Jeśli będziesz codziennie powtarzać materiał, zdasz.', russian: 'Если будешь повторять каждый день, сдашь.' },
          { english: 'You won’t pass if you don’t revise.', polish: 'Nie zdasz, jeśli nie będziesz powtarzać materiału.', russian: 'Ты не сдашь, если не будешь повторять.' },
          { english: 'If you feel nervous, take a deep breath.', polish: 'Jeśli się denerwujesz, weź głęboki oddech.', russian: 'Если нервничаешь, сделай глубокий вдох.' }
        ],
        maturaTrap: 'Po „if” nie ma „will”: „If I pass, I will be happy”.'
      },
      {
        id: 'edu-g4',
        title: 'Czasownik + -ing czy to + czasownik',
        level: 'P',
        guide: ingOrTo,
        formula: 'enjoy, avoid, good at + -ing | decide, want, hope, easy + to + czasownik',
        ruleSummary: 'O formie drugiego czasownika decyduje to, co stoi przed nim. Po enjoy, avoid, finish i po przyimkach stoi -ing, a po decide, want, hope i po wielu przymiotnikach, np. easy, „to” i czasownik.',
        examples: [
          { english: 'I enjoy studying with music on.', polish: 'Lubię uczyć się przy muzyce.', russian: 'Я люблю заниматься под музыку.' },
          { english: 'I decided to make a study plan.', polish: 'Postanowiłem zrobić plan nauki.', russian: 'Я решил составить план занятий.' },
          { english: 'She’s good at remembering dates.', polish: 'Dobrze zapamiętuje daty.', russian: 'Она хорошо запоминает даты.' }
        ],
        maturaTrap: 'Remember, stop i try zmieniają znaczenie: „remember doing” (pamiętam, że robiłem), „remember to do” (nie zapomnij zrobić).'
      }
    ],
    vocabularyList: [
      { id: 'ev-1', english: 'tuition fees', polish: 'czesne za studia', russian: 'плата за обучение', category: 'Edukacja wyższa', level: 'P', example: 'Many students work part-time to cover their tuition fees.' }
    ]
  },
  {
    id: 'praca',
    number: 4,
    titlePl: 'Praca',
    titleEn: 'Work & Employment',
    shortDescription: 'Zawody, warunki pracy, rynek zatrudnienia, rozmowa kwalifikacyjna i praca zdalna.',
    iconName: 'Briefcase',
    level: 'R',
    subtopics: ['Zawody i obowiązki zawodowe', 'Warunki pracy i wynagrodzenie', 'Poszukiwanie pracy i CV', 'Praca zdalna i workation'],
    grammarSummary: 'Mowa zależna (Reported Speech: reporting verbs), konstrukcje kauzatywne (have/get something done).',
    flashcards: [
      {
        id: 'praca-1',
        front: 'demanding',
        phonetic: '/dɪˈmɑːn.dɪŋ/',
        partOfSpeech: 'adjective',
        backMeaningPl: 'wymagający, trudny', backMeaningRu: 'требовательный, трудный',
        backMeaningEn: 'needing a lot of time, ability, and effort',
        exampleSentence: 'Being a surgeon is a highly demanding career with irregular hours.',
        category: 'Warunki pracy'
      },
      {
        id: 'praca-2',
        front: 'meet deadlines',
        phonetic: '/miːt ˈded.laɪnz/',
        partOfSpeech: 'idiom',
        backMeaningPl: 'dotrzymywać terminów', backMeaningRu: 'соблюдать сроки',
        backMeaningEn: 'to finish tasks or projects by the required date',
        exampleSentence: 'Project managers must ensure their teams meet strict deadlines.',
        category: 'Obowiązki'
      }
    ],
    pictureDescriptions: [{
      imageSrc: '/images/matura_02_work.webp',
      imageAlt: 'Young professionals working on laptops in a wooden chalet',
      title: 'Praca zdalna w zespole (Remote Teamwork / Workation)',
      situation: 'Zespół młodych programistów i analityków pracuje wspólnie na laptopach w drewnianym domku podczas wyjazdu typu workation.',
      steps: [
        {
          stepName: 'Introduction',
          stepNamePl: 'Wprowadzenie', stepNameRu: 'Вступление',
          description: 'Opis grupy młodych pracowników w swobodnym otoczeniu.',
          recommendedPhrases: ['The picture depicts a team of professionals working on laptops...'],
          modelExample: 'The picture shows several young people working together on laptops in an informal rustic wooden setting.'
        }
      ],
      examQuestions: [
        {
          questionNumber: 1,
          questionText: 'Why do you think these professionals are wearing hoodies and casual clothes instead of formal suits?',
          questionTextPl: 'Dlaczego Twoim zdaniem ci specjaliści noszą bluzy i swobodne ubrania zamiast garniturów?', questionTextRu: 'Почему, по-твоему, эти специалисты носят толстовки и повседневную одежду вместо костюмов?',
          hints: ['Modern IT culture', 'Comfort boosts creativity'],
          usefulPhrases: ['Modern creative companies prioritize comfort...'],
          modelAnswer: 'Tech and creative companies prioritize comfort and mental ease because relaxed clothing minimizes unnecessary formality and stimulates innovation.'
        },
        {
          questionNumber: 2,
          questionText: 'Tell me about a summer job or work experience you or your friend undertook.',
          questionTextPl: 'Opowiedz o pracy wakacyjnej lub praktykach, które podjąłeś/aś Ty lub Twój znajomy.', questionTextRu: 'Расскажи о летней подработке или стажировке, которую проходил(а) ты или твой знакомый.',
          hints: ['Role (barista, tutor, courier)', 'Gained skills', 'Earnings'],
          usefulPhrases: ['Last summer, I worked as a barista...', 'It helped me develop communication skills...'],
          modelAnswer: 'Last summer, I worked at a local bookshop. Assisting customers and managing stock taught me customer service skills and financial responsibility.'
        },
        {
          questionNumber: 3,
          questionText: 'What are the main pros and cons of remote work compared to traditional office environments?',
          questionTextPl: 'Jakie są główne zalety i wady pracy zdalnej w porównaniu z biurową?', questionTextRu: 'Каковы главные плюсы и минусы удалённой работы по сравнению с офисной?',
          hints: ['Zero commute vs blurred work-life balance and isolation'],
          usefulPhrases: ['On the plus side, remote work eliminates tedious commutes...'],
          modelAnswer: 'Remote work saves time and money on commuting, yet it can also lead to social isolation and difficulties separating work hours from personal life.'
        }
      ],
      fullModelAnswer: 'In this picture, we see young remote workers gathered around a wooden table with their laptops open. The atmosphere is relaxed yet highly focused, representing the flexibility of modern agile workspaces.'
    }],
    testQuestions: [
      {
        id: 'praca-t1',
        type: 'key-word-transformation',
        prompt: 'Przekształć zdanie z użyciem słowa kluczowego (2 do 5 słów):',
        sentencePrefix: 'The director said to me: "You must submit your report by Friday." (INSISTED)\nThe director ',
        sentenceSuffix: ' my report by Friday.',
        targetWord: 'INSISTED',
        correctAnswers: ['insisted that I submit', 'insisted that I should submit', 'insisted I submit', 'insisted I should submit', 'insisted on me submitting', 'insisted on my submitting'],
        explanation: 'Raport ma złożyć ktoś inny niż dyrektor, więc trzeba tę osobę nazwać: insist that + podmiot + (should) + forma podstawowa (insisted that I submit) albo insist on + me/my + -ing (insisted on me submitting).',
        level: 'R',
        grammarRef: { topic: 'Reporting verbs: insist on + -ing', ruleId: 'praca-g1' }
      }
    ],
    grammarRules: [
      {
        id: 'praca-g1',
        title: 'Mowa zależna: czasowniki wprowadzające (Reporting Verbs)',
        level: 'R',
        formula: 'verb + that... | verb + sb + to inf | verb + preposition + -ing',
        ruleSummary: 'Zastąp standardowe "said that" precyzyjnymi czasownikami: recommend, insist, persuade, apologize for.',
        examples: [
          { english: 'He admitted making a grave calculation error.', polish: 'Przyznał się do popełnienia poważnego błędu w obliczeniach.', russian: 'Он признался, что допустил серьёзную ошибку в расчётах.' }
        ]
      }
    ],
    vocabularyList: [
      { id: 'pv-1', english: 'climb the career ladder', polish: 'piąć się po szczeblach kariery', russian: 'подниматься по карьерной лестнице', category: 'Kariera', level: 'R', example: 'Hard work helped her climb the career ladder rapidly.' }
    ]
  },
  {
    id: 'zycie-prywatne',
    number: 5,
    titlePl: 'Życie prywatne',
    titleEn: 'Private Life & Relationships',
    shortDescription: 'Rodzina, przyjaciele, święta, konflikty pokoleniowe i codzienne rytuały.',
    iconName: 'Heart',
    level: 'P',
    subtopics: ['Struktura rodziny i krewni', 'Przyjaźń i związki', 'Uroczystości i święta rodzinne', 'Czas wolny w gronie bliskich'],
    grammarSummary: 'Past Simple vs Past Continuous vs Past Perfect, czasowniki wyrażające nawyki w przeszłości.',
    flashcards: [
      {
        id: 'zp-1',
        front: 'get on well with',
        phonetic: '/ɡet ɒn wel wɪð/',
        partOfSpeech: 'phrasal_verb',
        backMeaningPl: 'mieć dobre relacje z kimś', backMeaningRu: 'иметь хорошие отношения с кем-либо',
        backMeaningEn: 'to have a friendly relationship with someone',
        exampleSentence: 'I get on exceptionally well with my cousins despite our age gap.',
        category: 'Relacje'
      }
    ],
    pictureDescriptions: [{
      imageSrc: '/images/matura_04_family.webp',
      imageAlt: 'Family cooking dinner together',
      title: 'Rodzinne przygotowywanie obiadu (Family Cooking)',
      situation: 'Bliscy wspólnie gotują w kuchni i rozmawiają.',
      steps: [
        {
          stepName: 'Introduction',
          stepNamePl: 'Wstęp', stepNameRu: 'Вступление',
          description: 'Ciepłe przedstawienie sceny rodzinnej.',
          recommendedPhrases: ['This heartwarming picture shows family members cooking together...'],
          modelExample: 'This heartwarming picture shows family members preparing food together in their kitchen.'
        }
      ],
      examQuestions: [
        {
          questionNumber: 1,
          questionText: 'Why is spending quality time together essential for maintaining strong family bonds?',
          questionTextPl: 'Dlaczego spędzanie wartościowego czasu razem jest kluczowe dla silnych więzi rodzinnych?', questionTextRu: 'Почему совместно проведённое качественное время так важно для крепких семейных связей?',
          hints: ['Communication', 'Emotional security'],
          usefulPhrases: ['Sharing daily moments builds mutual trust...'],
          modelAnswer: 'Quality time provides an uninterrupted space to talk and support each other through life’s triumphs and hardships.'
        },
        {
          questionNumber: 2,
          questionText: 'Describe a family celebration that you remember fondly.',
          questionTextPl: 'Opisz uroczystość rodzinną, którą wspominasz z ciepłymi uczuciami.', questionTextRu: 'Опиши семейный праздник, который вспоминаешь с теплотой.',
          hints: ['Anniversary or holiday', 'Joyful moments'],
          usefulPhrases: ['One event that stands out in my memory...'],
          modelAnswer: 'Last Christmas Eve at my grandparents’ home stands out because the entire extended family was together laughing and singing carols.'
        },
        {
          questionNumber: 3,
          questionText: 'Do you think generation gaps between teenagers and parents are inevitable? Why?',
          questionTextPl: 'Czy Twoim zdaniem różnice pokoleniowe między nastolatkami a rodzicami są nieuniknione? Dlaczego?', questionTextRu: 'Считаешь ли ты, что различия между поколениями подростков и родителей неизбежны? Почему?',
          hints: ['Different cultural influences, tech adoption'],
          usefulPhrases: ['Differences in technological habits often cause misunderstandings...'],
          modelAnswer: 'Yes, because each generation grows up in different technological and cultural realities, though open communication can bridge this gap.'
        }
      ],
      fullModelAnswer: 'In this picture, I can see three people in a modern kitchen. In the foreground, a young man in glasses and a dark apron is holding a spoon over a pot. Next to him, a young woman with long dark hair is holding a jar and smiling. In the background, another person in a blue shirt is busy at the worktop. They look relaxed and happy, so they might be family or close friends. I like this picture, because cooking together is a good way to spend time with people you love.'
    }],
    testQuestions: [
      {
        id: 'zp-t1',
        type: 'multiple-choice',
        prompt: 'Wybierz poprawną formę czasu przeszłego:',
        sentencePrefix: 'By the time my parents arrived home, we ',
        sentenceSuffix: ' the entire dinner.',
        options: ['had already prepared', 'already prepared', 'have already prepared', 'are preparing'],
        correctAnswers: ['had already prepared'],
        explanation: 'Czynność wcześniejsza od innej czynności w przeszłości (Past Perfect: had + 3. forma).',
        level: 'P',
        grammarRef: { topic: 'Past Perfect: uprzedniość czasowa', ruleId: 'zp-g1' }
      }
    ],
    grammarRules: [
      {
        id: 'zp-g1',
        title: 'Past Perfect Simple & Continuous: Uprzedniość czasowa',
        level: 'P/R',
        formula: 'had + past participle | had been + -ing',
        ruleSummary: 'Past Perfect stosujemy, by zaznaczyć, że jedno wydarzenie w przeszłości miało miejsce przed innym punktem w przeszłości.',
        examples: [
          { english: 'When she knocked on the door, he had already left.', polish: 'Gdy zapukała do drzwi, on już wyszedł.', russian: 'Когда она постучала в дверь, он уже ушёл.' }
        ]
      }
    ],
    vocabularyList: [
      { id: 'zpv-1', english: 'extended family', polish: 'rodzina wielopokoleniowa / dalsza rodzina', russian: 'расширенная семья / дальние родственники', category: 'Rodzina', level: 'P', example: 'We see our extended family mostly at weddings.' }
    ]
  },
  {
    id: 'zywienie',
    number: 6,
    titlePl: 'Żywienie',
    titleEn: 'Food & Nutrition',
    shortDescription: 'Artykuły spożywcze, posiłki, restauracje, dieta, gotowanie i zdrowe nawyki.',
    iconName: 'Utensils',
    level: 'P',
    subtopics: ['Produkty spożywcze i potrawy', 'Nawyki żywieniowe i diety', 'Lokale gastronomiczne', 'Przepisy i techniki kulinarne'],
    grammarSummary: 'Rzeczowniki policzalne i niepoliczalne (quantifiers: few, little, much, many, plenty of), stopnie przymiotników.',
    flashcards: [
      {
        id: 'zyw-1',
        front: 'wholesome',
        phonetic: '/ˈhəʊl.səm/',
        partOfSpeech: 'adjective',
        backMeaningPl: 'pożywny, zdrowy dla organizmu', backMeaningRu: 'питательный, полезный для организма',
        backMeaningEn: 'good for your health and physical well-being',
        exampleSentence: 'A wholesome breakfast packed with fibre provides steady energy throughout the morning.',
        category: 'Dieta i zdrowie'
      }
    ],
    pictureDescriptions: [{
      imageSrc: '/images/matura_06_shopping.webp',
      imageAlt: 'People choosing fresh fruit at an open-air market',
      title: 'Wybór świeżych produktów (Fresh Produce Market)',
      situation: 'Klienci wybierają świeże owoce i warzywa na straganach targu miejskiego.',
      steps: [
        {
          stepName: 'Introduction',
          stepNamePl: 'Wstęp', stepNameRu: 'Вступление',
          description: 'Opis zakupów spożywczych.',
          recommendedPhrases: ['In the picture, customers are browsing fresh seasonal produce...'],
          modelExample: 'In the picture, shoppers are selecting fresh fruit and vegetables at the stalls of an open-air market.'
        }
      ],
      examQuestions: [
        {
          questionNumber: 1,
          questionText: 'Why are organic and locally sourced products gaining so much popularity?',
          questionTextPl: 'Dlaczego produkty ekologiczne i lokalne zyskują tak dużą popularność?', questionTextRu: 'Почему экологические и местные продукты набирают такую популярность?',
          hints: ['Health and taste, farming methods, supporting local farmers'],
          usefulPhrases: ['Consumers are increasingly conscious of additives...'],
          modelAnswer: 'I think many people choose organic food because they care about how it is produced. Others buy local products because they are fresh and they want to support farmers in their area.'
        },
        {
          questionNumber: 2,
          questionText: 'Tell me about a memorable dish you tried while travelling abroad.',
          questionTextPl: 'Opowiedz o pamiętnej potrawie, której spróbowałeś/aś podczas podróży za granicę.', questionTextRu: 'Расскажи о запоминающемся блюде, которое ты попробовал(а) в поездке за границу.',
          hints: ['Cuisine (Italian, Spanish, Asian)', 'Taste sensations'],
          usefulPhrases: ['When I visited Italy, I had authentic Neapolitan pizza...'],
          modelAnswer: 'When I visited Italy, I tasted authentic wood-fired Neapolitan pizza with buffalo mozzarella. It was much better than any frozen pizza.'
        },
        {
          questionNumber: 3,
          questionText: 'Do you think it was right to ban the sale of energy drinks to people under 18? Why?',
          questionTextPl: 'Czy słusznie zakazano sprzedaży napojów energetycznych osobom poniżej 18 lat? Dlaczego?', questionTextRu: 'Правильно ли запретили продавать энергетики людям младше 18 лет? Почему?',
          hints: ['Cardiovascular issues, sleep deprivation, obesity'],
          usefulPhrases: ['Excessive caffeine poses cardiovascular risks...'],
          modelAnswer: 'Yes, high caffeine and sugar levels can trigger severe sleep disorders and long-term heart issues in developing teenagers.'
        }
      ],
      fullModelAnswer: 'In this picture, I can see an open-air market on a sunny day. In the foreground, a man with grey hair is standing in front of a fruit stall. He is wearing a light blue shirt and beige trousers, and he is holding a plastic bag. There are lots of fruit and vegetables on the stalls, for example tomatoes and peaches. In the background, other people are doing their shopping under red and white umbrellas. The market looks busy and colourful. I like places like this, because the food is fresh.'
    }],
    testQuestions: [
      {
        id: 'zyw-t1',
        type: 'multiple-choice',
        prompt: 'Wybierz poprawne określenie ilości:',
        sentencePrefix: 'There is only a ',
        sentenceSuffix: ' milk left in the bottle, so please buy some on your way home.',
        options: ['little', 'few', 'many', 'lot'],
        correctAnswers: ['little'],
        explanation: 'Rzeczownik niepoliczalny "milk" łączy się z "a little" (trochę). "A few" stosujemy do policzalnych.',
        level: 'P',
        grammarRef: { topic: 'Quantifiers: a little vs a few', ruleId: 'zyw-g1' }
      }
    ],
    grammarRules: [
      {
        id: 'zyw-g1',
        title: 'Quantifiers: much, many, a few vs few, a little vs little',
        level: 'P',
        formula: 'a few / few + plural countable | a little / little + uncountable',
        ruleSummary: 'Bez rodzajnika „few” i „little” mają wydźwięk negatywny (mało, prawie nic). Z „a” znaczą „kilka” („a few”) i „trochę” („a little”).',
        examples: [
          { english: 'I have few ingredients left, so I cannot make a stew.', polish: 'Zostało mi niewiele składników, więc nie ugotuję gulaszu.', russian: 'У меня осталось мало ингредиентов, поэтому я не смогу приготовить рагу.' }
        ]
      }
    ],
    vocabularyList: [
      { id: 'zyv-1', english: 'mouth-watering', polish: 'apetyczny, że aż ślinka cieknie', russian: 'аппетитный, слюнки текут', category: 'Smak', level: 'R', example: 'The bakery window was filled with mouth-watering pastries.' }
    ]
  },
  {
    id: 'zakupy',
    number: 7,
    titlePl: 'Zakupy i usługi',
    titleEn: 'Shopping & Services',
    shortDescription: 'Sklepy, zakupy online, prawa konsumenta, reklamacje i reklama.',
    iconName: 'ShoppingBag',
    level: 'P',
    subtopics: ['Rodzaje sklepów i usług', 'Płatności i promocje', 'Zakupy internetowe i kurierzy', 'Reklamacje i prawa konsumenta'],
    grammarSummary: 'Okresy warunkowe (Conditionals 0, 1, 2) oraz wish / if only (if only: R) w kontekście zakupów i decyzji.',
    flashcards: [
      {
        id: 'zak-1',
        front: 'bargain',
        phonetic: '/ˈbɑː.ɡɪn/',
        partOfSpeech: 'noun',
        backMeaningPl: 'okazja cenowa, tani zakup', backMeaningRu: 'выгодная покупка, удачная цена',
        backMeaningEn: 'something on sale at a lower price than its true value',
        exampleSentence: 'At only ten pounds, that winter coat was a real bargain.',
        category: 'Zakupy'
      }
    ],
    pictureDescriptions: [{
      imageSrc: '/images/matura_11_supermarket.webp',
      imageAlt: 'A woman with a trolley taking a product from a shelf in a supermarket',
      title: 'Zakupy w supermarkecie (Supermarket Shopping)',
      situation: 'Klientka robi codzienne zakupy w dziale ze świeżymi artykułami.',
      steps: [
        {
          stepName: 'Introduction',
          stepNamePl: 'Wstęp', stepNameRu: 'Вступление',
          description: 'Wprowadzenie do sceny zakupowej.',
          recommendedPhrases: ['In this image, a shopper is standing next to her trolley...'],
          modelExample: 'In this image, a shopper is taking a product from a shelf in a brightly lit modern supermarket.'
        }
      ],
      examQuestions: [
        {
          questionNumber: 1,
          questionText: 'Why do so many consumers prefer shopping in supermarkets rather than local corner shops?',
          questionTextPl: 'Dlaczego tak wielu konsumentów woli robić zakupy w supermarketach niż w małych sklepikach osiedlowych?', questionTextRu: 'Почему так много покупателей предпочитают супермаркеты маленьким магазинам у дома?',
          hints: ['Variety, lower prices, everything in one spot'],
          usefulPhrases: ['Supermarkets provide a comprehensive variety of goods...'],
          modelAnswer: 'Supermarkets offer significantly wider product selections, competitive discounts, and the convenience of getting everything in one trip.'
        },
        {
          questionNumber: 2,
          questionText: 'Describe a situation when you had to return a faulty product to a shop or an online shop.',
          questionTextPl: 'Opisz sytuację, gdy musiałeś/aś zwrócić wadliwy produkt do sklepu lub na stronie internetowej.', questionTextRu: 'Опиши ситуацию, когда тебе пришлось вернуть бракованный товар в магазин или на сайте.',
          hints: ['Defective item (headphones, shoes)', 'Refund or exchange'],
          usefulPhrases: ['A couple of months ago, I ordered wireless headphones that stopped charging...'],
          modelAnswer: 'A couple of months ago, I ordered wireless headphones that stopped charging after three days. I contacted customer support, returned them via parcel locker, and received a full refund.'
        },
        {
          questionNumber: 3,
          questionText: 'Do personalized internet advertisements manipulate consumers unfairly? Why or why not?',
          questionTextPl: 'Czy spersonalizowane reklamy internetowe w nieuczciwy sposób manipulują konsumentami? Dlaczego?', questionTextRu: 'Манипулирует ли персонализированная интернет-реклама покупателями нечестным образом? Почему?',
          hints: ['Algorithms track search habits, impulse purchases'],
          usefulPhrases: ['Algorithms track personal browsing history to induce impulse buying...'],
          modelAnswer: 'Yes, targeted ads exploit our psychological vulnerabilities and encourage compulsive consumerism that people can ill afford.'
        }
      ],
      fullModelAnswer: 'In this picture, I can see a young woman in a supermarket. She has got long brown hair and is wearing a cream jumper and jeans. She is taking a pot of yoghurt from a shelf in the fridge. In her trolley, there are some vegetables and bread. In the background, two other people are shopping. The shop looks bright and clean. I think she might be buying food for the whole week.'
    }],
    testQuestions: [
      {
        id: 'zak-t1',
        type: 'key-word-transformation',
        prompt: 'Przekształć zdanie z użyciem słowa kluczowego (2 do 5 słów):',
        sentencePrefix: 'I regret buying this expensive designer watch. (WISH)\nI ',
        sentenceSuffix: ' this expensive designer watch.',
        targetWord: 'WISH',
        correctAnswers: ['wish I had not bought', "wish I hadn't bought", 'wish I had never bought', "wish I'd never bought", "wish I'd not bought", "wish that I hadn't bought", "wish that I'd never bought", "wish that I'd not bought"],
        explanation: 'Żal dotyczący przeszłości wyrażamy konstrukcją: wish + Past Perfect (had not bought).',
        level: 'R',
        grammarRef: { topic: 'wish + Past Perfect', ruleId: 'zak-g1' }
      }
    ],
    grammarRules: [
      {
        id: 'zak-g1',
        title: 'Konstrukcje z wish i if only dla przeszłości i teraźniejszości',
        level: 'R',
        formula: 'wish + Past Simple (teraźniejszość) | wish + Past Perfect (przeszłość)',
        ruleSummary: 'Wyraża niespełnione pragnienia dotyczące chwili obecnej lub żal za błędy z przeszłości.',
        examples: [
          { english: 'I wish I had kept the receipt.', polish: 'Żałuję, że nie zachowałem paragonu.', russian: 'Жаль, что я не сохранил чек.' }
        ]
      }
    ],
    vocabularyList: [
      { id: 'zv-1', english: 'money-back guarantee', polish: 'gwarancja zwrotu pieniędzy', russian: 'гарантия возврата денег', category: 'Reklamacje', level: 'P', example: 'The online store provides a 30-day money-back guarantee.' }
    ]
  },
  {
    id: 'podroze',
    number: 8,
    titlePl: 'Podróżowanie i turystyka',
    titleEn: 'Travel & Tourism',
    shortDescription: 'Środki transportu, zakwaterowanie, atrakcje turystyczne, wypadki i podróże marzeń.',
    iconName: 'Compass',
    level: 'R',
    subtopics: ['Środki transportu i podróżowanie', 'Baza noclegowa i rezerwacje', 'Zwiedzanie i kultura podróżowania', 'Wypadki, opóźnienia i ubezpieczenia'],
    grammarSummary: 'Past Continuous vs Past Simple, inwersja stylistyczna (Hardly had we arrived... when; R), spójniki czasu.',
    flashcards: [
      {
        id: 'pod-1',
        front: 'off the beaten track',
        phonetic: '/ɒf ðə ˈbiːtn træk/',
        partOfSpeech: 'idiom',
        backMeaningPl: 'z dala od utartych szlaków turystycznych', backMeaningRu: 'вдали от проторённых туристических маршрутов',
        backMeaningEn: 'isolated and far from where most tourists usually go',
        exampleSentence: 'We preferred staying in a remote cottage completely off the beaten track.',
        category: 'Podróże'
      }
    ],
    pictureDescriptions: [{
      imageSrc: '/images/matura_city_tourists.webp',
      imageAlt: 'Two young tourists with a map asking a man with headphones for directions',
      title: 'Turyści pytają o drogę (Asking for Directions)',
      situation: 'Dwaj turyści z mapą i plecakami pytają o drogę młodego mężczyznę ze słuchawkami.',
      steps: [
        {
          stepName: 'Introduction',
          stepNamePl: 'Wstęp', stepNameRu: 'Вступление',
          description: 'Przedstawienie osób i miejsca.',
          recommendedPhrases: ['In this picture, two tourists are asking a young man for directions...'],
          modelExample: 'In this picture, I can see two young tourists with a map who are asking another man for directions in a city square.'
        }
      ],
      examQuestions: [
        {
          questionNumber: 1,
          questionText: 'Why do you think backpackers prefer independence to package tours?',
          questionTextPl: 'Dlaczego Twoim zdaniem backpackerzy wolą niezależność od wycieczek zorganizowanych?', questionTextRu: 'Почему, по-твоему, бэкпекеры предпочитают самостоятельность организованным турам?',
          hints: ['Spontaneity, authentic local interaction, lower costs'],
          usefulPhrases: ['Backpacking allows spontaneous route adjustments...'],
          modelAnswer: 'Backpackers seek authentic interactions and the freedom to change their schedule spontaneously without being constrained by rigid tour groups.'
        },
        {
          questionNumber: 2,
          questionText: 'Describe an unexpected delay or mishap you experienced during a trip.',
          questionTextPl: 'Opisz nieoczekiwane opóźnienie lub przykrą sytuację, która przydarzyła Ci się w podróży.', questionTextRu: 'Опиши неожиданную задержку или неприятность, случившуюся с тобой в путешествии.',
          hints: ['Cancelled train or flight', 'Resolving the issue'],
          usefulPhrases: ['During a trip to London, our train was cancelled due to a signal failure...'],
          modelAnswer: 'While we were travelling to the mountains, our train was delayed by three hours because of a blizzard. We ended up singing songs with other passengers.'
        },
        {
          questionNumber: 3,
          questionText: 'Does mass tourism damage fragile ecosystems and historic cities? Explain your view.',
          questionTextPl: 'Czy masowa turystyka niszczy delikatne ekosystemy i historyczne miasta? Uzasadnij swoje zdanie.', questionTextRu: 'Разрушает ли массовый туризм хрупкие экосистемы и исторические города? Обоснуй своё мнение.',
          hints: ['Overtourism, pollution, rising housing costs for locals'],
          usefulPhrases: ['Overtourism leads to overcrowding and environmental strain...'],
          modelAnswer: 'Yes, overtourism strains fragile historic architecture in cities like Venice and harms delicate natural ecosystems through pollution and overcrowding.'
        }
      ],
      fullModelAnswer: 'In this picture, I can see three young men in a city square. Two of them are probably tourists, because they are carrying backpacks and looking at a map. One is wearing a blue cap and the other a black hat. They are asking the third man for directions. He is wearing a green sweatshirt and taking off his headphones, so that he can hear them better. They may have got lost. I think it is a good idea to ask local people for help when you travel on your own.'
    }],
    testQuestions: [
      {
        id: 'pod-t1',
        type: 'key-word-transformation',
        prompt: 'Przekształć zdanie z użyciem inwersji (2 do 5 słów):',
        sentencePrefix: 'As soon as we arrived at the hotel, the power went out. (SOONER)\nNo ',
        sentenceSuffix: ' at the hotel than the power went out.',
        targetWord: 'SOONER',
        correctAnswers: ['sooner had we arrived', 'sooner did we arrive'],
        explanation: 'Inwersja ze zwrotem No sooner: No sooner had + podmiot + past participle ... than.',
        level: 'R',
        grammarRef: { topic: 'Inwersja: No sooner... than', ruleId: 'pod-g1' }
      }
    ],
    grammarRules: [
      {
        id: 'pod-g1',
        title: 'Inwersja po wyrażeniach przeczących: No sooner... than / Hardly... when',
        level: 'R',
        formula: 'No sooner had + S + V3 + than... | Hardly had + S + V3 + when...',
        ruleSummary: 'Stosowana w stylu formalnym do opisu zdarzenia, które nastąpiło natychmiast po innym.',
        examples: [
          { english: 'Hardly had the plane landed when the passengers applauded.', polish: 'Zaledwie samolot wylądował, a pasażerowie zaczęli bić brawo.', russian: 'Едва самолёт приземлился, как пассажиры зааплодировали.' }
        ]
      }
    ],
    vocabularyList: [
      { id: 'pv-tour-1', english: 'breathtaking scenery', polish: 'zapierający dech w piersiach krajobraz', russian: 'захватывающий дух пейзаж', category: 'Atrakcje', level: 'P', example: 'The mountain pass provided breathtaking scenery.' }
    ]
  },
  {
    id: 'kultura',
    number: 9,
    titlePl: 'Kultura',
    titleEn: 'Culture & Entertainment',
    shortDescription: 'Literatura, kino, teatr, sztuka wizualna, muzyka, festiwale i media masowe.',
    iconName: 'Film',
    level: 'R',
    subtopics: ['Kino, teatr i spektakle', 'Muzyka i koncerty', 'Literatura i prasa', 'Sztuki plastyczne i muzea'],
    grammarSummary: 'Passive Voice (wszystkie czasy; formy ciągłe: R), konstrukcje bezosobowe (It is said that / He is believed to be; R).',
    flashcards: [
      {
        id: 'kul-1',
        front: 'masterpiece',
        phonetic: '/ˈmɑː.stə.piːs/',
        partOfSpeech: 'noun',
        backMeaningPl: 'arcydzieło', backMeaningRu: 'шедевр',
        backMeaningEn: 'a work of outstanding artistry, skill, or workmanship',
        exampleSentence: 'The novel is widely hailed as a literary masterpiece of the twentieth century.',
        category: 'Sztuka'
      }
    ],
    pictureDescriptions: [{
      imageSrc: '/images/vocab/kultura-1-festival.webp',
      imageAlt: 'A band playing on an open-air stage in front of a large crowd',
      title: 'Koncert na festiwalu (Music Festival)',
      situation: 'Zespół gra na scenie plenerowej, a tłum młodych ludzi klaszcze i świetnie się bawi.',
      steps: [
        {
          stepName: 'Introduction',
          stepNamePl: 'Wstęp', stepNameRu: 'Вступление',
          description: 'Opis miejsca i wydarzenia.',
          recommendedPhrases: ['In the picture, a band is playing live on stage...'],
          modelExample: 'In the picture, I can see a band playing live on an open-air stage in front of a large crowd.'
        }
      ],
      examQuestions: [
        {
          questionNumber: 1,
          questionText: 'Why is experiencing a live concert more intense than listening to recorded music at home?',
          questionTextPl: 'Dlaczego udział w koncercie na żywo wywołuje silniejsze emocje niż słuchanie muzyki w domu?', questionTextRu: 'Почему живой концерт вызывает более сильные эмоции, чем прослушивание музыки дома?',
          hints: ['Collective energy, acoustic vibrations, visual show'],
          usefulPhrases: ['The collective euphoria of the crowd amplifies emotions...'],
          modelAnswer: 'Live concerts generate an electrifying communal energy that stereo headphones cannot replicate.'
        },
        {
          questionNumber: 2,
          questionText: 'Tell me about an engaging museum exhibition or theatre play you attended.',
          questionTextPl: 'Opowiedz o wciągającej wystawie w muzeum lub spektaklu teatralnym, w którym uczestniczyłeś/aś.', questionTextRu: 'Расскажи об увлекательной музейной выставке или спектакле, на котором ты был(а).',
          hints: ['Interactive exhibition, striking impressions'],
          usefulPhrases: ['Last winter, I visited an interactive science and art museum...'],
          modelAnswer: 'Last autumn, I watched a contemporary theatrical adaptation of Macbeth that utilized striking light effects and intense acting.'
        },
        {
          questionNumber: 3,
          questionText: 'Will artificial intelligence undermine human creativity in art and music?',
          questionTextPl: 'Czy sztuczna inteligencja podkopie ludzką kreatywność w sztuce i muzyce?', questionTextRu: 'Подорвёт ли искусственный интеллект человеческое творчество в искусстве и музыке?',
          hints: ['AI generates formulas, human art conveys soul and trauma'],
          usefulPhrases: ['While algorithms mimic patterns, genuine art stems from emotional vulnerability...'],
          modelAnswer: 'While generative AI can replicate styles, genuine art is a manifestation of lived human joy, grief, and emotional consciousness.'
        }
      ],
      fullModelAnswer: 'In the picture, I can see an open-air music festival. In the background, there is a big stage with colourful lights, and a band is playing the guitars and the drums. In the foreground, there is a large crowd of young people. Some of them are clapping, and others are raising their arms or singing along. It is probably a summer evening, because people are wearing T-shirts and the sky is pink. Everyone looks happy and excited. I would love to be there, because live music is much more fun with friends.'
    }],
    testQuestions: [
      {
        id: 'kul-t1',
        type: 'key-word-transformation',
        prompt: 'Przekształć zdanie na stronę bierną z podmiotem osobowym (2 do 5 słów):',
        sentencePrefix: 'People believe that the director created a breakthrough film. (IS)\nThe director ',
        sentenceSuffix: ' a breakthrough film.',
        targetWord: 'IS',
        correctAnswers: ['is believed to have created'],
        explanation: 'Konstrukcja Personal Passive: Subject + is believed to have + V3 dla czynności przeszłej.',
        level: 'R',
        grammarRef: { topic: 'Personal Passive: is believed to have + V3', ruleId: 'kul-g1' }
      }
    ],
    grammarRules: [
      {
        id: 'kul-g1',
        title: 'Konstrukcje bezosobowe w Passive Voice (Personal & Impersonal)',
        level: 'R',
        formula: 'It is said that + clause | Subject + is said to do / to have done',
        ruleSummary: 'Używane w recenzjach i dyskursie formalnym do przytaczania powszechnych opinii.',
        examples: [
          { english: 'The actress is believed to be preparing for a new historical drama.', polish: 'Uważa się, że aktorka przygotowuje się do nowego dramatu historycznego.', russian: 'Считается, что актриса готовится к новой исторической драме.' }
        ]
      }
    ],
    vocabularyList: [
      { id: 'kv-1', english: 'acclaimed', polish: 'cieszący się uznaniem, entuzjastycznie przyjęty', russian: 'признанный, восторженно принятый', category: 'Krytyka', level: 'R', example: 'The critically acclaimed drama received five awards.' }
    ]
  },
  {
    id: 'sport',
    number: 10,
    titlePl: 'Sport',
    titleEn: 'Sport & Physical Fitness',
    shortDescription: 'Dyscypliny sportowe, zawody, trening, fair play, zdrowa rywalizacja i igrzyska.',
    iconName: 'Trophy',
    level: 'P',
    subtopics: ['Dyscypliny sportowe indywidualne i zespołowe', 'Sprzęt sportowy i obiekty', 'Zawody, punkty i zwycięstwa', 'Doping, fair play i korzyści zdrowotne'],
    grammarSummary: 'Stopniowanie przymiotników i przysłówków (konstrukcja the more... the better: R), czasowniki modalne dedukcji (o przeszłości: R).',
    flashcards: [
      {
        id: 'sp-1',
        front: 'stamina',
        phonetic: '/ˈstæm.ɪ.nə/',
        partOfSpeech: 'noun',
        backMeaningPl: 'wytrzymałość, kondycja', backMeaningRu: 'выносливость, физическая форма',
        backMeaningEn: 'the physical or mental strength to do something that takes a long time and is difficult',
        exampleSentence: 'Marathon runners need extraordinary stamina and mental discipline.',
        category: 'Trening'
      }
    ],
    pictureDescriptions: [{
      imageSrc: '/images/vocab/sport-1-marathon.webp',
      imageAlt: 'A runner at the finish line of a city marathon, with people cheering',
      title: 'Meta maratonu (Marathon Finish Line)',
      situation: 'Biegacz mija metę maratonu ulicznego, a kibice za barierkami klaszczą i trzymają transparenty.',
      steps: [
        {
          stepName: 'Introduction',
          stepNamePl: 'Wstęp', stepNameRu: 'Вступление',
          description: 'Przedstawienie biegacza i miejsca.',
          recommendedPhrases: ['In this picture, a man is running in a marathon...'],
          modelExample: 'In this picture, I can see a man who is crossing the finish line of a city marathon while people are cheering.'
        }
      ],
      examQuestions: [
        {
          questionNumber: 1,
          questionText: 'What psychological qualities are most vital for professional competitors?',
          questionTextPl: 'Jakie cechy psychiczne są najważniejsze dla zawodowych sportowców?', questionTextRu: 'Какие психологические качества важнее всего для профессиональных спортсменов?',
          hints: ['Resilience, focus, handling defeat'],
          usefulPhrases: ['Mental toughness is just as critical as muscular conditioning...'],
          modelAnswer: 'Mental resilience and laser focus under pressure distinguish champions from average competitors.'
        },
        {
          questionNumber: 2,
          questionText: 'Do you engage in regular physical exercise? Why or why not?',
          questionTextPl: 'Czy regularnie uprawiasz sport? Dlaczego?', questionTextRu: 'Ты регулярно занимаешься спортом? Почему?',
          hints: ['Running, gym, cycling', 'Stress relief'],
          usefulPhrases: ['I jog three times a week because it clears my head...'],
          modelAnswer: 'I go swimming twice a week; it relieves academic stress and keeps my spine healthy.'
        },
        {
          questionNumber: 3,
          questionText: 'Should sports events receive state funding over cultural or educational projects?',
          questionTextPl: 'Czy wydarzenia sportowe powinny otrzymywać fundusze państwowe kosztem projektów kulturalnych lub edukacyjnych?', questionTextRu: 'Должны ли спортивные мероприятия получать государственное финансирование в ущерб культурным или образовательным проектам?',
          hints: ['Public health vs intellect, balanced budget'],
          usefulPhrases: ['We must strike a balance between funding sport and funding culture...'],
          modelAnswer: 'No, funding should be balanced because culture and education are equally indispensable for a well-rounded society.'
        }
      ],
      fullModelAnswer: 'In this picture, I can see a man who is taking part in a marathon. He is wearing a white vest, blue shorts and red running shoes, and he has just crossed the finish line. On both sides of the street, people are standing behind barriers. They are clapping, smiling and holding up signs. The runner looks tired, but he must be proud of himself. The race is taking place in a city centre, because there are tall buildings in the background. I admire people like him, because running a marathon takes months of training.'
    }],
    testQuestions: [
      {
        id: 'sp-t1',
        type: 'multiple-choice',
        prompt: 'Wybierz poprawną konstrukcję podwójnego stopnia wyższego:',
        sentencePrefix: 'The harder you train, ',
        sentenceSuffix: ' you become.',
        options: ['the stronger', 'the more strong', 'stronger', 'more strong'],
        correctAnswers: ['the stronger'],
        explanation: 'Konstrukcja: The + comparative..., the + comparative... (The harder..., the stronger...).',
        level: 'R',
        grammarRef: { topic: 'The + comparative..., the + comparative', ruleId: 'sp-g1' }
      }
    ],
    grammarRules: [
      {
        id: 'sp-g1',
        title: 'Stopniowanie proporcjonalne: The more... the more...',
        level: 'R',
        formula: 'The + comparative (adj/adv), the + comparative...',
        ruleSummary: 'Wyraża zależność, w której nasilenie jednej cechy powoduje zmianę drugiej.',
        examples: [
          { english: 'The faster we run, the earlier we finish the route.', polish: 'Im szybciej pobiegniemy, tym wcześniej ukończymy trasę.', russian: 'Чем быстрее мы побежим, тем раньше закончим маршрут.' }
        ]
      }
    ],
    vocabularyList: [
      { id: 'spv-1', english: 'rigorous training', polish: 'rygorystyczny trening', russian: 'жёсткие тренировки', category: 'Trening', level: 'P', example: 'Olympic athletes undergo months of rigorous training.' }
    ]
  },
  {
    id: 'zdrowie',
    number: 11,
    titlePl: 'Zdrowie',
    titleEn: 'Health & Well-being',
    shortDescription: 'Choroby, leczenie, pierwsza pomoc, zdrowie psychiczne, służba zdrowia i nawyki.',
    iconName: 'Activity',
    level: 'R',
    subtopics: ['Objawy i powszechne dolegliwości', 'W gabinecie lekarskim i szpitalu', 'Zdrowie psychiczne i stres', 'Zdrowy tryb życia i profilaktyka'],
    grammarSummary: 'Drugi i trzeci okres warunkowy (Second & Third Conditionals; trzeci: R), konstrukcje it\'s high time (R), had better.',
    flashcards: [
      {
        id: 'zd-1',
        front: 'come down with',
        phonetic: '/kʌm daʊn wɪð/',
        partOfSpeech: 'phrasal_verb',
        backMeaningPl: 'rozchorować się na coś (np. grypę)', backMeaningRu: 'заболеть чем-либо (напр. гриппом)',
        backMeaningEn: 'to begin to suffer from an illness, especially a common one',
        exampleSentence: 'I think I am coming down with the flu because my throat feels sore.',
        category: 'Choroby'
      }
    ],
    pictureDescriptions: [{
      imageSrc: '/images/vocab/zdrowie-1-doctor.webp',
      imageAlt: 'A young man with a thermometer talking to a doctor in her surgery',
      title: 'Wizyta u lekarza (At the Doctor’s)',
      situation: 'Chory chłopak z termometrem w ręku opowiada lekarce o swoich objawach.',
      steps: [
        {
          stepName: 'Introduction',
          stepNamePl: 'Wstęp', stepNameRu: 'Вступление',
          description: 'Przedstawienie osób i miejsca.',
          recommendedPhrases: ['In this picture, a young man is seeing a doctor...'],
          modelExample: 'In this picture, I can see a young man who is talking to a doctor in her surgery.'
        }
      ],
      examQuestions: [
        {
          questionNumber: 1,
          questionText: 'Why are clear communication and empathy between a doctor and a patient so crucial?',
          questionTextPl: 'Dlaczego jasna komunikacja i empatia między lekarzem a pacjentem są tak ważne?', questionTextRu: 'Почему ясное общение и эмпатия между врачом и пациентом так важны?',
          hints: ['Reduces anxiety, accurate diagnosis'],
          usefulPhrases: ['An empathetic bedside manner reduces patients’ distress...'],
          modelAnswer: 'Empathetic communication makes patients feel safe, encouraging them to disclose all symptoms accurately.'
        },
        {
          questionNumber: 2,
          questionText: 'Tell me about a time when you or someone close to you needed medical assistance.',
          questionTextPl: 'Opowiedz o sytuacji, gdy Ty lub ktoś bliski potrzebował pomocy medycznej.', questionTextRu: 'Расскажи о ситуации, когда тебе или кому-то из близких понадобилась медицинская помощь.',
          hints: ['Sprained ankle, A&E'],
          usefulPhrases: ['When my friend twisted his ankle during basketball...'],
          modelAnswer: 'When my younger brother sprained his ankle, we rushed to A&E, where a doctor examined him and bandaged his foot.'
        },
        {
          questionNumber: 3,
          questionText: 'What can schools do to combat rising levels of stress and burnout among students?',
          questionTextPl: 'Co szkoły mogą zrobić, aby przeciwdziałać rosnącemu poziomowi stresu i wypalenia u uczniów?', questionTextRu: 'Что могут сделать школы, чтобы противостоять растущему уровню стресса и выгорания у учеников?',
          hints: ['School psychologists, mindfulness, manageable homework loads'],
          usefulPhrases: ['Schools must provide accessible psychological counselling...'],
          modelAnswer: 'Schools should offer accessible counselling services and moderate homework quotas to safeguard teenagers’ mental health.'
        }
      ],
      fullModelAnswer: 'In this picture, I can see a young man at the doctor’s. He is sitting on a stool and holding a thermometer. He is wearing a scarf and looks unwell, so he probably has a high temperature or a sore throat. The doctor is sitting at her desk. She is wearing a white coat and has a stethoscope round her neck. She is listening to him carefully. In the background, there are a couch, a washbasin and a poster of the human body. I think she will examine him and tell him to stay in bed for a few days.'
    }],
    testQuestions: [
      {
        id: 'zd-t1',
        type: 'key-word-transformation',
        prompt: 'Przekształć zdanie z użyciem konstrukcji it is high time + Past Simple (2 do 5 słów):',
        sentencePrefix: 'You ought to consult a doctor about this cough. (TIME)\nIt is ',
        sentenceSuffix: ' a doctor about this cough.',
        targetWord: 'TIME',
        correctAnswers: ['high time you consulted', 'high time that you consulted', 'high time you saw', 'high time that you saw', 'high time you went to', 'high time you visited', 'high time that you visited'],
        explanation: 'Po konstrukcji It is high time stosujemy czas Past Simple dla teraźniejszości (you consulted).',
        level: 'R',
        grammarRef: { topic: 'It is high time + Past Simple', ruleId: 'zd-g1' }
      }
    ],
    grammarRules: [
      {
        id: 'zd-g1',
        title: 'Konstrukcja It is (high) time + Past Simple',
        level: 'R',
        formula: 'It is high time + subject + Past Simple',
        ruleSummary: 'Oznacza "najwyższy czas, aby ktoś coś zrobił" (wyrzut, że sprawa została opóźniona).',
        examples: [
          { english: 'It is high time we scheduled a health check-up.', polish: 'Najwyższy czas, abyśmy umówili się na badania profilaktyczne.', russian: 'Давно пора записаться на профилактическое обследование.' }
        ]
      }
    ],
    vocabularyList: [
      { id: 'zdv-1', english: 'prescribe', polish: 'przepisać lek na receptę', russian: 'выписать лекарство по рецепту', category: 'Leczenie', level: 'P', example: 'The doctor prescribed antibiotics for her chest infection.' }
    ]
  },
  {
    id: 'nauka-technika',
    number: 12,
    titlePl: 'Nauka i technika',
    titleEn: 'Science & Technology',
    shortDescription: 'Wynalazki, sztuczna inteligencja, eksploracja kosmosu, cyberbezpieczeństwo i etyka.',
    iconName: 'Cpu',
    level: 'R',
    subtopics: ['Odkrycia i przełomowe wynalazki', 'Komputery, smartfony i internet', 'Sztuczna inteligencja i robotyka', 'Dylematy etyczne nowych technologii'],
    grammarSummary: 'Future Perfect & Future Continuous (R), zdania podrzędne celu i rezultatu (so that, in order that).',
    flashcards: [
      {
        id: 'nt-1',
        front: 'cutting-edge',
        phonetic: '/ˌkʌt.ɪŋˈedʒ/',
        partOfSpeech: 'adjective',
        backMeaningPl: 'nowatorski, najnowocześniejszy', backMeaningRu: 'новаторский, самый современный',
        backMeaningEn: 'at the latest or most advanced stage in the development of something',
        exampleSentence: 'The research lab is equipped with cutting-edge robotic instruments.',
        category: 'Technologie'
      }
    ],
    pictureDescriptions: [{
      imageSrc: '/images/matura_08_technology.webp',
      imageAlt: 'A man wearing a virtual reality headset and holding two controllers',
      title: 'W świecie wirtualnej rzeczywistości (Virtual Reality)',
      situation: 'Mężczyzna w goglach VR trzyma dwa kontrolery i gra albo testuje aplikację.',
      steps: [
        {
          stepName: 'Introduction',
          stepNamePl: 'Wstęp', stepNameRu: 'Вступление',
          description: 'Przedstawienie osoby i urządzenia.',
          recommendedPhrases: ['In this picture, a man is wearing a virtual reality headset...'],
          modelExample: 'In this picture, I can see a man in a black T-shirt who is wearing a virtual reality headset and holding two controllers.'
        }
      ],
      examQuestions: [
        {
          questionNumber: 1,
          questionText: 'How will automation and robotics transform tomorrow’s job market?',
          questionTextPl: 'Jak automatyzacja i robotyka zmienią rynek pracy w przyszłości?', questionTextRu: 'Как автоматизация и робототехника изменят рынок труда в будущем?',
          hints: ['Repetitive tasks disappear, tech supervision increases'],
          usefulPhrases: ['Routine manual labour will increasingly be delegated to machines...'],
          modelAnswer: 'Routine manual tasks will be automated, requiring workers to pivot towards creative design, data interpretation, and programming.'
        },
        {
          questionNumber: 2,
          questionText: 'Tell me about a technological glitch or computer failure you had to resolve.',
          questionTextPl: 'Opowiedz o awarii technologicznej lub problemie z komputerem, który musiałeś/aś rozwiązać.', questionTextRu: 'Расскажи о технической поломке или проблеме с компьютером, которую тебе пришлось решать.',
          hints: ['Lost file, system crash, antivirus'],
          usefulPhrases: ['My laptop crashed right before a submission deadline...'],
          modelAnswer: 'My operating system crashed hours before an essay deadline, forcing me to recover files via cloud backup and reinstall drivers.'
        },
        {
          questionNumber: 3,
          questionText: 'Do you believe artificial general intelligence could pose an existential risk to humanity?',
          questionTextPl: 'Czy wierzysz, że ogólna sztuczna inteligencja może stanowić egzystencjalne zagrożenie dla ludzkości?', questionTextRu: 'Веришь ли ты, что общий искусственный интеллект может представлять экзистенциальную угрозу для человечества?',
          hints: ['Alignment problem, ethical boundaries'],
          usefulPhrases: ['Unregulated autonomous algorithms present ethical concerns...'],
          modelAnswer: 'Without robust ethical safeguards and international regulation, autonomous systems could produce irreversible societal disruptions.'
        }
      ],
      fullModelAnswer: 'In this picture, I can see a man who is using virtual reality equipment. He is wearing a black T-shirt and a VR headset, and he is holding a controller in each hand. We cannot see his eyes, but he seems to be concentrating hard. He is probably playing a game or testing a new app. The background is plain, so it is difficult to say where he is. I think this technology is exciting, and it could also be useful at school, for example in history or biology lessons.'
    }],
    testQuestions: [
      {
        id: 'nt-t1',
        type: 'key-word-transformation',
        prompt: 'Przekształć zdanie z użyciem Future Perfect (2 do 5 słów):',
        sentencePrefix: 'By the year 2035, scientists will discover effective quantum encryption. (HAVE)\nBy the year 2035, scientists ',
        sentenceSuffix: ' effective quantum encryption.',
        targetWord: 'HAVE',
        correctAnswers: ['will have discovered'],
        explanation: 'Future Perfect: will have + past participle dla czynności, która zakończy się przed określonym momentem w przyszłości.',
        level: 'R',
        grammarRef: { topic: 'Future Perfect: will have + V3', ruleId: 'nt-g1' }
      }
    ],
    grammarRules: [
      {
        id: 'nt-g1',
        title: 'Future Perfect Simple vs Future Continuous',
        level: 'R',
        formula: 'will have + V3 (zakończy się do punktu) | will be + -ing (będzie trwać w danym momencie)',
        ruleSummary: 'Future Perfect mówi, że coś zakończy się przed określonym momentem w przyszłości, a Future Continuous, że coś będzie wtedy trwało.',
        examples: [
          { english: 'By the next decade, autonomous vehicles will have replaced conventional taxis.', polish: 'Do następnej dekady autonomiczne pojazdy zastąpią tradycyjne taksówki.', russian: 'К следующему десятилетию беспилотные автомобили заменят обычные такси.' }
        ]
      }
    ],
    vocabularyList: [
      { id: 'ntv-1', english: 'breakthrough', polish: 'przełom naukowy', russian: 'научный прорыв', category: 'Odkrycia', level: 'P', example: 'A major breakthrough was made in quantum computing.' }
    ]
  },
  {
    id: 'przyroda',
    number: 13,
    titlePl: 'Świat przyrody',
    titleEn: 'Nature & Environment',
    shortDescription: 'Ekologia, ocieplenie klimatu, ochrona gatunków, klęski żywiołowe i energia odnawialna.',
    iconName: 'Leaf',
    level: 'R',
    subtopics: ['Klimat, pogoda i krajobraz', 'Flora i fauna zagrożona wyginięciem', 'Ochrona środowiska i recykling', 'Zanieczyszczenia i źródła energii'],
    grammarSummary: 'Mieszane okresy warunkowe (Mixed Conditionals; poza listą struktur CKE), inwersja w okresach warunkowych (Had we known...; R).',
    flashcards: [
      {
        id: 'prz-1',
        front: 'biodiversity',
        phonetic: '/ˌbaɪ.əʊ.daɪˈvɜː.sə.ti/',
        partOfSpeech: 'noun',
        backMeaningPl: 'bioróżnorodność', backMeaningRu: 'биоразнообразие',
        backMeaningEn: 'the variety of plant and animal life in a particular habitat',
        exampleSentence: 'Conserving tropical rainforests is essential for safeguarding global biodiversity.',
        category: 'Ekologia'
      }
    ],
    pictureDescriptions: [{
      imageSrc: '/images/vocab/przyroda-1-bees.webp',
      imageAlt: 'A beekeeper in protective clothing working at some hives in a meadow',
      title: 'Pszczelarz przy ulach (A Beekeeper at Work)',
      situation: 'Osoba w stroju ochronnym pracuje przy ulach na kwitnącej łące za miastem.',
      steps: [
        {
          stepName: 'Introduction',
          stepNamePl: 'Wstęp', stepNameRu: 'Вступление',
          description: 'Przedstawienie osoby i miejsca.',
          recommendedPhrases: ['In this picture, a beekeeper is working in a meadow...'],
          modelExample: 'In this picture, I can see a beekeeper in protective clothing who is working at some hives in a meadow.'
        }
      ],
      examQuestions: [
        {
          questionNumber: 1,
          questionText: 'Why do you think this person decided to keep bees?',
          questionTextPl: 'Jak myślisz, dlaczego ta osoba postanowiła hodować pszczoły?', questionTextRu: 'Как ты думаешь, почему этот человек решил разводить пчёл?',
          hints: ['Love of nature, helping plants, honey to eat or sell'],
          usefulPhrases: ['They probably care about the environment, because...'],
          modelAnswer: 'I think this person cares about nature and knows that bees are in danger. Keeping bees helps the plants in the area, and it also means having your own honey, which you can eat or sell.'
        },
        {
          questionNumber: 2,
          questionText: 'What eco-friendly habits do you maintain in your daily life?',
          questionTextPl: 'Jakie nawyki proekologiczne stosujesz w życiu codziennym?', questionTextRu: 'Какие экологические привычки ты применяешь в повседневной жизни?',
          hints: ['Recycling, reusable water bottles, public transport'],
          usefulPhrases: ['I consistently sort waste and carry reusable canvas bags...'],
          modelAnswer: 'I always carry a reusable water flask, sort household waste meticulously, and commute by bicycle whenever possible.'
        },
        {
          questionNumber: 3,
          questionText: 'Are you optimistic about humanity reversing climate change before 2050?',
          questionTextPl: 'Czy z optymizmem patrzysz na szanse odwrócenia zmian klimatycznych przed 2050 rokiem?', questionTextRu: 'С оптимизмом ли ты смотришь на шансы обратить вспять изменение климата до 2050 года?',
          hints: ['Renewable energy pace vs political inertia'],
          usefulPhrases: ['Solar and wind innovations offer hope, provided there is enough political will...'],
          modelAnswer: 'I remain cautiously optimistic because green technology is scaling rapidly, though systemic political transformation must accelerate.'
        }
      ],
      fullModelAnswer: 'In this picture, I can see a beekeeper who is working in the countryside. The person is wearing a white suit and a hat with a net, and is checking one of the colourful hives. There are lots of bees and wild flowers around, for example poppies and daisies. In the background, there are some houses, green hills and a few wind turbines. It must be spring or summer, because the meadow is in full bloom. I think the beekeeper is doing an important job, because without bees we would have much less food.'
    }],
    testQuestions: [
      {
        id: 'prz-t1',
        type: 'key-word-transformation',
        prompt: 'Przekształć zdanie warunkowe z inwersją formalną (2 do 5 słów):',
        sentencePrefix: 'If we had protected the wetlands earlier, these birds would not be extinct now. (HAD)\n',
        sentenceSuffix: ' the wetlands earlier, these birds would not be extinct now.',
        targetWord: 'HAD',
        correctAnswers: ['Had we protected'],
        explanation: 'Inwersja w mieszanym okresie warunkowym: w części z warunkiem dotyczącym przeszłości zamiast If + podmiot + had stoi Had + podmiot + past participle (Had we protected).',
        level: 'R',
        grammarRef: { topic: 'Mixed conditional z inwersją: Had + podmiot + V3', ruleId: 'prz-g1' }
      }
    ],
    grammarRules: [
      {
        id: 'prz-g1',
        title: 'Mieszane okresy warunkowe (Mixed Conditionals: Past cause -> Present result)',
        level: 'R',
        formula: 'If + Past Perfect (przeszłość), would + infinitive (teraźniejszość)',
        ruleSummary: 'Łączy przeszłe niespełnione warunki z ich obecnymi konsekwencjami. W stylu formalnym „If we had…” można zastąpić inwersją „Had we…”: Had we acted earlier, the air would be cleaner now.',
        examples: [
          { english: 'If humanity had switched to solar power earlier, our cities would not be choked with smog today.', polish: 'Gdyby ludzkość wcześniej przeszła na energię słoneczną, nasze miasta nie dusiłyby się dziś w smogu.', russian: 'Если бы человечество раньше перешло на солнечную энергию, наши города сегодня не задыхались бы от смога.' }
        ]
      }
    ],
    vocabularyList: [
      { id: 'przv-1', english: 'carbon footprint', polish: 'ślad węglowy', russian: 'углеродный след', category: 'Ekologia', level: 'P', example: 'Taking trains rather than domestic flights drastically reduces your carbon footprint.' }
    ]
  },
  {
    id: 'panstwo-spoleczenstwo',
    number: 14,
    titlePl: 'Państwo i społeczeństwo',
    titleEn: 'State & Society',
    shortDescription: 'Prawo, instytucje demokratyczne, prawa człowieka, migracje, wybory i solidarność.',
    iconName: 'Landmark',
    level: 'R',
    subtopics: ['Systemy polityczne i wybory', 'Prawa człowieka i wymiar sprawiedliwości', 'Organizacje pozarządowe i pomoc charytatywna', 'Konflikty zbrojne, imigracja i globalizacja'],
    grammarSummary: 'Ograniczająca inwersja stylistyczna (Not only did... / Seldom have...; R), tryb łączący (Subjunctive: demand that it be done; R).',
    flashcards: [
      {
        id: 'pan-1',
        front: 'civic engagement',
        phonetic: '/ˈsɪv.ɪk ɪnˈɡeɪdʒ.mənt/',
        partOfSpeech: 'noun',
        backMeaningPl: 'zaangażowanie obywatelskie', backMeaningRu: 'гражданская активность',
        backMeaningEn: 'individual and collective actions designed to identify and address issues of public concern',
        exampleSentence: 'A healthy democracy relies upon vigorous civic engagement and free speech.',
        category: 'Społeczeństwo'
      }
    ],
    pictureDescriptions: [{
      imageSrc: '/images/vocab/panstwo-spoleczenstwo-1-election.webp',
      imageAlt: 'A young man putting his vote into a ballot box at a polling station',
      title: 'Głosowanie w lokalu wyborczym (Voting in an Election)',
      situation: 'Młody mężczyzna wrzuca kartę do urny w lokalu wyborczym urządzonym w sali gimnastycznej.',
      steps: [
        {
          stepName: 'Introduction',
          stepNamePl: 'Wstęp', stepNameRu: 'Вступление',
          description: 'Przedstawienie miejsca i głównej osoby.',
          recommendedPhrases: ['In this picture, a young man is voting in an election...'],
          modelExample: 'In this picture, I can see a young man who is putting his ballot paper into a transparent box at a polling station.'
        }
      ],
      examQuestions: [
        {
          questionNumber: 1,
          questionText: 'Why are freedom of speech and peaceful assembly essential in a democratic society?',
          questionTextPl: 'Dlaczego wolność słowa i pokojowych zgromadzeń jest fundamentalna w społeczeństwie demokratycznym?', questionTextRu: 'Почему свобода слова и мирных собраний является основополагающей в демократическом обществе?',
          hints: ['Accountability of leaders, protection of minority rights'],
          usefulPhrases: ['Freedom of expression ensures politicians remain accountable...'],
          modelAnswer: 'Freedom of assembly allows ordinary citizens to voice dissent, hold leaders accountable, and champion societal reform.'
        },
        {
          questionNumber: 2,
          questionText: 'Have you ever taken part in a charity drive or school student council initiative?',
          questionTextPl: 'Czy brałeś/aś kiedykolwiek udział w zbiórce charytatywnej lub w inicjatywie samorządu uczniowskiego?', questionTextRu: 'Участвовал(а) ли ты когда-нибудь в благотворительном сборе или в инициативе школьного самоуправления?',
          hints: ['Collecting clothes or books, volunteering'],
          usefulPhrases: ['Last winter, our school council organized a food drive for local shelters...'],
          modelAnswer: 'Last December, I volunteered with our student council to collect warm clothing and food supplies for a local community shelter.'
        },
        {
          questionNumber: 3,
          questionText: 'Should the legal voting age be lowered to 16? Why or why not?',
          questionTextPl: 'Czy wiek uprawniający do głosowania powinien zostać obniżony do 16 lat? Dlaczego?', questionTextRu: 'Следует ли снизить возраст для голосования до 16 лет? Почему?',
          hints: ['Maturity and tax paying vs political manipulation'],
          usefulPhrases: ['Sixteen-year-olds are directly impacted by education and climate policy...'],
          modelAnswer: 'Yes, many sixteen-year-olds already have part-time jobs and are heavily affected by policies, so giving them a vote fosters early democratic habits.'
        }
      ],
      fullModelAnswer: 'In this picture, I can see a polling station in a school gym. In the foreground, a young man in a dark jacket is putting his ballot paper into a transparent box. On the right, two members of the election committee are sitting at a table with some documents. In the background, two people are standing in the voting booths and others are waiting. The young man looks serious, so he might be voting for the first time. I think it is good that young people take part in elections.'
    }],
    testQuestions: [
      {
        id: 'pan-t1',
        type: 'key-word-transformation',
        prompt: 'Przekształć zdanie z użyciem inwersji przeczącej (2 do 5 słów):',
        sentencePrefix: 'Citizens rarely participate so passionately in local elections. (SELDOM)\n',
        sentenceSuffix: ' so passionately in local elections.',
        targetWord: 'SELDOM',
        correctAnswers: ['Seldom do citizens participate', 'Seldom do citizens take part'],
        explanation: 'Inwersja ze słowem Seldom: Seldom + operator do/does/did + podmiot + czasownik.',
        level: 'R',
        grammarRef: { topic: 'Inwersja przecząca: Seldom', ruleId: 'pan-g1' }
      }
    ],
    grammarRules: [
      {
        id: 'pan-g1',
        title: 'Formalna inwersja przecząca: Not only... but also / Seldom / Under no circumstances',
        level: 'R',
        formula: 'Negative Adverbial + Auxiliary Verb + Subject + Main Verb',
        ruleSummary: 'Po wyrażeniach przeczących i ograniczających na początku zdania (seldom, never, not only, under no circumstances) stoi szyk jak w pytaniu. Na poziomie rozszerzonym inwersja może pojawić się w zadaniach na środki językowe; w wypowiedzi pisemnej nie jest obowiązkowa.',
        examples: [
          { english: 'Under no circumstances should basic civil liberties be curtailed.', polish: 'W żadnym wypadku nie wolno ograniczać podstawowych swobód obywatelskich.', russian: 'Ни при каких обстоятельствах нельзя ограничивать основные гражданские свободы.' }
        ]
      }
    ],
    vocabularyList: [
      { id: 'panv-1', english: 'referendum', polish: 'referendum, głosowanie powszechne', russian: 'референдум, всенародное голосование', category: 'Polityka', level: 'P', example: 'The citizens demanded a nationwide referendum.' }
    ]
  }
];

/** Topic test items kept in their own files (stage 7.3), added after the items written above. */
const extraTests: Record<string, { questions: TestQuestion[]; passages: TestPassage[] }> = {
  'miejsce-zamieszkania': miejsceZamieszkaniaTest,
  'edukacja': edukacjaTest,
  'praca': pracaTest,
  'zycie-prywatne': zyciePrywatneTest,
  'zywienie': zywienieTest,
  'zakupy': zakupyTest,
  'podroze': podrozeTest,
  'kultura': kulturaTest,
  'sport': sportTest,
  'zdrowie': zdrowieTest,
  'nauka-technika': naukaTechnikaTest,
  'przyroda': przyrodaTest,
  'panstwo-spoleczenstwo': panstwoSpoleczenstwoTest,
};

const withExtraTests = (m: MaturaModule): MaturaModule => {
  const extra = extraTests[m.id];
  if (!extra || (!extra.questions.length && !extra.passages.length)) return m;
  return { ...m, testQuestions: [...m.testQuestions, ...extra.questions], testPassages: [...(m.testPassages ?? []), ...extra.passages] };
};

export const allModules: MaturaModule[] = baseModules.map(withExtraTests).map(withGlossaryFlashcards);
