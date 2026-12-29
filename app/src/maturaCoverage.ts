import { allModules } from './data/modulesData';
import { languageUseExercisesByModule } from './data/languageUseExercises';
import { listeningSetsByModule } from './data/listening';
import { readingSetsByModule } from './data/reading';
import { EXERCISE_PASS_SCORE, GRAMMAR_PASS_SCORE, type ModuleProgress, type ProgressState } from './progress-context';
import type { MaturaModule } from './types';
import type { ExamLevel } from './users';
import { writingPromptsByModule } from './data/writingPrompts';
import { essayDone, essaysOf } from './writing';
import { questionItem } from './pictureAnchors';
import { marksComplete, oralTasksOf } from './speaking';
import { dayOf, daysBetween } from './time';

/** A part of the exam as the course covers it (Spec - Egzamin i luki §12.2, block 2). */
export type CoveragePart = 'listening' | 'reading' | 'language' | 'writing' | 'speaking';

export interface PartCoverage {
  part: CoveragePart;
  /** Tasks of this part at the level, in all topics. 0 means the course has none yet ("wkrótce"). */
  total: number;
  done: number;
  /** The first task not done yet that the learner can open, as a route for "Ćwicz"; undefined when there is none. */
  next?: string;
}

type Level = 'P' | 'R';

const part = (p: CoveragePart, items: { route: string; done: boolean }[], canOpen: (moduleId: string) => boolean): PartCoverage => ({
  part: p,
  total: items.length,
  done: items.filter((i) => i.done).length,
  next: items.find((i) => !i.done && canOpen(i.route.split('/')[0]))?.route,
});

interface CourseTask {
  /** Where "Ćwicz" leads. */
  route: string;
  done: boolean;
  /** The task itself, when the route points at a part of it. */
  target?: string;
}

// A set counts at the pass mark, as the "Zaliczone" chip on its card and the Środki exercises: a set checked at 0% is still to do.
const passed = (r: { best: number } | undefined) => (r?.best ?? 0) >= EXERCISE_PASS_SCORE;

/**
 * The module's test at a level is one task, passed at 80% of its questions. A saved result of a whole run settles the
 * basic part only: it does not say whether the extended questions were in the run. "Ćwicz" opens the first question not right yet.
 */
const testTask = (m: MaturaModule, level: Level, p: ModuleProgress | undefined): CourseTask[] => {
  const questions = m.testQuestions.filter((q) => q.level === level);
  if (questions.length === 0) return [];
  const open = questions.filter((q) => !p?.testTasks?.[q.id]?.correct);
  const right = (100 * (questions.length - open.length)) / questions.length;
  return [
    {
      route: `${m.id}/gramatyka/test/${(open[0] ?? questions[0]).id}`,
      target: `${m.id}/gramatyka/test`,
      done: right >= GRAMMAR_PASS_SCORE || (level === 'P' && (p?.test?.best ?? 0) >= GRAMMAR_PASS_SCORE),
    },
  ];
};

/** The tasks of one module at a level, by the part of the exam. */
const moduleTasks = (m: MaturaModule, level: Level, p: ModuleProgress | undefined): Record<'listening' | 'reading' | 'exercises' | 'test' | 'writing', CourseTask[]> => ({
  listening: (listeningSetsByModule[m.id] ?? []).filter((s) => s.level === level).map((s) => ({ route: `${m.id}/sluchanie/${s.id}`, done: passed(p?.listening?.[s.id]) })),
  reading: (readingSetsByModule[m.id] ?? []).filter((s) => s.level === level).map((s) => ({ route: `${m.id}/czytanie/${s.id}`, done: passed(p?.reading?.[s.id]) })),
  exercises: (languageUseExercisesByModule[m.id] ?? []).filter((e) => e.level === level).map((e) => ({ route: `${m.id}/srodki/${e.id}`, done: passed(p?.exercises?.[e.id]) })),
  test: testTask(m, level, p),
  writing: (writingPromptsByModule[m.id] ?? []).filter((w) => w.level === level).map((w) => ({ route: `${m.id}/pisanie/${w.id}`, done: essayDone(w, essaysOf(p, m.id)[w.id]) })),
});

// The oral exam has no level: the same tasks for everyone. Each counts once self-checked; notes alone do not.
// "Ćwicz" opens the first task not done, the picture at its first question without notes.
const oralTasks = (m: MaturaModule, p: ModuleProgress | undefined): CourseTask[] =>
  oralTasksOf(m.id).map((task) => {
    const checked = marksComplete(p?.speaking?.[task]?.marks);
    if (task !== 'opis') return { route: `${m.id}/${task}`, done: checked };
    const open = m.pictureDescriptions[0].examQuestions.find((q) => !p?.pictureNotes?.[q.questionNumber]?.trim());
    return { route: `${m.id}/opis-foto${open && !checked ? `/${questionItem(open.questionNumber)}` : ''}`, target: `${m.id}/opis-foto`, done: checked };
  });

const hasData = (v: unknown): boolean => (v && typeof v === 'object' ? Object.values(v).some(hasData) : !!v);

/** The tasks counted for a learner in one module: the basic level without the extended tasks, also for a learner who has not chosen one. */
export const courseTasks = (m: MaturaModule, state: ProgressState | undefined, level: ExamLevel | undefined): { target: string; done: boolean }[] => {
  const p = state?.modules[m.id];
  const levels: Level[] = level === 'rozszerzona' ? ['P', 'R'] : ['P'];
  return [...levels.flatMap((l) => Object.values(moduleTasks(m, l, p)).flat()), ...oralTasks(m, p)].map((x) => ({ target: x.target ?? x.route, done: x.done }));
};

export interface TaskCount {
  done: number;
  total: number;
  /** Anything saved in the module, passed or not. */
  started: boolean;
}

/**
 * The tasks of a module a learner has passed, for the teacher's pages: "8 z 34". The same tasks as in the learner's
 * "Części egzaminu" (courseCoverage).
 */
export const moduleTaskCount = (m: MaturaModule, state: ProgressState | undefined, level: ExamLevel | undefined): TaskCount => {
  const tasks = courseTasks(m, state, level);
  return { done: tasks.filter((x) => x.done).length, total: tasks.length, started: hasData(state?.modules[m.id]) };
};

/** What the course has for each part at a level, and how much of it the learner did. */
export const courseCoverage = (level: Level, state: ProgressState | undefined, canOpen: (moduleId: string) => boolean = () => true): PartCoverage[] => {
  const modules = allModules.map((m) => moduleTasks(m, level, state?.modules[m.id]));
  return [
    part('listening', modules.flatMap((m) => m.listening), canOpen),
    part('reading', modules.flatMap((m) => m.reading), canOpen),
    // Środki are the section's exercises and the topic test (§15): the section is basic, R practice is in the test (§3, decision 7).
    part('language', modules.flatMap((m) => [...m.exercises, ...m.test]), canOpen),
    part('writing', modules.flatMap((m) => m.writing), canOpen),
    part('speaking', allModules.flatMap((m) => oralTasks(m, state?.modules[m.id])), canOpen),
  ];
};

/** Calendar days in Warsaw from today to an ISO date: 0 on the day itself, undefined once it has passed. */
export const daysTo = (isoDate: string, now = Date.now()): number | undefined => {
  const days = daysBetween(dayOf(new Date(now)), isoDate);
  return days >= 0 ? days : undefined;
};
