import type { ExamSetItem } from './types';

/** What the checks need of a listening or reading set: its shared options (matching) and its items. */
export interface ExamSet {
  options?: { id: string; text: string }[];
  items: ExamSetItem[];
  /** The Polish instruction and the English texts (reading) or recordings (listening): their words tell the language of an answer. */
  instructionPl?: string;
  texts?: { title?: string; body: string }[];
  recordings?: { lines: { text: string }[] }[];
}
import { normalise, wordCount } from './text';

/** The learner's answers: item id → a letter ('B') or the typed text. */
export type SetAnswers = Record<string, string>;

export const letterOf = (index: number) => String.fromCharCode(65 + index);

/** The options of an item as [letter, text]: its own (multiple choice) or the set's (matching). */
export const optionsOf = (set: ExamSet, item: ExamSetItem): { letter: string; text: string }[] =>
  (item.options ?? set.options?.map((o) => o.text) ?? []).map((text, i) => ({ letter: letterOf(i), text }));

export const isOpen = (set: ExamSet, item: ExamSetItem) => optionsOf(set, item).length === 0;

export { wordCount } from './text';

/** Why an open answer got 0 although the learner wrote something. */
export type OpenVerdict = 'right' | 'wrong' | 'wrongLanguage' | 'tooLong' | 'empty';

const acceptedOf = (item: ExamSetItem) => (Array.isArray(item.answer) ? item.answer : [item.answer]);

const wordsOf = (s: string) => s.toLowerCase().match(/\p{L}{2,}/gu) ?? [];
const POLISH_LETTERS = /[ąćęłńóśźż]/;
/** Short words of both languages: they tell nothing. */
const SHARED = new Set(['to', 'on', 'no', 'do', 'we', 'my', 'by', 'was', 'ale', 'co']);
const ENGLISH = new Set(['the', 'an', 'of', 'and', 'is', 'are', 'were', 'in', 'at', 'for', 'with', 'from', 'it', 'he', 'she', 'they', 'you', 'his', 'her', 'their', 'this', 'that', 'not', 'be', 'has', 'have', 'had', 'will', 'can']);
const POLISH = new Set(['na', 'po', 'od', 'dla', 'przez', 'przy', 'oraz', 'lub', 'albo', 'nie', 'jest', 'jak', 'tak', 'czy', 'ze', 'ich', 'jej', 'jego']);

/** The English words of a set: `all`, and `common`, those written in lower case somewhere (so not names). */
const englishCache = new WeakMap<ExamSet, { all: Set<string>; common: Set<string> }>();
const englishOf = (set: ExamSet) => {
  let words = englishCache.get(set);
  if (!words) {
    const source = [...(set.texts ?? []).flatMap((t) => [t.title ?? '', t.body]), ...(set.recordings ?? []).flatMap((r) => r.lines.map((l) => l.text))].join(' ');
    const found = source.match(/\p{L}{2,}/gu) ?? [];
    const common = found.filter((w) => w === w.toLowerCase()).flatMap((w) => [w, w.normalize('NFD').replace(/\p{M}/gu, '')]);
    words = { all: new Set(found.map((w) => w.toLowerCase())), common: new Set(common) };
    englishCache.set(set, words);
  }
  return words;
};

/**
 * An answer in the language the instruction does not ask for: 0 points in the exam, with no self-acceptance
 * (Informator 2024/2025, s. 19; Spec - Egzamin i luki §8.2). Polish letters mark Polish; for the rest, half the words
 * or more taken from the other language's text (the English text, or the Polish instruction and explanation) or its
 * common short words. Words of the key and words of both languages do not count.
 */
export const isWrongLanguage = (set: ExamSet, item: ExamSetItem, value = ''): boolean => {
  if (!item.answerLanguage) return false;
  const key = new Set(wordsOf(acceptedOf(item).join(' ')));
  const words = wordsOf(value).filter((w) => !SHARED.has(w) && !key.has(w));
  if (!words.length) return false;
  const polishLetters = words.some((w) => POLISH_LETTERS.test(w));
  const english = englishOf(set);
  if (item.answerLanguage === 'pl') return !polishLetters && 2 * words.filter((w) => ENGLISH.has(w) || english.common.has(w)).length >= words.length;
  if (polishLetters) return true;
  const polish = new Set(wordsOf(`${set.instructionPl ?? ''} ${item.explanation?.pl ?? ''}`).filter((w) => !english.all.has(w)));
  return 2 * words.filter((w) => POLISH.has(w) || polish.has(w)).length >= words.length;
};

export const openVerdict = (set: ExamSet, item: ExamSetItem, value = ''): OpenVerdict => {
  const v = normalise(value);
  if (!v) return 'empty';
  if (item.maxWords && wordCount(value) > item.maxWords) return 'tooLong';
  if (acceptedOf(item).some((a) => normalise(a) === v)) return 'right';
  return isWrongLanguage(set, item, value) ? 'wrongLanguage' : 'wrong';
};

/** An open answer the key does not list, in the right language, which the learner may count as right themselves (§3, decision 8). */
export const canSelfAccept = (set: ExamSet, item: ExamSetItem, value = ''): boolean =>
  isOpen(set, item) && !item.strict && openVerdict(set, item, value) === 'wrong';

export const isItemCorrect = (set: ExamSet, item: ExamSetItem, value = '', selfAccepted: readonly string[] = []): boolean => {
  if (isOpen(set, item)) return openVerdict(set, item, value) === 'right' || (selfAccepted.includes(item.id) && canSelfAccept(set, item, value));
  return !!value && value === item.answer;
};

/** The key in the form of the learner's answers, for "Pokaż odpowiedzi". */
export const solvedAnswers = (set: ExamSet): SetAnswers =>
  Object.fromEntries(set.items.map((item) => [item.id, Array.isArray(item.answer) ? item.answer[0] : item.answer]));

/** The answer to show under a wrong item: the letter with its text, or the first accepted answer. */
export const keyText = (set: ExamSet, item: ExamSetItem): string => {
  if (Array.isArray(item.answer)) return item.answer[0];
  const option = optionsOf(set, item).find((o) => o.letter === item.answer);
  return option ? `${option.letter}. ${option.text}` : item.answer;
};

export const scoreOfSet = (set: ExamSet, answers: SetAnswers, selfAccepted: readonly string[] = []) => {
  const correct = set.items.filter((item) => isItemCorrect(set, item, answers[item.id], selfAccepted)).length;
  const total = set.items.length;
  return { correct, total, percent: total ? Math.round((correct / total) * 100) : 0 };
};

/**
 * The letters of a matching set whose question is known from the answered ones. A letter that was a wrong answer is not
 * among them. In a set where one letter answers several questions no letter is ever spent.
 */
export const placedLetters = (set: ExamSet, isAnswered: (itemId: string) => boolean): Set<string> => {
  const key = set.items.map((i) => i.answer as string);
  return new Set(key.length === new Set(key).size ? set.items.filter((i) => isAnswered(i.id)).map((i) => i.answer as string) : []);
};

/** The places of the answers that may be marked: those of the answered questions, the others would be told in advance. */
export const evidenceOf = (set: ExamSet, isAnswered: (itemId: string) => boolean): string[] => set.items.filter((i) => isAnswered(i.id)).map((i) => i.evidence);
