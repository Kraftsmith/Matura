import type { MaturaModule, TensePart, TestQuestion } from '../../types';
import { usedTo } from '../guides/czlowiek';
import { presentContinuous } from '../tenses/presentContinuous';
import { robotPicture, stationPicture } from '../pictures/czlowiek';

/** A question on a rule in the shape of the lessons' exercises: a choice when it has options, else a gap. */
const onRule = (ruleId: string, topic: string, id: string, q: Pick<TestQuestion, 'prompt' | 'sentencePrefix' | 'sentenceSuffix' | 'options' | 'correctAnswers' | 'explanation'>, part?: TensePart, level: 'P' | 'R' = 'P'): TestQuestion => ({
  id,
  type: q.options ? 'multiple-choice' : 'gap',
  ...q,
  level,
  grammarRef: { topic, ruleId, ...(part ? { part } : {}) },
});

const FILL = 'Uzupełnij zdanie.';

export const module1Czlowiek: MaturaModule = {
  id: 'czlowiek',
  number: 1,
  titlePl: 'Człowiek',
  titleEn: 'Human / People',
  shortDescription: 'Dane osobowe, wygląd zewnętrzny, cechy charakteru, uczucia i emocje, zainteresowania oraz autorytety.',
  iconName: 'User',
  level: 'P',
  subtopics: [
    'Dane osobowe i okresy życia',
    'Wygląd zewnętrzny i ubrania',
    'Cechy charakteru i osobowość',
    'Uczucia, emocje i mowa ciała',
    'Umiejętności, zainteresowania i autorytety'
  ],
  grammarSummary: 'Present Simple vs Continuous (stative verbs), used to / get used to + -ing, kolejność przymiotników, zdania rozszczepione (cleft sentences; R).',
  
  // ==========================================
  // FISZKI (FLASHCARDS)
  // ==========================================
  flashcards: [
    {
      id: 'czl-1',
      front: 'conscientious',
      phonetic: '/ˌkɒn.ʃiˈen.ʃəs/',
      partOfSpeech: 'adjective',
      backMeaningPl: 'sumienny, skrupulatny', backMeaningRu: 'добросовестный, скрупулёзный',
      backMeaningEn: 'putting a lot of effort into your work and doing things carefully and correctly',
      exampleSentence: 'Julia is a conscientious student who always double-checks her essays before submitting them.',
      exampleTranslation: 'Julia jest sumienną uczennicą, która zawsze sprawdza swoje wypracowania przed oddaniem.', exampleTranslationRu: 'Юлия — добросовестная ученица, которая всегда перепроверяет свои сочинения перед сдачей.',
      derivatives: ['conscientiousness (rzeczownik)', 'conscientiously (przysłówek)', 'conscience (sumienie)'],
      collocations: ['conscientious worker', 'conscientious approach', 'conscientious objector'],
      category: 'Cechy charakteru'
    },
    {
      id: 'czl-2',
      front: 'trustworthy',
      phonetic: '/ˈtrʌstˌwɜː.ði/',
      partOfSpeech: 'adjective',
      backMeaningPl: 'godny zaufania, niezawodny', backMeaningRu: 'заслуживающий доверия, надёжный',
      backMeaningEn: 'able to be relied on as honest or truthful',
      exampleSentence: 'If you want a trustworthy friend to keep your secrets, Mark is the ideal person.',
      exampleTranslation: 'Jeśli szukasz godnego zaufania przyjaciela, który zachowa twoje sekrety, Mark jest idealną osobą.', exampleTranslationRu: 'Если ты ищешь надёжного друга, который сохранит твои секреты, Марк — идеальный человек.',
      derivatives: ['untrustworthy (antonim)', 'trustworthiness (rzeczownik)'],
      collocations: ['trustworthy source', 'trustworthy partner', 'prove trustworthy'],
      category: 'Cechy charakteru'
    },
    {
      id: 'czl-3',
      front: 'absent-minded',
      phonetic: '/ˌæb.səntˈmaɪn.dɪd/',
      partOfSpeech: 'adjective',
      backMeaningPl: 'roztargniony, zapominalski', backMeaningRu: 'рассеянный, забывчивый',
      backMeaningEn: 'so lost in thought that one does not notice what one is doing or what is happening around',
      exampleSentence: 'The professor is notoriously absent-minded; he often forgets where he left his glasses.',
      exampleTranslation: 'Profesor jest powszechnie znany z roztargnienia; często zapomina, gdzie położył okulary.', exampleTranslationRu: 'Профессор известен своей рассеянностью; он часто забывает, куда положил очки.',
      derivatives: ['absent-mindedness (rzeczownik)', 'absent-mindedly (przysłówek)'],
      collocations: ['absent-minded professor', 'absent-minded smile'],
      category: 'Cechy charakteru'
    },
    {
      id: 'czl-4',
      front: 'stubborn',
      phonetic: '/ˈstʌb.ən/',
      partOfSpeech: 'adjective',
      backMeaningPl: 'uparty, nieustępliwy', backMeaningRu: 'упрямый, несговорчивый',
      backMeaningEn: 'determined not to change your opinion or attitude despite good reasons to do so',
      exampleSentence: 'He is as stubborn as a mule and will never admit he was mistaken.',
      exampleTranslation: 'Jest uparty jak osioł i nigdy nie przyzna, że się pomylił.', exampleTranslationRu: 'Он упрям как осёл и никогда не признает, что ошибся.',
      derivatives: ['stubbornness (rzeczownik)', 'stubbornly (przysłówek)'],
      collocations: ['stubborn as a mule', 'stubborn refusal', 'stubborn habit'],
      category: 'Cechy charakteru'
    },
    {
      id: 'czl-5',
      front: 'look up to',
      phonetic: '/lʊk ʌp tuː/',
      partOfSpeech: 'phrasal_verb',
      backMeaningPl: 'podziwiać kogoś, brać z kogoś przykład', backMeaningRu: 'восхищаться кем-либо, брать с кого-либо пример',
      backMeaningEn: 'to admire and have a great deal of respect for someone',
      exampleSentence: 'Many teenagers look up to athletes and try to emulate their hard work.',
      exampleTranslation: 'Wielu nastolatków podziwia sportowców i stara się naśladować ich ciężką pracę.', exampleTranslationRu: 'Многие подростки восхищаются спортсменами и стараются подражать их упорному труду.',
      derivatives: ['look down on (antonim: patrzeć z góry na)'],
      collocations: ['look up to older siblings', 'look up to role models'],
      category: 'Autorytety'
    },
    {
      id: 'czl-6',
      front: 'take after',
      phonetic: '/teɪk ˈɑːf.tər/',
      partOfSpeech: 'phrasal_verb',
      backMeaningPl: 'być podobnym do (odziedziczyć cechy po kimś z rodziny)', backMeaningRu: 'быть похожим на (унаследовать черты от кого-либо из семьи)',
      backMeaningEn: 'to resemble an older relative in appearance or character',
      exampleSentence: 'In terms of patience and musical talent, she definitely takes after her grandmother.',
      exampleTranslation: 'Jeśli chodzi o cierpliwość i talent muzyczny, zdecydowanie wdała się w babcię.', exampleTranslationRu: 'Что касается терпения и музыкального таланта, она определённо пошла в бабушку.',
      collocations: ['take after one’s father', 'take after somebody in temperament'],
      category: 'Rodzina i charakter'
    },
    {
      id: 'czl-7',
      front: 'see eye to eye',
      phonetic: '/siː aɪ tuː aɪ/',
      partOfSpeech: 'idiom',
      backMeaningPl: 'zgadzać się w zupełności, mieć takie samo zdanie', backMeaningRu: 'полностью соглашаться, быть одного мнения',
      backMeaningEn: 'to agree fully with someone on a particular issue',
      exampleSentence: 'My parents and I do not always see eye to eye on my future career choices.',
      exampleTranslation: 'Moi rodzice i ja nie zawsze zgadzamy się w kwestii moich przyszłych wyborów zawodowych.', exampleTranslationRu: 'Мы с родителями не всегда сходимся во мнениях о моём будущем выборе профессии.',
      collocations: ['not see eye to eye with somebody', 'see eye to eye on politics'],
      category: 'Relacje i emocje'
    },
    {
      id: 'czl-8',
      front: 'bring up',
      phonetic: '/brɪŋ ʌp/',
      partOfSpeech: 'phrasal_verb',
      backMeaningPl: 'wychowywać (dziecko); poruszać temat', backMeaningRu: 'воспитывать (ребёнка); поднимать тему',
      backMeaningEn: 'to care for a child until it is an adult; to mention a topic',
      exampleSentence: 'She was brought up in a bilingual household by very supportive parents.',
      exampleTranslation: 'Została wychowana w dwujęzycznym domu przez bardzo wspierających rodziców.', exampleTranslationRu: 'Она выросла в двуязычной семье, где родители её всегда поддерживали.',
      derivatives: ['upbringing (rzeczownik: wychowanie)'],
      collocations: ['strict upbringing', 'bring up a subject', 'well brought up'],
      category: 'Okresy życia'
    },
    {
      id: 'czl-9',
      front: 'self-conscious',
      phonetic: '/ˌselfˈkɒn.ʃəs/',
      partOfSpeech: 'adjective',
      backMeaningPl: 'skrępowany, niepewny siebie, zakompleksiony', backMeaningRu: 'стеснительный, неуверенный в себе, закомплексованный',
      backMeaningEn: 'uncomfortable because you are worried about what other people think about you',
      exampleSentence: 'He felt self-conscious about wearing braces in his first year of secondary school.',
      exampleTranslation: 'Czuł się skrępowany noszeniem aparatu na zęby w pierwszej klasie liceum.', exampleTranslationRu: 'В первом классе лицея он стеснялся носить брекеты.',
      derivatives: ['self-consciousness (rzeczownik)'],
      collocations: ['feel self-conscious', 'self-conscious smile'],
      category: 'Uczucia i emocje'
    },
    {
      id: 'czl-10',
      front: 'down-to-earth',
      phonetic: '/ˌdaʊn.tuˈɜːθ/',
      partOfSpeech: 'adjective',
      backMeaningPl: 'twardo stąpający po ziemi, praktyczny, bezpretensjonalny', backMeaningRu: 'здравомыслящий, практичный, без претензий',
      backMeaningEn: 'practical, realistic, and with no illusions or pretensions',
      exampleSentence: 'Despite her international fame as an author, she remains remarkably down-to-earth.',
      exampleTranslation: 'Pomimo międzynarodowej sławy pisarskiej wciąż twardo stąpa po ziemi.', exampleTranslationRu: 'Несмотря на писательскую славу во всём мире, она остаётся на редкость простой и здравомыслящей.',
      collocations: ['down-to-earth attitude', 'down-to-earth advice'],
      category: 'Cechy charakteru'
    },
    {
      id: 'czl-11',
      front: 'open-minded',
      phonetic: '/ˌəʊ.pənˈmaɪn.dɪd/',
      partOfSpeech: 'adjective',
      backMeaningPl: 'otwarty na nowe idee, wolny od uprzedzeń', backMeaningRu: 'открытый новым идеям, свободный от предрассудков',
      backMeaningEn: 'willing to consider new ideas, opinions, and experiences',
      exampleSentence: 'Travelling abroad teaches young people to be more open-minded and tolerant.',
      exampleTranslation: 'Podróżowanie za granicę uczy młodych ludzi bycia bardziej otwartymi i tolerancyjnymi.', exampleTranslationRu: 'Поездки за границу учат молодых людей быть более открытыми и терпимыми.',
      derivatives: ['narrow-minded (antonim)', 'open-mindedness (rzeczownik)'],
      collocations: ['open-minded approach', 'remain open-minded'],
      category: 'Cechy charakteru'
    },
    {
      id: 'czl-12',
      front: 'gullible',
      phonetic: '/ˈɡʌl.ə.bəl/',
      partOfSpeech: 'adjective',
      backMeaningPl: 'łatwowierny, naiwny', backMeaningRu: 'легковерный, наивный',
      backMeaningEn: 'easily deceived or tricked because of believing everything that is said',
      exampleSentence: 'Fake news campaigns tend to prey on gullible internet users.',
      exampleTranslation: 'Kampanie fałszywych wiadomości zazwyczaj polują na łatwowiernych internautów.', exampleTranslationRu: 'Кампании фейковых новостей обычно охотятся на легковерных пользователей интернета.',
      derivatives: ['gullibility (rzeczownik)'],
      collocations: ['gullible victim', 'naive and gullible'],
      category: 'Cechy charakteru'
    },
    {
      id: 'czl-13',
      front: 'complexion',
      phonetic: '/kəmˈplek.ʃən/',
      partOfSpeech: 'noun',
      backMeaningPl: 'karnacja, cera', backMeaningRu: 'цвет лица, кожа лица',
      backMeaningEn: 'the natural appearance, skin colour and texture of the face',
      exampleSentence: 'Staying hydrated and using sunscreen helps to maintain a healthy, glowing complexion.',
      exampleTranslation: 'Nawadnianie organizmu i stosowanie kremu z filtrem pomaga utrzymać zdrową, promienną cerę.', exampleTranslationRu: 'Достаточное питьё и солнцезащитный крем помогают сохранить здоровую, сияющую кожу.',
      collocations: ['pale complexion', 'fair complexion', 'flawless complexion', 'dark complexion'],
      category: 'Wygląd zewnętrzny'
    },
    {
      id: 'czl-14',
      front: 'freckles',
      phonetic: '/ˈfrek.əlz/',
      partOfSpeech: 'noun',
      backMeaningPl: 'piegi', backMeaningRu: 'веснушки',
      backMeaningEn: 'small, pale brown spots on the skin, especially on the face and arms, that darken in the sun',
      exampleSentence: 'Her face is dotted with charming freckles whenever she spends a weekend outdoors.',
      exampleTranslation: 'Jej twarz pokrywa się uroczymi piegami, ilekroć spędza weekend na świeżym powietrzu.', exampleTranslationRu: 'Её лицо покрывается милыми веснушками всякий раз, когда она проводит выходные на свежем воздухе.',
      derivatives: ['freckled (przymiotnik: piegowaty)'],
      collocations: ['sprinkling of freckles', 'freckled cheeks'],
      category: 'Wygląd zewnętrzny'
    },
    {
      id: 'czl-15',
      front: 'wrinkles',
      phonetic: '/ˈrɪŋ.kəlz/',
      partOfSpeech: 'noun',
      backMeaningPl: 'zmarszczki', backMeaningRu: 'морщины',
      backMeaningEn: 'small lines in the skin caused by old age or repeated facial expressions',
      exampleSentence: 'My grandfather has laughter wrinkles around his eyes that make him look very kind.',
      exampleTranslation: 'Mój dziadek ma wokół oczu zmarszczki od śmiechu, które sprawiają, że wygląda bardzo dobrodusznie.', exampleTranslationRu: 'У моего дедушки морщинки от смеха вокруг глаз, из-за которых он выглядит очень добродушным.',
      derivatives: ['wrinkled (przymiotnik: pomarszczony)'],
      collocations: ['facial wrinkles', 'fine wrinkles', 'crow’s feet'],
      category: 'Wygląd zewnętrzny'
    },
    {
      id: 'czl-16',
      front: 'slender',
      phonetic: '/ˈslen.dər/',
      partOfSpeech: 'adjective',
      backMeaningPl: 'smukły, szczupły (w pozytywnym sensie)', backMeaningRu: 'стройный, худощавый (в положительном смысле)',
      backMeaningEn: 'thin in an attractive or graceful way',
      exampleSentence: 'The ballerina had a slender, athletic build and graceful posture.',
      exampleTranslation: 'Baletnica miała smukłą, wysportowaną sylwetkę i pełną gracji postawę.', exampleTranslationRu: 'У балерины была стройная спортивная фигура и грациозная осанка.',
      derivatives: ['slenderness (rzeczownik)'],
      collocations: ['slender waist', 'slender fingers', 'slender build'],
      category: 'Wygląd zewnętrzny'
    },
    {
      id: 'czl-17',
      front: 'stocky',
      phonetic: '/ˈstɒk.i/',
      partOfSpeech: 'adjective',
      backMeaningPl: 'krępy, przysadzisty', backMeaningRu: 'коренастый, приземистый',
      backMeaningEn: 'short, solid, and strongly built',
      exampleSentence: 'The rugby player had a stocky build with broad shoulders and strong legs.',
      exampleTranslation: 'Gracz rugby miał krępą budowę ciała z szerokimi ramionami i mocnymi nogami.', exampleTranslationRu: 'У регбиста было коренастое телосложение с широкими плечами и сильными ногами.',
      collocations: ['stocky build', 'stocky frame', 'short and stocky'],
      category: 'Wygląd zewnętrzny'
    },
    {
      id: 'czl-18',
      front: 'vain',
      phonetic: '/veɪn/',
      partOfSpeech: 'adjective',
      backMeaningPl: 'próżny, zadufany w sobie', backMeaningRu: 'тщеславный, самодовольный',
      backMeaningEn: 'too interested in your own appearance or other people’s opinion of you',
      exampleSentence: 'He is far too vain to wear reading glasses in public.',
      exampleTranslation: 'Jest zbyt próżny, by nosić okulary do czytania w miejscach publicznych.', exampleTranslationRu: 'Он слишком тщеславен, чтобы носить очки для чтения на людях.',
      derivatives: ['vanity (rzeczownik: próżność)'],
      collocations: ['vain person', 'vain about one’s appearance'],
      category: 'Cechy charakteru'
    },
    {
      id: 'czl-19',
      front: 'empathy',
      phonetic: '/ˈem.pə.θi/',
      partOfSpeech: 'noun',
      backMeaningPl: 'empatia, współodczuwanie', backMeaningRu: 'эмпатия, сопереживание',
      backMeaningEn: 'the ability to share someone else’s feelings or experiences by imagining what it would be like',
      exampleSentence: 'A good doctor must combine technical medical knowledge with genuine empathy.',
      exampleTranslation: 'Dobry lekarz musi łączyć techniczną wiedzę medyczną z autentyczną empatią.', exampleTranslationRu: 'Хороший врач должен сочетать медицинские знания с искренней эмпатией.',
      derivatives: ['empathise (czasownik)', 'empathetic / empathic (przymiotnik)'],
      collocations: ['feel empathy towards', 'lack empathy', 'demonstrate empathy'],
      category: 'Cechy charakteru'
    },
    {
      id: 'czl-20',
      front: 'shrug one’s shoulders',
      phonetic: '/ʃrʌɡ wʌnz ˈʃəʊl.dəz/',
      partOfSpeech: 'idiom',
      backMeaningPl: 'wzruszyć ramionami', backMeaningRu: 'пожать плечами',
      backMeaningEn: 'to raise your shoulders and then lower them in order to say you do not know or do not care',
      exampleSentence: 'When asked where the car keys were, he simply shrugged his shoulders.',
      exampleTranslation: 'Zapytany, gdzie są kluczyki do samochodu, po prostu wzruszył ramionami.', exampleTranslationRu: 'Когда его спросили, где ключи от машины, он просто пожал плечами.',
      category: 'Mowa ciała'
    },
    {
      id: 'czl-21',
      front: 'frown',
      phonetic: '/fraʊn/',
      partOfSpeech: 'verb',
      backMeaningPl: 'marszczyć brwi, krzywić się z dezaprobatą', backMeaningRu: 'хмурить брови, морщиться с неодобрением',
      backMeaningEn: 'to bring your eyebrows together so that there are lines on your face, showing anger or worry',
      exampleSentence: 'The teacher frowned as she noticed several mistakes in the introductory paragraph.',
      exampleTranslation: 'Nauczycielka zmarszczyła brwi, gdy zauważyła kilka błędów w akapicie wstępnym.', exampleTranslationRu: 'Учительница нахмурилась, заметив несколько ошибок во вступительном абзаце.',
      derivatives: ['frown upon (nie pochwalać czegoś)'],
      collocations: ['frown in confusion', 'deep frown', 'frown upon bad behaviour'],
      category: 'Mowa ciała'
    },
    {
      id: 'czl-22',
      front: 'indecisive',
      phonetic: '/ˌɪn.dɪˈsaɪ.sɪv/',
      partOfSpeech: 'adjective',
      backMeaningPl: 'niezdecydowany, chwiejny', backMeaningRu: 'нерешительный, колеблющийся',
      backMeaningEn: 'not good at making decisions or unable to make a decision quickly',
      exampleSentence: 'Being indecisive can cause you to miss great career opportunities.',
      exampleTranslation: 'Bycie niezdecydowanym może sprawić, że przegapisz wspaniałe okazje zawodowe.', exampleTranslationRu: 'Нерешительность может стоить тебе отличных карьерных возможностей.',
      derivatives: ['decisive (zdecydowany)', 'indecision (rzeczownik)', 'decide (czasownik)'],
      collocations: ['indecisive leader', 'remain indecisive'],
      category: 'Cechy charakteru'
    },
    {
      id: 'czl-23',
      front: 'quick-tempered',
      phonetic: '/ˌkwɪkˈtem.pəd/',
      partOfSpeech: 'adjective',
      backMeaningPl: 'porywczy, wybuchowy', backMeaningRu: 'вспыльчивый, взрывной',
      backMeaningEn: 'becoming angry very easily and quickly',
      exampleSentence: 'He is generally generous, but can be quick-tempered when under extreme pressure.',
      exampleTranslation: 'Na ogół jest hojny, ale bywa porywczy, gdy znajduje się pod silną presją.', exampleTranslationRu: 'Обычно он щедр, но бывает вспыльчивым, когда находится под сильным давлением.',
      derivatives: ['bad-tempered', 'good-tempered', 'even-tempered'],
      collocations: ['quick-tempered individual', 'lose one’s temper'],
      category: 'Cechy charakteru'
    },
    {
      id: 'czl-24',
      front: 'ecstatic',
      phonetic: '/ɪkˈstæt.ɪk/',
      partOfSpeech: 'adjective',
      backMeaningPl: 'zachwycony, wniebowzięty, rozentuzjazmowany', backMeaningRu: 'в восторге, на седьмом небе, воодушевлённый',
      backMeaningEn: 'extremely happy and excited',
      exampleSentence: 'She was ecstatic when she learned that she had achieved 100% in her English Matura exam.',
      exampleTranslation: 'Była zachwycona, gdy dowiedziała się, że zdobyła 100% z matury z języka angielskiego.', exampleTranslationRu: 'Она была в восторге, узнав, что набрала 100% на экзамене по английскому.',
      derivatives: ['ecstasy (rzeczownik)'],
      collocations: ['ecstatic fans', 'ecstatic crowd', 'absolutely ecstatic'],
      category: 'Uczucia i emocje'
    },
    {
      id: 'czl-25',
      front: 'apprehensive',
      phonetic: '/ˌæp.rɪˈhen.sɪv/',
      partOfSpeech: 'adjective',
      backMeaningPl: 'pełen obaw, niespokojny, lękliwy', backMeaningRu: 'полный опасений, тревожный, боязливый',
      backMeaningEn: 'feeling worried or nervous about something that might happen in the future',
      exampleSentence: 'Many students feel apprehensive about speaking English in front of an examiner.',
      exampleTranslation: 'Wielu uczniów odczuwa niepokój przed mówieniem po angielsku w obecności egzaminatora.', exampleTranslationRu: 'Многие ученики испытывают тревогу перед тем, как говорить по-английски в присутствии экзаменатора.',
      derivatives: ['apprehension (rzeczownik)', 'apprehensively (przysłówek)'],
      collocations: ['feel apprehensive about', 'apprehensive look'],
      category: 'Uczucia i emocje'
    },
    {
      id: 'czl-26',
      front: 'date of birth',
      phonetic: '/ˌdeɪt əv ˈbɜːθ/',
      partOfSpeech: 'phrase',
      backMeaningPl: 'data urodzenia', backMeaningRu: 'дата рождения',
      backMeaningEn: 'the day, month and year when you were born',
      exampleSentence: 'Please write your full name and date of birth.',
      exampleTranslation: 'Proszę podać imię, nazwisko i datę urodzenia.', exampleTranslationRu: 'Пожалуйста, укажите имя, фамилию и дату рождения.',
      collocations: ['date and place of birth'],
      category: 'Dane osobowe'
    },
    {
      id: 'czl-27',
      front: 'nationality',
      phonetic: '/ˌnæʃəˈnæləti/',
      partOfSpeech: 'noun',
      backMeaningPl: 'narodowość, obywatelstwo', backMeaningRu: 'национальность, гражданство',
      backMeaningEn: 'the legal right to belong to a particular country, or the fact of coming from it',
      exampleSentence: 'There are students of ten different nationalities in our school.',
      exampleTranslation: 'W naszej szkole są uczniowie dziesięciu różnych narodowości.', exampleTranslationRu: 'В нашей школе учатся ученики десяти разных национальностей.',
      collocations: ['have Polish nationality', 'people of different nationalities'],
      category: 'Dane osobowe'
    },
    {
      id: 'czl-28',
      front: 'marital status',
      phonetic: '/ˌmærɪtl ˈsteɪtəs/',
      partOfSpeech: 'phrase',
      backMeaningPl: 'stan cywilny', backMeaningRu: 'семейное положение',
      backMeaningEn: 'whether a person is single, married, divorced or widowed',
      exampleSentence: 'You don’t have to give your marital status on this form.',
      exampleTranslation: 'W tym formularzu nie musisz podawać stanu cywilnego.', exampleTranslationRu: 'В этой анкете не обязательно указывать семейное положение.',
      collocations: ['ask about marital status'],
      category: 'Dane osobowe'
    },
    {
      id: 'czl-29',
      front: 'belongings',
      phonetic: '/bɪˈlɒŋɪŋz/',
      partOfSpeech: 'noun',
      backMeaningPl: 'rzeczy osobiste', backMeaningRu: 'личные вещи',
      backMeaningEn: 'the things that you own and can carry with you',
      exampleSentence: 'Don’t leave your belongings on the bus.',
      exampleTranslation: 'Nie zostawiaj swoich rzeczy w autobusie.', exampleTranslationRu: 'Не оставляй свои вещи в автобусе.',
      collocations: ['personal belongings', 'pack your belongings'],
      category: 'Rzeczy osobiste'
    },
    {
      id: 'czl-30',
      front: 'briefcase',
      phonetic: '/ˈbriːfkeɪs/',
      partOfSpeech: 'noun',
      backMeaningPl: 'teczka, aktówka', backMeaningRu: 'портфель',
      backMeaningEn: 'a flat case for carrying papers, books or a laptop',
      exampleSentence: 'He keeps his laptop in a leather briefcase.',
      exampleTranslation: 'Laptopa trzyma w skórzanej aktówce.', exampleTranslationRu: 'Он держит ноутбук в кожаном портфеле.',
      collocations: ['a leather briefcase', 'carry a briefcase'],
      category: 'Rzeczy osobiste'
    },
    {
      id: 'czl-31',
      front: 'childhood',
      phonetic: '/ˈtʃaɪldhʊd/',
      partOfSpeech: 'noun',
      backMeaningPl: 'dzieciństwo', backMeaningRu: 'детство',
      backMeaningEn: 'the time when a person is a child',
      exampleSentence: 'She spent her childhood in a small village by the sea.',
      exampleTranslation: 'Dzieciństwo spędziła w małej wiosce nad morzem.', exampleTranslationRu: 'Она провела детство в маленькой деревне у моря.',
      collocations: ['a happy childhood', 'childhood memories'],
      category: 'Okresy życia'
    },
    {
      id: 'czl-32',
      front: 'in your teens',
      phonetic: '/ɪn jɔː ˈtiːnz/',
      partOfSpeech: 'phrase',
      backMeaningPl: 'w wieku nastoletnim', backMeaningRu: 'в подростковом возрасте',
      backMeaningEn: 'between the ages of thirteen and nineteen',
      exampleSentence: 'My parents met when they were in their teens.',
      exampleTranslation: 'Moi rodzice poznali się, gdy byli nastolatkami.', exampleTranslationRu: 'Мои родители познакомились, когда были подростками.',
      collocations: ['in his early teens', 'in her late teens'],
      category: 'Okresy życia'
    },
    {
      id: 'czl-33',
      front: 'generation gap',
      phonetic: '/ˌdʒenəˈreɪʃn ɡæp/',
      partOfSpeech: 'phrase',
      backMeaningPl: 'różnica pokoleń, konflikt pokoleń', backMeaningRu: 'разрыв между поколениями, конфликт поколений',
      backMeaningEn: 'the lack of understanding between older and younger people',
      exampleSentence: 'We like the same music, so there is no generation gap between me and my dad.',
      exampleTranslation: 'Lubimy tę samą muzykę, więc nie ma między mną a tatą różnicy pokoleń.', exampleTranslationRu: 'Мы любим одну и ту же музыку, поэтому между мной и папой нет разрыва поколений.',
      collocations: ['bridge the generation gap'],
      category: 'Rodzina i pokolenia'
    },
    {
      id: 'czl-34',
      front: 'pensioner',
      phonetic: '/ˈpenʃənə/',
      partOfSpeech: 'noun',
      backMeaningPl: 'emeryt, emerytka', backMeaningRu: 'пенсионер, пенсионерка',
      backMeaningEn: 'a person who receives a pension, usually because they have retired',
      exampleSentence: 'Pensioners pay less for tickets to the museum.',
      exampleTranslation: 'Emeryci płacą mniej za bilety do muzeum.', exampleTranslationRu: 'Пенсионеры платят меньше за билеты в музей.',
      collocations: ['a discount for pensioners'],
      category: 'Okresy życia'
    },
    {
      id: 'czl-35',
      front: 'good with your hands',
      phonetic: '/ˌɡʊd wɪð jɔː ˈhændz/',
      partOfSpeech: 'phrase',
      backMeaningPl: 'mający zdolności manualne, zręczny', backMeaningRu: 'умелый, с золотыми руками',
      backMeaningEn: 'able to make or repair things well',
      exampleSentence: 'Ola is good with her hands: she repaired my old bike in an hour.',
      exampleTranslation: 'Ola ma zdolności manualne: w godzinę naprawiła mój stary rower.', exampleTranslationRu: 'У Оли золотые руки: она за час починила мой старый велосипед.',
      collocations: ['be good with your hands'],
      category: 'Umiejętności'
    },
    {
      id: 'czl-36',
      front: 'keen on',
      phonetic: '/ˈkiːn ɒn/',
      partOfSpeech: 'phrase',
      backMeaningPl: 'zainteresowany czymś, lubiący coś', backMeaningRu: 'увлечённый чем-либо, любящий что-либо',
      backMeaningEn: 'liking something very much or very interested in it',
      exampleSentence: 'My brother is keen on photography and takes his camera everywhere.',
      exampleTranslation: 'Mój brat pasjonuje się fotografią i wszędzie zabiera aparat.', exampleTranslationRu: 'Мой брат увлекается фотографией и везде берёт с собой фотоаппарат.',
      collocations: ['be keen on sport', 'be keen on learning languages'],
      category: 'Zainteresowania'
    },
    {
      id: 'czl-37',
      front: 'strengths and weaknesses',
      phonetic: '/ˌstreŋθs ən ˈwiːknəsɪz/',
      partOfSpeech: 'phrase',
      backMeaningPl: 'mocne i słabe strony', backMeaningRu: 'сильные и слабые стороны',
      backMeaningEn: 'the things that a person is good at and bad at',
      exampleSentence: 'At the interview she talked openly about her strengths and weaknesses.',
      exampleTranslation: 'Na rozmowie otwarcie mówiła o swoich mocnych i słabych stronach.', exampleTranslationRu: 'На собеседовании она открыто говорила о своих сильных и слабых сторонах.',
      collocations: ['know your strengths and weaknesses'],
      category: 'Umiejętności'
    },
    {
      id: 'czl-38',
      front: 'honesty',
      phonetic: '/ˈɒnəsti/',
      partOfSpeech: 'noun',
      backMeaningPl: 'uczciwość, szczerość', backMeaningRu: 'честность, искренность',
      backMeaningEn: 'the quality of telling the truth and not cheating',
      exampleSentence: 'Honesty is more important to me than money.',
      exampleTranslation: 'Uczciwość jest dla mnie ważniejsza niż pieniądze.', exampleTranslationRu: 'Честность для меня важнее денег.',
      collocations: ['value honesty', 'complete honesty'],
      category: 'Wartości'
    },
    {
      id: 'czl-39',
      front: 'respect',
      phonetic: '/rɪˈspekt/',
      partOfSpeech: 'noun',
      backMeaningPl: 'szacunek', backMeaningRu: 'уважение',
      backMeaningEn: 'polite behaviour towards other people, or admiration for them',
      exampleSentence: 'Our coach treats every player with respect.',
      exampleTranslation: 'Nasz trener traktuje każdego zawodnika z szacunkiem.', exampleTranslationRu: 'Наш тренер относится к каждому игроку с уважением.',
      collocations: ['treat somebody with respect', 'have respect for somebody'],
      category: 'Wartości'
    }
  ],

  // ==========================================
  // OPIS ILUSTRACJI (PICTURE DESCRIPTION)
  // ==========================================
  pictureDescriptions: [{
    imageSrc: '/images/matura_04_family.webp',
    imageAlt: 'Young couple and a woman cooking and preparing food together in a modern kitchen',
    title: 'Wspólne gotowanie i relacje domowe (Cooking and Relationships)',
    situation: 'Młodzi ludzie wspólnie przygotowują posiłek w nowoczesnej, jasnej kuchni.',
    steps: [
      {
        stepName: 'Introduction',
        stepNamePl: 'Wprowadzenie ogólne', stepNameRu: 'Общее вступление',
        description: 'Zacznij od jednego jasnego zdania określającego ogólny temat i nastrój zdjęcia.',
        recommendedPhrases: [
          'In this photograph, I can see...',
          'The picture depicts a group of young people...',
          'At first glance, the image shows...'
        ],
        modelExample: 'In this photograph, I can see a young man and woman happily cooking and preparing food together in a stylish, modern kitchen.'
      },
      {
        stepName: 'Where & Location',
        stepNamePl: 'Miejsce i tło', stepNameRu: 'Место и фон',
        description: 'Wskaż precyzyjnie miejsce (indoors/outdoors), pierwszy plan i elementy otoczenia.',
        recommendedPhrases: [
          'The scene is set indoors in a spacious...',
          'In the foreground, there is a large wooden kitchen island with...',
          'In the background, we can notice kitchen cabinets, white tiled walls and shelves...'
        ],
        modelExample: 'The scene is set indoors, in a bright and well-equipped kitchen. In the foreground, there is a wooden kitchen island with a turquoise cooking pot, olive oil, and glass jars. In the background, there are white subway tiles, wooden open shelves, and a microwave.'
      },
      {
        stepName: 'Who & Appearance',
        stepNamePl: 'Osoby i wygląd zewnętrzny', stepNameRu: 'Люди и внешность',
        description: 'Opisz wiek, wygląd, ubrania i charakterystyczne cechy postaci (fryzury, okulary).',
        recommendedPhrases: [
          'There are three people in the picture, seemingly in their twenties...',
          'The young man is wearing stylish glasses and a dark blue apron over a green T-shirt...',
          'The woman on the right has long dark hair and is wearing a cosy knitted sweater...'
        ],
        modelExample: 'There is a cheerful young man wearing stylish glasses and a dark apron over an olive T-shirt. Standing next to him is an attractive young woman with long dark wavy hair wearing a cosy cream knitted sweater. In the background, another person in a blue shirt is busy at the worktop.'
      },
      {
        stepName: 'What they are doing (Present Continuous)',
        stepNamePl: 'Czynności w toku (Present Continuous)', stepNameRu: 'Действия в процессе (Present Continuous)',
        description: 'Czynności, które ktoś właśnie wykonuje, opisuj w czasie Present Continuous.',
        recommendedPhrases: [
          'The man is holding a spoon over the pot...',
          'The woman is leaning against the counter and smiling warmly...',
          'They are cooperating and chatting while preparing a home-cooked meal...'
        ],
        modelExample: 'The young man is carefully holding a spoon over the pot, perhaps to taste what they are cooking, while the young woman is holding a jar and smiling warmly. They appear to be sharing a friendly conversation and cooperating smoothly.'
      },
      {
        stepName: 'Atmosphere & Deductions',
        stepNamePl: 'Atmosfera i dedukcja', stepNameRu: 'Атмосфера и выводы',
        description: 'Wyraź domysły na temat relacji i nastroju, używając czasowników modalnych i zwrotów dedukcyjnych.',
        recommendedPhrases: [
          'Judging by their broad smiles, the atmosphere is relaxed, joyful and intimate...',
          'They might be a couple or close friends sharing an evening dinner...',
          'It looks as if they truly enjoy each other\'s company...'
        ],
        modelExample: 'Judging by their warm facial expressions, the atmosphere is pleasant, cosy, and relaxed. They might be a romantic couple or close flatmates enjoying quality time together while cooking dinner after a long day.'
      },
      {
        stepName: 'Conclusion & Personal Attitude',
        stepNamePl: 'Podsumowanie i opinia osobista', stepNameRu: 'Итог и личное мнение',
        description: 'Zakończ krótką refleksją lub powiązaniem z własnym doświadczeniem.',
        recommendedPhrases: [
          'Personally, I find this picture very heartwarming because...',
          'In my opinion, cooking together is one of the best ways to bond with loved ones...',
          'To sum up, the photograph highlights the beauty of simple daily moments...'
        ],
        modelExample: 'Personally, I find this picture very heartwarming because in my view, cooking together is one of the most effective and genuine ways to bond with people you care about.'
      }
    ],
    examQuestions: [
      {
        questionNumber: 1,
        questionText: 'Why do you think the people in the picture look so cheerful while preparing food?',
        questionTextPl: 'Dlaczego Twoim zdaniem osoby na zdjęciu wyglądają na tak radosne podczas przygotowywania jedzenia?', questionTextRu: 'Почему, по-твоему, люди на фото выглядят такими радостными, готовя еду?',
        hints: [
          'Cooking as a creative, fun hobby rather than a stressful chore',
          'Good company, emotional connection, and casual conversation',
          'Anticipation of eating a delicious, healthy meal together'
        ],
        usefulPhrases: [
          'In my opinion, preparing a meal together is...',
          'It is a great opportunity to catch up and unwind...',
          'They seem to perceive cooking not as a chore, but as quality time...'
        ],
        modelAnswer: 'In my opinion, they are cheerful because cooking together is not seen as an exhausting household chore, but rather as an enjoyable social activity. Being in good company allows them to relax, share laughs, and forget about everyday stress while looking forward to a tasty home-cooked meal.'
      },
      {
        questionNumber: 2,
        questionText: 'Tell me about a memorable meal or family celebration you took part in.',
        questionTextPl: 'Opowiedz o pamiętnym posiłku lub uroczystości rodzinnej, w której brałeś/brałaś udział.', questionTextRu: 'Расскажи о памятном ужине или семейном празднике, в котором ты участвовал(а).',
        hints: [
          'Name the occasion (e.g. Christmas Eve, birthday party, Sunday dinner)',
          'Mention who was there and what you ate',
          'Explain why it left a lasting positive impression on you'
        ],
        usefulPhrases: [
          'A memorable occasion that immediately comes to mind was...',
          'All my relatives gathered at my grandparents\' house...',
          'We talked for hours and the atmosphere was unforgettable...'
        ],
        modelAnswer: 'A memorable occasion that immediately comes to mind was my grandmother\'s 70th birthday last summer. All my extended family gathered in her garden for an open-air barbecue. We prepared traditional dishes, looked through vintage photo albums, and listened to family stories. What made it special was that relatives from abroad came over, and we hadn\'t seen each other for years.'
      },
      {
        questionNumber: 3,
        questionText: 'Do you agree that modern teenagers rely too much on takeaway food and should learn basic culinary skills? Why or why not?',
        questionTextPl: 'Czy zgadzasz się, że współcześni nastolatkowie w zbyt dużym stopniu polegają na jedzeniu na wynos i powinni uczyć się podstawowych umiejętności kulinarnych? Dlaczego?', questionTextRu: 'Согласен(на) ли ты, что современные подростки слишком полагаются на еду навынос и должны учиться основам кулинарии? Почему?',
        hints: [
          'Fast food vs nutrition and physical health',
          'Financial aspect: takeaways are significantly more expensive than cooking',
          'Independence and essential adult life skills'
        ],
        usefulPhrases: [
          'I wholeheartedly agree with this statement because...',
          'Relying on food delivery apps leads to unhealthy dietary habits...',
          'Cooking is an indispensable life skill that fosters self-reliance...'
        ],
        modelAnswer: 'I wholeheartedly agree that teenagers should learn how to cook. While food delivery apps offer convenient shortcuts, relying exclusively on takeaways often leads to consuming unhealthy amounts of salt, sugar, and processed ingredients. Furthermore, cooking at home saves a substantial amount of money and teaches independence, which is vital when moving away for university.'
      }
    ],
    fullModelAnswer: 'In this photograph, I can see a young man and woman happily cooking and preparing food together in a stylish, modern kitchen. The scene is set indoors, in a bright, well-equipped room with open wooden shelves and white tiled walls. In the foreground, on the wooden kitchen counter, there are colourful pots, jars, and bottles of olive oil. The man is wearing fashionable spectacles and a navy apron, and he is holding a spoon to taste the dish. The woman standing beside him has long dark hair, is dressed in a cosy cream sweater, and has a warm, radiant smile. Judging by their playful expressions, they are enjoying each other\'s company immensely. The atmosphere feels cosy, intimate, and harmonious. Personally, I really appreciate this scene because cooking together is a wonderful way to build meaningful relationships and relax.'
  }, stationPicture, robotPicture],

  // ==========================================
  // INTERAKTYWNY TEST MODUŁU (13 zadań P i zadania R; formaty środków językowych z Informatora CKE)
  // ==========================================
  testQuestions: [
    {
      id: 'test-1',
      type: 'multiple-choice',
      prompt: 'Wybierz słowo, które poprawnie uzupełnia lukę w zdaniu:',
      sentencePrefix: 'I find it impressive that, despite her international fame, she has remained remarkably ',
      sentenceSuffix: ' and approachable.',
      options: ['down-to-earth', 'absent-minded', 'narrow-minded', 'quick-tempered'],
      correctAnswers: ['down-to-earth'],
      explanation: 'Wyrażenie "down-to-earth" oznacza "twardo stąpający po ziemi, skromny, bezpretensjonalny", co idealnie łączy się ze słowem "approachable" (przystępny, bezpośredni). Pozostałe opcje mają zabarwienie negatywne (roztargniony, o ciasnych horyzontach, porywczy).',
      level: 'R',
      grammarRef: {
        topic: 'Cechy charakteru i przymiotniki złożone'
      }
    },
    {
      id: 'test-2',
      type: 'word-formation',
      prompt: 'Uzupełnij lukę, przekształcając słowo w nawiasie tak, aby powstało poprawne zdanie:',
      sentencePrefix: 'Martin is an exceptionally ',
      sentenceSuffix: ' worker who never leaves tasks unfinished. (CONSCIENCE)',
      targetWord: 'CONSCIENCE',
      correctAnswers: ['conscientious'],
      explanation: 'Od rzeczownika "conscience" (sumienie) tworzymy przymiotnik "conscientious" (sumienny, rzetelny). Zwróć uwagę na pisownię "-tious".',
      level: 'R',
      grammarRef: {
        topic: 'Słowotwórstwo: tworzenie przymiotników od rzeczowników'
      }
    },
    {
      id: 'test-3',
      type: 'word-formation',
      prompt: 'Uzupełnij lukę, przekształcając słowo w nawiasie tak, aby powstało poprawne zdanie:',
      sentencePrefix: 'His constant ',
      sentenceSuffix: ' meant that nothing was ever settled at meetings, which irritated his business partners. (DECIDE)',
      targetWord: 'DECIDE',
      correctAnswers: ['indecision', 'indecisiveness'],
      explanation: 'Po zaimku dzierżawczym i przymiotniku "constant" potrzebny jest rzeczownik o negatywnym zabarwieniu: "indecision" lub "indecisiveness" (niezdecydowanie).',
      level: 'R',
      grammarRef: {
        topic: 'Słowotwórstwo: przedrostki negatywne i rzeczowniki abstrakcyjne'
      }
    },
    {
      id: 'test-4',
      type: 'key-word-transformation',
      prompt: 'Wykorzystaj podane słowo, nie zmieniając jego formy, aby uzupełnić lukę tak, by zachować znaczenie zdania wyjściowego. Użyj od 2 do 5 słów, wliczając słowo kluczowe.',
      sentencePrefix: 'When she was a child, she had the habit of biting her nails when nervous. (USED)\nWhen she was a child, she ',
      sentenceSuffix: ' her nails when nervous.',
      targetWord: 'USED',
      correctAnswers: ['used to bite'],
      explanation: 'Konstrukcja "used to + bezokolicznik" opisuje przeszłe nawyki lub stany, które nie mają już miejsca ("used to bite").',
      level: 'P',
      grammarRef: {
        topic: 'Used to dla przeszłych nawyków',
        ruleId: 'gram-2',
      }
    },
    {
      id: 'test-5',
      type: 'key-word-transformation',
      prompt: 'Wykorzystaj podane słowo, nie zmieniając jego formy, aby uzupełnić lukę tak, by zachować znaczenie zdania wyjściowego. Użyj od 2 do 5 słów.',
      sentencePrefix: 'Living in a bustling capital city is no longer strange or overwhelming to Mark. (GOT)\nMark has ',
      sentenceSuffix: ' in a bustling capital city.',
      targetWord: 'GOT',
      correctAnswers: ['got used to living', 'got used to life', 'got accustomed to living', 'got accustomed to life'],
      explanation: 'Zwrot "get used to + gerund (-ing)" oznacza "przyzwyczaić się do czegoś". W czasie Present Perfect: "has got used to living".',
      level: 'R',
      grammarRef: {
        topic: 'Be / Get used to + Gerund (-ing)',
        ruleId: 'gram-2',
      }
    },
    {
      id: 'test-6',
      type: 'multiple-choice',
      prompt: 'Wybierz poprawną formę czasownika:',
      sentencePrefix: 'Why ',
      sentenceSuffix: ' at me like that? Please stop it, you are making me nervous!',
      options: ['are you looking', 'do you look', 'did you look', 'have you looked'],
      correctAnswers: ['are you looking'],
      explanation: 'Czasownik "look" w znaczeniu dynamicznym ("patrzeć, spoglądać fizycznie w tej chwili") występuje w czasie Present Continuous ("are you looking"). Gdy oznacza stan ("wyglądać np. na zmęczonego"), zwykle używamy Present Simple: "You look tired".',
      level: 'P',
      grammarRef: {
        topic: 'Stative vs Dynamic Verbs',
        ruleId: 'gram-1',
        part: 'exceptions',
      }
    },
    {
      id: 'test-7',
      type: 'translation',
      prompt: 'Przetłumacz fragment podany w nawiasie na język angielski. Użyj czasu Present Continuous, aby wyrazić irytację:',
      sentencePrefix: 'My younger brother ',
      sentenceSuffix: ' (zawsze pożycza) my clothes without asking for my permission!',
      correctAnswers: ['is always borrowing', 'is constantly borrowing', "'s always borrowing", "'s constantly borrowing", 'is continually borrowing', 'is forever borrowing', "'s continually borrowing", "'s forever borrowing"],
      explanation: 'Konstrukcja "Present Continuous + always / constantly" służy do wyrażania irytacji lub zniecierpliwienia powtarzającymi się nawykami drugiej osoby ("is always borrowing").',
      level: 'R',
      grammarRef: {
        topic: 'Present Continuous do wyrażania irytacji z przysłówkiem always',
      }
    },
    {
      id: 'test-8',
      type: 'multiple-choice',
      prompt: 'Wskaż zdanie o poprawnej kolejności przymiotników opisujących wygląd:',
      sentencePrefix: 'She was wearing a ',
      sentenceSuffix: ' jacket at the party.',
      options: [
        'gorgeous modern black Italian leather',
        'leather gorgeous Italian black modern',
        'modern Italian gorgeous leather black',
        'black leather Italian modern gorgeous'
      ],
      correctAnswers: ['gorgeous modern black Italian leather'],
      explanation: 'Typowa kolejność przymiotników w języku angielskim: Opinion (gorgeous) -> Age (modern) -> Colour (black) -> Origin (Italian) -> Material (leather).',
      level: 'R',
      grammarRef: {
        topic: 'Kolejność przymiotników przed rzeczownikiem (OSASCOMP)',
        ruleId: 'gram-3',
      }
    },
    {
      id: 'test-9',
      type: 'word-formation',
      prompt: 'Uzupełnij lukę, przekształcając słowo w nawiasie tak, aby powstało poprawne zdanie:',
      sentencePrefix: 'You shouldn\'t trust everything you read online; being too ',
      sentenceSuffix: ' can get you into trouble. (GULL)',
      targetWord: 'GULL',
      correctAnswers: ['gullible'],
      explanation: 'Od rdzenia tworzymy przymiotnik "gullible" (łatwowierny, naiwny).',
      level: 'R',
      grammarRef: {
        topic: 'Słowotwórstwo: przymiotniki z sufiksem -ible'
      }
    },
    {
      id: 'test-11',
      type: 'key-word-transformation',
      prompt: 'Przekształć zdanie z użyciem podanego słowa klucza (od 2 do 5 słów):',
      sentencePrefix: 'I dislike his arrogance the most. (WHAT)\n',
      sentenceSuffix: ' is his arrogance.',
      targetWord: 'WHAT',
      correctAnswers: ['What I dislike the most', 'What I dislike most', 'What I most dislike'],
      explanation: 'Zdanie rozszczepione (cleft sentence) z zaimkiem "What" służy do emfatycznego wyróżnienia elementu: "What I dislike the most is...".',
      level: 'R',
      grammarRef: {
        topic: 'Zdania rozszczepione (Cleft sentences) dla emfazy',
        ruleId: 'gram-4',
      }
    },
    {
      id: 'test-12',
      type: 'translation',
      prompt: 'Przetłumacz fragment zdania w nawiasie:',
      sentencePrefix: 'She resembles her grandmother so much that everyone says she ',
      sentenceSuffix: ' (wdała się w nią).',
      correctAnswers: ['takes after her'],
      explanation: 'Czasownik frazowy "take after somebody" oznacza "być podobnym do kogoś z rodziny / wdać się w kogoś". W czasie teraźniejszym 3. os. lp.: "takes after her".',
      level: 'P',
      grammarRef: {
        topic: 'Phrasal verbs: take after'
      }
    },
    {
      id: 'test-13',
      type: 'word-formation',
      prompt: 'Uzupełnij lukę poprawną formą słowa w nawiasie:',
      sentencePrefix: 'Her grandfather is well known for his immense ',
      sentenceSuffix: ' and readiness to help neighbours. (GENEROUS)',
      targetWord: 'GENEROUS',
      correctAnswers: ['generosity'],
      explanation: 'Od przymiotnika "generous" tworzymy rzeczownik abstrakcyjny "generosity" (hojność, wspaniałomyślność).',
      level: 'P',
      grammarRef: {
        topic: 'Słowotwórstwo: sufiks rzeczownikowy -ity'
      }
    },
    {
      id: 'test-14',
      type: 'multiple-choice',
      prompt: 'Wybierz opcję, która poprawnie uzupełnia lukę:',
      sentencePrefix: 'When she was rejected by her dream university, she was utterly ',
      sentenceSuffix: ' for weeks.',
      options: ['devastated', 'exhilarated', 'indifferent', 'flattered'],
      correctAnswers: ['devastated'],
      explanation: 'Słowo "devastated" oznacza "zdruzgotany, załamany emocjonalnie". Pozostałe oznaczają: podekscytowany (exhilarated), obojętny (indifferent), zaszczycony (flattered).',
      level: 'R',
      grammarRef: {
        topic: 'Przymiotniki określające silne stany emocjonalne'
      }
    },
    {
      id: 'test-15',
      type: 'translation',
      prompt: 'Przetłumacz fragment podany w nawiasie:',
      sentencePrefix: 'Do you mind ',
      sentenceSuffix: ' (poczekać) here while I talk to the coordinator?',
      correctAnswers: ['waiting'],
      explanation: 'Po czasowniku "mind" w konstrukcji "Do you mind...?" stosujemy formę gerund (-ing): "waiting".',
      level: 'R',
      grammarRef: {
        topic: 'Formy gerundialne po czasownikach takich jak mind, avoid, enjoy'
      }
    },
    {
      id: 'test-16',
      type: 'closest-meaning',
      prompt: 'Wybierz wyrażenie najbliższe znaczeniem wyróżnionemu fragmentowi.',
      sentencePrefix: 'Even as a little boy, Tom ',
      highlight: 'looked up to',
      sentenceSuffix: ' his older cousin and tried to copy everything she did.',
      options: ['looked after', 'admired', 'was jealous of'],
      correctAnswers: ['admired'],
      explanation: 'Czasownik frazowy "look up to somebody" znaczy "podziwiać kogoś, wzorować się na kimś", czyli "admired". "Looked after" kusi tym samym czasownikiem "look", ale znaczy "opiekował się".',
      level: 'P',
      grammarRef: {
        topic: 'Phrasal verbs: look up to'
      }
    },
    {
      id: 'test-17',
      type: 'closest-meaning',
      prompt: 'Wybierz wyrażenie najbliższe znaczeniem wyróżnionemu fragmentowi.',
      sentencePrefix: 'When the waiter brought him the wrong dish for the third time, my usually calm uncle finally ',
      highlight: 'lost his temper',
      sentenceSuffix: '.',
      options: ['lost his appetite', 'felt embarrassed', 'got really angry'],
      correctAnswers: ['got really angry'],
      explanation: 'Kolokacja "lose one\'s temper" znaczy "stracić panowanie nad sobą, wpaść w złość", czyli "got really angry". "Lost his appetite" kusi tym samym czasownikiem "lose", ale znaczy "stracił apetyt".',
      level: 'P',
      grammarRef: {
        topic: 'Kolokacje: lose one\'s temper'
      }
    },
    {
      id: 'test-18',
      type: 'closest-meaning',
      prompt: 'Wybierz wyrażenie najbliższe znaczeniem wyróżnionemu fragmentowi.',
      sentencePrefix: 'My grandmother ',
      highlight: 'used to be',
      sentenceSuffix: ' very shy, but now she enjoys chatting with strangers at the bus stop.',
      options: ['is used to being', 'was once', 'has always been'],
      correctAnswers: ['was once'],
      explanation: '"Used to be" opisuje stan z przeszłości, który już minął, czyli "was once" (kiedyś była). "Is used to being" wygląda podobnie, ale znaczy "jest przyzwyczajona do bycia", a "has always been" przeczy temu, że dziś jest inaczej.',
      level: 'P',
      grammarRef: {
        topic: 'Used to dla przeszłych stanów',
        ruleId: 'gram-2',
      }
    },
    {
      id: 'test-19',
      type: 'word-bank-form',
      passageId: 'czl-p-bank',
      prompt: 'Uzupełnij lukę w tekście, wpisując w odpowiedniej formie wyraz wybrany z ramki. Jeden wyraz został podany dodatkowo.',
      sentencePrefix: 'I ',
      sentenceSuffix: ' Ola on our first day at primary school, and we have been inseparable ever since.',
      correctAnswers: ['met'],
      explanation: 'Określenie "on our first day at primary school" wskazuje konkretny moment w przeszłości, więc potrzebny jest Past Simple nieregularnego czasownika "meet": "met".',
      level: 'P',
      grammarRef: {
        topic: 'Past Simple: czasowniki nieregularne'
      }
    },
    {
      id: 'test-20',
      type: 'word-bank-form',
      passageId: 'czl-p-bank',
      prompt: 'Uzupełnij lukę w tekście, wpisując w odpowiedniej formie wyraz wybrany z ramki. Jeden wyraz został podany dodatkowo.',
      sentencePrefix: 'Ola is one of the ',
      sentenceSuffix: ' people I know – she always finds time to help others, even when she is busy.',
      correctAnswers: ['kindest'],
      explanation: 'Po "one of the" stoi stopień najwyższy przymiotnika: "kind" → "kindest". Dalsza część zdania (pomaga innym) pasuje do "kind", a nie do dodatkowego wyrazu "tall".',
      level: 'P',
      grammarRef: {
        topic: 'Stopniowanie przymiotników: stopień najwyższy'
      }
    },
    {
      id: 'test-21',
      type: 'word-bank-form',
      passageId: 'czl-p-bank',
      prompt: 'Uzupełnij lukę w tekście, wpisując w odpowiedniej formie wyraz wybrany z ramki. Jeden wyraz został podany dodatkowo.',
      sentencePrefix: 'In her free time she really enjoys ',
      sentenceSuffix: ' the guitar, and she practises almost every evening.',
      correctAnswers: ['playing'],
      explanation: 'Po czasowniku "enjoy" używamy formy z końcówką -ing, więc "play" → "playing" (play the guitar = grać na gitarze).',
      level: 'P',
      grammarRef: {
        topic: 'Gerund (-ing) po czasownikach enjoy, like, love'
      }
    },
    {
      id: 'test-22',
      type: 'open-cloze',
      passageId: 'czl-p-cloze',
      prompt: 'Uzupełnij lukę w tekście jednym wyrazem.',
      sentencePrefix: 'My grandfather is the person ',
      sentenceSuffix: ' I admire most.',
      correctAnswers: ['who', 'that', 'whom'],
      explanation: 'Luka otwiera zdanie względne o osobie ("the person"), więc pasuje zaimek względny "who" lub "that" (formalnie także "whom", bo zaimek jest dopełnieniem czasownika "admire").',
      level: 'P',
      maxWords: 1,
      grammarRef: {
        topic: 'Zdania względne: who / that'
      }
    },
    {
      id: 'test-23',
      type: 'open-cloze',
      passageId: 'czl-p-cloze',
      prompt: 'Uzupełnij lukę w tekście jednym wyrazem.',
      sentencePrefix: 'He grew up in a small village and left school at fifteen, but he ',
      sentenceSuffix: ' never stopped learning since then.',
      correctAnswers: ['has', "'s"],
      explanation: '"Since then" i dalszy ciąg tekstu ("He still reads") mówią o okresie od przeszłości aż do dziś, więc potrzebny jest Present Perfect: "has never stopped". Brakuje tylko czasownika posiłkowego "has".',
      level: 'P',
      maxWords: 1,
      grammarRef: {
        topic: 'Present Perfect: has + III forma czasownika'
      }
    },
    {
      id: 'test-24',
      type: 'open-cloze',
      passageId: 'czl-p-cloze',
      prompt: 'Uzupełnij lukę w tekście jednym wyrazem.',
      sentencePrefix: 'He still reads ',
      sentenceSuffix: ' lot of books, especially about history and nature, and he can talk about almost anything.',
      correctAnswers: ['a'],
      explanation: 'Wyrażenie "a lot of" (dużo) zawsze ma przedimek nieokreślony "a" przed "lot".',
      level: 'P',
      maxWords: 1,
      grammarRef: {
        topic: 'Przedimki: a lot of'
      }
    },
    // Poziom rozszerzony: formaty PR, których wyżej brakowało (polecenia jak w Informatorze 2024/2025, zad. 11–12)
    {
      id: 'czl-r1',
      type: 'words-in-brackets',
      prompt: 'Uzupełnij zdanie. Wykorzystaj w odpowiedniej formie podane wyrazy. Nie należy zmieniać kolejności podanych wyrazów, trzeba natomiast – jeżeli jest to konieczne – dodać inne wyrazy, tak aby otrzymać logiczne i gramatycznie poprawne zdanie. W lukę możesz wpisać maksymalnie cztery wyrazy, wliczając w to wyrazy już podane.',
      words: ['look', 'down', 'on'],
      sentencePrefix: 'Ever since she became famous, Monika ',
      sentenceSuffix: ' her old friends from school.',
      correctAnswers: ['has looked down on', "'s looked down on"],
      maxWords: 4,
      explanation: 'Czasownik frazowy „look down on somebody” znaczy „patrzeć na kogoś z góry”. „Ever since” (odkąd) liczy czas od zdarzenia w przeszłości do dziś, więc potrzebny jest Present Perfect: „has looked down on”.',
      level: 'R',
      grammarRef: {
        topic: 'Phrasal verbs: look down on; Present Perfect z ever since'
      }
    },
    {
      id: 'czl-r2',
      type: 'words-in-brackets',
      prompt: 'Uzupełnij zdanie. Wykorzystaj w odpowiedniej formie podane wyrazy. Nie należy zmieniać kolejności podanych wyrazów, trzeba natomiast – jeżeli jest to konieczne – dodać inne wyrazy, tak aby otrzymać logiczne i gramatycznie poprawne zdanie. W lukę możesz wpisać maksymalnie cztery wyrazy, wliczając w to wyrazy już podane.',
      words: ['would', 'tell', 'we'],
      sentencePrefix: 'When we were little, our grandfather ',
      sentenceSuffix: ' ghost stories every time we stayed at his house.',
      correctAnswers: ['would tell us', 'would always tell us', 'would often tell us'],
      maxWords: 4,
      explanation: '„Would + bezokolicznik” opisuje czynność powtarzaną w przeszłości („every time we stayed”). Po „would” stoi bezokolicznik bez „to”, a „we” jako dopełnienie zmienia się w „us”.',
      level: 'R',
      grammarRef: {
        topic: 'Would: powtarzające się czynności w przeszłości',
        ruleId: 'gram-2',
      }
    },
    {
      id: 'czl-r3',
      type: 'grammaticalisation',
      prompt: 'Uzupełnij zdanie, wykorzystując podane wyrazy w odpowiedniej formie. Nie zmieniaj kolejności wyrazów; jeśli to konieczne, dodaj inne wyrazy, tak aby otrzymać logiczne i gramatycznie poprawne zdanie.',
      words: ['it', 'be', 'her', 'honesty', 'that', 'make'],
      sentencePrefix: '',
      sentenceSuffix: ' everyone trust her, not her charm.',
      correctAnswers: ['It was her honesty that made', 'It is her honesty that makes', "It's her honesty that makes", 'It is her honesty that made', "It's her honesty that made"],
      maxWords: 6,
      explanation: 'Zdanie rozszczepione „It is / was + wyróżniony element + that…” podkreśla, co sprawia lub sprawiło, że ludzie jej ufają. Po „make somebody” stoi bezokolicznik bez „to” („made / makes everyone trust”). Przy „It was” czasownik „make” stoi w przeszłości („made”); przy „It is” może stać w teraźniejszości albo w przeszłości.',
      level: 'R',
      grammarRef: {
        topic: 'Zdania rozszczepione: It was … that',
        ruleId: 'gram-4',
      }
    },
    {
      id: 'czl-r4',
      type: 'lexical-set',
      prompt: 'Wpisz wyraz, który poprawnie uzupełnia wszystkie trzy zdania. Wymagana jest pełna poprawność ortograficzna.',
      sentences: [
        'My little brother has ___ hair and blue eyes, just like our dad.',
        'It isn’t ___ that I always have to do the washing-up!',
        'We met a lot of interesting people at the book ___ in Kraków.'
      ],
      correctAnswers: ['fair'],
      explanation: '„Fair” to jasny (o włosach i cerze), sprawiedliwy („It isn’t fair”), a rzeczownik „fair” to targi („book fair”). „Blond” pasuje tylko do pierwszego zdania.',
      level: 'R',
      grammarRef: {
        topic: 'Słownictwo: fair (jasny / sprawiedliwy / targi)'
      }
    },

    // Present Continuous: questions after each part of its page (Spec - Lekcje w tematach §5.9).
    onRule('gram-1', 'Present Continuous: kiedy używamy', 'czl-pc-1', { prompt: FILL, sentencePrefix: 'Look! The children ', sentenceSuffix: ' in the garden.', options: ['play', 'are playing', 'plays'], correctAnswers: ['are playing'], explanation: 'Po „Look!” mówimy o tym, co dzieje się teraz.' }, 'use'),
    onRule('gram-1', 'Present Continuous: kiedy używamy', 'czl-pc-2', { prompt: FILL, sentencePrefix: 'I ', sentenceSuffix: ' my grandparents on Sunday. We agreed on it yesterday.', options: ['am visiting', 'visit', 'have visited'], correctAnswers: ['am visiting'], explanation: 'To ustalony plan.' }, 'use'),
    onRule('gram-1', 'Present Continuous: kiedy używamy', 'czl-pc-3', { prompt: FILL, sentencePrefix: 'Anna usually takes the bus, but this week she ', sentenceSuffix: ' to school.', options: ['walks', 'is walking', 'walk'], correctAnswers: ['is walking'], explanation: '„This week” pokazuje, że to tymczasowe.' }, 'use'),
    onRule('gram-1', 'Present Continuous: kiedy używamy', 'czl-pc-4', { prompt: FILL, sentencePrefix: 'Close the window! It ', sentenceSuffix: ' colder and colder.', options: ['getting', 'are getting', 'is getting'], correctAnswers: ['is getting'], explanation: 'Coś stopniowo się zmienia.' }, 'use'),
    onRule('gram-1', 'Present Continuous: jak budujemy', 'czl-pc-5', { prompt: FILL, sentencePrefix: 'They ', sentenceSuffix: ' TV at the moment.', options: ['is watching', 'watch', 'are watching'], correctAnswers: ['are watching'], explanation: 'They + are + -ing.' }, 'form'),
    onRule('gram-1', 'Present Continuous: jak budujemy', 'czl-pc-6', { prompt: FILL, sentencePrefix: 'What ', sentenceSuffix: ' right now?', options: ['you are doing', 'are you doing', 'do you doing'], correctAnswers: ['are you doing'], explanation: 'W pytaniu „are” stoi przed podmiotem.' }, 'form'),
    onRule('gram-1', 'Present Continuous: jak budujemy', 'czl-pc-7', { prompt: FILL, sentencePrefix: 'She ', sentenceSuffix: ' to me right now.', options: ['is not listening', 'not listening', 'does not listening'], correctAnswers: ['is not listening'], explanation: 'She + is + not + -ing.' }, 'form'),
    onRule('gram-1', 'Present Continuous: jak budujemy', 'czl-pc-8', { prompt: FILL, sentencePrefix: 'Mark is ', sentenceSuffix: ' in the lake.', options: ['swiming', 'swimming', 'swim'], correctAnswers: ['swimming'], explanation: 'W „swim” podwajamy m.' }, 'form'),
    onRule('gram-1', 'Present Continuous: czasowniki stanu', 'czl-pc-9', { prompt: FILL, sentencePrefix: 'I ', sentenceSuffix: ' what you mean.', options: ['understand', 'am understanding', 'understands'], correctAnswers: ['understand'], explanation: '„Understand” to czasownik stanu.' }, 'exceptions'),
    onRule('gram-1', 'Present Continuous: czasowniki stanu', 'czl-pc-10', { prompt: FILL, sentencePrefix: 'You look worried. What ', sentenceSuffix: ' about?', options: ['do you think', 'are you thinking', 'you are thinking'], correctAnswers: ['are you thinking'], explanation: 'Tu „think” to czynność: ktoś się zastanawia.' }, 'exceptions'),
    onRule('gram-1', 'Present Continuous do wyrażania irytacji z przysłówkiem always', 'czl-pc-11', { prompt: FILL, sentencePrefix: 'My younger brother ', sentenceSuffix: ' my clothes without asking for my permission!', options: ['always borrowing', 'are always borrowing', 'is always borrowing', 'is always borrow'], correctAnswers: ['is always borrowing'], explanation: 'Present Continuous z „always” wyraża irytację czyimś powtarzającym się zachowaniem.' }, 'exceptions', 'R'),
    onRule('gram-1', 'Present Continuous: be w znaczeniu „zachowywać się”', 'czl-pc-12', { prompt: FILL, sentencePrefix: 'You ', sentenceSuffix: ' very selfish today. What’s wrong?', options: ['are doing', 'are behaving', 'are being', 'are making'], correctAnswers: ['are being'], explanation: '„Are being” + przymiotnik znaczy „zachowujesz się”: mówimy o chwilowym zachowaniu, a nie o cesze charakteru. Po „are behaving” potrzebny byłby przysłówek („selfishly”).' }, 'exceptions', 'R'),
    onRule('gram-1', 'Present Continuous do wyrażania irytacji z przysłówkiem always', 'czl-pc-13', { prompt: FILL, sentencePrefix: 'I can’t stand our neighbour. He is ', sentenceSuffix: ' complaining about the noise.', options: ['rarely', 'never', 'yet', 'always'], correctAnswers: ['always'], explanation: 'Present Continuous z „always” wyraża irytację czyimś powtarzającym się zachowaniem.' }, 'exceptions', 'R'),

    // The order of adjectives.
    onRule('gram-3', 'Kolejność przymiotników przed rzeczownikiem', 'czl-adj-1', { prompt: 'Wybierz przymiotniki w poprawnej kolejności.', sentencePrefix: 'She’s wearing a ', sentenceSuffix: ' dress in the photo.', options: ['red long beautiful', 'beautiful long red', 'beautiful red long'], correctAnswers: ['beautiful long red'], explanation: 'Opinia, rozmiar, kolor.' }),
    onRule('gram-3', 'Kolejność przymiotników przed rzeczownikiem', 'czl-adj-2', { prompt: 'Wybierz przymiotniki w poprawnej kolejności.', sentencePrefix: 'He always takes his ', sentenceSuffix: ' briefcase to school.', options: ['old brown leather', 'leather brown old', 'brown old leather'], correctAnswers: ['old brown leather'], explanation: 'Wiek, kolor, materiał.' }),
    onRule('gram-3', 'Kolejność przymiotników przed rzeczownikiem', 'czl-adj-3', { prompt: 'Wybierz przymiotniki w poprawnej kolejności.', sentencePrefix: 'Zuza has got ', sentenceSuffix: ' glasses.', options: ['round big black', 'big round black', 'black round big'], correctAnswers: ['big round black'], explanation: 'Rozmiar, kształt, kolor.' }),
    onRule('gram-3', 'Kolejność przymiotników przed rzeczownikiem', 'czl-adj-4', { prompt: 'Wybierz przymiotniki w poprawnej kolejności.', sentencePrefix: 'I got a ', sentenceSuffix: ' watch for my birthday.', options: ['lovely small Swiss', 'Swiss lovely small', 'small Swiss lovely'], correctAnswers: ['lovely small Swiss'], explanation: 'Opinia, rozmiar, pochodzenie.' }),
    onRule('gram-3', 'Kolejność przymiotników przed rzeczownikiem', 'czl-adj-5', { prompt: 'Wybierz przymiotniki w poprawnej kolejności.', sentencePrefix: 'He inherited a ', sentenceSuffix: ' clock from his grandfather.', options: ['beautiful antique tall wooden', 'beautiful tall antique wooden', 'beautiful tall wooden antique', 'tall beautiful antique wooden'], correctAnswers: ['beautiful tall antique wooden'], explanation: 'Opinia, rozmiar, wiek, materiał.' }, undefined, 'R'),
    onRule('gram-3', 'Kolejność przymiotników przed rzeczownikiem', 'czl-adj-6', { prompt: 'Wybierz przymiotniki w poprawnej kolejności.', sentencePrefix: 'She keeps his letters in a ', sentenceSuffix: ' box.', options: ['charming round little silver', 'charming little silver round', 'charming little round silver', 'little charming round silver'], correctAnswers: ['charming little round silver'], explanation: 'Opinia, rozmiar, kształt, materiał.' }, undefined, 'R'),

    // Past habits and getting used to things.
    onRule('gram-2', 'Be used to + -ing', 'czl-used-1', { prompt: FILL, sentencePrefix: 'I found it hard at first, but now I ', sentenceSuffix: ' up at six every day.', options: ['used to get', 'am used to getting', 'am used to get'], correctAnswers: ['am used to getting'], explanation: '„Be used to” znaczy „być przyzwyczajonym do czegoś”, a po nim stoi -ing. „Used to get” opisuje dawny zwyczaj, którego już nie ma.' }),
    {
      id: 'czl-used-2',
      type: 'key-word-transformation',
      prompt: 'Wykorzystaj podane słowo, nie zmieniając jego formy, aby uzupełnić lukę tak, by zachować znaczenie zdania wyjściowego. Użyj od 2 do 5 słów, wliczając słowo kluczowe.',
      sentencePrefix: 'My dad had long hair as a student, but now it is short. (USED)\nMy dad ',
      sentenceSuffix: ' long hair as a student.',
      targetWord: 'USED',
      correctAnswers: ['used to have'],
      explanation: '„Used to + bezokolicznik” opisuje stan z przeszłości, którego już nie ma.',
      level: 'P',
      grammarRef: { topic: 'Used to dla przeszłych stanów', ruleId: 'gram-2' },
    },
    {
      id: 'czl-used-3',
      type: 'key-word-transformation',
      prompt: 'Wykorzystaj podane słowo, nie zmieniając jego formy, aby uzupełnić lukę tak, by zachować znaczenie zdania wyjściowego. Użyj od 2 do 5 słów, wliczając słowo kluczowe.',
      sentencePrefix: 'Did you have a pet when you were little? (USE)\n',
      sentenceSuffix: ' a pet when you were little?',
      targetWord: 'USE',
      correctAnswers: ['Did you use to have'],
      explanation: 'W pytaniu z „did” piszemy „use to”, bez końcówki -d.',
      level: 'P',
      grammarRef: { topic: 'Used to w pytaniach', ruleId: 'gram-2' },
    },

    // Questions of the lessons beside the rules.
    {
      id: 'czl-l1-1',
      type: 'translation',
      prompt: 'Przetłumacz fragment podany w nawiasie na język angielski:',
      sentencePrefix: 'My cousin has got ',
      sentenceSuffix: ' (długie kręcone włosy) and brown eyes.',
      correctAnswers: ['long curly hair', 'long, curly hair', 'long and curly hair'],
      explanation: 'Najpierw długość („long”), potem kształt („curly”). „Hair” w znaczeniu „włosy” nie ma liczby mnogiej.',
      level: 'P',
      grammarRef: { topic: 'Słownictwo: wygląd zewnętrzny' },
    },
    {
      id: 'czl-l1-2',
      type: 'translation',
      prompt: 'Przetłumacz fragment podany w nawiasie na język angielski:',
      sentencePrefix: 'Sam is much ',
      sentenceSuffix: ' (wyższy niż) his older brother.',
      correctAnswers: ['taller than'],
      explanation: 'Krótki przymiotnik dostaje w stopniu wyższym końcówkę -er, a „niż” to „than”.',
      level: 'P',
      grammarRef: { topic: 'Stopień wyższy przymiotników' },
    },
    {
      id: 'czl-r5',
      type: 'lexical-set',
      prompt: 'Wpisz wyraz, który poprawnie uzupełnia wszystkie trzy zdania. Wymagana jest pełna poprawność ortograficzna.',
      sentences: ['Her dress was ___ white, with no pattern at all.', 'He made it ___ that he didn’t want to talk to us.', 'From the hill we could see a wide ___ with a river running through it.'],
      correctAnswers: ['plain'],
      explanation: '„Plain” to gładki, bez wzoru („plain white”) oraz jasny, oczywisty („make it plain that…”), a rzeczownik „plain” to równina.',
      level: 'R',
      grammarRef: { topic: 'Słownictwo: plain (gładki / jasny / równina)' },
    },
    {
      id: 'czl-r6',
      type: 'lexical-set',
      prompt: 'Wpisz wyraz, który poprawnie uzupełnia wszystkie trzy zdania. Wymagana jest pełna poprawność ortograficzna.',
      sentences: ['My aunt exercises every day to keep her slim ___.', 'Nelson Mandela is still an important ___ for many young people.', 'I can’t ___ out why he dyed his hair green.'],
      correctAnswers: ['figure'],
      explanation: '„Figure” to sylwetka i ważna postać, a „figure out” znaczy „zrozumieć, dojść do czegoś”.',
      level: 'R',
      grammarRef: { topic: 'Słownictwo: figure (sylwetka / postać / zrozumieć)' },
    },
    {
      id: 'czl-l2-1',
      type: 'closest-meaning',
      prompt: 'Wybierz wyrażenie najbliższe znaczeniem wyróżnionemu fragmentowi.',
      sentencePrefix: 'After three sleepless nights with the baby, Kate was ',
      highlight: 'worn out',
      sentenceSuffix: '.',
      options: ['badly dressed', 'very tired', 'really proud'],
      correctAnswers: ['very tired'],
      explanation: '„Worn out” znaczy „wyczerpany”, czyli „very tired”. „Badly dressed” kusi, bo „wear” to także „nosić ubranie”.',
      level: 'P',
      grammarRef: { topic: 'Phrasal verbs: wear out' },
    },
    {
      id: 'czl-l2-2',
      type: 'closest-meaning',
      prompt: 'Wybierz wyrażenie najbliższe znaczeniem wyróżnionemu fragmentowi.',
      sentencePrefix: 'Ola ',
      highlight: 'burst into tears',
      sentenceSuffix: ' when she heard that her best friend was moving abroad.',
      options: ['started laughing loudly', 'ran out of the room', 'suddenly started crying'],
      correctAnswers: ['suddenly started crying'],
      explanation: '„Burst into tears” znaczy „wybuchnąć płaczem”. Wybuchnąć śmiechem to „burst out laughing”.',
      level: 'P',
      grammarRef: { topic: 'Kolokacje: burst into tears' },
    },
    {
      id: 'czl-r7',
      type: 'translation',
      prompt: 'Przetłumacz fragment podany w nawiasie na język angielski:',
      sentencePrefix: 'When Grandpa showed us his old school photos, we all burst out ',
      sentenceSuffix: ' (śmiechem).',
      correctAnswers: ['laughing'],
      explanation: 'Po „burst out” czasownik ma końcówkę -ing: „burst out laughing”. Z rzeczownikiem mówimy „burst into laughter”.',
      level: 'R',
      grammarRef: { topic: 'Kolokacje: burst out + -ing' },
    },
    {
      id: 'czl-r8',
      type: 'translation',
      prompt: 'Przetłumacz fragment podany w nawiasie na język angielski:',
      sentencePrefix: 'My parents worked abroad, so I ',
      sentenceSuffix: ' (zostałam wychowana) by my grandmother.',
      correctAnswers: ['was brought up', 'was raised'],
      explanation: '„Bring up” i „raise” znaczą „wychowywać”. Osobę, która wychowała, podaje „by”, więc potrzebna jest strona bierna w Past Simple.',
      level: 'R',
      grammarRef: { topic: 'Phrasal verbs: bring up; strona bierna' },
    },
    {
      id: 'czl-r9',
      type: 'multiple-choice',
      prompt: 'Wybierz słowo, które poprawnie uzupełnia lukę w zdaniu:',
      sentencePrefix: 'Dad was so ',
      sentenceSuffix: ' by my sister’s graduation speech that he couldn’t hold back tears of joy.',
      options: ['offended', 'puzzled', 'moved', 'intimidated'],
      correctAnswers: ['moved'],
      explanation: '„Moved” znaczy „wzruszony”. Pozostałe słowa to: urażony (offended), zdezorientowany (puzzled) i onieśmielony (intimidated).',
      level: 'R',
      grammarRef: { topic: 'Przymiotniki określające emocje' },
    },
    {
      id: 'czl-r10',
      type: 'multiple-choice',
      prompt: 'Wybierz słowo, które poprawnie uzupełnia lukę w zdaniu:',
      sentencePrefix: 'Her family supported her through her ',
      sentenceSuffix: ' teenage years, when she argued with everyone and changed schools twice.',
      options: ['carefree', 'turbulent', 'uneventful', 'prosperous'],
      correctAnswers: ['turbulent'],
      explanation: '„Turbulent” znaczy „burzliwy”. Pozostałe słowa to: beztroski (carefree), spokojny, bez wydarzeń (uneventful) i dostatni (prosperous).',
      level: 'R',
      grammarRef: { topic: 'Przymiotniki opisujące etapy życia' },
    },
    {
      id: 'czl-l3-1',
      type: 'word-formation',
      prompt: 'Uzupełnij lukę poprawną formą słowa w nawiasie:',
      sentencePrefix: 'Thank you for your ',
      sentenceSuffix: '. You waited for me for over an hour! (PATIENT)',
      targetWord: 'PATIENT',
      correctAnswers: ['patience'],
      explanation: 'Od przymiotnika „patient” tworzymy rzeczownik „patience” (cierpliwość).',
      level: 'P',
      grammarRef: { topic: 'Słowotwórstwo: sufiks rzeczownikowy -ence' },
    },
    {
      id: 'czl-l3-2',
      type: 'word-formation',
      prompt: 'Uzupełnij lukę poprawną formą słowa w nawiasie:',
      sentencePrefix: 'I value ',
      sentenceSuffix: ' in my friends because I don’t like it when people lie to me. (HONEST)',
      targetWord: 'HONEST',
      correctAnswers: ['honesty'],
      explanation: 'Od przymiotnika „honest” tworzymy rzeczownik „honesty” (uczciwość, szczerość).',
      level: 'P',
      grammarRef: { topic: 'Słowotwórstwo: sufiks rzeczownikowy -y' },
    },
    {
      id: 'czl-l3-3',
      type: 'closest-meaning',
      prompt: 'Wybierz wyrażenie najbliższe znaczeniem wyróżnionemu fragmentowi.',
      sentencePrefix: 'My sister is ',
      highlight: 'reliable',
      sentenceSuffix: '. If she promises to do something, she always does it.',
      options: ['someone you can trust', 'someone who gets upset easily', 'someone who likes giving orders'],
      correctAnswers: ['someone you can trust'],
      explanation: '„Reliable” znaczy „taki, na którym można polegać”, czyli „someone you can trust”.',
      level: 'P',
      grammarRef: { topic: 'Cechy charakteru: reliable' },
    },
    {
      id: 'czl-l3-4',
      type: 'closest-meaning',
      prompt: 'Wybierz wyrażenie najbliższe znaczeniem wyróżnionemu fragmentowi.',
      sentencePrefix: 'I’m glad that I ',
      highlight: 'get on well with',
      sentenceSuffix: ' all my new classmates.',
      options: ['go to school with', 'have a good relationship with', 'am better than'],
      correctAnswers: ['have a good relationship with'],
      explanation: '„Get on well with somebody” znaczy „dobrze się z kimś dogadywać”.',
      level: 'P',
      grammarRef: { topic: 'Phrasal verbs: get on with' },
    },
    {
      id: 'czl-r11',
      type: 'multiple-choice',
      prompt: 'Wybierz słowo, które poprawnie uzupełnia lukę w zdaniu:',
      sentencePrefix: 'Tom is so ',
      sentenceSuffix: ' that he won’t change his mind even when everyone proves him wrong.',
      options: ['considerate', 'open-minded', 'easy-going', 'stubborn'],
      correctAnswers: ['stubborn'],
      explanation: '„Stubborn” znaczy „uparty”. Pozostałe słowa to: liczący się z innymi (considerate), otwarty na inne poglądy (open-minded) i wyluzowany (easy-going).',
      level: 'R',
      grammarRef: { topic: 'Cechy charakteru' },
    },
    {
      id: 'czl-r12',
      type: 'multiple-choice',
      prompt: 'Wybierz słowo, które poprawnie uzupełnia lukę w zdaniu:',
      sentencePrefix: 'Maria is very ',
      sentenceSuffix: ': she always notices when something is bothering you, even if you say nothing.',
      options: ['self-centred', 'perceptive', 'ruthless', 'absent-minded'],
      correctAnswers: ['perceptive'],
      explanation: '„Perceptive” znaczy „spostrzegawczy”. Pozostałe słowa to: egocentryczny (self-centred), bezwzględny (ruthless) i roztargniony (absent-minded).',
      level: 'R',
      grammarRef: { topic: 'Cechy charakteru' },
    },

    // Cleft sentences.
    onRule('gram-4', 'Zdania rozszczepione (cleft sentences)', 'czl-cleft-1', { prompt: FILL, sentencePrefix: '', sentenceSuffix: ' I admire most about my grandmother is her courage.', options: ['What', 'That', 'Which'], correctAnswers: ['What'], explanation: '„What I admire most” znaczy „to, co najbardziej podziwiam”. „That” ani „which” nie mogą tu rozpocząć zdania.' }, undefined, 'R'),
    onRule('gram-4', 'Zdania rozszczepione (cleft sentences)', 'czl-cleft-2', { prompt: FILL, sentencePrefix: 'It was my older sister ', sentenceSuffix: ' taught me to stand up for myself.', options: ['which', 'she', 'who'], correctAnswers: ['who'], explanation: 'W zdaniu „It was … who” wyróżniamy osobę, dlatego wybieramy „who”. „Which” odnosi się do rzeczy, a „she” powtórzyłoby podmiot.' }, undefined, 'R'),
    {
      id: 'czl-cleft-3',
      type: 'key-word-transformation',
      prompt: 'Przekształć zdanie z użyciem podanego słowa klucza (od 2 do 5 słów):',
      sentencePrefix: 'Her patience makes her such a good teacher. (THAT)\nIt ',
      sentenceSuffix: ' makes her such a good teacher.',
      targetWord: 'THAT',
      correctAnswers: ['is her patience that', "'s her patience that"],
      maxWords: 5,
      explanation: '„It is + wyróżniony element + that” podkreśla, że to właśnie cierpliwość czyni z niej dobrą nauczycielkę.',
      level: 'R',
      grammarRef: { topic: 'Zdania rozszczepione (cleft sentences)', ruleId: 'gram-4' }
    },

    // At least five questions in every exercise (the owner's rule of 2026-12-28).
    onRule('gram-1', 'Present Continuous: kiedy używamy', 'czl-pc-14', { prompt: FILL, sentencePrefix: 'Listen! Someone ', sentenceSuffix: ' at the door.', options: ['knocks', 'is knocking', 'are knocking'], correctAnswers: ['is knocking'], explanation: 'Po „Listen!” mówimy o tym, co dzieje się teraz. „Someone” łączy się z „is”.' }, 'use'),
    onRule('gram-1', 'Present Continuous: jak budujemy', 'czl-pc-15', { prompt: FILL, sentencePrefix: '“Are you listening to me?” “Yes, I ', sentenceSuffix: '.”', options: ['do', 'listening', 'am'], correctAnswers: ['am'], explanation: 'W krótkiej odpowiedzi zostaje samo „am”, bez czasownika z -ing.' }, 'form'),
    onRule('gram-1', 'Present Continuous: czasowniki stanu', 'czl-pc-16', { prompt: FILL, sentencePrefix: 'My sister ', sentenceSuffix: ' a new phone, but she can’t afford it.', options: ['is wanting', 'want', 'wants'], correctAnswers: ['wants'], explanation: '„Want” to czasownik stanu, więc używamy Present Simple. Po „my sister” dodajemy -s: „wants”.' }, 'exceptions'),
    onRule('gram-1', 'Present Continuous: czasowniki stanu', 'czl-pc-17', { prompt: FILL, sentencePrefix: 'The chef is busy. He ', sentenceSuffix: ' the soup to check if it needs salt.', options: ['tastes', 'is tasting', 'taste'], correctAnswers: ['is tasting'], explanation: 'Tu „taste” to czynność: kucharz właśnie próbuje zupy.' }, 'exceptions'),
    onRule('gram-1', 'Present Continuous do wyrażania irytacji z przysłówkiem always', 'czl-pc-18', { prompt: FILL, sentencePrefix: 'Why ', sentenceSuffix: ' about your new classmates? It’s really annoying!', options: ['do you always complaining', 'are you always complaining', 'you are always complaining', 'are you always complain'], correctAnswers: ['are you always complaining'], explanation: 'Present Continuous z „always” wyraża irytację. W pytaniu „are” stoi przed podmiotem.' }, 'exceptions', 'R'),
    onRule('gram-1', 'Present Continuous: weigh jako stan i czynność', 'czl-pc-19', { prompt: FILL, sentencePrefix: 'Please wait a moment. The vet ', sentenceSuffix: ' the puppy.', options: ['weighs', 'weigh', 'is weighing', 'is weigh'], correctAnswers: ['is weighing'], explanation: 'Tu „weigh” to czynność: weterynarz właśnie waży szczeniaka. W znaczeniu „mieć określoną wagę” to czasownik stanu: „The puppy weighs five kilos”.' }, 'exceptions', 'R'),
    onRule('gram-3', 'Kolejność przymiotników przed rzeczownikiem', 'czl-adj-7', { prompt: 'Wybierz przymiotniki w poprawnej kolejności.', sentencePrefix: 'He needs ', sentenceSuffix: ' boots for his trip to the mountains.', options: ['walking comfortable brown', 'brown walking comfortable', 'comfortable brown walking'], correctAnswers: ['comfortable brown walking'], explanation: 'Opinia, kolor, przeznaczenie.' }),
    onRule('gram-3', 'Kolejność przymiotników przed rzeczownikiem', 'czl-adj-8', { prompt: 'Wybierz przymiotniki w poprawnej kolejności.', sentencePrefix: 'My aunt never lets anyone touch her ', sentenceSuffix: ' teapot.', options: ['old precious round Chinese', 'round precious old Chinese', 'precious old round Chinese', 'precious old Chinese round'], correctAnswers: ['precious old round Chinese'], explanation: 'Opinia, wiek, kształt, pochodzenie.' }, undefined, 'R'),
    onRule('gram-3', 'Kolejność przymiotników przed rzeczownikiem', 'czl-adj-9', { prompt: 'Wybierz przymiotniki w poprawnej kolejności.', sentencePrefix: 'For the interview he chose a ', sentenceSuffix: ' tie.', options: ['stylish narrow blue silk', 'narrow stylish blue silk', 'stylish blue narrow silk', 'stylish narrow silk blue'], correctAnswers: ['stylish narrow blue silk'], explanation: 'Opinia, rozmiar, kolor, materiał.' }, undefined, 'R'),
    onRule('gram-2', 'Used to dla przeszłych stanów', 'czl-used-4', { prompt: FILL, sentencePrefix: 'My sister ', sentenceSuffix: ' afraid of dogs, but now she has two.', options: ['use to be', 'used to be', 'is used to being'], correctAnswers: ['used to be'], explanation: '„Used to + bezokolicznik” opisuje stan z przeszłości, którego już nie ma. W twierdzeniu piszemy „used” z końcówką -d.' }),
    onRule('gram-2', 'Used to dla przeszłych nawyków', 'czl-used-5', { prompt: FILL, sentencePrefix: 'My uncle ', sentenceSuffix: ' play the guitar in a band, but he gave it up years ago.', options: ['used to', 'is used to', 'got used to'], correctAnswers: ['used to'], explanation: 'To dawny zwyczaj, więc „used to + bezokolicznik”. Po „be used to” i „get used to” stoi -ing.' }),
    onRule('gram-2', 'Get used to + -ing', 'czl-used-6', { prompt: FILL, sentencePrefix: 'I can’t get used to ', sentenceSuffix: ' glasses. I keep forgetting to put them on.', options: ['wear', 'worn', 'wearing'], correctAnswers: ['wearing'], explanation: 'Po „get used to” (przyzwyczaić się do czegoś) czasownik ma końcówkę -ing.' }),
    {
      id: 'czl-used-7',
      type: 'key-word-transformation',
      prompt: 'Wykorzystaj podane słowo, nie zmieniając jego formy, aby uzupełnić lukę tak, by zachować znaczenie zdania wyjściowego. Użyj od 2 do 5 słów, wliczając słowo kluczowe.',
      sentencePrefix: 'My brother and I didn’t get on well when we were younger, but now we do. (USE)\nMy brother and I ',
      sentenceSuffix: ' get on well when we were younger.',
      targetWord: 'USE',
      correctAnswers: ['didn\'t use to', 'did not use to'],
      explanation: 'W przeczeniu z „didn’t” piszemy „use to”, bez końcówki -d.',
      level: 'P',
      grammarRef: { topic: 'Used to w przeczeniach', ruleId: 'gram-2' },
    },
    {
      id: 'czl-used-8',
      type: 'key-word-transformation',
      prompt: 'Wykorzystaj podane słowo, nie zmieniając jego formy, aby uzupełnić lukę tak, by zachować znaczenie zdania wyjściowego. Użyj od 2 do 5 słów, wliczając słowo kluczowe.',
      sentencePrefix: 'Kate was very shy in primary school, but she isn’t shy any more. (USED)\nKate ',
      sentenceSuffix: ' very shy in primary school.',
      targetWord: 'USED',
      correctAnswers: ['used to be'],
      explanation: '„Used to + bezokolicznik” opisuje stan z przeszłości, którego już nie ma.',
      level: 'P',
      grammarRef: { topic: 'Used to dla przeszłych stanów', ruleId: 'gram-2' },
    },
    {
      id: 'czl-used-9',
      type: 'key-word-transformation',
      prompt: 'Wykorzystaj podane słowo, nie zmieniając jego formy, aby uzupełnić lukę tak, by zachować znaczenie zdania wyjściowego. Użyj od 2 do 5 słów, wliczając słowo kluczowe.',
      sentencePrefix: 'Every evening my grandmother told us a story about her childhood. (WOULD)\nEvery evening my grandmother ',
      sentenceSuffix: ' a story about her childhood.',
      targetWord: 'WOULD',
      correctAnswers: ['would tell us', 'would always tell us'],
      explanation: '„Would + bezokolicznik” opisuje czynność powtarzaną w przeszłości.',
      level: 'R',
      grammarRef: { topic: 'Would: powtarzające się czynności w przeszłości', ruleId: 'gram-2' },
    },
    {
      id: 'czl-used-10',
      type: 'key-word-transformation',
      prompt: 'Wykorzystaj podane słowo, nie zmieniając jego formy, aby uzupełnić lukę tak, by zachować znaczenie zdania wyjściowego. Użyj od 2 do 5 słów, wliczając słowo kluczowe.',
      sentencePrefix: 'Living alone still feels strange to my brother. (USED)\nMy brother still ',
      sentenceSuffix: ' alone.',
      targetWord: 'USED',
      correctAnswers: ['isn\'t used to living', 'is not used to living', 'hasn\'t got used to living', 'hasn\'t become used to living', 'can\'t get used to living', 'cannot get used to living', "hasn't grown used to living", "hasn't gotten used to living"],
      explanation: '„Be used to + -ing” znaczy „być przyzwyczajonym do czegoś”, więc „nadal nie jest przyzwyczajony” to „still isn’t used to living”.',
      level: 'R',
      grammarRef: { topic: 'Be / get used to + -ing', ruleId: 'gram-2' },
    },
    {
      id: 'czl-used-11',
      type: 'words-in-brackets',
      prompt: 'Uzupełnij zdanie. Wykorzystaj w odpowiedniej formie podane wyrazy. Nie należy zmieniać kolejności podanych wyrazów, trzeba natomiast – jeżeli jest to konieczne – dodać inne wyrazy, tak aby otrzymać logiczne i gramatycznie poprawne zdanie. W lukę możesz wpisać maksymalnie cztery wyrazy, wliczając w to wyrazy już podane.',
      words: ['be', 'used', 'get'],
      sentencePrefix: 'My uncle has been a baker for twenty years, so he ',
      sentenceSuffix: ' up at four in the morning.',
      correctAnswers: ['is used to getting', '\'s used to getting'],
      maxWords: 4,
      explanation: '„Be used to” znaczy „być przyzwyczajonym do czegoś”, a po nim czasownik ma końcówkę -ing: „is used to getting up”.',
      level: 'R',
      grammarRef: { topic: 'Be used to + -ing', ruleId: 'gram-2' },
    },
    onRule('gram-4', 'Zdania rozszczepione (cleft sentences)', 'czl-cleft-4', { prompt: FILL, sentencePrefix: 'It was only last year ', sentenceSuffix: ' I discovered my talent for drawing.', options: ['what', 'that', 'which'], correctAnswers: ['that'], explanation: '„It was only last year that…” znaczy „dopiero w zeszłym roku…”. Po wyróżnionym określeniu czasu stoi „that”.' }, undefined, 'R'),
    onRule('gram-4', 'Zdania rozszczepione (cleft sentences)', 'czl-cleft-5', { prompt: FILL, sentencePrefix: 'What my friends value most ', sentenceSuffix: ' my sense of humour.', options: ['it is', 'are', 'is'], correctAnswers: ['is'], explanation: 'Całe „what my friends value most” jest podmiotem, więc od razu po nim stoi „is”, bez „it”.' }, undefined, 'R'),
    onRule('gram-4', 'Zdania rozszczepione (cleft sentences)', 'czl-cleft-6', { prompt: FILL, sentencePrefix: '', sentenceSuffix: ' my grandfather who taught me to play chess, not my dad.', options: ['It was', 'There was', 'What was'], correctAnswers: ['It was'], explanation: 'Osobę wyróżniamy konstrukcją „It was … who”.' }, undefined, 'R'),
    {
      id: 'czl-cleft-7',
      type: 'key-word-transformation',
      prompt: 'Przekształć zdanie z użyciem podanego słowa klucza (od 2 do 5 słów):',
      sentencePrefix: 'Marta organised the surprise party. (WHO)\nIt ',
      sentenceSuffix: ' the surprise party.',
      targetWord: 'WHO',
      correctAnswers: ['was Marta who organised', 'was Marta who organized', 'is Marta who organised', 'is Marta who organized', '\'s Marta who organised', '\'s Marta who organized'],
      maxWords: 5,
      explanation: '„It was + osoba + who” podkreśla, kto to zrobił.',
      level: 'R',
      grammarRef: { topic: 'Zdania rozszczepione (cleft sentences)', ruleId: 'gram-4' },
    },
    {
      id: 'czl-cleft-8',
      type: 'key-word-transformation',
      prompt: 'Przekształć zdanie z użyciem podanego słowa klucza (od 2 do 5 słów):',
      sentencePrefix: 'We need a bit more patience. (WHAT)\n',
      sentenceSuffix: ' a bit more patience.',
      targetWord: 'WHAT',
      correctAnswers: ['What we need is'],
      maxWords: 5,
      explanation: '„What we need is…” znaczy „to, czego potrzebujemy, to…” i podkreśla koniec zdania.',
      level: 'R',
      grammarRef: { topic: 'Zdania rozszczepione (cleft sentences)', ruleId: 'gram-4' },
    },
    {
      id: 'czl-bank-1',
      type: 'word-bank-form',
      passageId: 'czl-p-bank',
      prompt: 'Uzupełnij lukę w tekście, wpisując w odpowiedniej formie wyraz wybrany z ramki. Jeden wyraz został podany dodatkowo.',
      sentencePrefix: 'Last summer we ',
      sentenceSuffix: ' two weeks together at a music camp.',
      correctAnswers: ['spent'],
      explanation: '„Last summer” wskazuje na zakończony czas w przeszłości, więc potrzebny jest Past Simple: „spend” → „spent” (spędzić dwa tygodnie).',
      level: 'P',
      grammarRef: { topic: 'Past Simple: czasowniki nieregularne' },
    },
    {
      id: 'czl-bank-2',
      type: 'word-bank-form',
      passageId: 'czl-p-bank',
      prompt: 'Uzupełnij lukę w tekście, wpisując w odpowiedniej formie wyraz wybrany z ramki. Jeden wyraz został podany dodatkowo.',
      sentencePrefix: 'I admire her patience, and nobody ',
      sentenceSuffix: ' me laugh the way she does.',
      correctAnswers: ['makes'],
      explanation: '„Nobody” łączy się z czasownikiem w 3. osobie liczby pojedynczej: „make” → „makes” (make somebody laugh = rozśmieszać kogoś).',
      level: 'P',
      grammarRef: { topic: 'Present Simple: 3. osoba liczby pojedynczej' },
    },
    {
      id: 'czl-cloze-1',
      type: 'open-cloze',
      passageId: 'czl-p-cloze',
      prompt: 'Uzupełnij lukę w tekście jednym wyrazem.',
      sentencePrefix: 'He knows more about birds ',
      sentenceSuffix: ' anyone else in our family.',
      correctAnswers: ['than'],
      maxWords: 1,
      explanation: 'Po stopniu wyższym („more”) porównanie wprowadza „than” (niż).',
      level: 'P',
      grammarRef: { topic: 'Stopień wyższy: more … than' },
    },
    {
      id: 'czl-cloze-2',
      type: 'open-cloze',
      passageId: 'czl-p-cloze',
      prompt: 'Uzupełnij lukę w tekście jednym wyrazem.',
      sentencePrefix: 'He treats everyone with respect, even people who disagree ',
      sentenceSuffix: ' him.',
      correctAnswers: ['with'],
      maxWords: 1,
      explanation: 'Czasownik „disagree” łączy się z przyimkiem „with”: „disagree with somebody” (nie zgadzać się z kimś).',
      level: 'P',
      grammarRef: { topic: 'Czasownik z przyimkiem: disagree with' },
    },
    {
      id: 'czl-l1-3',
      type: 'translation',
      prompt: 'Przetłumacz fragment podany w nawiasie na język angielski:',
      sentencePrefix: 'The man in the photo is ',
      sentenceSuffix: ' (w średnim wieku) and has a short beard.',
      correctAnswers: ['middle-aged', 'middle aged'],
      explanation: '„Middle-aged” znaczy „w średnim wieku”.',
      level: 'P',
      grammarRef: { topic: 'Słownictwo: wiek' },
    },
    {
      id: 'czl-l1-4',
      type: 'translation',
      prompt: 'Przetłumacz fragment podany w nawiasie na język angielski:',
      sentencePrefix: 'Do you know the girl ',
      sentenceSuffix: ' (w niebieskiej kurtce)?',
      correctAnswers: ['in the blue jacket', 'in a blue jacket', 'wearing the blue jacket', 'wearing a blue jacket', 'who is wearing the blue jacket', 'who is wearing a blue jacket', 'who\'s wearing the blue jacket', 'who\'s wearing a blue jacket', 'who is in the blue jacket', 'who is in a blue jacket', 'who\'s in the blue jacket', 'who\'s in a blue jacket', 'dressed in the blue jacket', 'dressed in a blue jacket', "that's wearing the blue jacket", "that's wearing a blue jacket", 'that is wearing the blue jacket', 'that is wearing a blue jacket'],
      explanation: 'O ubraniu, które ktoś ma na sobie, mówimy z przyimkiem „in”: „the girl in the blue jacket”.',
      level: 'P',
      grammarRef: { topic: 'Słownictwo: ubranie; przyimek in' },
    },
    {
      id: 'czl-r13',
      type: 'lexical-set',
      prompt: 'Wpisz wyraz, który poprawnie uzupełnia wszystkie trzy zdania. Wymagana jest pełna poprawność ortograficzna.',
      sentences: ['Her eyes are ___ brown, almost golden in the sun.', 'My new suitcase is so ___ that I can lift it with one finger.', 'Could you turn off the ___ before you go to bed?'],
      correctAnswers: ['light'],
      explanation: '„Light” to jasny (o kolorze: „light brown”) i lekki, a rzeczownik „light” to światło, lampa.',
      level: 'R',
      grammarRef: { topic: 'Słownictwo: light (jasny / lekki / światło)' },
    },
    {
      id: 'czl-r14',
      type: 'lexical-set',
      prompt: 'Wpisz wyraz, który poprawnie uzupełnia wszystkie trzy zdania. Wymagana jest pełna poprawność ortograficzna.',
      sentences: ['Those green socks don’t ___ your red shirt at all.', 'Our school team lost the final ___ by one point.', 'He lit the candles on the cake with his last ___.'],
      correctAnswers: ['match'],
      explanation: '„Match” jako czasownik znaczy „pasować (do czegoś)”, a jako rzeczownik to mecz oraz zapałka.',
      level: 'R',
      grammarRef: { topic: 'Słownictwo: match (pasować / mecz / zapałka)' },
    },
    {
      id: 'czl-l2-3',
      type: 'closest-meaning',
      prompt: 'Wybierz wyrażenie najbliższe znaczeniem wyróżnionemu fragmentowi.',
      sentencePrefix: 'My parents were ',
      highlight: 'over the moon',
      sentenceSuffix: ' when my sister got into medical school.',
      options: ['a little surprised', 'extremely happy', 'very worried'],
      correctAnswers: ['extremely happy'],
      explanation: '„Over the moon” znaczy „przeszczęśliwy”, czyli „extremely happy”.',
      level: 'P',
      grammarRef: { topic: 'Idiomy: over the moon' },
    },
    {
      id: 'czl-l2-4',
      type: 'closest-meaning',
      prompt: 'Wybierz wyrażenie najbliższe znaczeniem wyróżnionemu fragmentowi.',
      sentencePrefix: 'After a long talk with her sister, Ania finally ',
      highlight: 'calmed down',
      sentenceSuffix: '.',
      options: ['became less upset', 'fell asleep', 'changed her mind'],
      correctAnswers: ['became less upset'],
      explanation: '„Calm down” znaczy „uspokoić się”, więc „calmed down” odpowiada tu „became less upset”.',
      level: 'P',
      grammarRef: { topic: 'Phrasal verbs: calm down' },
    },
    {
      id: 'czl-r15',
      type: 'multiple-choice',
      prompt: 'Wybierz słowo, które poprawnie uzupełnia lukę w zdaniu:',
      sentencePrefix: 'After losing the final, the players looked utterly ',
      sentenceSuffix: ' and sat in silence in the changing room.',
      options: ['thrilled', 'amused', 'relieved', 'dejected'],
      correctAnswers: ['dejected'],
      explanation: '„Dejected” znaczy „przygnębiony”. Pozostałe słowa to: zachwycony (thrilled), rozbawiony (amused) i odczuwający ulgę (relieved).',
      level: 'R',
      grammarRef: { topic: 'Przymiotniki określające emocje' },
    },
    {
      id: 'czl-r16',
      type: 'multiple-choice',
      prompt: 'Wybierz słowo, które poprawnie uzupełnia lukę w zdaniu:',
      sentencePrefix: 'My grandfather is over eighty, but he still has a ',
      sentenceSuffix: ' memory of his first day at school.',
      options: ['bright', 'vivid', 'lively', 'alive'],
      correctAnswers: ['vivid'],
      explanation: '„A vivid memory” to żywe, wyraźne wspomnienie. „Bright”, „lively” i „alive” nie tworzą tej kolokacji.',
      level: 'R',
      grammarRef: { topic: 'Kolokacje: a vivid memory' },
    },
    {
      id: 'czl-r17',
      type: 'translation',
      prompt: 'Przetłumacz fragment podany w nawiasie na język angielski:',
      sentencePrefix: 'As a child, ',
      sentenceSuffix: ' (kazano mi) tidy my room every Saturday.',
      correctAnswers: ['I was made to', 'I was told to', 'I was ordered to', 'I used to be made to', 'I used to be told to', 'I used to be ordered to', 'I would be made to', 'I would be told to', 'I\'d be made to', 'I\'d be told to', "I'd be ordered to", 'I would be ordered to', 'I was instructed to', 'I was required to'],
      explanation: '„Make somebody do something” znaczy „kazać komuś coś zrobić”. W stronie biernej pojawia się „to”: „I was made to tidy”.',
      level: 'R',
      grammarRef: { topic: 'Strona bierna: be made to do something' },
    },
    {
      id: 'czl-r18',
      type: 'translation',
      prompt: 'Przetłumacz fragment podany w nawiasie na język angielski:',
      sentencePrefix: 'I miss my best friend. I wish I ',
      sentenceSuffix: ' (nie pokłóciłam się) with her last week.',
      correctAnswers: ['hadn\'t argued', 'had not argued', 'hadn\'t quarrelled', 'had not quarrelled', 'hadn\'t quarreled', 'had not quarreled', 'hadn\'t fallen out', 'had not fallen out', 'hadn\'t had an argument', 'had not had an argument', 'hadn\'t had a row', 'had not had a row', 'hadn\'t had a quarrel', 'had not had a quarrel', 'hadn\'t had a fight', 'had not had a fight', 'hadn\'t fought', 'had not fought', "hadn't had a falling-out", 'had not had a falling-out', "hadn't got into an argument", 'had not got into an argument', "hadn't gotten into an argument", "hadn't had words", 'had not had words'],
      explanation: '„Wish + Past Perfect” wyraża żal dotyczący przeszłości, tu: że coś się wydarzyło: „I wish I hadn’t argued”.',
      level: 'R',
      grammarRef: { topic: 'Wish + Past Perfect' },
    },
    {
      id: 'czl-l3-5',
      type: 'closest-meaning',
      prompt: 'Wybierz wyrażenie najbliższe znaczeniem wyróżnionemu fragmentowi.',
      sentencePrefix: 'My cousin is ',
      highlight: 'bossy',
      sentenceSuffix: ', so nobody wants to do group projects with her.',
      options: ['someone who often arrives late', 'someone who gets bored quickly', 'someone who tells others what to do'],
      correctAnswers: ['someone who tells others what to do'],
      explanation: '„Bossy” znaczy „apodyktyczny, lubiący rządzić”.',
      level: 'P',
      grammarRef: { topic: 'Cechy charakteru: bossy' },
    },
    {
      id: 'czl-l3-6',
      type: 'closest-meaning',
      prompt: 'Wybierz wyrażenie najbliższe znaczeniem wyróżnionemu fragmentowi.',
      sentencePrefix: 'My aunt ',
      highlight: 'gave up',
      sentenceSuffix: ' her office job and became a painter.',
      options: ['left', 'looked for', 'was proud of'],
      correctAnswers: ['left'],
      explanation: '„Give up a job” znaczy „zrezygnować z pracy”, więc „gave up” odpowiada tu „left”.',
      level: 'P',
      grammarRef: { topic: 'Phrasal verbs: give up' },
    },
    {
      id: 'czl-l3-7',
      type: 'word-formation',
      prompt: 'Uzupełnij lukę poprawną formą słowa w nawiasie:',
      sentencePrefix: 'Her ',
      sentenceSuffix: ' grew after she won the school speaking competition. (CONFIDENT)',
      targetWord: 'CONFIDENT',
      correctAnswers: ['confidence', 'self-confidence'],
      explanation: 'Po „her” potrzebny jest rzeczownik: od „confident” tworzymy „confidence” (pewność siebie).',
      level: 'P',
      grammarRef: { topic: 'Słowotwórstwo: sufiks rzeczownikowy -ence' },
    },
    {
      id: 'czl-l3-8',
      type: 'word-formation',
      prompt: 'Uzupełnij lukę poprawną formą słowa w nawiasie:',
      sentencePrefix: 'Our neighbour is a very ',
      sentenceSuffix: ' person. He often carries my grandma’s shopping upstairs. (HELP)',
      targetWord: 'HELP',
      correctAnswers: ['helpful'],
      explanation: 'Przed rzeczownikiem „person” potrzebny jest przymiotnik: od „help” tworzymy „helpful” (pomocny).',
      level: 'P',
      grammarRef: { topic: 'Słowotwórstwo: sufiks przymiotnikowy -ful' },
    },
    {
      id: 'czl-r19',
      type: 'multiple-choice',
      prompt: 'Wybierz słowo, które poprawnie uzupełnia lukę w zdaniu:',
      sentencePrefix: 'He has won two Olympic medals, but he never boasts about them. He’s extremely ',
      sentenceSuffix: '.',
      options: ['modest', 'arrogant', 'reckless', 'moody'],
      correctAnswers: ['modest'],
      explanation: '„Modest” znaczy „skromny”. Pozostałe słowa to: arogancki (arrogant), lekkomyślny (reckless) i humorzasty (moody).',
      level: 'R',
      grammarRef: { topic: 'Cechy charakteru' },
    },
    {
      id: 'czl-r20',
      type: 'multiple-choice',
      prompt: 'Wybierz słowo, które poprawnie uzupełnia lukę w zdaniu:',
      sentencePrefix: 'My aunt is the most ',
      sentenceSuffix: ' nurse I know: she feels for every patient and does all she can to ease their pain.',
      options: ['vain', 'stingy', 'compassionate', 'clumsy'],
      correctAnswers: ['compassionate'],
      explanation: '„Compassionate” znaczy „współczujący”. Pozostałe słowa to: próżny (vain), skąpy (stingy) i niezdarny (clumsy).',
      level: 'R',
      grammarRef: { topic: 'Cechy charakteru' },
    },
  ],

  testPassages: [
    {
      id: 'czl-p-bank',
      title: 'My best friend',
      body: 'I {{test-19}} Ola on our first day at primary school, and we have been inseparable ever since. She has curly red hair, freckles and a warm, friendly smile. Ola is one of the {{test-20}} people I know – she always finds time to help others, even when she is busy. In her free time she really enjoys {{test-21}} the guitar, and she practises almost every evening. Last summer we {{czl-bank-1}} two weeks together at a music camp. I admire her patience, and nobody {{czl-bank-2}} me laugh the way she does. I hope we will stay friends forever.',
      words: ['kind', 'make', 'meet', 'play', 'spend', 'tall'],
    },
    {
      id: 'czl-p-cloze',
      title: 'My role model',
      body: 'My grandfather is the person {{test-22}} I admire most. He grew up in a small village and left school at fifteen, but he {{test-23}} never stopped learning. He still reads {{test-24}} lot of books, especially about history and nature, and he can talk about almost anything. He knows more about birds {{czl-cloze-1}} anyone else in our family. What I like most about him is that he treats everyone with respect, even people who disagree {{czl-cloze-2}} him. He always says that kindness costs nothing. I hope I will be like him one day.',
    },
  ],

  // ==========================================
  // GRAMATYKA MODUŁU
  // ==========================================
  grammarRules: [
    {
      id: 'gram-1',
      title: 'Present Continuous',
      level: 'P/R',
      tense: presentContinuous,
      formula: 'Stative (stan): Present Simple | Dynamic (czynność): Present Continuous',
      ruleSummary: 'Czasowniki opisujące zmysły, emocje i stan umysłu (np. see, hear, smell, taste, think, feel, look, appear, have) zwykle nie występują w czasie Continuous, chyba że opisują czynność w trakcie jej trwania albo stan przejściowy (np. "I\'m feeling better").',
      examples: [
        {
          english: 'This soup tastes delicious. (Stan / smak potrawy)',
          polish: 'Ta zupa smakuje wyśmienicie.', russian: 'Этот суп на вкус превосходен.'
        },
        {
          english: 'The chef is tasting the soup to see if it needs salt. (Aktywna czynność)',
          polish: 'Szef kuchni próbuje zupy, aby sprawdzić, czy wymaga soli.', russian: 'Шеф-повар пробует суп, чтобы проверить, не нужно ли посолить.'
        },
        {
          english: 'I think you are right. (Opinia / przekonanie)',
          polish: 'Sądzę, że masz rację.', russian: 'Думаю, ты прав.'
        },
        {
          english: 'I am thinking about moving abroad next year. (Proces myślowy w toku)',
          polish: 'Rozważam / myślę o przeprowadzce za granicę w przyszłym roku.', russian: 'Я подумываю о переезде за границу в следующем году.'
        }
      ],
      maturaTrap: 'Uważaj na czasownik "look": "You look tired" (wyglądasz na zmęczonego — stan), ale "Why are you looking at me?" (dlaczego na mnie patrzysz — czynność).'
    },
    {
      id: 'gram-2',
      title: 'Przeszłe nawyki i stany: used to vs would vs be/get used to',
      level: 'P/R',
      formula: 'used to + bezokolicznik | didn’t use to + bezokolicznik | Did + osoba + use to + bezokolicznik? | be / get used to + -ing lub rzeczownik | would + bezokolicznik (R, tylko czynności)',
      ruleSummary: 'Konstrukcja „used to” opisuje dawne nawyki i stany, które już minęły. Odmienia się jak zwykły czasownik w Past Simple: w przeczeniu dodajemy „didn’t”, w pytaniu „did”, a końcówka -d znika („didn’t use to”, „did you use to”). „Would” (poziom rozszerzony) opisuje tylko powtarzające się czynności z przeszłości, zwykle z określeniem czasu, np. „every Sunday”. Nie używamy go do dawnych stanów. „Be used to” + -ing lub rzeczownik znaczy „być przyzwyczajonym do czegoś” (stan), a „get used to” + -ing lub rzeczownik „przyzwyczajać się” (proces).',
      examples: [
        {
          english: 'I used to have long curly hair when I was younger. (Stan — NIE WOLNO użyć would!)',
          polish: 'Kiedy byłem młodszy, miałem długie kręcone włosy.', russian: 'Когда я был младше, у меня были длинные кудрявые волосы.'
        },
        {
          english: 'We didn’t use to like each other. (Przeczenie: use bez -d)',
          polish: 'Kiedyś się nie lubiliśmy.', russian: 'Раньше мы друг другу не нравились.'
        },
        {
          english: 'Did your dad use to play chess? (Pytanie: use bez -d)',
          polish: 'Czy twój tata grał kiedyś w szachy?', russian: 'Твой папа раньше играл в шахматы?'
        },
        {
          english: 'Every Sunday, my grandfather would take us to the amusement park. (Powtarzająca się czynność)',
          polish: 'W każdą niedzielę dziadek zabierał nas do wesołego miasteczka.', russian: 'Каждое воскресенье дедушка водил нас в парк аттракционов.',
          level: 'R'
        },
        {
          english: 'I am gradually getting used to waking up at 6 a.m. (Proces adaptacji)',
          polish: 'Stopniowo przyzwyczajam się do wstawania o 6 rano.', russian: 'Я постепенно привыкаю вставать в 6 утра.'
        }
      ],
      maturaTrap: 'Po „did” i „didn’t” piszemy „use to”, bez -d. Po „be / get used to” czasownik ma końcówkę -ing: „get used to living”, a nie „get used to live”.',
      guide: usedTo
    },
    {
      id: 'gram-3',
      title: 'Kolejność przymiotników przed rzeczownikiem (OSASCOMP)',
      level: 'P/R',
      formula: 'Opinion -> Size -> Age -> Shape -> Colour -> Origin -> Material -> Purpose + Rzeczownik',
      ruleSummary: 'Gdy przed jednym rzeczownikiem stawiamy dwa lub więcej przymiotników, zwykle ustawiamy je w ustalonej kolejności.',
      examples: [
        {
          english: 'A charming (Opinion) tall (Size) young (Age) French (Origin) student.',
          polish: 'Czarujący wysoki młody francuski student.', russian: 'Очаровательный высокий молодой французский студент.'
        },
        {
          english: 'A pair of trendy (Opinion) black (Colour) leather (Material) boots.',
          polish: 'Para modnych czarnych skórzanych butów.', russian: 'Пара модных чёрных кожаных ботинок.'
        }
      ],
      maturaTrap: 'Opinia (np. elegant, stunning, awful) zwykle stoi na samym początku, przed cechami obiektywnymi.',
      lessonTitle: 'Kolejność przymiotników',
      adjectiveOrder: {
        introPl: 'Gdy przed rzeczownikiem stoją dwa przymiotniki lub więcej, ustaw je w tej kolejności. W jednym zdaniu zwykle wystarczą dwa lub trzy.',
        groupsPl: { opinion: 'Co myślisz?', look: 'Jak wygląda?', origin: 'Skąd, z czego, do czego?' },
        slots: [
          { group: 'opinion', labelPl: 'Opinia', words: ['lovely', 'trendy', 'charming'] },
          { group: 'look', labelPl: 'Rozmiar', words: ['small', 'tall', 'long'] },
          { group: 'look', labelPl: 'Wiek', words: ['old', 'young', 'modern'] },
          { group: 'look', labelPl: 'Kształt', words: ['round', 'square', 'oval'] },
          { group: 'look', labelPl: 'Kolor', words: ['black', 'red', 'white'] },
          { group: 'origin', labelPl: 'Pochodzenie', words: ['Italian', 'French', 'Polish'] },
          { group: 'origin', labelPl: 'Materiał', words: ['leather', 'silk', 'cotton'] },
          { group: 'origin', labelPl: 'Przeznaczenie', words: ['running', 'travel', 'wedding'] }
        ],
        nouns: ['bag', 'dress', 'shoes'],
        examples: [
          { words: ['charming', 'tall', 'young', '', '', 'French', '', ''], noun: 'student', english: 'a charming tall young French student', polish: 'czarujący wysoki młody francuski student', russian: 'очаровательный высокий молодой французский студент' },
          { words: ['trendy', '', '', '', 'black', '', 'leather', ''], noun: 'boots', english: 'a pair of trendy black leather boots', polish: 'para modnych czarnych skórzanych butów', russian: 'пара модных чёрных кожаных ботинок' },
          { words: ['', 'small', '', 'square', '', '', 'silk', ''], noun: 'scarf', english: 'a small square silk scarf', polish: 'mała kwadratowa jedwabna chusta', russian: 'маленький квадратный шёлковый платок' },
          { words: ['comfortable', '', '', '', 'white', '', '', 'running'], noun: 'shoes', english: 'comfortable white running shoes', polish: 'wygodne białe buty do biegania', russian: 'удобные белые кроссовки для бега' }
        ],
        mistake: {
          notePl: 'Opinia zwykle stoi pierwsza.',
          noun: 'dress',
          right: [{ word: 'beautiful', slot: 0 }, { word: 'red', slot: 4 }],
          wrong: [{ word: 'red', slot: 4 }, { word: 'beautiful', slot: 0 }]
        }
      }
    },
    {
      id: 'gram-4',
      title: 'Zdania rozszczepione (Cleft sentences) w opisie ludzi',
      level: 'R',
      formula: 'It is/was [element] that/who... | What [(podmiot) + czasownik] is/was [element]',
      ruleSummary: 'Zdania rozszczepione służą do silnego wyakcentowania konkretnej cechy lub osoby w wypracowaniu maturalnym.',
      examples: [
        {
          english: 'It was his outstanding honesty that made everyone respect him.',
          polish: 'To właśnie jego niezwykła uczciwość sprawiła, że wszyscy go szanowali.', russian: 'Именно его исключительная честность заставила всех его уважать.'
        },
        {
          english: 'What impressed me most about my role model was her determination.',
          polish: 'Tym, co najbardziej zaimponowało mi w moim autorytecie, była jej determinacja.', russian: 'Больше всего в моём кумире меня впечатлила её целеустремлённость.'
        }
      ],
      maturaTrap: 'Po „What…” nie wstawiaj „it”: „What I admire most is her courage”, a nie „What I admire most it is her courage”. Zdanie rozszczepione wzbogaca zakres środków językowych w rozprawce lub artykule, ale używaj go oszczędnie.'
    }
  ],

  // ==========================================
  // SŁOWNICTWO (VOCABULARY LIST)
  // ==========================================
  vocabularyList: [
    { id: 'v-1', english: 'birthmark', polish: 'znamię', russian: 'родимое пятно', category: 'Wygląd zewnętrzny', level: 'P', example: 'He has a tiny birthmark on his right shoulder.' },
    { id: 'v-2', english: 'resemblance', polish: 'podobieństwo', russian: 'сходство', category: 'Wygląd zewnętrzny', level: 'R', example: 'There is an uncanny resemblance between the two cousins.' },
    { id: 'v-3', english: 'broad-shouldered', polish: 'szeroki w ramionach', russian: 'широкоплечий', category: 'Wygląd zewnętrzny', level: 'P', example: 'Swimmers typically develop a broad-shouldered physique.' },
    { id: 'v-4', english: 'scruffy', polish: 'niechlujny, zaniedbany', russian: 'неряшливый, неухоженный', category: 'Wygląd zewnętrzny', level: 'P', example: 'He showed up to the meeting in a scruffy pair of jeans.' },
    { id: 'v-5', english: 'impeccable', polish: 'nienaganny, bez zarzutu', russian: 'безупречный, безукоризненный', category: 'Wygląd i maniery', level: 'R', example: 'Her taste in clothing is always impeccable.' },
    { id: 'v-6', english: 'temperament', polish: 'temperament, usposobienie', russian: 'темперамент, нрав', category: 'Cechy charakteru', level: 'P', example: 'She has a calm temperament and never panics.' },
    { id: 'v-7', english: 'hypocritical', polish: 'obłudny, hipokrytyczny', russian: 'лицемерный, двуличный', category: 'Cechy charakteru', level: 'R', example: 'It was hypocritical of him to criticise others for being late.' },
    { id: 'v-8', english: 'compassionate', polish: 'pełen współczucia, litościwy', russian: 'сострадательный, милосердный', category: 'Cechy charakteru', level: 'R', example: 'Volunteering requires a compassionate and patient attitude.' },
    { id: 'v-9', english: 'role model', polish: 'wzór do naśladowania, autorytet', russian: 'образец для подражания, авторитет', category: 'Autorytety', level: 'P', example: 'Teachers should strive to be inspiring role models for their pupils.' },
    { id: 'v-10', english: 'emulate', polish: 'naśladować, wzorować się na', russian: 'подражать, брать пример с', category: 'Autorytety', level: 'R', example: 'Young musicians often attempt to emulate their idols.' }
  ]
};
