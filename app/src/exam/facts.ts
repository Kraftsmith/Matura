import { examFacts, type ExamFactId } from '../data/exam';
import type { UiLang } from '../i18n';
import type { ExamItem, ExamLevel, ExamPart, ExamTask } from './types';

export const PARTS: ExamPart[] = ['listening', 'reading', 'language', 'writing'];

const num = (id: ExamFactId) => parseInt(examFacts[id].value, 10);
/** 30% of the points; our arithmetic on two facts. */
const thresholdOf = (points: ExamFactId) => Math.ceil((num(points) * num('passThreshold')) / 100);

export interface LevelFacts {
  minutes: number;
  points: number;
  /** null: the extended level has no threshold in 2027. */
  threshold: number | null;
  parts: Record<ExamPart, number>;
}

export const LEVEL_FACTS: Record<ExamLevel, LevelFacts> = {
  P: { minutes: num('ppMinutes'), points: num('ppPoints'), threshold: thresholdOf('ppPoints'), parts: { listening: num('ppListening'), reading: num('ppReading'), language: num('ppLanguage'), writing: num('ppWriting') } },
  R: { minutes: num('prMinutes'), points: num('prPoints'), threshold: null, parts: { listening: num('prListening'), reading: num('prReading'), language: num('prLanguage'), writing: num('prWriting') } },
};
/** '100–150' */
export const WRITING_WORDS: Record<ExamLevel, string> = { P: examFacts.ppWritingWords.value.replace(/\s.*/, ''), R: examFacts.prWritingWords.value.replace(/\s.*/, '') };
export const LETTERS = 'ABCDEFGH';
/** A letter with the words it stands for; an open answer as it was typed. */
export const answerText = (task: ExamTask, item: ExamItem, answer: string): string => {
  if (item.open) return answer;
  const i = LETTERS.indexOf(answer);
  const words = (item.options ?? task.options)?.[i] ?? task.texts?.[i]?.title;
  return words ? `${answer}  ${words}` : answer;
};
/** The place of an item on the page, for links to it. */
export const itemAnchor = (id: string) => `q-${id}`;
export const ORAL_POINTS = num('oralPoints');
export const ORAL_THRESHOLD = thresholdOf('oralPoints');
export const PASS_PERCENT = examFacts.passThreshold.value;

const locale = (lang: UiLang) => (lang === 'en' ? 'en-GB' : 'pl-PL');
const at = (day: string) => new Date(`${day}T12:00:00`);
/** "6 maja"; a timestamp or a plain date. */
export const dayMonth = (iso: string, lang: UiLang) => (iso.length === 10 ? at(iso) : new Date(iso)).toLocaleDateString(locale(lang), { day: 'numeric', month: 'long' });
/** "6–31 maja" */
export const dayRange = (from: string, to: string, lang: UiLang) => new Intl.DateTimeFormat(locale(lang), { day: 'numeric', month: 'long' }).formatRange(at(from), at(to));
/** "18:40" */
export const hourMinute = (iso: string, lang: UiLang) => new Date(iso).toLocaleTimeString(locale(lang), { hour: '2-digit', minute: '2-digit' });

/** Seconds as "1:28:05". */
export const clock = (seconds: number): string => {
  const s = Math.max(0, Math.floor(seconds));
  const two = (n: number) => String(n).padStart(2, '0');
  return `${Math.floor(s / 3600)}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`;
};
