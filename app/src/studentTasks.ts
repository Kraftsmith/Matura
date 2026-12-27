import { homeworkItemStatus, workForItem, type ItemStatus, type ItemWork } from './homework';
import { courseTasks, type TaskCount } from './maturaCoverage';
import type { CourseUnit } from './data/courseUnits';
import type { ProgressState } from './progress-context';
import { moduleTargets, parseTarget, targetString } from './courseTargets';
import { pictureOf, pictureWorkKey } from './pictureAnchors';
import { communicationScore, COMMUNICATION_MAX, marksComplete } from './speaking';
import type { MaturaModule } from './types';
import { unitOfTarget, unitsOf } from './units';
import type { ExamLevel } from './users';
import { essaysOf } from './writing';

/** A task the learner has worked on, for the teacher to open and read. */
export interface SavedTask {
  target: string;
  at?: string;
  status: ItemStatus;
  work?: ItemWork;
  /** Points of the self-check of an oral task. */
  self?: { score: number; max: number };
}

export interface TaskGroup {
  /** The lesson; without one, what belongs to the whole module. */
  unit?: CourseUnit;
  count: Pick<TaskCount, 'done' | 'total'>;
  tasks: SavedTask[];
}

const savedTask = (m: MaturaModule, target: string, state: ProgressState | undefined): SavedTask | undefined => {
  const item = { id: target, position: 0, kind: 'link' as const, target, text: '', createdAt: '' };
  const status = homeworkItemStatus(item, state, '');
  const work = workForItem(item, state);
  if (!work && !status.evidence.at) return undefined;
  const p = state?.modules[m.id];
  const t = parseTarget(target);
  const oral = t?.section === 'opis-foto' ? p?.speaking?.[pictureWorkKey(pictureOf(m, t.item))] : t?.section === 'rola' || t?.section === 'material' ? p?.speaking?.[t.section] : undefined;
  const essay = t?.section === 'pisanie' && t.item ? essaysOf(p, m.id)[t.item] : undefined;
  return {
    target,
    at: status.evidence.at ?? oral?.at ?? essay?.at,
    status,
    work,
    ...(oral && marksComplete(oral.marks) ? { self: { score: communicationScore(oral.marks), max: COMMUNICATION_MAX } } : {}),
  };
};

/** Every task of the module with saved work, the latest first. The test is here by its exercises, the words not at all. */
export const savedTasks = (m: MaturaModule, state: ProgressState | undefined): SavedTask[] =>
  moduleTargets(m.id)
    .filter((t) => t.section !== 'fiszki' && (t.section !== 'gramatyka' || !!t.task))
    .flatMap((t) => savedTask(m, targetString(t), state) ?? [])
    .sort((a, b) => (b.at ?? '').localeCompare(a.at ?? ''));

/**
 * The module as the learner's page shows it: a group for each lesson, and one for what no lesson has (the module test).
 * The counts add up to `moduleTaskCount`. A module without lessons is one group.
 */
export const taskGroups = (m: MaturaModule, state: ProgressState | undefined, level: ExamLevel | undefined): TaskGroup[] => {
  const place = (target: string) => unitOfTarget(m.id, target)?.unit.id;
  const counted = courseTasks(m, state, level).map((x) => ({ ...x, unit: place(x.target) }));
  const saved = savedTasks(m, state).map((x) => ({ x, unit: place(x.target) }));
  return [...unitsOf(m.id), undefined].flatMap((unit): TaskGroup[] => {
    const mine = counted.filter((x) => x.unit === unit?.id);
    const tasks = saved.filter((s) => s.unit === unit?.id).map((s) => s.x);
    return mine.length + tasks.length === 0 ? [] : [{ unit, count: { done: mine.filter((x) => x.done).length, total: mine.length }, tasks }];
  });
};
