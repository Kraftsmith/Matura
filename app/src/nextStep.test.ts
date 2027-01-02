import { describe, expect, it } from 'vitest';
import { canOpenModule } from './access';
import { unitsByModule, unitsComplete } from './data/courseUnits';
import { allModules } from './data/modulesData';
import { languageUseExercisesByModule } from './data/languageUseExercises';
import { listeningSetsByModule } from './data/listening';
import { readingSetsByModule } from './data/reading';
import { vocabularyExercisesByText } from './data/vocabularyExercises';
import { itemKeys } from './languageUse';
import { withExerciseAnswer, withExerciseReset, withExerciseRevealed, withGapAnswer, withGapsReset, withSetAnswer, withSetDraft, withTestAnswer, withTestReset } from './itemWork';
import { nextStep, offeredSteps } from './nextStep';
import { emptyModuleProgress, type ModuleProgress, type ProgressState } from './progress-context';
import { withSpeaking } from './progressOps';
import { findTestExercise } from './testOrder';
import { parseTarget, targetLevel } from './courseTargets';
import { unitOfTarget } from './units';
import { withEssay } from './writing';

const all = () => true;
const free = (id: string) => canOpenModule({ fullAccess: false }, id);
const at = (n: number) => `2027-01-02T10:${String(n).padStart(2, '0')}:00.000Z`;
const czlowiek = allModules.find((m) => m.id === 'czlowiek')!;
const plainId = allModules.find((m) => !unitsComplete.includes(m.id))!.id;
const stateOf = (modules: Record<string, ModuleProgress>): ProgressState => ({ version: 1, modules });
const basic = offeredSteps('podstawowa', all);
const after = (target: string) => basic[basic.findIndex((s) => s.target === target) + 1]?.target;

/** The learner does the whole task at a given minute, one wrong answer after another: the result does not matter. */
const finish = (m: ModuleProgress, target: string, n: number): ModuleProgress => {
  const t = parseTarget(target)!;
  const module = allModules.find((x) => x.id === t.moduleId)!;
  const item = t.item!;
  if (t.task) return findTestExercise(module, t.task)!.questions.reduce((acc, q) => withTestAnswer(acc, q, 'x', module.testQuestions, at(n)), m);
  switch (t.section) {
    case 'opis-foto':
      return withSpeaking(m, item ? `opis/${item}` : 'opis', ['none', 'none', 'none', 'none'], at(n));
    case 'rola':
    case 'material':
      return withSpeaking(m, t.section, ['none', 'none', 'none', 'none'], at(n));
    case 'slownictwo': {
      const { items } = vocabularyExercisesByText[item];
      return items.reduce((acc, _, i) => withGapAnswer(acc, item, items, i, 'x', at(n)), m);
    }
    case 'srodki': {
      const ex = languageUseExercisesByModule[t.moduleId]!.find((e) => e.id === item)!;
      return itemKeys(ex).reduce((acc, key) => withExerciseAnswer(acc, ex, key, 'x', at(n)), m);
    }
    case 'czytanie':
    case 'sluchanie': {
      const part = t.section === 'czytanie' ? 'reading' : 'listening';
      const set = (part === 'reading' ? readingSetsByModule : listeningSetsByModule)[t.moduleId]!.find((s) => s.id === item)!;
      return set.items.reduce((acc, i) => withSetAnswer(acc, part, set, i.id, 'x', at(n)), m);
    }
    default:
      return { ...m, essays: { ...m.essays, [item]: { text: 'word '.repeat(210), at: at(n) } } };
  }
};
const finishAll = (targets: string[], minute = (i: number) => i % 50): ProgressState => {
  const modules: Record<string, ModuleProgress> = {};
  targets.forEach((target, i) => {
    const id = target.split('/')[0];
    modules[id] = finish(modules[id] ?? emptyModuleProgress(), target, minute(i));
  });
  return stateOf(modules);
};

const sj3 = languageUseExercisesByModule.czlowiek!.find((e) => e.id === 'czl-sj-3')!;
const sl1 = listeningSetsByModule.czlowiek!.find((s) => s.id === 'czl-sl-1')!;
const gapText = basic.find((s) => s.moduleId === 'czlowiek' && s.target.includes('/slownictwo/'))!.target;
const gapId = gapText.split('/')[2];
const gaps = vocabularyExercisesByText[gapId].items;

describe('the order of the course', () => {
  it('has every task once, each at the place its lesson page gives it', () => {
    const steps = offeredSteps('rozszerzona', all);
    expect(new Set(steps.map((s) => s.target)).size).toBe(steps.length);
    expect(new Set(steps.map((s) => s.moduleId)).size).toBe(allModules.length);
    for (const s of steps) {
      expect(parseTarget(s.target), s.target).toBeDefined();
      if (!unitsComplete.includes(s.moduleId)) expect(s.unit, s.target).toBeUndefined();
      else expect(unitOfTarget(s.moduleId, s.target), s.target).toEqual({ unit: s.unit, section: s.section });
    }
  });

  it('goes lesson by lesson, and leaves out what the site cannot tell is done', () => {
    const lessons = basic.filter((s) => s.moduleId === 'czlowiek').map((s) => s.unit!.id);
    expect([...new Set(lessons)]).toEqual(unitsByModule.czlowiek.map((u) => u.id));
    expect(lessons).toEqual([...lessons].sort());
    expect(basic.some((s) => /\/fiszki|\/gramatyka\/(?!test\/cw-)|\/gramatyka\/test$/.test(s.target))).toBe(false);
  });

  it('takes the rules in the order of the lesson, not of the module', () => {
    const rules = offeredSteps('rozszerzona', all).filter((s) => s.unit?.id === 'edu-l2' && s.section === 'grammar').map((s) => s.target.split('/')[3].slice(3, 9));
    expect([...new Set(rules)]).toEqual(['edu-g3', 'edu-g1']);
    expect(rules).toEqual([...rules].sort().reverse());
  });
});

describe('a learner with no work', () => {
  it('starts with the first task of the first lesson of Człowiek, a guest too', () => {
    for (const state of [undefined, stateOf({}), stateOf({ czlowiek: emptyModuleProgress() })]) {
      const step = nextStep(state, undefined, free);
      expect(step).toMatchObject({ target: 'czlowiek/opis-foto/czl-foto-2', isNew: true, section: 'speaking' });
      expect(step?.unit?.titlePl).toBe('Wygląd i pierwsze wrażenie');
    }
  });
});

describe('a task left in the middle', () => {
  it('is offered itself, whatever its kind', () => {
    const key = itemKeys(sj3);
    const cw = basic.find((s) => s.target.includes('/test/cw-'))!.target;
    const question = findTestExercise(czlowiek, cw.split('/')[3])!.questions[0];
    const m = emptyModuleProgress();
    const cases: [string, ModuleProgress][] = [
      ['czlowiek/srodki/czl-sj-3', withExerciseAnswer(withExerciseAnswer(m, sj3, key[0], 'x', at(1)), sj3, key[1], 'x', at(2))],
      ['czlowiek/sluchanie/czl-sl-1', withSetAnswer(m, 'listening', sl1, sl1.items[0].id, 'A', at(1))],
      // Typed and not checked yet is an answer too.
      ['czlowiek/sluchanie/czl-sl-1', withSetDraft(m, 'listening', sl1, sl1.items[0].id, 'A', at(1))],
      [gapText, withGapAnswer(m, gapId, gaps, 0, 'x', at(1))],
      [cw, withTestAnswer(m, question, 'x', czlowiek.testQuestions, at(1))],
      ['czlowiek/pisanie/czlowiek-p', withEssay(m, 'czlowiek', 'czlowiek-p', { text: 'Hi Tom' })],
      ['czlowiek/rola', { ...m, speaking: { rola: { marks: ['none', undefined, undefined, undefined] as never, at: at(1) } } }],
    ];
    for (const [target, work] of cases) expect(nextStep(stateOf({ czlowiek: work }), 'podstawowa', all), target).toMatchObject({ target, isNew: false });
  });

  it('is the latest one of several', () => {
    let m = withSetAnswer(emptyModuleProgress(), 'listening', sl1, sl1.items[0].id, 'A', at(5));
    m = withExerciseAnswer(m, sj3, itemKeys(sj3)[0], 'x', at(3));
    expect(nextStep(stateOf({ czlowiek: m }), 'podstawowa', all)?.target).toBe('czlowiek/sluchanie/czl-sl-1');
  });

  it('may be another try of a finished one; a try not begun is not', () => {
    const done = finish(emptyModuleProgress(), 'czlowiek/srodki/czl-sj-3', 1);
    const again = withExerciseReset(done, sj3);
    expect(nextStep(stateOf({ czlowiek: again }), 'podstawowa', all)?.target).toBe(after('czlowiek/srodki/czl-sj-3'));
    expect(nextStep(stateOf({ czlowiek: withExerciseAnswer(again, sj3, itemKeys(sj3)[0], 'x', at(2)) }), 'podstawowa', all)?.target).toBe('czlowiek/srodki/czl-sj-3');
    const text = withGapsReset(finish(emptyModuleProgress(), gapText, 1), gapId, at(2));
    expect(nextStep(stateOf({ czlowiek: text }), 'podstawowa', all)?.target).toBe(after(gapText));
    const cw = basic.find((s) => s.target.includes('/test/cw-'))!.target;
    const ids = findTestExercise(czlowiek, cw.split('/')[3])!.questions.map((q) => q.id);
    const test = withTestReset(finish(emptyModuleProgress(), cw, 1), ids, czlowiek.testQuestions);
    expect(nextStep(stateOf({ czlowiek: test }), 'podstawowa', all)?.target).toBe(after(cw));
    const first = findTestExercise(czlowiek, cw.split('/')[3])!.questions[0];
    expect(nextStep(stateOf({ czlowiek: withTestAnswer(test, first, 'x', czlowiek.testQuestions, at(2)) }), 'podstawowa', all)?.target).toBe(cw);
  });

  it('counts as done again once something newer is finished', () => {
    const cw = basic.find((s) => s.target.includes('/test/cw-'))!.target;
    const { questions } = findTestExercise(czlowiek, cw.split('/')[3])!;
    const before = basic[basic.findIndex((s) => s.target === cw) - 1].target;
    const test = withTestAnswer(withTestReset(finish(emptyModuleProgress(), cw, 1), questions.map((q) => q.id), czlowiek.testQuestions), questions[0], 'x', czlowiek.testQuestions, at(2));
    expect(nextStep(stateOf({ czlowiek: finish(test, before, 3) }), 'podstawowa', all)?.target).toBe(after(cw));
    const exercise = withExerciseAnswer(withExerciseReset(finish(emptyModuleProgress(), 'czlowiek/srodki/czl-sj-3', 1), sj3), sj3, itemKeys(sj3)[0], 'x', at(2));
    const beforeSj3 = basic[basic.findIndex((s) => s.target === 'czlowiek/srodki/czl-sj-3') - 1].target;
    expect(nextStep(stateOf({ czlowiek: finish(exercise, beforeSj3, 3) }), 'podstawowa', all)?.target).toBe(after('czlowiek/srodki/czl-sj-3'));
  });
});

describe('a finished task', () => {
  it('gives way to the next one, whatever its result and also with the key shown', () => {
    for (const { target } of basic.filter((s) => s.unit?.id === 'czl-l1').slice(0, -1))
      expect(nextStep(finishAll([target]), 'podstawowa', all), target).toMatchObject({ target: after(target), isNew: false });
    const revealed = withExerciseRevealed(emptyModuleProgress(), sj3, at(1));
    expect(nextStep(stateOf({ czlowiek: revealed }), 'podstawowa', all)?.target).toBe(after('czlowiek/srodki/czl-sj-3'));
  });

  it('does not take questions checked empty for answered ones', () => {
    const { testQuestions } = czlowiek;
    const old: ModuleProgress = {
      ...emptyModuleProgress(),
      test: { best: 0, last: 0, attempts: 1, lastAt: at(1) },
      testWork: { answers: {}, checked: Object.fromEntries(testQuestions.map((q) => [q.id, true])) },
    };
    expect(nextStep(stateOf({ czlowiek: old }), 'podstawowa', all)).toMatchObject({ target: basic[0].target, isNew: true });
    const answered = { ...old, testWork: { ...old.testWork!, answers: Object.fromEntries(testQuestions.map((q) => [q.id, 'x'])) } };
    const lastTest = basic.filter((s) => s.target.startsWith('czlowiek/gramatyka/test/')).at(-1)!.target;
    expect(nextStep(stateOf({ czlowiek: answered }), 'podstawowa', all)?.target).toBe(after(lastTest));
  });

  it('skips what is done already', () => {
    const [a, b, c, d] = basic.map((s) => s.target);
    expect(nextStep(finishAll([b, c, a]), 'podstawowa', all)?.target).toBe(d);
  });

  it('leads from the last task of a lesson to the next lesson, and of a module to the next module the learner can open', () => {
    const lastOf = (id: string) => basic.filter((s) => s.unit?.id === id).at(-1)!.target;
    expect(nextStep(finishAll([lastOf('czl-l1')]), 'podstawowa', all)?.unit?.id).toBe('czl-l2');
    expect(nextStep(finishAll([lastOf('czl-l3')]), 'podstawowa', all)?.unit?.id).toBe('dom-l1');
    const third = allModules[2].id;
    expect(nextStep(finishAll([lastOf('czl-l3')]), 'podstawowa', (id) => id === 'czlowiek' || id === third)?.moduleId).toBe(third);
  });

  it('leads back to what was skipped after the end of the course', () => {
    expect(nextStep(finishAll([basic.at(-1)!.target]), 'podstawowa', all)?.target).toBe(basic[0].target);
    const own = offeredSteps('podstawowa', free);
    expect(nextStep(finishAll([own[0].target, own.at(-1)!.target]), undefined, free)?.target).toBe(own[1].target);
  });

  it('leaves nothing to offer when everything is done', () => {
    const own = offeredSteps('podstawowa', free).map((s) => s.target);
    expect(nextStep(finishAll(own), 'podstawowa', free)).toBeUndefined();
    expect(nextStep(finishAll(own), 'rozszerzona', free)).toBeDefined();
  });
});

describe('what the learner may be sent to', () => {
  it('is of their level: no extended task for the basic level or for none', () => {
    const levelOf = (target: string) => targetLevel(allModules.find((m) => m.id === target.split('/')[0])!, parseTarget(target)!);
    for (const level of ['podstawowa', undefined] as const) expect(offeredSteps(level, all).some((s) => levelOf(s.target) === 'R')).toBe(false);
    expect(offeredSteps('rozszerzona', all).some((s) => levelOf(s.target) === 'R')).toBe(true);
    // An extended text begun before the level was changed is not where a basic-level learner goes on.
    const begun = withEssay(emptyModuleProgress(), 'czlowiek', 'czlowiek-r', { text: 'Some people say' });
    expect(nextStep(stateOf({ czlowiek: begun }), 'rozszerzona', all)?.target).toBe('czlowiek/pisanie/czlowiek-r');
    expect(nextStep(stateOf({ czlowiek: begun }), 'podstawowa', all)).toMatchObject({ target: basic[0].target, isNew: false });
  });

  it('is never in a closed module, also after the access ended', () => {
    const dom = basic.find((s) => s.moduleId === 'miejsce-zamieszkania' && s.target.includes('/srodki/'))!.target;
    const ex = languageUseExercisesByModule['miejsce-zamieszkania']!.find((e) => dom.endsWith(e.id))!;
    const state = stateOf({ 'miejsce-zamieszkania': withExerciseAnswer(emptyModuleProgress(), ex, itemKeys(ex)[0], 'x', at(1)) });
    expect(nextStep(state, 'podstawowa', all)?.target).toBe(dom);
    expect(nextStep(state, 'podstawowa', free)).toMatchObject({ target: basic[0].target, isNew: false });
  });

  it('goes tab by tab in a module whose lessons are not open yet, and names no lesson', () => {
    const own = basic.filter((s) => s.moduleId === plainId);
    const step = nextStep(finishAll([own[0].target]), 'podstawowa', all);
    expect(step).toMatchObject({ target: own[1].target, moduleId: plainId });
    expect(step?.unit).toBeUndefined();
  });
});
