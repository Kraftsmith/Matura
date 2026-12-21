import type { GrammarRule, MaturaModule, TestPassage, TestQuestion } from './types';

/** Tasks that check one rule, the tasks of one text, or the trailing ones that belong to none. */
export interface TaskGroup {
  rule?: GrammarRule;
  passage?: TestPassage;
  questions: TestQuestion[];
}

/**
 * The topic test as it is shown: tasks grouped by the rule they check, in the order of the rules; then the texts
 * with gaps, each with its tasks; the rest last. The number of a task follows this order, on the page and in the name
 * of the homework.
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

export const orderedTasks = (module: Pick<MaturaModule, 'testQuestions' | 'grammarRules' | 'testPassages'>): TestQuestion[] =>
  groupTasks(module.testQuestions, module.grammarRules, module.testPassages).flatMap((g) => g.questions);

/** A gap in a test passage: `{{test-15}}` stands where task test-15 goes. */
export const PASSAGE_GAP = /\{\{([^}]+)\}\}/g;
