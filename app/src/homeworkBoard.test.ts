import { describe, expect, it } from 'vitest';
import { suggestDue } from './homework';
import { assignmentsOf, boardWork, boardWorks, tileWork, todosOf, worksOf } from './homeworkBoard';
import { emptyModuleProgress, type ModuleProgress, type ProgressState } from './progress-context';
import type { Homework, HomeworkItem, Lesson, LessonStatus } from './schedule';

const GIVEN = '2026-11-10T10:00:00.000Z';
const BEFORE = '2026-11-09T10:00:00.000Z';
const AFTER = '2026-11-11T10:00:00.000Z';
const LATER = '2026-11-12T10:00:00.000Z';
const DUE = '2026-11-13T16:00:00.000Z';
const NOW = Date.parse('2026-11-12T12:00:00.000Z');
const PAST_DUE = Date.parse('2026-11-14T12:00:00.000Z');

const link = (target: string): HomeworkItem => ({ id: `i-${target}`, position: 0, kind: 'link', target, text: '', createdAt: GIVEN });
const text = (value: string): HomeworkItem => ({ id: `i-${value}`, position: 1, kind: 'text', text: value, createdAt: GIVEN });
const TEST = link('czlowiek/gramatyka/test');
const READ = text('Rozdział 3');

const hw = (id: string, o: Partial<Homework> = {}): Homework => ({
  id,
  dueAt: DUE,
  createdAt: GIVEN,
  items: [TEST, READ],
  students: [
    { id: 'maria', assignedAt: GIVEN },
    { id: 'evgeny', assignedAt: GIVEN },
  ],
  ticks: {},
  ...o,
});

const work = (module: Partial<ModuleProgress>): ProgressState => ({ version: 1, modules: { czlowiek: { ...emptyModuleProgress(), ...module } } });
const testAt = (lastAt: string) => work({ test: { best: 90, last: 90, attempts: 1, lastAt } });
const tick = (by: 'student' | 'teacher', doneAt: string, who = 'maria') => ({ [READ.id]: { [who]: { by, doneAt } } });

/** The homework with the teacher's mark on Maria's work. */
const checkedHw = (id: string, checkedItems: string[], o: Partial<Homework> = {}, checkedAt = LATER): Homework =>
  hw(id, { students: [{ id: 'maria', assignedAt: GIVEN, checkedAt, checkedItems }], ...o });

describe('the group of a learner\'s work', () => {
  it('is under way, late after the deadline, to check once all is done', () => {
    expect(boardWork(hw('a'), 'maria', testAt(AFTER), NOW)).toMatchObject({ done: 1, total: 2, group: 'open' });
    expect(boardWork(hw('a'), 'maria', testAt(AFTER), PAST_DUE)).toMatchObject({ done: 1, group: 'overdue' });
    expect(boardWork(hw('a', { ticks: tick('student', LATER) }), 'maria', testAt(AFTER), PAST_DUE)).toMatchObject({ done: 2, group: 'toCheck' });
  });

  it('counts what was done before the homework was given', () => {
    expect(boardWork(hw('a', { items: [TEST] }), 'maria', testAt(BEFORE), NOW)).toMatchObject({ done: 1, group: 'toCheck' });
  });

  it('does not count work only started', () => {
    expect(boardWork(hw('a', { items: [link('czlowiek/pisanie')] }), 'maria', work({ essay: { text: 'In today', at: AFTER } }), NOW)).toMatchObject({ done: 0, group: 'open' });
  });

  it('is checked with something left too, and no longer late', () => {
    expect(boardWork(checkedHw('a', [TEST.id]), 'maria', testAt(AFTER), PAST_DUE)).toMatchObject({ done: 1, group: 'checked', checkedAt: LATER });
  });

  it('goes back to be checked when an item left is done later', () => {
    const after = checkedHw('a', [TEST.id], { ticks: tick('student', LATER) });
    expect(boardWork(after, 'maria', testAt(AFTER), PAST_DUE).group).toBe('toCheck');
    // Something new, not everything yet.
    expect(boardWork(checkedHw('b', [], {}), 'maria', testAt(LATER), PAST_DUE).group).toBe('toCheck');
  });

  it('stays checked when a done item is done again', () => {
    expect(boardWork(checkedHw('a', [TEST.id]), 'maria', testAt('2026-11-13T10:00:00.000Z'), PAST_DUE).group).toBe('checked');
  });

  it('is each learner\'s own, in shared homework too', () => {
    const shared = hw('a', { students: [{ id: 'maria', assignedAt: GIVEN, checkedAt: LATER, checkedItems: [] }, { id: 'evgeny', assignedAt: GIVEN }] });
    expect(boardWorks([shared], ['maria', 'evgeny'], {}, NOW).map((w) => [w.studentId, w.group])).toEqual([
      ['maria', 'checked'],
      ['evgeny', 'open'],
    ]);
  });

  it('leaves out learners who left the class and homework without items', () => {
    expect(boardWorks([hw('a', { students: [{ id: 'anna', assignedAt: GIVEN }] }), hw('b', { items: [] })], ['maria'], {}, NOW)).toEqual([]);
  });
});

describe('the lists of the teacher', () => {
  const only = (id: string, dueAt: string, o: Partial<Homework> = {}) => hw(id, { items: [READ], students: [{ id: 'maria', assignedAt: GIVEN }], dueAt, ...o });
  const late1 = only('late1', '2026-11-11T16:00:00.000Z');
  const late2 = only('late2', '2026-11-12T08:00:00.000Z');
  const soon = only('soon', '2026-11-13T16:00:00.000Z');
  const far = only('far', '2026-11-20T16:00:00.000Z');
  const ready = only('ready', '2026-11-19T16:00:00.000Z', { ticks: tick('student', AFTER) });
  const old = checkedHw('old', [], { items: [READ] }, AFTER);
  const fresh = checkedHw('fresh', [], { items: [READ] }, LATER);
  const works = boardWorks([far, late2, soon, old, late1, fresh, ready], ['maria'], {}, NOW);
  const ids = (list: { homework: Homework }[]) => list.map((w) => w.homework.id);

  it('puts the earliest deadline first, and the latest check first', () => {
    expect(ids(worksOf(works, 'overdue'))).toEqual(['late1', 'late2']);
    expect(ids(worksOf(works, 'open'))).toEqual(['soon', 'far']);
    expect(ids(worksOf(works, 'toCheck'))).toEqual(['ready']);
    expect(ids(worksOf(works, 'checked'))).toEqual(['fresh', 'old']);
  });

  it('asks for lessons first, then works to check, then late ones, the oldest first in each', () => {
    const lesson = (id: string, startsAt: string, status: LessonStatus = 'planned'): Lesson => ({ id, startsAt, durationMin: 60, status, plan: '', summary: '', participants: [{ id: 'maria', name: 'Maria' }], homework: [] });
    const lessons = [lesson('l2', '2026-11-11T16:00:00.000Z'), lesson('l1', '2026-11-05T16:00:00.000Z'), lesson('held', '2026-11-04T16:00:00.000Z', 'held'), lesson('next', '2026-11-18T16:00:00.000Z')];
    expect(todosOf(lessons, works, NOW).map((x) => (x.kind === 'lesson' ? x.lesson.id : `${x.kind}:${x.work.homework.id}`))).toEqual(['l1', 'l2', 'check:ready', 'overdue:late1', 'overdue:late2']);
  });

  it('drops a late work once the learner was reminded, and only theirs', () => {
    const late = (maria: string | undefined, dueAt = late1.dueAt) =>
      boardWorks([hw('late', { items: [READ], dueAt, students: [{ id: 'maria', assignedAt: GIVEN, remindedAt: maria }, { id: 'evgeny', assignedAt: GIVEN }] })], ['maria', 'evgeny'], {}, NOW);
    const todo = (works: ReturnType<typeof late>) => todosOf([], works, NOW).map((x) => (x.kind === 'overdue' ? x.work.studentId : x.kind));
    expect(todo(late(undefined))).toEqual(['maria', 'evgeny']);
    expect(todo(late(LATER))).toEqual(['evgeny']);
    // It is still late: on the tile and on "Zadania domowe".
    expect(tileWork(late(LATER), 'maria')?.group).toBe('overdue');
    // Written before the deadline, or before the deadline was moved: the teacher has yet to react.
    expect(todo(late(AFTER))).toEqual(['maria', 'evgeny']);
    expect(todo(late(LATER, '2026-11-12T11:00:00.000Z'))).toEqual(['maria', 'evgeny']);
  });

  it('shows on the tile a late work first, then one to check, then the nearest one, and nothing checked', () => {
    expect(tileWork(works, 'maria')?.homework.id).toBe('late1');
    expect(tileWork(works.filter((w) => w.group !== 'overdue'), 'maria')?.homework.id).toBe('ready');
    expect(tileWork(boardWorks([far, soon, old], ['maria'], {}, NOW), 'maria')?.homework.id).toBe('soon');
    expect(tileWork(boardWorks([old], ['maria'], {}, NOW), 'maria')).toBeUndefined();
  });
});

describe('the mark on an exercise', () => {
  const target = 'czlowiek/gramatyka/test';
  const states = { maria: testAt(AFTER), evgeny: undefined };
  const ids = ['maria', 'evgeny'];

  it('lists where the exercise is homework, nearest deadline first, with who has done it', () => {
    const list = [hw('far', { dueAt: '2026-11-20T16:00:00.000Z', students: [{ id: 'evgeny', assignedAt: GIVEN }] }), hw('soon')];
    expect(assignmentsOf(target, list, ids, states, NOW)).toEqual([
      { homeworkId: 'soon', dueAt: DUE, learners: [{ id: 'maria', done: true }, { id: 'evgeny', done: false }] },
      { homeworkId: 'far', dueAt: '2026-11-20T16:00:00.000Z', learners: [{ id: 'evgeny', done: false }] },
    ]);
  });

  it('is about this exercise only', () => {
    expect(assignmentsOf('czlowiek/gramatyka/test/test-4', [hw('a')], ids, states, NOW)).toEqual([]);
    expect(assignmentsOf('czlowiek/pisanie', [hw('a')], ids, states, NOW)).toEqual([]);
  });

  it('goes once the deadline is over and everyone has done it', () => {
    const maria = hw('a', { students: [{ id: 'maria', assignedAt: GIVEN }] });
    expect(assignmentsOf(target, [maria], ids, states, NOW)).toHaveLength(1);
    expect(assignmentsOf(target, [maria], ids, states, PAST_DUE)).toEqual([]);
    expect(assignmentsOf(target, [hw('b')], ids, states, PAST_DUE)).toHaveLength(1);
  });

  it('goes once the deadline is over and the teacher has checked it, done or not', () => {
    expect(assignmentsOf(target, [checkedHw('a', [])], ids, {}, NOW)).toHaveLength(1);
    expect(assignmentsOf(target, [checkedHw('a', [])], ids, {}, PAST_DUE)).toEqual([]);
  });

  it('does not count learners who left the class', () => {
    expect(assignmentsOf(target, [hw('gone', { students: [{ id: 'anna', assignedAt: GIVEN }] })], ids, states, NOW)).toEqual([]);
  });
});

describe('the deadline suggested for new homework', () => {
  const lesson = (id: string, startsAt: string, who: string[], status: LessonStatus = 'planned'): Lesson => ({
    id,
    startsAt,
    durationMin: 60,
    status,
    plan: '',
    summary: '',
    participants: who.map((p) => ({ id: p, name: p })),
    homework: [],
  });
  const lessons = [
    lesson('past', '2026-11-11T16:00:00.000Z', ['maria', 'evgeny']),
    lesson('off', '2026-11-13T16:00:00.000Z', ['maria'], 'cancelled'),
    lesson('group', '2026-11-18T16:00:00.000Z', ['maria', 'evgeny']),
    lesson('maria', '2026-11-16T16:00:00.000Z', ['maria']),
  ];

  it('is the nearest planned lesson everyone chosen comes to', () => {
    expect(suggestDue(['maria'], lessons, NOW)).toMatchObject({ dueAt: '2026-11-16T16:00:00.000Z', lesson: { id: 'maria' } });
    expect(suggestDue(['maria', 'evgeny'], lessons, NOW)).toMatchObject({ dueAt: '2026-11-18T16:00:00.000Z', lesson: { id: 'group' } });
  });

  it('is a week from today at 23:59 in Warsaw when there is no such lesson, or nobody is chosen', () => {
    expect(suggestDue(['anna'], lessons, NOW)).toEqual({ dueAt: '2026-11-19T22:59:00.000Z' });
    expect(suggestDue([], lessons, NOW)).toEqual({ dueAt: '2026-11-19T22:59:00.000Z' });
  });
});
