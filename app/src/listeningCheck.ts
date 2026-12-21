import type { ExamSetItem } from './types';

/** What the checks need of a listening or reading set: its shared options (matching) and its items. */
export interface ExamSet {
  options?: { id: string; text: string }[];
  items: ExamSetItem[];
}
import { normalise } from './text';

/** The learner's answers: item id → a letter ('B') or the typed text. */
export type SetAnswers = Record<string, string>;

export const letterOf = (index: number) => String.fromCharCode(65 + index);

/** The options of an item as [letter, text]: its own (multiple choice) or the set's (matching). */
export const optionsOf = (set: ExamSet, item: ExamSetItem): { letter: string; text: string }[] =>
  (item.options ?? set.options?.map((o) => o.text) ?? []).map((text, i) => ({ letter: letterOf(i), text }));

export const isOpen = (set: ExamSet, item: ExamSetItem) => optionsOf(set, item).length === 0;

export const wordCount = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

/** Why an open answer got 0 although the learner wrote something. */
export type OpenVerdict = 'right' | 'wrong' | 'tooLong' | 'empty';

export const openVerdict = (item: ExamSetItem, value = ''): OpenVerdict => {
  const v = normalise(value);
  if (!v) return 'empty';
  if (item.maxWords && wordCount(value) > item.maxWords) return 'tooLong';
  const accepted = Array.isArray(item.answer) ? item.answer : [item.answer];
  return accepted.some((a) => normalise(a) === v) ? 'right' : 'wrong';
};

/** An open answer the key does not list, which the learner may count as right themselves (§3, decision 8). */
export const canSelfAccept = (set: ExamSet, item: ExamSetItem, value = ''): boolean =>
  isOpen(set, item) && !item.strict && openVerdict(item, value) === 'wrong';

export const isItemCorrect = (set: ExamSet, item: ExamSetItem, value = '', selfAccepted: readonly string[] = []): boolean => {
  if (isOpen(set, item)) return openVerdict(item, value) === 'right' || (selfAccepted.includes(item.id) && canSelfAccept(set, item, value));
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
