export type TranslationLang = 'pl' | 'ru';

export type SectionType =
  | 'profile'
  | 'dashboard'
  | 'fiszki'
  | 'fiszki-hub'
  | 'opis-foto'
  /** Oral task 1, the role-play, and task 3, the stimulus material (Spec - Egzamin i luki §7.1). */
  | 'rola'
  | 'material'
  | 'gramatyka'
  | 'slownictwo'
  | 'srodki'
  /** Listening sets as in the exam (Spec - Egzamin i luki §9). */
  | 'czytanie'
  | 'sluchanie'
  | 'pisanie'
  /** The lessons of a module (Spec - Lekcje w tematach). */
  | 'lekcja'
  | 'design-system'
  /** Interface and translation languages. */
  | 'ustawienia'
  /** The grammar handbook: the rules of every module in one list. */
  | 'repetytorium'
  /** The teacher's calendar of lessons. */
  | 'kalendarz'
  /** The teacher's homework panel. */
  | 'zadania'
  /** A learner's lessons and homework. */
  | 'zajecia'
  /** The bell's full list. */
  | 'powiadomienia'
  /** The exam in one place: dates, what passing needs, the exam map, rules (Spec - Egzamin i luki §12). */
  | 'matura'
  /** The mock exams: the papers, an attempt, a result, the oral exam. */
  | 'egzamin'
  /** The owner's panel (src/admin): the administrator only. */
  | 'admin';

export type PartOfSpeech = 'noun' | 'verb' | 'adjective' | 'adverb' | 'idiom' | 'phrasal_verb' | 'phrase';

export interface Flashcard {
  id: string;
  front: string; // Target word or phrase
  phonetic?: string;
  partOfSpeech: PartOfSpeech;
  backMeaningPl: string; // Polish translation
  backMeaningRu?: string; // Russian translation
  backMeaningEn?: string; // English definition
  exampleSentence: string; // Example in English
  exampleTranslation?: string; // Example in Polish
  exampleTranslationRu?: string; // Example in Russian
  derivatives?: string[]; // Word family: [unreliable, reliably, reliance]
  collocations?: string[]; // E.g. [high-spirited, quick-tempered]
  category: string; // Subtopic (e.g. Cechy charakteru, Wygląd)
}

export type UserCardSource = 'manual' | 'slownictwo-text' | 'slownictwo-list' | 'srodki' | 'teacher';

/**
 * A flashcard added by the learner or, with source 'teacher', by the teacher for them.
 * The learner's own live in their progress state; the teacher's come from the server.
 */
export interface UserFlashcard extends Flashcard {
  source: UserCardSource;
  /** Id of the text or exercise the word came from. */
  sourceRef?: string;
  createdAt: string; // ISO
  updatedAt?: string; // ISO, only after an edit
}

/** A card the teacher added for one learner. */
export interface TeacherFlashcard extends UserFlashcard {
  studentId: string;
  moduleId: string;
}

/** Task formats of the topic test: the środki językowe formats of the Informator 2024/2025 (s. 15–17) and the papers. */
export type QuestionType =
  | 'multiple-choice'
  | 'word-formation'
  | 'key-word-transformation'
  | 'translation'
  /** Choose the option closest in meaning to the highlighted fragment (PP 2026, zad. 9). */
  | 'closest-meaning'
  /** One word that fits both sentences (PP 2023, 2025). */
  | 'one-word-two-sentences'
  /** A gap in a text, one word, no options (PP 2023, 2025). */
  | 'open-cloze'
  /** A word from the box in the right form, gaps in a text (PP 2024, 2026; PR 2025). */
  | 'word-bank-form'
  /** A–D for a gap in a text (PR 2026, zad. 7). */
  | 'cloze-abcd'
  /** Complete the sentence using the words in brackets (PR 2023–2025, zad. 9). */
  | 'words-in-brackets'
  /** Gramatykalizacja: build the fragment from the given words (Informator 2024/2025, s. 16). */
  | 'grammaticalisation'
  /** Set leksykalny: one word for three sentences (Informator 2024/2025, s. 16). */
  | 'lexical-set'
  /** A gap to fill in an exercise on a grammar rule; the sentence says what with. Not a format of the exam. */
  | 'gap';

/** A text of the topic test with gaps `{{<question id>}}`; its questions follow it (Spec - Egzamin i luki §10.2). */
export interface TestPassage {
  id: string;
  title?: string;
  body: string;
  /** word-bank-form: the words in the box, extra ones included. */
  words?: string[];
}

export interface TestQuestion {
  id: string;
  type: QuestionType;
  prompt: string; // Instruction or context
  sentencePrefix?: string;
  sentenceSuffix?: string;
  targetWord?: string; // For word formation (BASE_WORD) or key word transformation (KEY)
  options?: string[]; // For multiple choice
  correctAnswers: string[]; // Possible correct strings (case-insensitive trimmed)
  explanation: string; // Detailed pedagogical explanation
  grammarRef?: {
    topic: string;
    /** Id of the GrammarRule in the same module that this task checks. */
    ruleId?: string;
    /** The part of a tense's page the question stands after. */
    part?: TensePart;
    sectionUrl?: string;
  };
  level: 'P' | 'R';
  /** The text the gap belongs to (open-cloze, word-bank-form, cloze-abcd). */
  passageId?: string;
  /** closest-meaning: the fragment shown highlighted between sentencePrefix and sentenceSuffix. */
  highlight?: string;
  /** one-word-two-sentences (2) and lexical-set (3): sentences with a gap `___`. */
  sentences?: string[];
  /** words-in-brackets and grammaticalisation: the words to use, in the given order. */
  words?: string[];
  /** The longest answer accepted: 4 at P and 5 at R in transformations, as in the 2026 papers. */
  maxWords?: number;
}

export interface PhotoQuestion {
  questionNumber: number;
  questionText: string;
  questionTextPl: string;
  questionTextRu?: string;
  hints: string[];
  modelAnswer: string;
  usefulPhrases: string[];
}

export interface PhotoDescriptionStep {
  stepName: string;
  stepNamePl: string;
  stepNameRu?: string;
  description: string;
  recommendedPhrases: string[];
  modelExample: string;
}

export interface PictureDescriptionData {
  /** The address after `opis-foto`; the first picture of a module has none. */
  id?: string;
  imageSrc: string;
  imageAlt: string;
  title: string;
  situation: string;
  steps: PhotoDescriptionStep[];
  examQuestions: PhotoQuestion[];
  fullModelAnswer: string;
}

export interface GrammarRule {
  id: string;
  title: string;
  level: 'P' | 'R' | 'P/R';
  ruleSummary: string;
  formula?: string;
  examples: {
    english: string;
    polish: string;
    russian?: string;
    note?: string;
    /** In a rule of both levels: an example of the use that only the extended exam needs. */
    level?: 'R';
  }[];
  maturaTrap?: string;
  /** Title of the rule on the lesson's page, when it is shorter than the rule's own. */
  lessonTitle?: string;
  /** The order of adjectives as a table: only the rule about it has one. */
  adjectiveOrder?: AdjectiveOrder;
  /** The page of a tense: only a rule about one tense has it. */
  tense?: TenseGuide;
  /** The rule worked out with coloured blocks and diagrams; without it the page shows the summary and the examples. */
  guide?: RuleGuide;
}

/** What a coloured block of a rule's scheme stands for; each scheme names its blocks in `legend`. */
export type GuideTone = 'noun' | 'link' | 'clause' | 'place' | 'rest';

/** Prepositions of place that have a drawing. */
export type PlaceKind = 'in' | 'on' | 'under' | 'above' | 'next-to' | 'between' | 'behind' | 'in-front-of' | 'opposite' | 'corner';

/** English words in `en` are wrapped in double asterisks where the page shows them in bold. */
export interface GuideSection {
  titlePl: string;
  notePl?: string;
  /** Sentences taken apart into blocks, with the names of the blocks above them. */
  scheme?: { legend: [GuideTone, string][]; rows: { blocks: [GuideTone, string][]; pl: string }[] };
  /** Words or forms beside each other: when to use each, with one example. */
  cards?: { word: string; notePl: string; en: string; pl: string }[];
  places?: { kind: PlaceKind; word: string; pl: string }[];
}

export interface RuleGuide {
  introPl: string;
  sections: GuideSection[];
  mistakes: { notePl: string; good: [GuideTone, string][]; bad: [GuideTone, string][] }[];
}

/** The parts of a tense's page, each followed by an exercise of four questions (Spec - Lekcje w tematach §5.9). */
export type TensePart = 'use' | 'form' | 'exceptions';

/** Kinds of the time line a use is drawn with. */
export type TimelineKind = 'now' | 'after-signal' | 'temporary' | 'plan' | 'change' | 'until-now' | 'experience' | 'result' | 'just';

export type SentencePart = 'question-word' | 'subject' | 'auxiliary' | 'not' | 'verb' | 'rest';

export interface TenseExample {
  /** The form of the verb is wrapped in double asterisks: I **am reading** a book. */
  en: string;
  pl: string;
}

export interface TenseMistake {
  before: string;
  /** The English word the mistake is about. */
  word: string;
  after: string;
  good: [SentencePart, string][];
  bad: [SentencePart, string][];
}

export interface TenseGuide {
  uses: { titlePl: string; notePl: string; timeline: TimelineKind; examples: (TenseExample & { image: string; altPl: string })[] }[];
  signalWords: string[];
  /** The use that only the extended exam needs. */
  extendedNote?: { word: string; pl: string; en: string; translationPl: string };
  /** The names of the two parts that differ from tense to tense. */
  auxiliaryLabel: string;
  verbLabelPl: string;
  /** The ending of the verb shown in bold. */
  verbEnding: string;
  /** `examples[i][j]` stands under `parts[j]`; '' leaves the part empty. */
  forms: { kind: 'affirmative' | 'negative' | 'question'; parts: SentencePart[]; examples: string[][] }[];
  shortAnswers: string[];
  contractions: string[];
  spelling: { titlePl: string; rows: { from: string; to: string; notePl: string }[] };
  mistake: TenseMistake;
  exceptions?: {
    titlePl: string;
    notePl: string;
    verbs: string[];
    twoMeanings: { titlePl: string; statePl: string; actionPl: string; rows: { verb: string; state: TenseExample; action: TenseExample }[] };
    mistake: TenseMistake;
  };
}

export type AdjectiveGroup = 'opinion' | 'look' | 'origin';

export interface AdjectiveOrder {
  introPl: string;
  /** Places before the noun, in their order. */
  slots: { group: AdjectiveGroup; labelPl: string; words: string[] }[];
  groupsPl: Record<AdjectiveGroup, string>;
  nouns: string[];
  /** `words[i]` stands in slot i; '' leaves the slot empty. */
  examples: { words: string[]; noun: string; english: string; polish: string; russian: string }[];
  /** One phrase in the right and the wrong order: slot numbers of its adjectives. */
  mistake: { notePl: string; noun: string; right: { word: string; slot: number }[]; wrong: { word: string; slot: number }[] };
}

export interface VocabularyItem {
  id: string;
  english: string;
  polish: string;
  russian?: string;
  category: string;
  level: 'P' | 'R';
  example: string;
}

/** Text types of the matura writing task (Informator 2024/2025, s. 17). */
export type WritingTypeP = 'E-mail' | 'Wpis na blogu' | 'Wpis na forum';
export type WritingTypeR = 'Rozprawka' | 'Artykuł' | 'List formalny';
export type WritingType = WritingTypeP | WritingTypeR;

interface WritingPromptBase {
  /** Stable key: progress and homework (`<topic>/pisanie/<id>`) hang on it. */
  id: string;
  title: string;
  /** The situation, in Polish, as the exam gives it. */
  taskPrompt: string;
  usefulPhrases: string[];
}

/** Basic level: one task, four bullets to address and develop, 100–150 words. */
export interface WritingPromptP extends WritingPromptBase {
  level: 'P';
  type: WritingTypeP;
  /** Exactly four, in Polish, as in the exam. */
  bulletPoints: string[];
  samplePlan: string[];
  /** 100–150 words by the CKE count, every bullet developed. */
  modelAnswer: string;
}

/** One of the two topics of an extended-level task. */
export interface WritingTopic {
  type: WritingTypeR;
  /** The topic as the exam words it, in Polish. */
  title: string;
  /** The two elements of the topic the text must cover (Zasady oceniania PR, elements 2 and 3). */
  elements: [string, string];
  samplePlan: string[];
  /** 200–250 words by the CKE count. */
  modelAnswer: string;
}

/** Extended level: two topics, the learner writes on one, 200–250 words. */
export interface WritingPromptR extends WritingPromptBase {
  level: 'R';
  topics: [WritingTopic, WritingTopic];
}

export type WritingPrompt = WritingPromptP | WritingPromptR;

export interface MaturaModule {
  id: string;
  number: number;
  titlePl: string;
  titleEn: string;
  shortDescription: string;
  iconName: string;
  /** Which level the language of the topic aims at; shown as "poziom podstawowy / rozszerzony". Tasks inside carry their own level. */
  level: 'P' | 'R';
  subtopics: string[];
  grammarSummary: string;
  flashcards: Flashcard[];
  /** The first one is the module's own picture, `opis-foto`; the others belong to its lessons. */
  pictureDescriptions: [PictureDescriptionData, ...PictureDescriptionData[]];
  testQuestions: TestQuestion[];
  /** Texts with gaps for the test questions that carry a passageId. */
  testPassages?: TestPassage[];
  grammarRules: GrammarRule[];
  vocabularyList: VocabularyItem[];
}


/** One key word or phrase from a topic text, explained in English; translations are optional extras. */
export interface GlossaryEntry {
  term: string;
  /** Used when the entry becomes a flashcard in the module deck. */
  pos: Flashcard['partOfSpeech'];
  definition: string;
  polish?: string;
  russian?: string;
}

/** A short English reading text with an illustration, built around one CKE subtopic. */
export interface VocabularyText {
  id: string;
  title: string;
  subtopic: string;
  level: 'P' | 'R';
  image: {
    /** Path under /public; the illustration itself is produced separately (see Spec/Illustrations brief). */
    src: string;
    alt: string;
  };
  /** Paragraphs in English. Glossary terms are wrapped in double asterisks: **term**. */
  paragraphs: string[];
  glossary: GlossaryEntry[];
  /** Speaking prompts in English, to practise the vocabulary. */
  talkAbout: string[];
}

/** One gap-fill sentence; the gap is written as ___ and takes a word or phrase from the text. */
export interface GapFillItem {
  sentence: string;
  answer: string;
  /** Other spellings or forms that also count as correct. */
  alternatives?: string[];
  /** What the word means, said once the gap is answered: the glossary term the answer is a form of, or an entry of its own when the glossary has none or has another sense. Not needed when the answer is a glossary term itself. */
  means?: string | Pick<GlossaryEntry, 'term' | 'definition' | 'polish' | 'russian'>;
}

/** The practice exercise under a topic text: sentences to complete with the key vocabulary. */
export interface VocabularyExercise {
  items: GapFillItem[];
}

/** Text of an explanation: Polish, with an optional Russian version shown with the translations on. */
export interface LocalizedText {
  pl: string;
  ru?: string;
}

export type LanguageUseExerciseType = 'matching' | 'word-bank' | 'mini-dialogue';

interface LanguageUseExerciseBase {
  /** '<module prefix>-sj-<n>', e.g. 'czl-sj-1'. */
  id: string;
  type: LanguageUseExerciseType;
  /** Polish instruction, worded as in the exam. */
  instruction: string;
  /** Optional hint in a frame above the task. */
  tip?: string;
  /** The language function, e.g. 'Podziękowania i przeprosiny'; shown as a chip. */
  functionLabel: string;
  level: 'P' | 'R';
}

/** Dopasowanie: sentences 1–n and replies a–n. */
export interface MatchingExercise extends LanguageUseExerciseBase {
  type: 'matching';
  /** Left column, in order 1…n. */
  prompts: { id: string; text: string }[];
  /** Right column, in the order shown (a…n). */
  replies: { id: string; text: string }[];
  /** promptId → replyId. */
  answers: Record<string, string>;
  /** Explanations of the pairs by promptId, shown after checking. */
  explanations?: Record<string, LocalizedText>;
}

/** Bank słów: sentences with one ___ gap and a frame of words. */
export interface WordBankExercise extends LanguageUseExerciseBase {
  type: 'word-bank';
  /** Words of the frame in the order shown, the extra word included. */
  bank: string[];
  items: (GapFillItem & { explanation?: LocalizedText })[];
}

/** One line of a mini-dialogue. A line with text null is the gap; `after` is what follows the gap on that line. */
export interface DialogueLine {
  speaker: 'X' | 'Y';
  text: string | null;
  after?: string;
}

/** Minidialogi: 2–3 lines, one of them a gap, with options A/B/C. */
export interface MiniDialogueExercise extends LanguageUseExerciseBase {
  type: 'mini-dialogue';
  items: {
    id: string;
    lines: DialogueLine[];
    options: string[];
    correctIndex: number;
    explanation: LocalizedText;
  }[];
}

export type LanguageUseExercise = MatchingExercise | WordBankExercise | MiniDialogueExercise;

/* ---------- Exam-style sets: listening now, reading next (Spec - Egzamin i luki §8.1, §9.1) ---------- */

/** One numbered item of a set (pozycja): 1 point. */
export interface ExamSetItem {
  /** '1', '2'… within the set. */
  id: string;
  /** The question, the sentence to complete or the line of the note; none for a speaker in a matching set. */
  prompt?: string;
  /** Options of a multiple-choice item, in the order A, B, C(, D). A matching set keeps its options on the set. */
  options?: string[];
  /** The letter of the right option ('A'), or the accepted answers of an open item. */
  answer: string | string[];
  /** Open items: the language the instruction asks for. */
  answerLanguage?: 'en' | 'pl';
  /** Open items: „maksymalnie n wyrazów”. */
  maxWords?: number;
  /**
   * Open items whose answer is a number, a time, a date or a frequent word: a spelling slip is an error, as in the
   * exam („8 peple” = 0; Zasady oceniania PP 2026, s. 6), so the learner cannot accept their own answer.
   */
  strict?: boolean;
  /** Listening: the recording the item is about, for the heading „Tekst 2”. */
  recordingId?: string;
  /** The words of the transcript or text where the answer is, verbatim; highlighted after checking. */
  evidence: string;
  explanation?: LocalizedText;
}

export type ListeningFormat = 'speakers' | 'multiple-choice' | 'true-false' | 'open-gaps' | 'sentence-completion';

/** One line of a recording. */
export interface TranscriptLine {
  /** Shown in the transcript: 'Speaker 1', 'Woman', 'Presenter'. */
  speaker?: string;
  /**
   * Which voice reads the line, the same name for the same person: 'gb-f-1', 'us-m-2'. The audio script maps it
   * to an ElevenLabs voice; until the files exist the browser's voice for that accent reads it.
   */
  voice: string;
  text: string;
}

/** One text of the set, played twice in exam mode. */
export interface Recording {
  /** '<set id>-r<n>', also the audio file's name. */
  id: string;
  /** 'Tekst 1', 'Wypowiedzi 1–5'. */
  label?: string;
  lines: TranscriptLine[];
}

export interface ListeningSet {
  /** '<module prefix>-sl-<n>', e.g. 'czl-sl-1'. */
  id: string;
  level: 'P' | 'R';
  format: ListeningFormat;
  /** A short name of the set, shown in the list: 'Pierwsze wrażenie'. */
  title: string;
  /** Polish instruction, worded as in the arkusz. */
  instructionPl: string;
  /** Matching sets: the statements A–F, one of them extra. */
  options?: { id: string; text: string }[];
  items: ExamSetItem[];
  recordings: Recording[];
  /** The requirements of the podstawa the set tests, e.g. ['II.5']; shown as „Co sprawdza”. */
  requirements: string[];
  /** Seconds to read the items before the first play in exam mode. */
  readingSeconds: number;
}

/** Formats of the reading tasks (Spec - Egzamin i luki §5, §8.1). */
export type ReadingFormat = 'headings' | 'matching' | 'multiple-choice' | 'gapped-text' | 'open-gaps';

export interface ReadingText {
  title?: string;
  /** Paragraphs split by a blank line. In gapped-text sets each gap is written `[[1]]`, `[[2]]`… with the item id. */
  body: string;
  /** A literary text (a fragment of a story or novel), which the PP paper always includes in a multiple-choice task. */
  literary?: boolean;
}

/** One reading task as in the paper: text(s), instruction, items (Spec - Egzamin i luki §8). */
export interface ReadingSet {
  /** '<module prefix>-czyt-<n>', e.g. 'czl-czyt-1'. */
  id: string;
  level: 'P' | 'R';
  format: ReadingFormat;
  /** A short name of the set, shown in the list. */
  title: string;
  /** Polish instruction, worded as in the arkusz. */
  instructionPl: string;
  texts: ReadingText[];
  /** Headings, statements or removed sentences A–F; extra ones included. */
  options?: { id: string; text: string }[];
  items: ExamSetItem[];
  /** The requirements of the podstawa the set tests, e.g. ['III.4']; shown as „Co sprawdza”. */
  requirements: string[];
}

/* ---------- Mówienie: oral tasks 1 and 3 (Spec - Egzamin i luki §7; Informator 2024/2025, s. 9–11, 45–55) ---------- */

/** One line of a model oral conversation. */
export interface OralDialogueLine {
  speaker: 'examiner' | 'candidate';
  text: string;
}

/** Oral task 1: rozmowa z odgrywaniem roli. One per topic; the candidate starts the conversation. */
export interface RolePlayTask {
  /** '<moduleId>-rola'. */
  id: string;
  /** A short Polish name of the situation, shown in lists. */
  title: string;
  /** The situation and the candidate's role, in Polish, as the candidate's card gives it ("Wersja dla zdającego"). */
  situationPl: string;
  /** The four points to discuss, in Polish, short as on the card (e.g. „Powód zmiany mieszkania”). */
  elementsPl: [string, string, string, string];
  /** Who the examiner plays, in Polish („Dodatkowe uwagi dla egzaminującego”), shown after the task. */
  examinerRolePl: string;
  /**
   * What the examiner says, in English, in order. The candidate speaks first, so the first line reacts to the
   * candidate's opening. `element` is the index (0–3) of the point a line steers to; follow-up lines that ask the
   * candidate to explain more, disagree politely or suggest something else have no element.
   */
  examinerLines: { element?: 0 | 1 | 2 | 3; text: string }[];
  /** A model conversation in English in which all four points are developed; the candidate starts. */
  modelDialogue: OralDialogueLine[];
  usefulPhrases: string[];
  /** Requirements of the podstawa, e.g. ['VI.3', 'VI.8']; shown as „Co sprawdza”. */
  requirements: string[];
}

/** One of the three pictures of oral task 3. */
export interface StimulusOption {
  /** Path under the site root, e.g. '/images/stimulus/czlowiek-a.webp'. A missing file shows a placeholder. */
  image: string;
  /** What the picture shows, in Polish: the alt text, and the caption while the file is missing. */
  alt: string;
}

/** Oral task 3: materiał stymulujący. One per topic. */
export interface StimulusTask {
  /** '<moduleId>-material'. */
  id: string;
  title: string;
  /** The situation, in Polish, as the candidate's card gives it (after „Popatrz na zdjęcie 1., 2. i 3.”). */
  instructionPl: string;
  /** The two bullets of the card, in Polish: choose and justify, explain why the others are rejected. */
  bulletsPl: [string, string];
  options: [StimulusOption, StimulusOption, StimulusOption];
  /** Four questions in English, as in "Pytania dla egzaminującego"; the examiner asks two of them. */
  questions: [string, string, string, string];
  modelAnswer: {
    /** Which picture the model chooses: 0, 1 or 2. */
    chosen: 0 | 1 | 2;
    /** The choice and its justification, in English. */
    choice: string;
    /** Why the other two are rejected, in English. */
    rejection: string;
    /** A model answer to each of the four questions, in English. */
    answers: [string, string, string, string];
  };
  usefulPhrases: string[];
  requirements: string[];
}

/** The learner's own marking of one point of an oral task (Informator 2024/2025, s. 11, TABELA A). */
export type ElementMark = 'none' | 'addressed' | 'developed';
