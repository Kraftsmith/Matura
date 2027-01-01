import { matura } from './data/exam';
import { daysTo } from './maturaCoverage';
import type { SettingsValue } from './settings-context';
import type { ExamPlan } from './users';

/**
 * The line under the dashboard's title: level, goal, days to the exam. What the learner has not set is left out.
 * The goal is the learner's own text, so "cel" stands only before a number. Without a date in the profile the days
 * run to the year's written basic exam, and the line names that year. None on the day itself, as on "Matura 2027".
 */
export const examLine = (plan: ExamPlan, t: SettingsValue['t'], now = Date.now()): string => {
  const goal = plan.goal?.trim();
  const n = daysTo(plan.examDate ?? matura.writtenDate, now);
  const days = n && t(n === 1 ? 'dash.day' : 'dash.days', { n });
  return [
    plan.level && t(plan.level === 'rozszerzona' ? 'exam.level.R' : 'exam.level.P'),
    goal && (/^\d/.test(goal) ? t('dash.goal', { goal }) : goal),
    days && (plan.examDate ? t('dash.toExam', { days }) : t('dash.toExamYear', { days, year: matura.year })),
  ]
    .filter(Boolean)
    .join(' · ');
};
