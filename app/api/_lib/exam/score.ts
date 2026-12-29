import type { ExamItem, ExamPart, ExamResult, ExamTask, ExamWork, ItemVerdict, PartResult, ReviewAdvice, WritingPoints } from '../../../src/exam/types.js';
import { isWrongLanguage } from './language.js';
import { EXAM_POINTS, PART_POINTS, THRESHOLD, type ExamPaper } from './paper.js';
import { countWords, normalise, normaliseStrict } from './words.js';
import { capPoints, reachableFor, totalOf } from './writing.js';

const MAX_REVIEW = 3;

export const verdictOf = (paper: ExamPaper, task: ExamTask, item: ExamItem, value = ''): ItemVerdict => {
  const key = paper.keys[item.id];
  const plain = task.part === 'language' ? normaliseStrict : normalise;
  const v = plain(value);
  if (!normalise(value)) return 'empty';
  if (typeof key.answer === 'string') return value.trim() === key.answer ? 'right' : 'wrong';
  if (item.open?.maxWords && countWords(value) > item.open.maxWords) return 'tooLong';
  if (key.answer.some((a) => plain(a) === v)) return 'right';
  return isWrongLanguage(paper, task, item, key, value) ? 'wrongLanguage' : 'wrong';
};

/** Reading and listening only: in środki językowe an open answer counts only as the key has it. */
const canCredit = (task: ExamTask, item: ExamItem, strict: boolean | undefined, verdict: ItemVerdict): boolean =>
  task.part !== 'language' && !!item.open && !strict && verdict === 'wrong';

/** Up to three module pages, the ones that would win back the most points first. */
const adviceFor = (paper: ExamPaper, lost: readonly string[]): ReviewAdvice[] => {
  const byTarget = new Map<string, ReviewAdvice>();
  for (const id of lost) {
    const link = paper.keys[id].review;
    if (!link) continue;
    const found = byTarget.get(link.target);
    if (found) {
      found.lost += 1;
      found.items.push(id);
    } else byTarget.set(link.target, { ...link, lost: 1, items: [id] });
  }
  return [...byTarget.values()].sort((a, b) => b.lost - a.lost).slice(0, MAX_REVIEW);
};

// Where equally many points are lost, the shorter part is the weaker one.
const weakestOf = (parts: readonly PartResult[]): ExamPart | null => {
  const lost = (p: PartResult) => (p.points === null ? 0 : p.max - p.points);
  const worst = [...parts].sort((a, b) => lost(b) - lost(a) || a.max - b.max)[0];
  return lost(worst) > 0 ? worst.part : null;
};

/** `writing` is null until somebody has marked the text; an empty text is 0 points without waiting. */
export const scorePaper = (paper: ExamPaper, work: ExamWork, creditedIds: readonly string[], writing: WritingPoints | null): ExamResult => {
  const verdicts: Record<string, ItemVerdict> = {};
  const credited: string[] = [];
  const creditable: string[] = [];
  const lost: string[] = [];
  const points = { listening: 0, reading: 0, language: 0 };
  for (const task of paper.tasks) {
    for (const item of task.items) {
      const key = paper.keys[item.id];
      const verdict = verdictOf(paper, task, item, work.answers[item.id]);
      verdicts[item.id] = verdict;
      const open = canCredit(task, item, key.strict, verdict);
      const byLearner = open && creditedIds.includes(item.id);
      if (open) (byLearner ? credited : creditable).push(item.id);
      if (verdict === 'right' || byLearner) points[task.part] += 1;
      else lost.push(item.id);
    }
  }
  const max = PART_POINTS[paper.level];
  const words = countWords(work.text);
  const marks = words === 0 ? null : writing && capPoints(writing, paper.level, words);
  const text = words === 0 ? 0 : marks && totalOf(marks);
  const parts: PartResult[] = [
    { part: 'listening', points: points.listening, max: max.listening },
    { part: 'reading', points: points.reading, max: max.reading },
    { part: 'language', points: points.language, max: max.language },
    { part: 'writing', points: text, max: max.writing },
  ];
  const total = parts.reduce((n, p) => n + (p.points ?? 0), 0);
  const threshold = THRESHOLD[paper.level];
  // While the text waits, so may the answers the learner has yet to count.
  const reachable = total + (text === null ? reachableFor(paper.level, words) + creditable.length : 0);
  return {
    points: total,
    max: text === null ? EXAM_POINTS - max.writing : EXAM_POINTS,
    percent: text === null ? null : Math.round((100 * total) / EXAM_POINTS),
    threshold,
    passed: threshold === null ? null : total >= threshold ? true : reachable < threshold ? false : null,
    parts,
    writing: marks,
    weakest: weakestOf(parts),
    verdicts,
    credited,
    creditable,
    review: adviceFor(paper, lost),
  };
};
