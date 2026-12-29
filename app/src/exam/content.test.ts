import { describe, expect, it } from 'vitest';
import { publicPaper } from '../../api/_lib/exam/paper';
import { papers } from '../../api/_lib/exam/papers';
import { validatePapers } from '../../api/_lib/exam/validate';
import voices from '../../scripts/audio-voices.json';
import { describeTarget, parseTarget, targetLevel } from '../courseTargets';
import audioManifest from '../data/audioManifest.json';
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
  it('has every recording made before a paper is released', () => {
    // The transcript of a released paper is not sent before the end, so no browser voice can stand in for a file.
    for (const p of papers.filter((x) => x.released)) {
      const keys = publicPaper(p).recording.flatMap(({ texts }) => texts.flatMap(({ clips }) => clips.map((x) => x.key)));
      expect([p.id, keys.filter((k) => !(k in audioManifest))]).toEqual([p.id, []]);
    }
  });
  it('repeat no text of the modules', () => {
    const course = new Set(strings([allModules, listeningSetsByModule, readingSetsByModule, writingPromptsByModule, ...[languageUse, speaking, vocabularyTexts].map((data) => Object.values(data).filter((x) => typeof x !== 'function'))]).flatMap(runs));
    for (const p of papers) {
      const own = strings([p.tasks.map(({ texts, options, items }) => ({ texts, options, items })), p.recordings, p.models, p.writing.level === 'P' ? p.writing.bullets : p.writing.topics]).flatMap(runs);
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
