import { describe, expect, it } from 'vitest';
import { describeTarget, parseTarget } from './courseTargets';
import { unitsByModule } from './data/courseUnits';
import { allModules } from './data/modulesData';
import { pageTargets, parseHash, toHash } from './routing';
import { exerciseTarget, findTestExercise, testExercises } from './testOrder';
import { placeOf } from './units';

const czlowiek = allModules.find((m) => m.id === 'czlowiek')!;

describe('the exercises of a module test', () => {
  it('hold every question once, one level and one kind of answer each, under ids no question has', () => {
    for (const m of allModules) {
      const exercises = testExercises(m);
      expect(exercises.flatMap((e) => e.questions.map((q) => q.id)).sort(), m.id).toEqual(m.testQuestions.map((q) => q.id).sort());
      expect(exercises.filter((e) => e.questions.some((q) => q.level !== e.level))).toEqual([]);
      // Never a choice beside a gap to type in (the owner's rule of 2026-12-27).
      expect(exercises.filter((e) => new Set(e.questions.map((q) => !!q.options?.length)).size > 1).map((e) => e.id)).toEqual([]);
      expect(new Set(exercises.map((e) => e.id)).size).toBe(exercises.length);
      expect(exercises.filter((e) => m.testQuestions.some((q) => q.id === e.id))).toEqual([]);
    }
  });

  it('never fall apart between two lessons or sections', () => {
    for (const [moduleId, units] of Object.entries(unitsByModule))
      for (const e of testExercises(allModules.find((m) => m.id === moduleId)!)) {
        const places = units.flatMap((u) => Object.entries(u.sections).filter(([, list]) => e.questions.some((q) => list.includes(exerciseTarget(moduleId, q)))).map(([s]) => `${u.id}/${s}`));
        expect(places, e.id).toHaveLength(1);
      }
  });

  it('have an address that opens them in the lesson and on the page of the test', () => {
    const hash = '#czlowiek/gramatyka/test/cw-czl-l2-p-wybor';
    expect(toHash(parseHash(hash))).toBe(hash.slice(1));
    expect(placeOf(parseHash(hash, true))).toMatchObject({ unit: { id: 'czl-l2' }, section: 'use-of-english', focus: { target: hash.slice(1) } });
    expect(placeOf(parseHash('#czlowiek/gramatyka/test/cw-gram-1-form-p-wybor', true))).toMatchObject({ unit: { id: 'czl-l3' }, section: 'grammar' });
    expect(pageTargets(parseHash('#czlowiek/lekcja/czl-l1/gramatyka', true))).toEqual(expect.arrayContaining(['czlowiek/gramatyka/test/czl-adj-1', 'czlowiek/gramatyka/test/cw-gram-3-p-wybor']));
    expect(parseTarget('czlowiek/gramatyka/test/cw-nie-ma-p')).toBeUndefined();
  });

  it('keep the wider exercise of a module that has got lessons, or of a rule that became a page of a tense', () => {
    expect(testExercises(czlowiek).some((e) => e.id === 'cw-inne-p-wybor' || e.id === 'cw-gram-1-p-wybor')).toBe(false);
    expect(findTestExercise(czlowiek, 'cw-inne-p-wybor')!.questions.length).toBe(testExercises(czlowiek).filter((e) => e.unit && e.level === 'P' && e.answer === 'choice').flatMap((e) => e.questions).length);
    expect(findTestExercise(czlowiek, 'cw-gram-1-p-wybor')!.questions).toHaveLength(15);
  });

  it('are told apart by their names', () => {
    for (const m of allModules) {
      const names = testExercises(m).map((e) => JSON.stringify(describeTarget(parseTarget(exerciseTarget(m.id, e))!)!.item));
      expect(new Set(names).size, m.id).toBe(names.length);
    }
  });
});
