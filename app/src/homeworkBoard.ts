import { assignedAtOf, homeworkItemStatus, homeworkProgress } from './homework';
import type { ProgressState } from './progress-context';
import { byStart, needsUpdate, type Homework, type Lesson } from './schedule';

/**
 * The teacher's lists: the works on "Zadania domowe" and "Do zrobienia" on the panel. Pure functions over the homework
 * and the learners' saved work; the pages only draw the result.
 */

/** In the order of the page: all done and not checked; late; under way; checked. */
export const WORK_GROUPS = ['toCheck', 'overdue', 'open', 'checked'] as const;
export type WorkGroup = (typeof WORK_GROUPS)[number];

/** A homework of one learner: three learners make three works. */
export interface BoardWork {
  homework: Homework;
  studentId: string;
  done: number;
  total: number;
  group: WorkGroup;
  checkedAt?: string;
}

export const boardWork = (hw: Homework, studentId: string, state: ProgressState | undefined, now: number): BoardWork => {
  const p = homeworkProgress(hw, studentId, state, now);
  const checkedAt = hw.students.find((s) => s.id === studentId)?.checkedAt;
  // Checked once and something was done since: it waits for the teacher again, finished or not.
  const returned = !!checkedAt && !p.checked;
  const group = p.checked ? 'checked' : p.complete || returned ? 'toCheck' : p.overdue ? 'overdue' : 'open';
  return { homework: hw, studentId, done: p.done, total: p.total, group, ...(checkedAt ? { checkedAt } : {}) };
};

/** Every work of these learners. Someone who left the class is not in `studentIds`; homework without items is not work. */
export const boardWorks = (homework: Homework[], studentIds: string[], states: Record<string, ProgressState | undefined>, now: number): BoardWork[] =>
  homework.filter((hw) => hw.items.length > 0).flatMap((hw) => studentIds.filter((id) => hw.students.some((s) => s.id === id)).map((id) => boardWork(hw, id, states[id], now)));

const byDue = (a: BoardWork, b: BoardWork) => a.homework.dueAt.localeCompare(b.homework.dueAt);

/** One group of the page: by the deadline, the earliest first; the checked ones by the check, the latest first. */
export const worksOf = (works: BoardWork[], group: WorkGroup): BoardWork[] =>
  works.filter((w) => w.group === group).sort(group === 'checked' ? (a, b) => (b.checkedAt ?? '').localeCompare(a.checkedAt ?? '') : byDue);

export type Todo = { kind: 'lesson'; lesson: Lesson } | { kind: 'check' | 'overdue'; work: BoardWork };

/** The teacher wrote about it after the deadline. A reminder from before, or before the deadline was moved, does not count. */
const chased = (w: BoardWork): boolean => {
  const at = w.homework.students.find((s) => s.id === w.studentId)?.remindedAt;
  return !!at && Date.parse(at) > Date.parse(w.homework.dueAt);
};

/** "Do zrobienia": lessons not filled in, works to check, late works not reminded about yet; the oldest first in each. */
export const todosOf = (lessons: Lesson[], works: BoardWork[], now: number): Todo[] => [
  ...lessons
    .filter((l) => needsUpdate(l, now))
    .sort(byStart)
    .map((lesson): Todo => ({ kind: 'lesson', lesson })),
  ...worksOf(works, 'toCheck').map((work): Todo => ({ kind: 'check', work })),
  ...worksOf(works, 'overdue')
    .filter((w) => !chased(w))
    .map((work): Todo => ({ kind: 'overdue', work })),
];

/** The homework line of a learner's tile: a late work before all, then one to check, then the nearest one under way. */
export const tileWork = (works: BoardWork[], studentId: string): BoardWork | undefined => {
  const mine = works.filter((w) => w.studentId === studentId);
  return worksOf(mine, 'overdue')[0] ?? worksOf(mine, 'toCheck')[0] ?? worksOf(mine, 'open')[0];
};

/** A page of the course as homework: who has it for this date and who has done it. */
export interface Assignment {
  homeworkId: string;
  dueAt: string;
  learners: { id: string; done: boolean }[];
}

/**
 * Where this exercise is homework now, nearest deadline first: everything still ahead, and what is late as long as
 * someone has not done it and the teacher has not checked it off. Homework that is over and done leaves no mark.
 */
export const assignmentsOf = (target: string, homework: Homework[], studentIds: string[], states: Record<string, ProgressState | undefined>, now: number): Assignment[] =>
  homework
    .flatMap((hw): Assignment[] => {
      const item = hw.items.find((i) => i.kind === 'link' && i.target === target);
      if (!item) return [];
      const learners = studentIds
        .filter((id) => hw.students.some((s) => s.id === id))
        .map((id) => ({ id, done: homeworkItemStatus(item, states[id], assignedAtOf(hw, item, id), hw.ticks[item.id]?.[id]).state === 'done' }));
      const waiting = learners.some((l) => !l.done && !homeworkProgress(hw, l.id, states[l.id], now).checked);
      const live = learners.length > 0 && (new Date(hw.dueAt).getTime() >= now || waiting);
      return live ? [{ homeworkId: hw.id, dueAt: hw.dueAt, learners }] : [];
    })
    .sort((a, b) => a.dueAt.localeCompare(b.dueAt));
