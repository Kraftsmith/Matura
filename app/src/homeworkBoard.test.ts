import { describe, expect, it } from 'vitest';
import { suggestDue } from './homework';
import { assignmentsOf, boardCounts, boardEntries, boardLearner, boardStudents, boardTab } from './homeworkBoard';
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

describe('a learner on the homework panel', () => {
  it('counts what is done and when the learner last worked on it', () => {
    const l = boardLearner(hw('a', { ticks: tick('student', LATER) }), 'maria', testAt(AFTER), NOW);
    expect(l).toEqual({ id: 'maria', done: 2, total: 2, complete: true, overdue: false, earlier: 0, started: 0, lastAt: LATER });
  });

  it('is late only after the deadline and only with something left', () => {
    expect(boardLearner(hw('a'), 'maria', testAt(AFTER), NOW).overdue).toBe(false);
    expect(boardLearner(hw('a'), 'maria', testAt(AFTER), PAST_DUE)).toMatchObject({ done: 1, overdue: true });
    expect(boardLearner(hw('a', { ticks: tick('teacher', LATER) }), 'maria', testAt(AFTER), PAST_DUE)).toMatchObject({ done: 2, overdue: false });
  });

  it('sets work from before the homework apart: it waits for the teacher', () => {
    const l = boardLearner(hw('a'), 'maria', testAt(BEFORE), NOW);
    expect(l).toMatchObject({ done: 0, earlier: 1, started: 0 });
    expect(l.lastAt).toBeUndefined();
  });

  it('tells answers saved but not checked from nothing at all', () => {
    const started = work({ testWork: { answers: { 'test-1': 'looks' }, checked: {} } as ModuleProgress['testWork'] });
    expect(boardLearner(hw('a'), 'maria', started, NOW)).toMatchObject({ done: 0, started: 1 });
    expect(boardLearner(hw('a'), 'maria', undefined, NOW)).toMatchObject({ done: 0, started: 0, earlier: 0 });
  });

  it('shows an essay under way as started: the teacher can read it, it is not done', () => {
    const l = boardLearner(hw('a', { items: [link('czlowiek/pisanie')] }), 'maria', work({ essay: { text: 'In today', at: AFTER } }), NOW);
    expect(l).toMatchObject({ done: 0, started: 1, complete: false });
  });

  it('does not take the teacher\'s tick for something the learner did', () => {
    expect(boardLearner(hw('a', { items: [READ], ticks: tick('teacher', LATER) }), 'maria', undefined, NOW).lastAt).toBeUndefined();
  });

  it('counts from the learner\'s own assignment when they were added later', () => {
    const late = hw('a', { items: [TEST], students: [{ id: 'maria', assignedAt: LATER }] });
    expect(boardLearner(late, 'maria', testAt(AFTER), NOW)).toMatchObject({ done: 0, earlier: 1 });
  });
});

describe('the list on the homework panel', () => {
  const states = { maria: testAt(AFTER), evgeny: undefined };
  const done = hw('done', { items: [TEST], students: [{ id: 'maria', assignedAt: GIVEN }], dueAt: '2026-11-12T08:00:00.000Z' });
  const overdue = hw('overdue', { dueAt: '2026-11-11T16:00:00.000Z' });
  const soon = hw('soon', { dueAt: '2026-11-13T16:00:00.000Z' });
  const far = hw('far', { dueAt: '2026-11-20T16:00:00.000Z' });
  const list = [done, overdue, soon, far];

  it('puts the latest deadline first and names the state of each', () => {
    const entries = boardEntries(list, ['maria', 'evgeny'], states, NOW);
    expect(entries.map((e) => [e.homework.id, e.state])).toEqual([
      ['far', 'open'],
      ['soon', 'open'],
      ['done', 'done'],
      ['overdue', 'overdue'],
    ]);
    expect(boardCounts(entries)).toEqual({ all: 4, open: 2, overdue: 1, done: 1 });
  });

  it('reads the homework under way from the nearest deadline', () => {
    const entries = boardEntries(list, ['maria', 'evgeny'], states, NOW);
    expect(boardTab(entries, 'open').map((e) => e.homework.id)).toEqual(['soon', 'far']);
    expect(boardTab(entries, 'all').map((e) => e.homework.id)).toEqual(['far', 'soon', 'done', 'overdue']);
  });

  it('is done before the deadline once everyone is', () => {
    const [entry] = boardEntries([hw('a', { items: [TEST], students: [{ id: 'maria', assignedAt: GIVEN }] })], ['maria'], states, NOW);
    expect(entry.state).toBe('done');
  });

  it('shows one learner only their own homework, with their own state', () => {
    const entries = boardEntries(list, ['evgeny'], states, NOW);
    expect(entries.map((e) => e.homework.id)).toEqual(['far', 'soon', 'overdue']);
    expect(entries.every((e) => e.learners.length === 1 && e.learners[0].id === 'evgeny')).toBe(true);
  });

  it('leaves out learners who left the class, and homework with nobody left', () => {
    const entries = boardEntries([soon, hw('gone', { students: [{ id: 'anna', assignedAt: GIVEN }] })], ['maria'], states, NOW);
    expect(entries.map((e) => e.homework.id)).toEqual(['soon']);
    expect(entries[0].learners.map((l) => l.id)).toEqual(['maria']);
  });

  it('sums up every learner of the class, those without homework too', () => {
    const entries = boardEntries(list, ['maria', 'evgeny', 'anna'], states, NOW);
    expect(boardStudents(entries, ['maria', 'evgeny', 'anna'])).toEqual([
      { id: 'maria', given: 4, open: 2, overdue: 1, toAccept: 0, next: { dueAt: '2026-11-13T16:00:00.000Z', done: 1, total: 2 }, lastAt: AFTER },
      { id: 'evgeny', given: 3, open: 2, overdue: 1, toAccept: 0, next: { dueAt: '2026-11-13T16:00:00.000Z', done: 0, total: 2 } },
      { id: 'anna', given: 0, open: 0, overdue: 0, toAccept: 0 },
    ]);
  });

  it('does not change the list it was given', () => {
    const entries = boardEntries(list, ['maria', 'evgeny'], states, NOW);
    boardTab(entries, 'open');
    expect(entries.map((e) => e.homework.id)).toEqual(['far', 'soon', 'done', 'overdue']);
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
