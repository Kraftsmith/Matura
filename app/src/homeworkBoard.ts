import { assignedAtOf, homeworkItemStatus, workForItem } from './homework';
import type { ProgressState } from './progress-context';
import type { Homework } from './schedule';

/**
 * The teacher's homework panel (Spec - Kalendarz i zadania domowe §17): what was given, to whom, and how far each
 * learner got. Pure functions over the homework and the learners' saved work; the page only draws the result.
 */

/** Done: everyone has shown everything. Overdue: someone has not and the deadline is over. Otherwise open. */
export type BoardState = 'open' | 'overdue' | 'done';

/** One learner's standing on one homework. */
export interface BoardLearner {
  id: string;
  done: number;
  total: number;
  complete: boolean;
  overdue: boolean;
  /** Items shown before they were given: done once the teacher accepts them. */
  earlier: number;
  /** Items with answers saved that do not count yet: started, not checked. */
  started: number;
  /** When the learner last did something for this homework. */
  lastAt?: string;
}

export interface BoardEntry {
  homework: Homework;
  state: BoardState;
  learners: BoardLearner[];
}

export const boardLearner = (hw: Homework, studentId: string, state: ProgressState | undefined, now: number): BoardLearner => {
  let done = 0;
  let earlier = 0;
  let started = 0;
  let lastAt: string | undefined;
  for (const item of hw.items) {
    const tick = hw.ticks[item.id]?.[studentId];
    const given = assignedAtOf(hw, item, studentId);
    const status = homeworkItemStatus(item, state, given, tick);
    if (status.state === 'done') done++;
    else if (status.state === 'earlier') earlier++;
    else if (workForItem(item, state)) started++;
    // The teacher's own "Zalicz" is not something the learner did; work from before the homework is not done for it.
    const at = tick?.by === 'student' ? tick.doneAt : status.evidence.at;
    if (at && at >= given && (!lastAt || at > lastAt)) lastAt = at;
  }
  const complete = done === hw.items.length;
  return { id: studentId, done, total: hw.items.length, complete, overdue: !complete && new Date(hw.dueAt).getTime() < now, earlier, started, lastAt };
};

/** The state of a homework over the learners shown. */
export const boardState = (learners: BoardLearner[]): BoardState => (learners.every((l) => l.complete) ? 'done' : learners.some((l) => l.overdue) ? 'overdue' : 'open');

/**
 * The homework of these learners, latest deadline first, the most recently given first among equals. A learner who
 * left the class is not in `studentIds` and is left out; homework with nobody left is left out whole.
 */
export const boardEntries = (homework: Homework[], studentIds: string[], states: Record<string, ProgressState | undefined>, now: number): BoardEntry[] =>
  homework
    .map((hw) => {
      const learners = studentIds.filter((id) => hw.students.some((s) => s.id === id)).map((id) => boardLearner(hw, id, states[id], now));
      return { homework: hw, learners, state: boardState(learners) };
    })
    .filter((e) => e.learners.length > 0)
    .sort((a, b) => b.homework.dueAt.localeCompare(a.homework.dueAt) || b.homework.createdAt.localeCompare(a.homework.createdAt));

/** A page of the course as homework: who has it for this date and who has done it. */
export interface Assignment {
  homeworkId: string;
  dueAt: string;
  learners: { id: string; done: boolean }[];
}

/**
 * Where this exercise is homework now, nearest deadline first: everything still ahead, and what is late as long as
 * someone has not done it. Homework that is over and done leaves no mark.
 */
export const assignmentsOf = (target: string, homework: Homework[], studentIds: string[], states: Record<string, ProgressState | undefined>, now: number): Assignment[] =>
  homework
    .flatMap((hw): Assignment[] => {
      const item = hw.items.find((i) => i.kind === 'link' && i.target === target);
      if (!item) return [];
      const learners = studentIds
        .filter((id) => hw.students.some((s) => s.id === id))
        .map((id) => ({ id, done: homeworkItemStatus(item, states[id], assignedAtOf(hw, item, id), hw.ticks[item.id]?.[id]).state === 'done' }));
      const live = learners.length > 0 && (new Date(hw.dueAt).getTime() >= now || learners.some((l) => !l.done));
      return live ? [{ homeworkId: hw.id, dueAt: hw.dueAt, learners }] : [];
    })
    .sort((a, b) => a.dueAt.localeCompare(b.dueAt));

export type BoardCounts = Record<BoardState, number> & { all: number };

export const boardCounts = (entries: BoardEntry[]): BoardCounts => {
  const counts: BoardCounts = { all: entries.length, open: 0, overdue: 0, done: 0 };
  for (const e of entries) counts[e.state]++;
  return counts;
};

/** One line of the class summary: where this learner stands over all their homework. */
export interface BoardStudent {
  id: string;
  /** Homework in all; 0 for a learner nobody has given anything yet. */
  given: number;
  open: number;
  overdue: number;
  /** Items shown before they were given and not accepted yet. */
  toAccept: number;
  /** The nearest deadline still ahead with something left to do. */
  next?: { dueAt: string; done: number; total: number };
  lastAt?: string;
}

/** Every learner of the class in the order given, those without any homework too. */
export const boardStudents = (entries: BoardEntry[], studentIds: string[]): BoardStudent[] =>
  studentIds.map((id) => {
    const s: BoardStudent = { id, given: 0, open: 0, overdue: 0, toAccept: 0 };
    for (const { homework, learners } of entries) {
      const l = learners.find((x) => x.id === id);
      if (!l) continue;
      s.given++;
      s.toAccept += l.earlier;
      if (l.lastAt && (!s.lastAt || l.lastAt > s.lastAt)) s.lastAt = l.lastAt;
      if (l.overdue) s.overdue++;
      else if (!l.complete) {
        s.open++;
        if (!s.next || homework.dueAt < s.next.dueAt) s.next = { dueAt: homework.dueAt, done: l.done, total: l.total };
      }
    }
    return s;
  });

/** "W toku" is read from the nearest deadline on; everything else from the latest one back. */
export const boardTab = (entries: BoardEntry[], tab: BoardState | 'all'): BoardEntry[] => {
  if (tab === 'all') return entries;
  const list = entries.filter((e) => e.state === tab);
  return tab === 'open' ? list.reverse() : list;
};
