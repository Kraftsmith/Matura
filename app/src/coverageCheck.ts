import type { ListeningFormat, ListeningSet, MaturaModule, QuestionType, ReadingFormat, ReadingSet, RolePlayTask, StimulusTask, WritingPrompt, WritingType } from './types';
import { allModules } from './data/modulesData';
import { listeningSetsByModule } from './data/listening';
import { readingSetsByModule } from './data/reading';
import { writingPromptsByModule } from './data/writingPrompts';
import { rolePlayByModule, stimulusByModule, validateSpeaking } from './data/speaking';
import { PASSAGE_GAP } from './testOrder';
import { validateWritingPrompts } from './writing';

/**
 * Topics whose content is finished and read by Antigravity. From then on a topic below the minimum of
 * Spec - Egzamin i luki §5 stops the build; for the other topics the build prints what is missing (§17, criteria 1 and 2).
 */
export const coverageComplete: string[] = [
  'czlowiek', 'miejsce-zamieszkania', 'edukacja', 'praca', 'zycie-prywatne', 'zywienie', 'zakupy',
  'podroze', 'kultura', 'sport', 'zdrowie', 'nauka-technika', 'przyroda', 'panstwo-spoleczenstwo',
];

/** The formats of §5 that the course must give at least three times on their level. */
export const REQUIRED_FORMATS = {
  listening: { P: ['speakers', 'multiple-choice', 'open-gaps'], R: ['multiple-choice', 'speakers', 'sentence-completion'] } as Record<'P' | 'R', ListeningFormat[]>,
  reading: { P: ['headings', 'matching', 'multiple-choice', 'gapped-text', 'open-gaps'], R: ['matching', 'gapped-text', 'multiple-choice'] } as Record<'P' | 'R', ReadingFormat[]>,
  test: {
    P: ['closest-meaning', 'one-word-two-sentences', 'open-cloze', 'word-bank-form', 'word-formation', 'key-word-transformation', 'translation', 'grammaticalisation', 'lexical-set'],
    R: ['cloze-abcd', 'word-formation', 'word-bank-form', 'words-in-brackets', 'key-word-transformation', 'translation', 'grammaticalisation', 'lexical-set'],
  } as Record<'P' | 'R', QuestionType[]>,
};
const FORMAT_MIN = 3;
/** Writing: each P text type in at least 4 tasks, each R type in at least 6 topics (§5). */
const WRITING_MIN: Record<WritingType, number> = { 'E-mail': 4, 'Wpis na blogu': 4, 'Wpis na forum': 4, Rozprawka: 6, Artykuł: 6, 'List formalny': 6 };

export interface CourseData {
  modules: MaturaModule[];
  listening: Record<string, ListeningSet[]>;
  reading: Record<string, ReadingSet[]>;
  writing: Record<string, WritingPrompt[]>;
  /** Oral tasks 1 and 3 by topic. */
  rolePlay: Record<string, RolePlayTask>;
  stimulus: Record<string, StimulusTask>;
}

const courseData: CourseData = { modules: allModules, listening: listeningSetsByModule, reading: readingSetsByModule, writing: writingPromptsByModule, rolePlay: rolePlayByModule, stimulus: stimulusByModule };

const count = <T extends { level: 'P' | 'R' }>(list: T[], level: 'P' | 'R') => list.filter((x) => x.level === level).length;

/** What one topic lacks against the minimum of §5. */
export const missingInTopic = (m: MaturaModule, data: CourseData = courseData): string[] => {
  const out: string[] = [];
  const need = (have: number, min: number, what: string) => { if (have < min) out.push(`${what} ${have}/${min}`); };
  const listening = data.listening[m.id] ?? [];
  const reading = data.reading[m.id] ?? [];
  const writing = data.writing[m.id] ?? [];
  need(count(listening, 'P'), 1, 'słuchanie P');
  need(count(listening, 'R'), 1, 'słuchanie R');
  need(count(reading, 'P'), 2, 'czytanie P');
  need(count(reading, 'R'), 1, 'czytanie R');
  need(count(m.testQuestions, 'P'), 13, 'test P');
  need(count(m.testQuestions, 'R'), 14, 'test R');
  need(count(writing, 'P'), 1, 'pisanie P');
  need(count(writing, 'R'), 1, 'pisanie R');
  if (!m.pictureDescriptions?.length) out.push('mówienie: zadanie 2');
  if (!data.rolePlay[m.id]) out.push('mówienie: zadanie 1');
  if (!data.stimulus[m.id]) out.push('mówienie: zadanie 3');
  return out;
};

/** Formats of §5 that appear fewer than three times on their level across the course. */
export const formatShortfalls = (data: CourseData = courseData): string[] => {
  const out: string[] = [];
  const tally = (part: string, level: 'P' | 'R', formats: readonly string[], seen: string[]) => {
    for (const f of formats) {
      const n = seen.filter((s) => s === f).length;
      if (n < FORMAT_MIN) out.push(`${part} ${level} ${f}: ${n}/${FORMAT_MIN}`);
    }
  };
  for (const level of ['P', 'R'] as const) {
    tally('słuchanie', level, REQUIRED_FORMATS.listening[level], Object.values(data.listening).flat().filter((s) => s.level === level).map((s) => s.format));
    tally('czytanie', level, REQUIRED_FORMATS.reading[level], Object.values(data.reading).flat().filter((s) => s.level === level).map((s) => s.format));
    tally('test', level, REQUIRED_FORMATS.test[level], data.modules.flatMap((m) => m.testQuestions.filter((q) => q.level === level).map((q) => q.type)));
  }
  const writingTypes = Object.values(data.writing).flat().flatMap((p) => (p.level === 'P' ? [p.type] : p.topics.map((t) => t.type)));
  for (const [type, min] of Object.entries(WRITING_MIN)) {
    const n = writingTypes.filter((t) => t === type).length;
    if (n < min) out.push(`pisanie ${type}: ${n}/${min}`);
  }
  return out;
};

/**
 * The build's coverage check (§17, criteria 1 and 2): errors for finished topics and, once all 14 are finished,
 * for formats below three; warnings for everything else, so the app builds after every stage.
 */
export const coverageReport = (complete: readonly string[] = coverageComplete, data: CourseData = courseData) => {
  const errors: string[] = [];
  const warnings: string[] = [];
  for (const m of data.modules) {
    const missing = missingInTopic(m, data);
    if (!missing.length) continue;
    (complete.includes(m.id) ? errors : warnings).push(`${m.id}: ${missing.join(', ')}`);
  }
  for (const id of complete) if (!data.modules.some((m) => m.id === id)) errors.push(`coverageComplete: unknown topic ${id}`);
  const formats = formatShortfalls(data);
  const allComplete = data.modules.every((m) => complete.includes(m.id));
  if (formats.length) (allComplete ? errors : warnings).push(`formaty poniżej minimum (§5): ${formats.join('; ')}`);
  return { errors, warnings };
};

/** Broken topic-test tasks: no key, a key off the options or over the word limit, a passage whose gaps do not match its tasks. They stop the build always (§17, criterion 1). */
export const validateTopicTests = (modules: MaturaModule[] = allModules): string[] => {
  const problems: string[] = [];
  for (const m of modules) {
    const ids = new Set<string>();
    for (const t of m.testQuestions) {
      const where = `${m.id}/${t.id}`;
      if (ids.has(t.id)) problems.push(`${where}: duplicate id`);
      ids.add(t.id);
      if (!t.correctAnswers.length || t.correctAnswers.some((a) => !a.trim())) problems.push(`${where}: no answer key`);
      if (t.options?.length && !t.correctAnswers.every((a) => t.options!.includes(a))) problems.push(`${where}: key not among the options`);
      if (['multiple-choice', 'closest-meaning', 'cloze-abcd'].includes(t.type) && !t.options?.length) problems.push(`${where}: a closed task without options`);
      if (t.type === 'closest-meaning' && !t.highlight) problems.push(`${where}: no highlighted fragment`);
      if (t.type === 'one-word-two-sentences' && t.sentences?.length !== 2) problems.push(`${where}: needs two sentences`);
      if (t.type === 'lexical-set' && t.sentences?.length !== 3) problems.push(`${where}: needs three sentences`);
      if ((t.type === 'words-in-brackets' || t.type === 'grammaticalisation') && !t.words?.length) problems.push(`${where}: no words to use`);
      if (t.passageId && !m.testPassages?.some((p) => p.id === t.passageId)) problems.push(`${where}: unknown passage ${t.passageId}`);
      if (['open-cloze', 'word-bank-form', 'cloze-abcd'].includes(t.type) && !t.passageId) problems.push(`${where}: a text task without a passage`);
      if (t.maxWords && t.correctAnswers.some((a) => a.trim().split(/\s+/).length > t.maxWords!)) problems.push(`${where}: a key longer than the word limit`);
    }
    for (const p of m.testPassages ?? []) {
      const gaps = [...p.body.matchAll(PASSAGE_GAP)].map((g) => g[1]);
      const tasks = m.testQuestions.filter((t) => t.passageId === p.id).map((t) => t.id);
      if (gaps.join() !== tasks.join()) problems.push(`${m.id}/${p.id}: gaps ${gaps.join()} do not match tasks ${tasks.join()}`);
      if (p.words && p.words.length <= tasks.length) problems.push(`${m.id}/${p.id}: the word box needs an extra word`);
    }
  }
  return problems;
};

/** Writing tasks checked against the list of all 14 topics, so a misspelt or missing topic stops the build. */
export const validateWriting = (byModule: Record<string, WritingPrompt[]> = writingPromptsByModule, modules: MaturaModule[] = allModules): string[] =>
  validateWritingPrompts(byModule, modules.map((m) => m.id));

/** Oral tasks 1 and 3 checked against the list of all 14 topics (§17, criterion 1). */
export const validateOral = (modules: MaturaModule[] = allModules): string[] => validateSpeaking(modules.map((m) => m.id));

/** The lessons of the modules: loaded by the build together with the checks above. */
export { validateUnits } from './unitsCheck';
export { validateHandbook } from './grammarHandbook';
