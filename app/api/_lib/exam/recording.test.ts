import { readFileSync, statSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { recordingSteps } from '../../../src/exam/recordingSteps.js';
import { publicPaper } from './paper.js';
import { papers } from './papers.js';

/** The files have 64 kbit/s throughout (scripts/build-audio.mjs), so the size gives the length. */
const BYTES_PER_SECOND = 8000;
/** Minutes of a whole recording on the exam. */
const RECORDING = { P: [23, 27], R: [28, 32] } as const;

describe('the recording of a paper', () => {
  const files = JSON.parse(readFileSync('src/data/audioManifest.json', 'utf8')) as Record<string, { file: string }>;
  it('is complete or not made at all, and lasts as long as on the exam', () => {
    for (const p of papers) {
      const steps = recordingSteps(publicPaper(p).recording);
      const made = steps.filter((s) => files[s.clip.key]);
      // A released paper is never read by the browser's voice.
      if (!made.length && !p.released) continue;
      expect([p.id, made.length]).toEqual([p.id, steps.length]);
      const minutes = steps.reduce((n, s) => n + s.before + statSync(`public/${files[s.clip.key].file}`).size / BYTES_PER_SECOND, 0) / 60;
      const [min, max] = RECORDING[p.level];
      expect([p.id, minutes > min && minutes < max, minutes]).toEqual([p.id, true, minutes]);
    }
  });
});
