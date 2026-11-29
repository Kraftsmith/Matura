import type { GrammarRule, MaturaModule, TestQuestion } from './types';

/** Tasks that check one rule, or the trailing ones that belong to none. */
export interface TaskGroup {
  rule?: GrammarRule;
  questions: TestQuestion[];
}

/**
 * The grammar test as it is shown: tasks grouped by the rule they check, in the order of the rules, the rest last.
 * The number of a task follows this order, on the page and in the name of the homework.
 */
export const groupTasks = (questions: TestQuestion[], rules: GrammarRule[]): TaskGroup[] => {
  if (rules.length === 0) return [{ questions }];
  const groups: TaskGroup[] = rules.map((rule) => ({ rule, questions: questions.filter((q) => q.grammarRef?.ruleId === rule.id) }));
  groups.push({ questions: questions.filter((q) => !rules.some((r) => r.id === q.grammarRef?.ruleId)) });
  return groups.filter((g) => g.questions.length > 0);
};

export const orderedTasks = (module: Pick<MaturaModule, 'testQuestions' | 'grammarRules'>): TestQuestion[] =>
  groupTasks(module.testQuestions, module.grammarRules).flatMap((g) => g.questions);
