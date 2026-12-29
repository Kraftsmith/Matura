import type { ExamItem, ExamKey, ExamTask } from '../../../src/exam/types.js';
import type { ExamPaper } from './paper.js';

// The same rule as isWrongLanguage in src/listeningCheck.ts; src/exam/parity.test.ts keeps the two equal.

const wordsOf = (s: string) => s.toLowerCase().match(/\p{L}{2,}/gu) ?? [];
const POLISH_LETTERS = /[ąćęłńóśźż]/;
/** Short words of both languages: they tell nothing. */
const SHARED = new Set(['to', 'on', 'no', 'do', 'we', 'my', 'by', 'was', 'ale', 'co']);
const ENGLISH = new Set(['the', 'an', 'of', 'and', 'is', 'are', 'were', 'in', 'at', 'for', 'with', 'from', 'it', 'he', 'she', 'they', 'you', 'his', 'her', 'their', 'this', 'that', 'not', 'be', 'has', 'have', 'had', 'will', 'can']);
const POLISH = new Set(['na', 'po', 'od', 'dla', 'przez', 'przy', 'oraz', 'lub', 'albo', 'nie', 'jest', 'jak', 'tak', 'czy', 'ze', 'ich', 'jej', 'jego']);

/** The English words of a task: `all`, and `common`, those written in lower case somewhere (so not names). */
const englishOf = (paper: ExamPaper, task: ExamTask) => {
  const source = [
    ...(task.texts ?? []).flatMap((t) => [t.title ?? '', t.body]),
    ...paper.recordings.filter((r) => r.task === task.n).flatMap((r) => r.texts.flatMap((t) => t.lines.map((l) => l.text))),
  ].join(' ');
  const found = source.match(/\p{L}{2,}/gu) ?? [];
  const common = found.filter((w) => w === w.toLowerCase()).flatMap((w) => [w, w.normalize('NFD').replace(/\p{M}/gu, '')]);
  return { all: new Set(found.map((w) => w.toLowerCase())), common: new Set(common) };
};

/** An answer in the language the instruction does not ask for: 0 points, and the learner cannot count it. */
export const isWrongLanguage = (paper: ExamPaper, task: ExamTask, item: ExamItem, key: ExamKey, value: string): boolean => {
  // In a language task everything is English and nothing is counted by the learner: a wrong answer is just wrong.
  if (!item.open || task.part === 'language') return false;
  const known = new Set(wordsOf([key.answer].flat().join(' ')));
  const words = wordsOf(value).filter((w) => !SHARED.has(w) && !known.has(w));
  if (!words.length) return false;
  const polishLetters = words.some((w) => POLISH_LETTERS.test(w));
  const english = englishOf(paper, task);
  if (item.open.lang === 'pl') return !polishLetters && 2 * words.filter((w) => ENGLISH.has(w) || english.common.has(w)).length >= words.length;
  if (polishLetters) return true;
  const polish = new Set(wordsOf(`${task.instructionPl} ${key.explanationPl}`).filter((w) => !english.all.has(w)));
  return 2 * words.filter((w) => POLISH.has(w) || polish.has(w)).length >= words.length;
};
