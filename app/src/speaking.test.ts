import { describe, expect, it } from 'vitest';
import type { ElementMark } from './types';
import { allModules } from './data/modulesData';
import { rolePlayByModule, stimulusByModule, validateSpeaking, warmUpQuestions } from './data/speaking';
import { communicationScore, drawOralSet, marksComplete, oralScore, oralTaskPoints, oralTasksOf, oralWorkAnswers, pickTwoQuestions, pickWarmUp } from './speaking';
import { parseHash, siteUrl, toHash, pageTargets } from './routing';
import { describeTarget, moduleTargets, parseTarget, targetKind } from './courseTargets';
import { emptyModuleProgress, emptyProgressState } from './progress-context';
import { mergeGuestProgress, opSaveOralMock, withSpeaking, MAX_ORAL_MOCKS } from './progressOps';
import { countGuestWork } from './guest/guestWork';
import { ownOralMocks, validOralMocks } from '../api/_lib/progress';

const marks = (d: number, a: number): ElementMark[] => [...Array(d).fill('developed'), ...Array(a).fill('addressed'), ...Array(4 - d - a).fill('none')];

describe('TABELA A (Informator 2024/2025, s. 11)', () => {
  it('gives the points of the table for each number addressed and developed', () => {
    // [developed, addressed only, points]
    const table: [number, number, number][] = [
      [4, 0, 6], [3, 1, 5], [2, 2, 4], [1, 3, 3], [0, 4, 2],
      [3, 0, 4], [2, 1, 3], [1, 2, 2], [0, 3, 1],
      [2, 0, 3], [1, 1, 2], [0, 2, 1],
      [1, 0, 1], [0, 1, 0],
      [0, 0, 0],
    ];
    for (const [d, a, points] of table) expect(communicationScore(marks(d, a)), `${d} developed, ${a} addressed`).toBe(points);
  });

  it('needs all four parts marked before a self-check counts', () => {
    expect(marksComplete(['developed', 'none', 'addressed', 'none'])).toBe(true);
    expect(marksComplete(['developed', undefined as unknown as ElementMark, 'addressed', 'none'])).toBe(false);
    expect(marksComplete(undefined)).toBe(false);
  });
});

describe('oral content (Spec - Egzamin i luki §7)', () => {
  it('has tasks 1 and 3 for every topic, all valid', () => {
    expect(validateSpeaking(allModules.map((m) => m.id))).toEqual([]);
    for (const m of allModules) {
      expect(rolePlayByModule[m.id], m.id).toBeTruthy();
      expect(stimulusByModule[m.id], m.id).toBeTruthy();
      expect(oralTasksOf(m.id)).toEqual(['rola', 'opis', 'material']);
    }
  });

  it('reports a topic the course does not have and a point without an examiner line', () => {
    expect(validateSpeaking(['czlowiek'])).toContain('speaking: unknown topic praca');
  });

  it('keeps the model role-plays and task 3 answers within a spoken length', () => {
    const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
    for (const [id, r] of Object.entries(rolePlayByModule)) {
      const total = r.modelDialogue.reduce((n, l) => n + words(l.text), 0);
      expect(total, id).toBeGreaterThan(250);
      expect(total, id).toBeLessThan(480);
    }
    for (const [id, s] of Object.entries(stimulusByModule)) {
      expect(words(s.modelAnswer.choice), id).toBeGreaterThan(60);
      expect(words(s.modelAnswer.rejection), id).toBeGreaterThan(40);
    }
  });
});

describe('the draw of the mock exam (§7.5)', () => {
  const seq = (...xs: number[]) => {
    let i = 0;
    return () => xs[i++ % xs.length];
  };

  it('takes tasks 1, 2 and 3 from three different topics', () => {
    for (let k = 0; k < 20; k++) {
      const set = drawOralSet(allModules)!;
      expect(set.map((s) => s.task)).toEqual(['rola', 'opis', 'material']);
      expect(new Set(set.map((s) => s.moduleId)).size).toBe(3);
    }
  });

  it('uses the one open topic for all three tasks', () => {
    const set = drawOralSet(allModules.filter((m) => m.id === 'czlowiek'))!;
    expect(set.map((s) => s.moduleId)).toEqual(['czlowiek', 'czlowiek', 'czlowiek']);
  });

  it('gives nothing without open topics', () => {
    expect(drawOralSet([])).toBeUndefined();
  });

  it('asks two different questions of task 3, in their order', () => {
    expect(pickTwoQuestions(seq(0.99, 0.99))).toEqual([2, 3]);
    expect(pickTwoQuestions(seq(0, 0))).toEqual([0, 1]);
    for (let k = 0; k < 50; k++) {
      const [a, b] = pickTwoQuestions();
      expect(a).toBeLessThan(b);
      expect(b).toBeLessThan(4);
    }
  });

  it('picks three different warm-up questions', () => {
    const qs = pickWarmUp(warmUpQuestions, 3);
    expect(new Set(qs).size).toBe(3);
  });

  it('adds the three tasks of a mock up to the communication score', () => {
    expect(oralScore({ at: 'x', tasks: [{ task: 'rola', moduleId: 'czlowiek', marks: marks(4, 0) }, { task: 'opis', moduleId: 'czlowiek', marks: marks(0, 4) }, { task: 'material', moduleId: 'czlowiek', marks: marks(2, 1) }] })).toEqual({ points: 11, max: 18 });
  });

  it('counts all 30 points, and the teacher’s instead of the learner’s', () => {
    const tasks = [{ task: 'rola' as const, moduleId: 'czlowiek' }, { task: 'opis' as const, moduleId: 'praca' }, { task: 'material' as const, moduleId: 'sport' }];
    const points = { tasks: [4, 5, 4], range: 3, accuracy: 2, pronunciation: 2, fluency: 1 };
    expect(oralScore({ at: 'x', tasks, points })).toEqual({ points: 21, max: 30 });
    const teacher = { tasks: [2, 2, 2], range: 1, accuracy: 1, pronunciation: 0, fluency: 0 };
    expect(oralScore({ at: 'x', tasks, points, teacher })).toEqual({ points: 8, max: 30 });
    expect(oralTaskPoints({ at: 'x', tasks, points, teacher })).toEqual([2, 2, 2]);
  });
});

describe('addresses of the oral tasks (§7.1)', () => {
  it('opens tasks 1 and 3 of a topic and the mock exam', () => {
    expect(parseHash('#czlowiek/rola')).toMatchObject({ moduleId: 'czlowiek', section: 'rola' });
    expect(parseHash('#praca/material')).toMatchObject({ moduleId: 'praca', section: 'material' });
    expect(parseHash('#egzamin/ustny')).toMatchObject({ section: 'egzamin', item: 'ustny' });
    // The old address still opens.
    expect(parseHash('#matura/proba-ustna')).toMatchObject({ section: 'egzamin', item: 'ustny' });
    expect(parseHash('#matura/cos').item).toBeUndefined();
    expect(toHash({ moduleId: 'czlowiek', section: 'egzamin', item: 'ustny' })).toBe('egzamin/ustny');
    expect(toHash({ moduleId: 'czlowiek', section: 'rola' })).toBe('czlowiek/rola');
  });

  it('maps them to the site pages', () => {
    expect(siteUrl({ moduleId: 'czlowiek', section: 'rola' })).toBe('/tematy/czlowiek/odgrywanie-roli');
    expect(siteUrl({ moduleId: 'czlowiek', section: 'material' })).toBe('/tematy/czlowiek/material-stymulujacy');
    expect(pageTargets({ moduleId: 'czlowiek', section: 'rola' })).toEqual(['czlowiek/rola']);
  });
});

describe('oral tasks as homework (§15)', () => {
  it('can be given, are ticked by hand and show the self-check to the teacher', () => {
    const t = parseTarget('czlowiek/rola')!;
    expect(t).toEqual({ moduleId: 'czlowiek', section: 'rola', item: undefined });
    expect(targetKind(t)).toBe('manual');
    expect(describeTarget(t)?.section).toBe('speak.task1');
    expect(moduleTargets('czlowiek').map((x) => x.section)).toEqual(expect.arrayContaining(['rola', 'material']));
    const work = { marks: marks(3, 1), at: '2026-12-21' };
    const answers = oralWorkAnswers('czlowiek', 'rola', work);
    expect(answers).toHaveLength(5);
    expect(answers[0].label).toBe(rolePlayByModule.czlowiek.elementsPl[0]);
    expect(answers.at(-1)?.answer).toBe('5/6 pkt');
    expect(oralWorkAnswers('czlowiek', 'rola', { marks: ['developed'], at: 'x' })).toEqual([]);
  });
});

describe('saving the oral work', () => {
  it('keeps the latest mock exams and merges a guest without doubles', () => {
    let s = emptyProgressState();
    for (let i = 0; i < MAX_ORAL_MOCKS + 3; i++) s = opSaveOralMock(s, { at: `2026-12-21T10:${String(i).padStart(2, '0')}:00Z`, tasks: [] });
    expect(s.oralMocks).toHaveLength(MAX_ORAL_MOCKS);
    const guest = { ...emptyProgressState(), oralMocks: [s.oralMocks![0], { at: '2027-01-01T00:00:00Z', tasks: [] }] };
    const merged = mergeGuestProgress({ ...emptyProgressState(), oralMocks: [s.oralMocks![0]] }, guest);
    expect(merged.oralMocks?.map((r) => r.at)).toEqual([s.oralMocks![0].at, '2027-01-01T00:00:00Z']);
  });

  it('replaces the result of an exam that was marked again', () => {
    const once = opSaveOralMock(emptyProgressState(), { at: 'a', tasks: [] });
    expect(opSaveOralMock(once, { at: 'a', tasks: [], points: { tasks: [1, 1, 1], range: 1, accuracy: 1, pronunciation: 1, fluency: 1 } }).oralMocks?.map((r) => r.points?.range)).toEqual([1]);
  });

  it('keeps the later self-check of a task when a guest moves into an account', () => {
    const older = withSpeaking(emptyModuleProgress(), 'rola', marks(1, 0), '2026-12-01');
    const newer = withSpeaking(emptyModuleProgress(), 'rola', marks(4, 0), '2026-12-20');
    const merged = mergeGuestProgress({ ...emptyProgressState(), modules: { czlowiek: older } }, { ...emptyProgressState(), modules: { czlowiek: newer } });
    expect(merged.modules.czlowiek.speaking?.rola?.marks).toEqual(marks(4, 0));
    expect(countGuestWork({ ...emptyProgressState(), modules: { czlowiek: newer } }, []).exercises).toBe(1);
  });

  it('lets the server take only well-formed mock results', () => {
    const ok = [{ at: '2026-12-21T10:00:00Z', tasks: [{ task: 'rola', moduleId: 'czlowiek', marks: marks(2, 2) }] }];
    expect(validOralMocks(undefined)).toBe(true);
    expect(validOralMocks(ok)).toBe(true);
    expect(validOralMocks([{ at: 'x', tasks: [{ task: 'rola', moduleId: 'nie-ma', marks: marks(2, 2) }] }])).toBe(false);
    expect(validOralMocks([{ at: 'x', tasks: [{ task: 'rola', moduleId: 'czlowiek', marks: ['great', 'none', 'none', 'none'] }] }])).toBe(false);
    expect(validOralMocks(Array(51).fill(ok[0]))).toBe(false);
    const tasks = (['rola', 'opis', 'material'] as const).map((task) => ({ task, moduleId: 'czlowiek' }));
    const points = { tasks: [6, 6, 6], range: 4, accuracy: 4, pronunciation: 2, fluency: 2 };
    expect(validOralMocks([{ at: 'x', tasks, points }])).toBe(true);
    expect(validOralMocks([{ at: 'x', tasks }])).toBe(false);
    for (const bad of [{ range: 5 }, { fluency: 3 }, { accuracy: 1.5 }, { tasks: [7, 0, 0] }, { tasks: [1, 1] }]) expect(validOralMocks([{ at: 'x', tasks, points: { ...points, ...bad } }])).toBe(false);
    // The learner cannot write the teacher's points.
    expect(ownOralMocks([{ at: 'x', tasks, points, teacher: points } as never])).toEqual([{ at: 'x', tasks, points }]);
  });
});
