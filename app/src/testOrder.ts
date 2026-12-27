import { unitsByModule, type CourseUnit } from './data/courseUnits';
import type { GrammarRule, MaturaModule, TensePart, TestPassage, TestQuestion } from './types';

/** Tasks that check one rule, the tasks of one text, or the trailing ones that belong to none. */
export interface TaskGroup {
  rule?: GrammarRule;
  passage?: TestPassage;
  questions: TestQuestion[];
}

/**
 * The topic test as it is shown: tasks grouped by the rule they check, in the order of the rules; then the texts
 * with gaps, each with its tasks; the rest last.
 */
export const groupTasks = (questions: TestQuestion[], rules: GrammarRule[], passages: TestPassage[] = []): TaskGroup[] => {
  const inPassage = (q: TestQuestion) => passages.some((p) => p.id === q.passageId);
  const loose = questions.filter((q) => !inPassage(q));
  const ruleGroups: TaskGroup[] = rules.length
    ? [
        ...rules.map((rule) => ({ rule, questions: loose.filter((q) => q.grammarRef?.ruleId === rule.id) })),
      ]
    : [];
  const passageGroups: TaskGroup[] = passages.map((passage) => ({ passage, questions: questions.filter((q) => q.passageId === passage.id) }));
  const rest = rules.length ? loose.filter((q) => !rules.some((r) => r.id === q.grammarRef?.ruleId)) : loose;
  return [...ruleGroups, ...passageGroups, { questions: rest }].filter((g) => g.questions.length > 0);
};

type TestModule = Pick<MaturaModule, 'id' | 'testQuestions' | 'grammarRules' | 'testPassages'>;

/**
 * Questions of the test done together, on one card of a lesson: this is what a teacher sets as homework, never one
 * question of it. An exercise has one level, so a basic-level learner is never given extended questions with the others,
 * and one kind of answer: every question is a choice or every one is typed.
 */
export interface TestExercise {
  /** The last part of its address, "cw-gram-3-p-wybor": no question of a test has an id like it. */
  id: string;
  level: 'P' | 'R';
  answer: 'choice' | 'typed';
  /** Its twin asks the same things with the other kind of answer: their names need it. */
  hasTwin?: boolean;
  rule?: GrammarRule;
  /** On the page of a tense: the part the exercise stands after. */
  part?: TensePart;
  passage?: TestPassage;
  /** The lesson, for the questions that belong to no rule and no text. */
  unit?: CourseUnit;
  questions: TestQuestion[];
}

const EXERCISE_PREFIX = 'cw-';
/** The questions without a rule or a text, in a module that has no lessons yet. */
const REST = 'inne';
const PARTS: TensePart[] = ['use', 'form', 'exceptions'];

const ANSWER_SLUG = { choice: 'wybor', typed: 'wpis' } as const;
export const answerKind = (q: Pick<TestQuestion, 'options'>): TestExercise['answer'] => (q.options?.length ? 'choice' : 'typed');

type Place = Pick<TestExercise, 'rule' | 'part' | 'passage' | 'unit'>;

/** The questions of one place as exercises: by level, then by the kind of answer. */
const cut = (id: string, place: Place, questions: TestQuestion[]): TestExercise[] =>
  (['P', 'R'] as const).flatMap((level) => {
    const found = (['choice', 'typed'] as const)
      .map((answer): TestExercise => ({ ...place, id: `${EXERCISE_PREFIX}${id}-${level.toLowerCase()}-${ANSWER_SLUG[answer]}`, level, answer, questions: questions.filter((q) => q.level === level && answerKind(q) === answer) }))
      .filter((e) => e.questions.length > 0);
    return found.length > 1 ? found.map((e) => ({ ...e, hasTwin: true })) : found;
  });

/** The test cut into exercises, in the order of its page; the same ones stand in the lessons. */
export const testExercises = (module: TestModule): TestExercise[] => {
  const units = unitsByModule[module.id] ?? [];
  const inUnit = (u: CourseUnit, q: TestQuestion) => Object.values(u.sections).some((list) => list.includes(`${module.id}/gramatyka/test/${q.id}`));
  // A lesson may put its questions in an order of its own.
  const order = new Map(units.flatMap((u) => Object.values(u.sections).flat()).map((target, i) => [target.split('/')[3], i]));
  const sorted = [...module.testQuestions].sort((x, y) => (order.get(x.id) ?? order.size) - (order.get(y.id) ?? order.size));
  return groupTasks(sorted, module.grammarRules, module.testPassages).flatMap(({ rule, passage, questions }) => {
    if (passage) return cut(passage.id, { passage }, questions);
    if (rule) {
      const parts = rule.tense ? PARTS.flatMap((part) => cut(`${rule.id}-${part}`, { rule, part }, questions.filter((q) => q.grammarRef?.part === part))) : [];
      return [...parts, ...cut(rule.id, { rule }, questions.filter((q) => !rule.tense || !q.grammarRef?.part))];
    }
    return [...units.flatMap((unit) => cut(unit.id, { unit }, questions.filter((q) => inUnit(unit, q)))), ...cut(REST, {}, questions.filter((q) => !units.some((u) => inUnit(u, q))))];
  });
};

/**
 * The exercise behind an address. A module that gets its lessons, or a rule that becomes the page of a tense, is cut
 * finer than before: the wider exercise is not offered any more, but homework given earlier still opens and counts.
 */
export const findTestExercise = (module: TestModule, id: string): TestExercise | undefined => {
  if (!id.startsWith(EXERCISE_PREFIX)) return undefined;
  const now = testExercises(module);
  const found = now.find((e) => e.id === id);
  if (found) return found;
  const wider = (of: Place, base: string, list: TestExercise[]) => cut(base, of, list.flatMap((e) => e.questions)).find((e) => e.id === id);
  for (const rule of module.grammarRules) {
    const hit = wider({ rule }, rule.id, now.filter((e) => e.rule === rule));
    if (hit) return hit;
  }
  return wider({}, REST, now.filter((e) => !e.rule && !e.passage));
};

/** What the last part of a test address holds: one question (homework given before exercises had addresses) or an exercise. */
export const questionsAt = (module: TestModule, id: string): TestQuestion[] => {
  const question = module.testQuestions.find((q) => q.id === id);
  return question ? [question] : (findTestExercise(module, id)?.questions ?? []);
};

export const exerciseTarget = (moduleId: string, exercise: Pick<TestExercise, 'id'>): string => `${moduleId}/gramatyka/test/${exercise.id}`;

export const orderedTasks = (module: TestModule): TestQuestion[] => testExercises(module).flatMap((e) => e.questions);

/** A gap in a test passage: `{{test-15}}` stands where task test-15 goes. */
export const PASSAGE_GAP = /\{\{([^}]+)\}\}/g;
