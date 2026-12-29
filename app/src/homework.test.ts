import { describe, expect, it } from 'vitest';
import { allModules } from './data/modulesData';
import { questionsAt } from './testOrder';
import { writingLimits } from './writing';
import { vocabularyExercisesByText } from './data/vocabularyExercises';
import { assignedAtOf, defaultDueAt, homeworkItemStatus, homeworkProgress, myHomeworkProgress, selfTickable, workForItem } from './homework';
import { emptyModuleProgress, type ModuleProgress, type ProgressState } from './progress-context';
import type { Homework, HomeworkItem, Lesson } from './schedule';
import { ORAL_TASKS } from './speaking';

const GIVEN = '2026-11-10T00:00:00.000Z';
const BEFORE = '2026-11-09T10:00:00.000Z';
const AFTER = '2026-11-11T10:00:00.000Z';

const item = (target: string | undefined, text = ''): HomeworkItem => ({ id: `item-${target ?? text}`, position: 0, kind: target ? 'link' : 'text', target, text, createdAt: GIVEN });

const state = (module: Partial<ModuleProgress>, cards = 0): ProgressState => ({
  version: 1,
  modules: { czlowiek: { ...emptyModuleProgress(), ...module } },
  cards: { czlowiek: Array.from({ length: cards }, (_, i) => ({ id: `u-${i}`, front: '', partOfSpeech: 'noun', backMeaningPl: '', exampleSentence: '', category: '', source: 'manual', createdAt: GIVEN })) },
});

describe('homeworkItemStatus', () => {
  it('a text task is to do until someone ticks it', () => {
    const task = item(undefined, 'Przeczytaj rozdział 3');
    expect(homeworkItemStatus(task, undefined, GIVEN).state).toBe('todo');
    expect(homeworkItemStatus(task, undefined, GIVEN, { by: 'student', doneAt: AFTER }).state).toBe('done');
    expect(selfTickable(task)).toBe(true);
  });

  it('a Słownictwo text counts once its gap-fill was checked after it was given', () => {
    const task = item('czlowiek/slownictwo/czl-txt-1');
    const total = vocabularyExercisesByText['czl-txt-1'].items.length;
    expect(homeworkItemStatus(task, state({}), GIVEN).state).toBe('todo');
    expect(homeworkItemStatus(task, state({ gapWork: { 'czl-txt-1': { values: [], checked: false, at: AFTER } } }), GIVEN).state).toBe('todo');
    const done = homeworkItemStatus(task, state({ gapWork: { 'czl-txt-1': { values: [], checked: true, best: 8, at: AFTER } } }), GIVEN);
    expect(done.state).toBe('done');
    expect(done.evidence).toMatchObject({ kind: 'gap', score: { value: 8, of: total, unit: 'count' }, revealed: false });
    const earlier = homeworkItemStatus(task, state({ gapWork: { 'czl-txt-1': { values: [], checked: true, best: 8, at: BEFORE } } }), GIVEN);
    expect(earlier).toMatchObject({ state: 'done', earlier: true });
    expect(earlier.evidence.at).toBe(BEFORE);
    const peeked = homeworkItemStatus(task, state({ gapWork: { 'czl-txt-1': { values: [], checked: true, revealed: true, at: AFTER } } }), GIVEN);
    expect(peeked.state).toBe('done');
    expect(peeked.evidence.revealed).toBe(true);
    expect(selfTickable(task)).toBe(false);
  });

  it('a Środki językowe exercise counts from its last check and warns below the pass mark', () => {
    const task = item('czlowiek/srodki/czl-sj-1');
    const low = homeworkItemStatus(task, state({ exercises: { 'czl-sj-1': { best: 70, last: 70, attempts: 1, lastAt: AFTER } } }), GIVEN);
    expect(low.state).toBe('done');
    expect(low.evidence).toMatchObject({ kind: 'exercise', score: { value: 70, unit: 'percent' }, warn: true });
    const high = homeworkItemStatus(task, state({ exercises: { 'czl-sj-1': { best: 90, last: 90, attempts: 2, lastAt: AFTER } } }), GIVEN);
    expect(high.evidence.warn).toBe(false);
    expect(selfTickable(task)).toBe(false);
  });

  it('the grammar test counts from its last run', () => {
    const task = item('czlowiek/gramatyka/test');
    const s = state({ test: { best: 85, last: 60, attempts: 2, lastAt: AFTER } });
    const status = homeworkItemStatus(task, s, GIVEN);
    expect(status.state).toBe('done');
    expect(status.evidence).toMatchObject({ kind: 'test', score: { value: 60, unit: 'percent' }, warn: true });
    expect(homeworkItemStatus(task, state({ test: { best: 85, last: 85, attempts: 1, lastAt: BEFORE } }), GIVEN)).toMatchObject({ state: 'done', earlier: true });
    expect(selfTickable(task)).toBe(false);
  });

  it('one task of the test counts from its own last check, right or wrong', () => {
    const task = item('czlowiek/gramatyka/test/test-4');
    const result = (correct: boolean, lastAt: string) => state({ testTasks: { 'test-4': { answer: 'x', correct, attempts: 1, lastAt } } });
    expect(homeworkItemStatus(task, state({ testTasks: { 'test-5': { answer: 'x', correct: true, attempts: 1, lastAt: AFTER } } }), GIVEN).state).toBe('todo');
    const right = homeworkItemStatus(task, result(true, AFTER), GIVEN);
    expect(right.state).toBe('done');
    expect(right.evidence).toMatchObject({ kind: 'task', at: AFTER, score: { value: 1, of: 1 }, warn: false });
    expect(homeworkItemStatus(task, result(false, AFTER), GIVEN)).toMatchObject({ state: 'done', evidence: { score: { value: 0 }, warn: true } });
    expect(homeworkItemStatus(task, result(true, BEFORE), GIVEN)).toMatchObject({ state: 'done', earlier: true });
    expect(selfTickable(task)).toBe(false);
  });

  it('an exercise is done with its last question, and scored by all of them', () => {
    const exercise = item('czlowiek/gramatyka/test/cw-gram-3-p-wybor');
    const questions = questionsAt(allModules.find((m) => m.id === 'czlowiek')!, 'cw-gram-3-p-wybor');
    const ids = questions.map((q) => q.id);
    expect(ids).toEqual(['czl-adj-1', 'czl-adj-2', 'czl-adj-3', 'czl-adj-4', 'czl-adj-7']);
    const done = (n: number, wrong: number, lastAt = AFTER) => state({ testTasks: Object.fromEntries(ids.slice(0, n).map((id, i) => [id, { answer: i < wrong ? 'x' : questions[i].correctAnswers[0], correct: i >= wrong, attempts: 1, lastAt: i === 0 ? lastAt : BEFORE }])) });
    expect(homeworkItemStatus(exercise, done(4, 0), GIVEN).state).toBe('todo');
    expect(homeworkItemStatus(exercise, done(5, 0), GIVEN)).toMatchObject({ state: 'done', evidence: { at: AFTER, score: { value: 5, of: 5 }, warn: false } });
    expect(homeworkItemStatus(exercise, done(5, 2), GIVEN)).toMatchObject({ state: 'done', evidence: { score: { value: 3, of: 5 }, warn: true } });
    expect(homeworkItemStatus(exercise, done(5, 0, BEFORE), GIVEN)).toMatchObject({ state: 'done', earlier: true });
    expect(selfTickable(exercise)).toBe(false);
    expect(workForItem(exercise, done(5, 2))).toMatchObject({ score: { correct: 3, total: 5 } });
    expect(workForItem(exercise, done(5, 2))?.answers).toHaveLength(5);
  });

  it('a task checked before tasks kept their own time is dated by the finished test', () => {
    const task = item('czlowiek/gramatyka/test/test-4');
    const testWork = { answers: { 'test-4': 'x' }, checked: { 'test-4': true } };
    expect(homeworkItemStatus(task, state({ testWork, test: { best: 80, last: 80, attempts: 1, lastAt: BEFORE } }), GIVEN)).toMatchObject({ state: 'done', earlier: true });
    expect(homeworkItemStatus(task, state({ testWork }), GIVEN).state).toBe('todo');
    expect(homeworkItemStatus(task, state({ test: { best: 80, last: 80, attempts: 1, lastAt: AFTER } }), GIVEN).state).toBe('todo');
  });

  it('the essay counts from the lower word limit of its task, not from the first letter', () => {
    const task = item('czlowiek/pisanie');
    // The old single essay of Człowiek was the R task, so it is measured against the R limits.
    const { min, max } = writingLimits.R;
    const essay = (words: number, at = AFTER) => homeworkItemStatus(task, state({ essay: { text: Array(words).fill('word').join(' '), at } }), GIVEN);
    expect(homeworkItemStatus(task, state({ essay: { text: '   ', at: AFTER } }), GIVEN)).toMatchObject({ state: 'todo', evidence: { kind: 'essay' } });
    expect(essay(1)).toMatchObject({ state: 'todo', evidence: { score: { value: 1, of: min, unit: 'words' } } });
    expect(essay(min - 1).state).toBe('todo');
    expect(essay(min)).toMatchObject({ state: 'done', evidence: { at: AFTER, score: { value: min, unit: 'words' }, warn: false } });
    expect(essay(min).evidence.score?.of).toBeUndefined();
    expect(essay(max + 1)).toMatchObject({ state: 'done', evidence: { warn: true } });
    expect(essay(min, BEFORE)).toMatchObject({ state: 'done', earlier: true });
    expect(homeworkItemStatus(task, state({ essay: { text: 'too short', at: AFTER } }), GIVEN, { by: 'teacher', doneAt: AFTER }).state).toBe('done');
    expect(selfTickable(task)).toBe(false);
  });

  it('a grammar rule, the picture page and a deck are ticked by hand', () => {
    for (const target of ['czlowiek/gramatyka/gram-1', 'czlowiek/opis-foto', 'czlowiek/opis-foto/pytanie-2', 'czlowiek/slownictwo', 'fiszki/czlowiek']) {
      const task = item(target);
      expect(homeworkItemStatus(task, state({ mastered: ['a', 'b'], test: { best: 100, last: 100, attempts: 1, lastAt: AFTER } }), GIVEN).state).toBe('todo');
      expect(selfTickable(task)).toBe(true);
    }
    const deck = homeworkItemStatus(item('fiszki/czlowiek'), state({ mastered: ['a', 'b', 'c'] }, 2), GIVEN);
    expect(deck.evidence.kind).toBe('deck');
    expect(deck.evidence.score?.value).toBe(3);
    expect(deck.evidence.score?.of).toBeGreaterThan(2);
  });

  it('the teacher\'s tick wins over missing work', () => {
    const status = homeworkItemStatus(item('czlowiek/srodki/czl-sj-1'), state({}), GIVEN, { by: 'teacher', doneAt: AFTER });
    expect(status.state).toBe('done');
    expect(status.tick?.by).toBe('teacher');
  });

  it('a page that no longer exists is just a manual item', () => {
    const task = item('czlowiek/slownictwo/gone-text');
    expect(homeworkItemStatus(task, state({}), GIVEN).state).toBe('todo');
    expect(selfTickable(task)).toBe(true);
  });
});

describe('homework progress', () => {
  const hw: Homework = {
    id: 'hw',
    dueAt: '2026-11-13T16:00:00.000Z',
    createdAt: GIVEN,
    items: [item('czlowiek/gramatyka/test'), item(undefined, 'Rozdział 3')],
    students: [
      { id: 'maria', assignedAt: GIVEN },
      { id: 'evgeny', assignedAt: '2026-11-12T00:00:00.000Z' },
    ],
    ticks: { 'item-Rozdział 3': { maria: { by: 'student', doneAt: AFTER } } },
  };

  it('counts each learner separately and from their own assignment', () => {
    const s = state({ test: { best: 90, last: 90, attempts: 1, lastAt: AFTER } });
    expect(homeworkProgress(hw, 'maria', s, Date.parse('2026-11-12T00:00:00Z'))).toMatchObject({ done: 2, total: 2, complete: true, overdue: false, checked: false });
    // Evgeny got it after taking the test: the test counts all the same.
    expect(homeworkProgress(hw, 'evgeny', s, Date.parse('2026-11-12T00:00:00Z'))).toMatchObject({ done: 1, total: 2, complete: false, overdue: false });
    expect(homeworkProgress(hw, 'evgeny', s, Date.parse('2026-11-14T00:00:00Z')).overdue).toBe(true);
    expect(assignedAtOf(hw, hw.items[0], 'evgeny')).toBe('2026-11-12T00:00:00.000Z');
  });

  it('does the same for the learner\'s own copy', () => {
    const mine = { id: 'hw', dueAt: hw.dueAt, assignedAt: GIVEN, items: [{ ...hw.items[0] }, { ...hw.items[1], tick: { by: 'student' as const, doneAt: AFTER } }] };
    expect(myHomeworkProgress(mine, state({}), Date.parse('2026-11-12T00:00:00Z'))).toEqual({ done: 1, total: 2, complete: false, overdue: false, checked: false, doneItems: ['item-Rozdział 3'] });
    const checked = { ...mine, checkedAt: AFTER, checkedItems: ['item-Rozdział 3'] };
    expect(myHomeworkProgress(checked, state({}), Date.parse('2026-11-14T00:00:00Z'))).toMatchObject({ complete: false, checked: true, overdue: false });
  });
});

describe('defaultDueAt', () => {
  const lesson = (id: string, startsAt: string, ids: string[], status: Lesson['status'] = 'planned'): Lesson => ({
    id,
    startsAt,
    durationMin: 60,
    status,
    plan: '',
    summary: '',
    participants: ids.map((x) => ({ id: x, name: x })),
    homework: [],
  });

  it('is the next lesson of the same learners', () => {
    const now = lesson('a', '2026-11-10T16:00:00Z', ['maria']);
    const next = lesson('b', '2026-11-17T16:00:00Z', ['maria']);
    const other = lesson('c', '2026-11-12T16:00:00Z', ['evgeny']);
    expect(defaultDueAt(now, [other, next, now])).toBe(next.startsAt);
  });

  it('skips cancelled lessons and falls back to a week later at 23:59 Warsaw time', () => {
    const now = lesson('a', '2026-11-10T16:00:00Z', ['maria']);
    const cancelled = lesson('b', '2026-11-17T16:00:00Z', ['maria'], 'cancelled');
    expect(defaultDueAt(now, [now, cancelled])).toBe('2026-11-17T22:59:00.000Z');
  });
});

describe('a mock exam as homework', () => {
  const mark = (at: string, points: number | null, id = 'a1') => ({ id, paperId: 'p1', at, points, max: points === null ? null : 60, repeat: false });
  const with_ = (patch: Partial<ProgressState>): ProgressState => ({ ...state({}), ...patch });
  it('is done by the attempt finished after it was given, whatever its result', () => {
    const task = item('egzamin/p1');
    expect(selfTickable(task)).toBe(false);
    expect(homeworkItemStatus(task, state({}), GIVEN).state).toBe('todo');
    expect(homeworkItemStatus(task, with_({ exams: [{ ...mark(AFTER, 5), paperId: 'p2' }] }), GIVEN).state).toBe('todo');
    expect(homeworkItemStatus(task, with_({ exams: [mark(BEFORE, 30), mark(AFTER, 41, 'a2')] }), GIVEN)).toMatchObject({ state: 'done', evidence: { kind: 'exam', href: '#egzamin/wynik/a2', score: { value: 41, of: 60 } } });
    // The time is over, the result is not open yet: done, without a score.
    expect(homeworkItemStatus(task, with_({ exams: [mark(AFTER, null)] }), GIVEN).evidence.score).toBeUndefined();
  });
  it('counts the oral exam with the teacher’s points when there are some', () => {
    const points = { tasks: [3, 3, 3], range: 2, accuracy: 2, pronunciation: 1, fluency: 1 };
    const mock = { at: AFTER, tasks: ORAL_TASKS.map((task) => ({ task, moduleId: 'czlowiek' })), points };
    expect(homeworkItemStatus(item('egzamin/ustny'), with_({ oralMocks: [mock] }), GIVEN)).toMatchObject({ state: 'done', evidence: { score: { value: 15, of: 30 } } });
    expect(homeworkItemStatus(item('egzamin/ustny'), with_({ oralMocks: [{ ...mock, teacher: { ...points, range: 4 } }] }), GIVEN).evidence.score?.value).toBe(17);
  });
});
