import { describe, expect, it } from 'vitest';
import { allModules } from './data/modulesData';
import { moduleTaskCount } from './maturaCoverage';
import { emptyModuleProgress, type ProgressState } from './progress-context';
import { savedTasks, taskGroups } from './studentTasks';
import { unitsOf } from './units';

const czlowiek = allModules.find((m) => m.id === 'czlowiek')!;
const plain = allModules.find((m) => unitsOf(m.id).length === 0)!;
const result = (best: number, day: string) => ({ best, last: best, attempts: 1, lastAt: `2026-12-${day}T10:00:00.000Z` });
const state: ProgressState = {
  version: 1,
  modules: { czlowiek: { ...emptyModuleProgress(), exercises: { 'czl-sj-1': result(90, '20'), 'czl-sj-3': result(60, '22') }, listening: { 'czl-sl-1': result(80, '21') } } },
};

describe("a module on the learner's page", () => {
  it('adds up to the number in the panel, at either level and with or without lessons', () => {
    for (const m of allModules)
      for (const level of ['podstawowa', 'rozszerzona', undefined] as const) {
        const groups = taskGroups(m, state, level);
        const whole = moduleTaskCount(m, state, level);
        expect(groups.reduce((n, g) => n + g.count.total, 0), m.id).toBe(whole.total);
        expect(groups.reduce((n, g) => n + g.count.done, 0), m.id).toBe(whole.done);
      }
  });

  it('has a group for every lesson, and one for the module test', () => {
    const groups = taskGroups(czlowiek, state, 'podstawowa');
    expect(groups.map((g) => g.unit?.id)).toEqual([...unitsOf('czlowiek').map((u) => u.id), undefined]);
    expect(groups.at(-1)?.count.total).toBe(1);
    expect(taskGroups(plain, undefined, 'podstawowa')).toHaveLength(1);
  });

  it('lists what was done, passed or not, the latest first', () => {
    expect(savedTasks(czlowiek, state).map((x) => x.target)).toEqual(['czlowiek/srodki/czl-sj-3', 'czlowiek/sluchanie/czl-sl-1', 'czlowiek/srodki/czl-sj-1']);
    expect(savedTasks(czlowiek, undefined)).toEqual([]);
    const inLessons = taskGroups(czlowiek, state, 'podstawowa').flatMap((g) => (g.unit ? g.tasks : []));
    expect(inLessons).toHaveLength(3);
  });
});
