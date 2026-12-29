import type { ElementMark, MaturaModule } from './types';
import { rolePlayByModule, stimulusByModule } from './data/speaking';
import { allModules } from './data/modulesData';
import type { WorkAnswer } from './progressSummary';
import { pictureOf, type PictureWorkKey } from './pictureAnchors';

/** The three oral tasks as the progress stores them. */
export type OralTask = 'rola' | 'opis' | 'material';
/** What a self-check is kept under: the task, or one picture of a lesson. */
export type OralWorkKey = OralTask | PictureWorkKey;
export const ORAL_TASKS: readonly OralTask[] = ['rola', 'opis', 'material'];

/**
 * Times of the oral tasks in seconds (Informator 2024/2025, s. 9–10): the reading time is part of the task's time.
 * Task 2 has no time to read: the examiner says "Describe the picture" and the 3 minutes start.
 */
export const ORAL_TIMES: Record<OralTask, { read: number; total: number }> = {
  rola: { read: 30, total: 240 },
  opis: { read: 0, total: 180 },
  material: { read: 60, total: 300 },
};

/** "Rozmowa wstępna": about two minutes (Informator 2024/2025, s. 9). */
export const WARM_UP_SECONDS = 120;

/** The maximum of sprawność komunikacyjna for one task (Informator 2024/2025, s. 11). */
export const COMMUNICATION_MAX = 6;

/**
 * TABELA A (Informator 2024/2025, s. 11): points for sprawność komunikacyjna from how many of the four points the
 * candidate addressed at all (rows) and how many of those were developed (columns). Developed points count as addressed.
 */
const TABELA_A: Record<number, number[]> = {
  // addressed: points by number developed 0, 1, 2…
  4: [2, 3, 4, 5, 6],
  3: [1, 2, 3, 4],
  2: [1, 2, 3],
  1: [0, 1],
  0: [0],
};

/** The examiner's points for the four marks, before TABELA B (help the examiner had to give) takes any off. */
export const communicationScore = (marks: readonly ElementMark[]): number => {
  const developed = marks.filter((m) => m === 'developed').length;
  const addressed = developed + marks.filter((m) => m === 'addressed').length;
  return TABELA_A[Math.min(addressed, 4)]?.[Math.min(developed, addressed)] ?? 0;
};

/**
 * The other 12 of the 30 points: the examiner's marks for the whole performance (Informator 2024/2025, s. 10–12).
 * Only the mock exam counts them.
 */
export const ORAL_LANGUAGE_CRITERIA = { range: 4, accuracy: 4, pronunciation: 2, fluency: 2 } as const;

/** The learner's self-check of one oral task. */
export interface SpeakingWork {
  /** Four marks, in the order of the task's points. */
  marks: ElementMark[];
  at: string;
}

/** The 30 points of the oral exam: the three tasks in order, then the language of the whole performance. */
export interface OralPoints {
  tasks: number[];
  range: number;
  accuracy: number;
  pronunciation: number;
  fluency: number;
}

/** One finished mock oral exam: the drawn tasks and the learner's points. */
export interface OralMockResult {
  at: string;
  /** `marks`: in the results from before all 30 points were given, four marks for a task and nothing for the language. */
  tasks: { task: OralTask; moduleId: string; marks?: ElementMark[] }[];
  points?: OralPoints;
  /** What the teacher gave; it counts instead of the learner's own points. Kept apart from the learner's work on the server. */
  teacher?: OralPoints;
}

/** Marks to start a self-check from. */
export const emptyMarks = (): ElementMark[] => ['none', 'none', 'none', 'none'];

/** All four points marked: the score can be shown. */
export const marksComplete = (marks: readonly (ElementMark | null | undefined)[] | undefined): marks is ElementMark[] => !!marks && marks.length === 4 && marks.every(Boolean);

/** The oral tasks a topic has: task 2 always, tasks 1 and 3 once written. */
export const oralTasksOf = (moduleId: string): OralTask[] =>
  ORAL_TASKS.filter((t) => t === 'opis' || (t === 'rola' ? !!rolePlayByModule[moduleId] : !!stimulusByModule[moduleId]));

/** The route section of an oral task. */
export const oralSection = (t: OralTask) => (t === 'opis' ? 'opis-foto' : t);

/** The random number source of the draw; tests pass their own. */
export type Rng = () => number;

const pick = <T>(list: readonly T[], rng: Rng): T => list[Math.min(list.length - 1, Math.floor(rng() * list.length))];

/**
 * "Losowanie zestawu" (§7.5): tasks 1, 2 and 3 from the topics open to the learner, three different topics where
 * possible. Undefined when no open topic has all three tasks' content in any combination.
 */
export const drawOralSet = (openModules: readonly MaturaModule[], rng: Rng = Math.random): { task: OralTask; moduleId: string }[] | undefined => {
  const withTask = (t: OralTask) => openModules.filter((m) => oralTasksOf(m.id).includes(t)).map((m) => m.id);
  const pools = ORAL_TASKS.map(withTask);
  if (pools.some((p) => !p.length)) return undefined;
  const used = new Set<string>();
  return ORAL_TASKS.map((task, i) => {
    const fresh = pools[i].filter((id) => !used.has(id));
    const moduleId = pick(fresh.length ? fresh : pools[i], rng);
    used.add(moduleId);
    return { task, moduleId };
  });
};

/** Two of the four questions of task 3, as the examiner picks them (Informator 2024/2025, s. 50): different, in their order. */
export const pickTwoQuestions = (rng: Rng = Math.random): [number, number] => {
  const first = Math.floor(rng() * 4) % 4;
  let second = Math.floor(rng() * 3) % 3;
  if (second >= first) second += 1;
  return first < second ? [first, second] : [second, first];
};

export const oralSum = (p: OralPoints): number => p.tasks.reduce((a, b) => a + b, 0) + p.range + p.accuracy + p.pronunciation + p.fluency;

/** The points of each task of a mock, the teacher's first. */
export const oralTaskPoints = (r: OralMockResult): number[] => (r.teacher ?? r.points)?.tasks ?? r.tasks.map((t) => communicationScore(t.marks ?? []));

/** The result of a mock: out of 30, or out of 18 for an old one without the language. */
export const oralScore = (r: OralMockResult): { points: number; max: number } => {
  const given = r.teacher ?? r.points;
  const tasks = COMMUNICATION_MAX * r.tasks.length;
  return given ? { points: oralSum(given), max: tasks + Object.values(ORAL_LANGUAGE_CRITERIA).reduce((a, b) => a + b, 0) } : { points: oralTaskPoints(r).reduce((a, b) => a + b, 0), max: tasks };
};

/** Some questions of the rozmowa wstępna, different ones each time. */
export const pickWarmUp = <T>(pool: readonly T[], n: number, rng: Rng = Math.random): T[] => {
  const left = [...pool];
  const out: T[] = [];
  while (out.length < n && left.length) out.push(left.splice(Math.floor(rng() * left.length) % left.length, 1)[0]);
  return out;
};

/** Format of a countdown: 4:00, 0:30. */
export const clock = (seconds: number): string => `${Math.floor(Math.max(0, seconds) / 60)}:${String(Math.max(0, seconds) % 60).padStart(2, '0')}`;

/** The learner's marks in Polish, as the teacher reads them in homework and in the learner's work. */
const MARK_PL: Record<ElementMark, string> = { none: 'Nie poruszył(a)', addressed: 'Odniósł/odniosła się', developed: 'Rozwinął/rozwinęła' };

/** The four parts of an oral task of a topic, in Polish, for the teacher's view. */
export const oralElementLabels = (moduleId: string, task: OralTask, pictureId?: string): string[] => {
  if (task === 'rola') return rolePlayByModule[moduleId]?.elementsPl ?? [];
  if (task === 'material') return ['Wybór i uzasadnienie', 'Odrzucenie pozostałych propozycji', 'Pytanie 1', 'Pytanie 2'];
  const module = allModules.find((m) => m.id === moduleId);
  const questions = module ? pictureOf(module, pictureId).examQuestions.slice(0, 3) : [];
  return ['Opis ilustracji', ...questions.map((q) => q.questionText)];
};

/** A self-check as work the teacher sees (Spec - Egzamin i luki §15): the four marks, then the points by TABELA A. */
export const oralWorkAnswers = (moduleId: string, task: OralTask, work: SpeakingWork | undefined, pictureId?: string): WorkAnswer[] => {
  if (!marksComplete(work?.marks)) return [];
  const labels = oralElementLabels(moduleId, task, pictureId);
  return [
    ...work.marks.map((m, i) => ({ label: labels[i] ?? String(i + 1), answer: MARK_PL[m] })),
    { label: 'Samoocena (sprawność komunikacyjna)', answer: `${communicationScore(work.marks)}/${COMMUNICATION_MAX} pkt` },
  ];
};
