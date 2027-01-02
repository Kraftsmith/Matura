import { gapsDoneAt } from './answered';
import { learnersHaveUnits, UNIT_SECTIONS, type CourseUnit, type UnitSection } from './data/courseUnits';
import { allModules } from './data/modulesData';
import { vocabularyExercisesByText } from './data/vocabularyExercises';
import { writingPromptsByModule } from './data/writingPrompts';
import { moduleTargets, parseTarget, targetKind, targetLevel, targetString, type CourseTarget } from './courseTargets';
import type { ModuleProgress, ProgressState } from './progress-context';
import { pictureOf, pictureWorkKey } from './pictureAnchors';
import { marksComplete } from './speaking';
import { exerciseTarget, testExercises, type TestExercise } from './testOrder';
import type { MaturaModule } from './types';
import { unitsOf } from './units';
import type { ExamLevel } from './users';
import { countWords, essayDone, essaysOf } from './writing';

/** A task the dashboard may send the learner to, with its place in the course. */
export interface CourseStep {
  target: string;
  moduleId: string;
  /** The lesson and its section; none in a module whose lessons learners do not see yet. */
  unit?: CourseUnit;
  section?: UnitSection;
}

/** The first row of "Co dalej" (spec Dashboard, DB-15.0, DB-20.0). */
export interface NextStep extends CourseStep {
  /** No task was ever started: the button says "Zacznij". */
  isNew: boolean;
}

/** What the saved work says about a task. */
interface Trace {
  /** Finished at least once, whatever the result. */
  done: boolean;
  /** Left in the middle: a first attempt, or another one. */
  open: boolean;
  /** When it was last worked on; without a time there was no work, or none that can be placed. */
  at?: string;
}

interface Step extends CourseStep {
  level?: string;
  trace: (p: ModuleProgress) => Trace;
}

const NO_TRACE: Trace = { done: false, open: false };
const latest = (times: (string | undefined)[]): string | undefined => times.filter((x) => !!x).sort().at(-1);

/** Work on an exercise whose answers are kept together. `doneAt`: an earlier attempt that was finished. */
const exerciseTrace = (work: { checked: boolean; at: string } | undefined, values: string[], doneAt: string | undefined): Trace => {
  const typed = values.some((v) => v?.trim());
  // The key shown over an empty exercise closes it too.
  const touched = !!work && (typed || work.checked);
  return { done: !!doneAt || !!work?.checked, open: touched && !work.checked, at: latest([doneAt, touched ? work.at : undefined]) };
};

/**
 * An exercise of the module test. Its run has no time of its own, so what was only typed cannot be placed; every checked
 * question has one. A question checked before that has the time of the finished test. "Check all" used to mark the
 * empty ones too: those were not answered.
 */
const testTrace = (p: ModuleProgress, { questions }: TestExercise): Trace => {
  const inRun = questions.filter(({ id }) => p.testWork?.checked[id] && p.testWork.answers[id]?.trim());
  const tried = questions.filter((q) => p.testTasks?.[q.id] || inRun.includes(q));
  const done = tried.length === questions.length;
  return { done, open: done ? inRun.length > 0 && inRun.length < questions.length : tried.length > 0, at: latest(tried.map(({ id }) => p.testTasks?.[id]?.lastAt ?? p.test?.lastAt)) };
};

/** How to read the work on a task; undefined for a page the site cannot tell is done: a rule, a text without an exercise, a deck. */
const traceOf = (module: MaturaModule, t: CourseTarget): Step['trace'] | undefined => {
  const item = t.item ?? '';
  if (t.section === 'opis-foto' || t.section === 'rola' || t.section === 'material') {
    const key = t.section === 'opis-foto' ? pictureWorkKey(pictureOf(module, t.item)) : t.section;
    return (p) => {
      const work = p.speaking?.[key];
      if (!work?.marks.some(Boolean)) return NO_TRACE;
      const done = marksComplete(work.marks);
      return { done, open: !done, at: work.at };
    };
  }
  if (t.section === 'pisanie') {
    const prompt = writingPromptsByModule[module.id]?.find((x) => x.id === item);
    if (!prompt) return undefined;
    return (p) => {
      const essay = essaysOf(p, module.id)[item];
      if (!essay || countWords(essay.text) === 0) return NO_TRACE;
      const done = essayDone(prompt, essay);
      return { done, open: !done, at: essay.at };
    };
  }
  if (t.section === 'slownictwo')
    return vocabularyExercisesByText[item] && ((p) => exerciseTrace(p.gapWork?.[item], p.gapWork?.[item]?.values ?? [], gapsDoneAt(p.gapWork?.[item])));
  const sets = { srodki: ['exerciseWork', 'exercises'], czytanie: ['readingWork', 'reading'], sluchanie: ['listeningWork', 'listening'] } as const;
  if (targetKind(t) !== 'exercise') return undefined;
  const [work, result] = sets[t.section as keyof typeof sets];
  return (p) => exerciseTrace(p[work]?.[item], Object.values(p[work]?.[item]?.answers ?? {}), p[result]?.[item]?.lastAt);
};

const stepFor = (module: MaturaModule, target: CourseTarget, place: Pick<Step, 'unit' | 'section'> = {}): Step[] => {
  const trace = traceOf(module, target);
  return trace ? [{ ...place, target: targetString(target), moduleId: module.id, level: targetLevel(module, target), trace }] : [];
};

const testStep = (module: MaturaModule, e: TestExercise, place: Pick<Step, 'unit' | 'section'> = {}): Step => ({
  ...place,
  target: exerciseTarget(module.id, e),
  moduleId: module.id,
  level: e.level,
  trace: (p) => testTrace(p, e),
});

/** The tasks of a module in the order of its pages: lesson by lesson, or tab by tab while the lessons are not open. */
const stepsOf = (module: MaturaModule): Step[] => {
  const exercises = testExercises(module);
  if (!learnersHaveUnits(module.id))
    return moduleTargets(module.id).flatMap((t) => {
      const exercise = t.task && exercises.find((e) => e.id === t.task);
      return exercise ? [testStep(module, exercise)] : stepFor(module, t);
    });
  return unitsOf(module.id).flatMap((unit) =>
    UNIT_SECTIONS.flatMap((section) => {
      const targets = unit.sections[section];
      // An exercise stands where its questions do: after its rule, or after the other tasks of the section.
      const here = exercises.filter((e) => targets.includes(exerciseTarget(module.id, e.questions[0])));
      const rules = targets.map((target) => target.split('/')[2]);
      const byRule = section === 'grammar' ? [...here].sort((a, b) => rules.indexOf(a.rule?.id ?? '') - rules.indexOf(b.rule?.id ?? '')) : here;
      const own = targets.flatMap((target) => {
        const t = parseTarget(target);
        return t && !t.task ? stepFor(module, t, { unit, section }) : [];
      });
      return [...own, ...byRule.map((e) => testStep(module, e, { unit, section }))];
    }),
  );
};

let all: Step[] | undefined;
/** Every task of the course in order. The content does not change while the page is open. */
const courseSteps = (): Step[] => (all ??= allModules.flatMap(stepsOf));

/** The tasks a learner may be sent to, in order: of their level and in modules they can open. */
const stepsFor = (level: ExamLevel | undefined, canOpen: (moduleId: string) => boolean): Step[] =>
  courseSteps().filter((s) => (level === 'rozszerzona' || s.level !== 'R') && canOpen(s.moduleId));

/** The same list without the reading of the work, for the checks of the order. */
export const offeredSteps = (level: ExamLevel | undefined, canOpen: (moduleId: string) => boolean): CourseStep[] => stepsFor(level, canOpen).map(plain);

const plain = ({ target, moduleId, unit, section }: Step): CourseStep => ({ target, moduleId, unit, section });

/**
 * Where the learner goes on: the task worked on last, while it is not finished; else the next one not done after it,
 * through the lesson, the module and the modules that follow; else whatever was skipped, from the beginning.
 * Undefined when everything is done.
 */
export const nextStep = (state: ProgressState | undefined, level: ExamLevel | undefined, canOpen: (moduleId: string) => boolean): NextStep | undefined => {
  const read = (s: Step): Trace => {
    const p = state?.modules[s.moduleId];
    return p ? s.trace(p) : NO_TRACE;
  };
  const steps = stepsFor(level, canOpen).map((step) => ({ step, trace: read(step) }));
  let last = -1;
  steps.forEach(({ trace: { at } }, i) => {
    if (at && at >= (steps[last]?.trace.at ?? '')) last = i;
  });
  const found = steps[last]?.trace.open ? steps[last] : [...steps.slice(last + 1), ...steps.slice(0, last + 1)].find(({ trace }) => !trace.done);
  if (!found) return undefined;
  // Work in a module that is closed by now, or of another level, is work all the same.
  const isNew = last < 0 && !courseSteps().some((s) => {
    const { done, open } = read(s);
    return done || open;
  });
  return { ...plain(found.step), isNew };
};
