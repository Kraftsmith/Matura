import { describe, expect, it } from 'vitest';
import { papers } from '../../api/_lib/exam/papers';
import { sheetProblems, validatePapers } from '../../api/_lib/exam/validate';
import { trial } from '../../api/_lib/trial/content';
import voices from '../../scripts/audio-voices.json';
import { describeTarget, parseTarget, targetLevel } from '../courseTargets';
import * as languageUse from '../data/languageUseExercises';
import * as speaking from '../data/speaking';
import * as vocabularyTexts from '../data/vocabularyTexts';
import { listeningSetsByModule } from '../data/listening';
import { allModules } from '../data/modulesData';
import { readingSetsByModule } from '../data/reading';
import { writingPromptsByModule } from '../data/writingPrompts';

/** Every string inside a value. */
const strings = (x: unknown): string[] => (typeof x === 'string' ? [x] : x && typeof x === 'object' ? Object.values(x).flatMap(strings) : []);
const RUN = 7;
/** Runs of seven words: long enough for set phrases of the language not to count. */
const runs = (s: string): string[] => {
  const words = s.toLowerCase().replace(/[’‘]/g, "'").match(/[\p{L}']+/gu) ?? [];
  return Array.from({ length: Math.max(0, words.length - RUN + 1) }, (_, i) => words.slice(i, i + RUN).join(' '));
};

const courseRuns = () => new Set(strings([allModules, listeningSetsByModule, readingSetsByModule, writingPromptsByModule, ...[languageUse, speaking, vocabularyTexts].map((data) => Object.values(data).filter((x) => typeof x !== 'function'))]).flatMap(runs));
const taskRuns = (x: Pick<(typeof papers)[number], 'tasks' | 'recordings'>) => strings([x.tasks.map(({ texts, options, items }) => ({ texts, options, items })), x.recordings]).flatMap(runs);

describe('the papers', () => {
  it('are in the CKE format', () => {
    expect(validatePapers(papers)).toEqual([]);
  });
  it('have the task sizes of the basic paper', () => {
    for (const p of papers.filter((x) => x.level === 'P')) {
      const sizes = (part: string) => p.tasks.filter((t) => t.part === part).map((t) => t.items.length);
      expect([p.id, sizes('listening'), sizes('reading'), sizes('language')]).toEqual([p.id, [5, 6, 4], [4, 7, 5, 4], [3, 4, 3, 3]]);
    }
  });
  it('have the task sizes of the extended paper', () => {
    for (const p of papers.filter((x) => x.level === 'R')) {
      const sizes = (part: string) => p.tasks.filter((t) => t.part === part).map((t) => t.items.length);
      expect([p.id, sizes('listening'), sizes('language')]).toEqual([p.id, [6, 5, 4], [6, 4, 4]]);
      // The shares of the three reading tasks change from year to year; the sum does not.
      expect([p.id, sizes('reading').length, sizes('reading').reduce((a, b) => a + b, 0)]).toEqual([p.id, 3, 18]);
    }
  });
  it('repeat nothing of one another', () => {
    const own = papers.map((p) => ({ id: p.id, runs: new Set([...taskRuns(p), ...strings([p.models, p.writing.level === 'P' ? p.writing.bullets : p.writing.topics]).flatMap(runs)]) }));
    for (const [i, a] of own.entries()) for (const b of own.slice(i + 1)) expect([a.id, b.id, [...a.runs].filter((r) => b.runs.has(r))]).toEqual([a.id, b.id, []]);
  });
  it('repeat no text of the modules', () => {
    const course = courseRuns();
    for (const p of papers) {
      const own = [...taskRuns(p), ...strings([p.models, p.writing.level === 'P' ? p.writing.bullets : p.writing.topics]).flatMap(runs)];
      expect([p.id, [...new Set(own.filter((r) => course.has(r)))]]).toEqual([p.id, []]);
    }
  });
  it('send the learner to pages that exist', () => {
    // An idiom of task 9 has no page of its own, so its key has no link.
    for (const p of papers) for (const [id, { review }] of Object.entries(p.keys)) {
      if (!review) continue;
      const target = parseTarget(review.target);
      expect([p.id, id, !!target && !!describeTarget(target), review.moduleId]).toEqual([p.id, id, true, target?.moduleId]);
      // A learner of the basic level is not sent to grammar of the extended one.
      const module = allModules.find((m) => m.id === review.moduleId);
      if (p.level === 'P' && target && module) expect([id, targetLevel(module, target)]).not.toEqual([id, 'R']);
    }
  });
  it('are read by voices that exist', () => {
    for (const line of papers.flatMap((p) => p.recordings.flatMap((r) => r.texts.flatMap((t) => t.lines)))) expect(Object.keys(voices)).toContain(line.voice);
  });
});

describe('the short trial', () => {
  it('has whole tasks and keys: five questions in each of the three parts', () => {
    expect(sheetProblems(trial)).toEqual([]);
    expect(trial.tasks.map((t) => [t.part, t.items.length])).toEqual([['listening', 5], ['reading', 5], ['language', 5]]);
  });
  it('repeats no text of the modules or of the full papers', () => {
    const elsewhere = new Set([...courseRuns(), ...papers.flatMap(taskRuns), ...strings(papers.map((p) => [p.models, p.writing])).flatMap(runs)]);
    expect(taskRuns(trial).filter((r) => elsewhere.has(r))).toEqual([]);
  });
  it('sends the learner to pages of the basic level that exist', () => {
    for (const [id, { review }] of Object.entries(trial.keys)) {
      if (!review) continue;
      const target = parseTarget(review.target);
      expect([id, !!target && !!describeTarget(target)?.item, target?.moduleId]).toEqual([id, true, review.moduleId]);
      const module = allModules.find((m) => m.id === review.moduleId);
      if (target && module) expect([id, targetLevel(module, target)]).not.toEqual([id, 'R']);
    }
    // Until the lesson on the second conditional exists, its question has an explanation and no link.
    expect(Object.keys(trial.keys).filter((id) => !trial.keys[id].review)).toEqual(['3.5']);
  });
  it('is read by a voice that exists', () => {
    for (const line of trial.recordings.flatMap((r) => r.texts.flatMap((t) => t.lines))) expect(Object.keys(voices)).toContain(line.voice);
  });
});
