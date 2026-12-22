import { describe, expect, it } from 'vitest';
import { allModules } from './data/modulesData';
import { writingPromptsByModule } from './data/writingPrompts';
import { listeningSetsByModule } from './data/listening';
import { readingSetsByModule } from './data/reading';
import { rolePlayByModule, stimulusByModule } from './data/speaking';
import { coverageComplete, coverageReport, formatShortfalls, missingInTopic, validateTopicTests, validateWriting } from './coverageCheck';
import type { MaturaModule, TestQuestion } from './types';

describe('course coverage (Spec - Egzamin i luki §17, criteria 1 and 2)', () => {
  /** The course with Człowiek's R listening taken out, so that one topic is below the minimum. */
  const short = {
    modules: allModules,
    listening: { ...listeningSetsByModule, czlowiek: listeningSetsByModule.czlowiek.filter((s) => s.level === 'P') },
    reading: readingSetsByModule,
    writing: writingPromptsByModule,
    rolePlay: rolePlayByModule,
    stimulus: stimulusByModule,
  };

  it('has every topic at the minimum of §5, all 14 marked finished, so the build enforces it (stage 8)', () => {
    expect(allModules.flatMap((m) => missingInTopic(m).map((x) => `${m.id}: ${x}`))).toEqual([]);
    expect([...coverageComplete].sort()).toEqual(allModules.map((m) => m.id).sort());
    expect(coverageReport()).toEqual({ errors: [], warnings: [] });
  });

  it('only warns while no topic is marked finished', () => {
    const report = coverageReport([], short);
    expect(report.errors).toEqual([]);
    expect(report.warnings).toContain('czlowiek: słuchanie R 0/1');
  });

  it('stops the build for a finished topic below the minimum', () => {
    const report = coverageReport(['czlowiek'], short);
    expect(report.errors).toContain('czlowiek: słuchanie R 0/1');
    expect(report.warnings.some((w) => w.startsWith('czlowiek:'))).toBe(false);
  });

  it('turns format shortfalls into errors only when all 14 topics are finished', () => {
    const all = allModules.map((m) => m.id);
    expect(coverageReport(all).errors.some((e) => e.startsWith('formaty'))).toBe(formatShortfalls().length > 0);
    expect(coverageReport(all.slice(1)).errors.some((e) => e.startsWith('formaty'))).toBe(false);
  });

  it('rejects an unknown topic id in coverageComplete', () => {
    expect(coverageReport(['nie-ma']).errors).toContain('coverageComplete: unknown topic nie-ma');
  });

  it('counts what Człowiek already has', () => {
    const missing = missingInTopic(allModules.find((m) => m.id === 'czlowiek')!).join(', ');
    expect(missing).not.toMatch(/test P|czytanie P|pisanie P|pisanie R|słuchanie P|mówienie/);
  });

  it('names the minimum of each format, not three for every line', () => {
    const report = coverageReport([]);
    expect(report.warnings.some((w) => w.startsWith('formaty poniżej 3 razy'))).toBe(false);
  });
});

describe('data errors that stop the build always (§17, criterion 1)', () => {
  it('checks writing tasks against all 14 topics: a missing or misspelt topic is an error', () => {
    expect(validateWriting()).toEqual([]);
    const { zdrowie, ...rest } = writingPromptsByModule;
    expect(validateWriting(rest)).toContain('zdrowie: no P writing task');
    expect(validateWriting({ ...rest, zdrowia: zdrowie })).toContain('zdrowia: no such topic');
  });

  it('finds a test task without a key, a key off the options and a gap that matches no task', () => {
    const m = allModules.find((x) => x.id === 'czlowiek')!;
    const task = (over: Partial<TestQuestion>): TestQuestion => ({ id: 'x', type: 'translation', prompt: '', correctAnswers: ['a'], explanation: '', level: 'P', ...over });
    const broken: MaturaModule = {
      ...m,
      testQuestions: [task({ id: 'no-key', correctAnswers: [] }), task({ id: 'off', type: 'multiple-choice', options: ['a', 'b'], correctAnswers: ['c'] })],
      testPassages: [{ id: 'p1', body: 'Text {{test-99}}.' }],
    };
    const problems = validateTopicTests([broken]).join('\n');
    expect(problems).toContain('czlowiek/no-key: no answer key');
    expect(problems).toContain('czlowiek/off: key not among the options');
    expect(problems).toContain('czlowiek/p1: gaps test-99 do not match tasks');
  });
});
