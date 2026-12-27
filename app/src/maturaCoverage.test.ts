import { readingSetsByModule } from './data/reading';
import { listeningSetsByModule } from './data/listening';
import { allModules } from './data/modulesData';
import { languageUseExercisesByModule } from './data/languageUseExercises';
import { writingPromptsByModule } from './data/writingPrompts';
import { describe, expect, it } from 'vitest';
import { courseCoverage, daysTo, moduleTaskCount } from './maturaCoverage';
import { emptyModuleProgress, emptyProgressState } from './progress-context';
import { parseHash, toHash } from './routing';
import { examFacts, matura } from './data/exam';

describe('the Matura section', () => {
  it('has its own address', () => {
    expect(parseHash('#matura')).toMatchObject({ section: 'matura' });
    expect(toHash({ moduleId: 'czlowiek', section: 'matura' })).toBe('matura');
  });

  it('counts listening sets at the level and points at the first one not done', () => {
    const state = emptyProgressState();
    state.modules.czlowiek = { ...emptyModuleProgress(), listening: { 'czl-sl-1': { best: 80, last: 80, attempts: 1, lastAt: '2026-12-21' } } };
    const listening = courseCoverage('P', state).find((c) => c.part === 'listening')!;
    const pListening = Object.values(listeningSetsByModule).flat().filter((s) => s.level === 'P').length;
    expect(listening).toEqual({ part: 'listening', total: pListening, done: 1, next: 'czlowiek/sluchanie/czl-sl-2' });
    expect(courseCoverage('R', state).find((c) => c.part === 'listening')!.total).toBe(Object.values(listeningSetsByModule).flat().filter((s) => s.level === 'R').length);
  });

  it('counts reading sets and writing tasks at the level', () => {
    const pReading = Object.values(readingSetsByModule).flat().filter((s) => s.level === 'P').length;
    expect(courseCoverage('P', undefined).find((c) => c.part === 'reading')).toEqual({ part: 'reading', total: pReading, done: 0, next: 'czlowiek/czytanie/czl-czyt-1' });
    expect(courseCoverage('R', undefined).find((c) => c.part === 'writing')).toMatchObject({ total: 14, next: 'czlowiek/pisanie/czlowiek-r' });
    expect(courseCoverage('P', undefined).find((c) => c.part === 'writing')!.total).toBe(Object.values(writingPromptsByModule).flat().filter((p) => p.level === 'P').length);
  });

  it('counts days to the exam and stops after it', () => {
    expect(daysTo(matura.writtenDate, new Date('2027-05-05T10:00:00').getTime())).toBe(1);
    expect(daysTo(matura.writtenDate, new Date('2027-05-07T10:00:00').getTime())).toBeUndefined();
  });

  it('counts calendar days in Warsaw: 0 all through the exam day, never -0, and the same across a change of clocks', () => {
    expect(Object.is(daysTo('2027-05-06', Date.parse('2027-05-06T16:00:00+02:00')), 0)).toBe(true);
    expect(daysTo('2027-05-06', Date.parse('2027-05-06T23:30:00+02:00'))).toBe(0);
    expect(daysTo('2027-05-06', Date.parse('2027-05-05T23:30:00+02:00'))).toBe(1);
    expect(daysTo('2027-11-01', Date.parse('2027-10-31T00:30:00+02:00'))).toBe(1);
  });

  it('does not count a set checked below the pass mark as done', () => {
    const state = emptyProgressState();
    state.modules.czlowiek = { ...emptyModuleProgress(), reading: { 'czl-czyt-1': { best: 0, last: 0, attempts: 1, lastAt: '2026-12-21' } } };
    expect(courseCoverage('P', state).find((c) => c.part === 'reading')).toMatchObject({ done: 0, next: 'czlowiek/czytanie/czl-czyt-1' });
  });

  it('counts Środki from the section and the module test as one task, so R has tasks too', () => {
    const tests = (l: 'P' | 'R') => allModules.filter((m) => m.testQuestions.some((q) => q.level === l)).length;
    const exercises = (l: 'P' | 'R') => Object.values(languageUseExercisesByModule).flat().filter((e) => e.level === l).length;
    expect(courseCoverage('R', undefined).find((c) => c.part === 'language')!.total).toBe(exercises('R') + tests('R'));
    expect(courseCoverage('R', undefined).find((c) => c.part === 'language')!.total).toBeGreaterThan(0);
    expect(courseCoverage('P', undefined).find((c) => c.part === 'language')!.total).toBe(exercises('P') + tests('P'));
    const questions = allModules[0].testQuestions.filter((q) => q.level === 'R');
    const state = emptyProgressState();
    const answer = (n: number) => {
      state.modules[allModules[0].id] = { ...emptyModuleProgress(), testTasks: Object.fromEntries(questions.slice(0, n).map((q) => [q.id, { answer: 'x', correct: true, attempts: 1, lastAt: '2026-12-21' }])) };
      return courseCoverage('R', state).find((c) => c.part === 'language')!;
    };
    expect(answer(Math.ceil(questions.length * 0.8) - 1)).toMatchObject({ done: 0 });
    expect(answer(Math.ceil(questions.length * 0.8))).toMatchObject({ done: 1 });
    // A saved result of a whole run settles the basic part only.
    state.modules[allModules[0].id] = { ...emptyModuleProgress(), test: { best: 90, last: 90, attempts: 1, lastAt: '2026-12-21' } };
    expect(courseCoverage('R', state).find((c) => c.part === 'language')!.done).toBe(0);
    expect(courseCoverage('P', state).find((c) => c.part === 'language')!.done).toBe(1);
  });

  it('gives the teacher the same numbers as the parts of the exam give the learner', () => {
    const state = emptyProgressState();
    state.modules.czlowiek = { ...emptyModuleProgress(), listening: { 'czl-sl-1': { best: 80, last: 80, attempts: 1, lastAt: '2026-12-21' } }, test: { best: 90, last: 90, attempts: 1, lastAt: '2026-12-21' } };
    const sum = (list: { done: number; total: number }[]) => list.reduce((a, x) => ({ done: a.done + x.done, total: a.total + x.total }), { done: 0, total: 0 });
    const p = courseCoverage('P', state);
    const r = courseCoverage('R', state).filter((c) => c.part !== 'speaking');
    expect(sum(allModules.map((m) => moduleTaskCount(m, state, 'podstawowa')))).toEqual(sum(p));
    expect(sum(allModules.map((m) => moduleTaskCount(m, state, 'rozszerzona')))).toEqual(sum([...p, ...r]));
  });

  it('counts the three oral tasks of every topic and opens the first one not done', () => {
    const state = emptyProgressState();
    const speaking = () => courseCoverage('P', state).find((c) => c.part === 'speaking')!;
    expect(speaking()).toMatchObject({ total: allModules.length * 3, done: 0, next: 'czlowiek/rola' });
    state.modules.czlowiek = { ...emptyModuleProgress(), speaking: { rola: { marks: ['developed', 'developed', 'addressed', 'none'], at: '2026-12-21' } }, pictureNotes: { 1: 'notes' } };
    // Task 1 is done; task 2 with notes to one question only opens the next question.
    expect(speaking()).toMatchObject({ done: 1, next: 'czlowiek/opis-foto/pytanie-2' });
    const all = Object.fromEntries(allModules[0].pictureDescriptions[0].examQuestions.map((q) => [q.questionNumber, 'notes']));
    state.modules.czlowiek = { ...state.modules.czlowiek, pictureNotes: all };
    // Notes to every question are not a self-check yet.
    expect(speaking()).toMatchObject({ done: 1, next: 'czlowiek/opis-foto' });
    state.modules.czlowiek.speaking!.opis = { marks: ['developed', 'developed', 'addressed', 'none'], at: '2026-12-21' };
    expect(speaking()).toMatchObject({ done: 2, next: 'czlowiek/material' });
  });

  it('does not count a self-check with parts left unmarked', () => {
    const state = emptyProgressState();
    state.modules.czlowiek = { ...emptyModuleProgress(), speaking: { material: { marks: ['developed'], at: '2026-12-21' } } };
    expect(courseCoverage('P', state).find((c) => c.part === 'speaking')!.done).toBe(0);
  });

  it('counts the tasks of a module for the teacher: the basic level alone, both levels for the extended one', () => {
    const totals = (level: 'podstawowa' | 'rozszerzona' | undefined) => allModules.map((m) => moduleTaskCount(m, undefined, level).total);
    const sum = (list: number[]) => list.reduce((n, x) => n + x, 0);
    expect(totals(undefined)).toEqual(totals('podstawowa'));
    expect(sum(totals('rozszerzona'))).toBeGreaterThan(sum(totals('podstawowa')));
    const m = allModules[0];
    const state = emptyProgressState();
    expect(moduleTaskCount(m, state, 'podstawowa')).toMatchObject({ done: 0, started: false });
    const exercise = languageUseExercisesByModule[m.id].find((e) => e.level === 'P')!;
    state.modules[m.id] = { ...emptyModuleProgress(), exercises: { [exercise.id]: { best: 79, last: 79, attempts: 1, lastAt: '2026-12-21T10:00:00Z' } } };
    expect(moduleTaskCount(m, state, 'podstawowa')).toMatchObject({ done: 0, started: true });
    // The whole test is one task.
    state.modules[m.id].exercises![exercise.id].best = 80;
    state.modules[m.id].test = { best: 80, last: 80, attempts: 1, lastAt: '2026-12-21T10:00:00Z' };
    expect(moduleTaskCount(m, state, 'podstawowa').done).toBe(2);
  });

  it('gives every fact a source and a date of checking', () => {
    for (const [id, f] of Object.entries(examFacts)) {
      expect(f.source, id).toBeTruthy();
      expect(f.sourceUrl, id).toMatch(/^https:\/\//);
      expect(f.checkedOn, id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});
