import { isFreeAccountModule } from '../../../src/data/access.js';
import type { ExamAnswers } from '../../../src/exam/types.js';
import type { PublicTrial, TrialAdvice, TrialBand, TrialItemReview, TrialPart, TrialResult } from '../../../src/trial/types.js';
import { clipKey } from '../exam/paper.js';
import { GAPS, TRIAL_ID, trial } from './content.js';

export const TRIAL_ITEMS = trial.tasks.flatMap((task) => task.items.map((item) => ({ task, item }))).map((x, i) => ({ ...x, n: i + 1 }));
const MAX_ADVICE = 3;

/** Field by field, so a new field of the data cannot slip out by itself. The words of the recording stay here. */
export const publicTrial = (): PublicTrial => ({
  tasks: trial.tasks.map(({ n, part, title, instructionPl, texts, items }) => ({
    n,
    part,
    title,
    instructionPl,
    texts: texts?.map(({ title: name, body }) => ({ title: name, body })),
    items: items.map(({ id, prompt, options }) => ({ id, prompt, options })),
  })),
  recording: trial.recordings.map(({ task, readingSeconds, texts }) => ({
    task,
    readingSeconds,
    texts: texts.map(({ lines }, i) => ({ clips: lines.map((_, j) => ({ key: clipKey(TRIAL_ID, task, i, j) })) })),
  })),
});

/** Only letters that stand by an option of the question; anything else counts as no answer. */
export const cleanAnswers = (raw: unknown): ExamAnswers => {
  const given = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  const answers: ExamAnswers = {};
  for (const { item } of TRIAL_ITEMS) {
    const v = Object.hasOwn(given, item.id) ? given[item.id] : undefined;
    if (typeof v === 'string' && v.length === 1 && item.options?.[v.charCodeAt(0) - 65] !== undefined) answers[item.id] = v;
  }
  return answers;
};

export const bandOf = (points: number): TrialBand => (points >= 11 ? 'likely' : points >= 7 ? 'close' : 'low');

const partOf = (target: string): TrialAdvice['part'] =>
  target.includes('/gramatyka/') ? 'grammar' : target.includes('/sluchanie/') ? 'listening' : target.includes('/czytanie/') ? 'reading' : 'language';

/** Up to three sections: those of the weakest part first, then by the number of mistakes; the free ones stand on top of the list. */
const adviceFor = (wrong: readonly TrialItemReview[], weakest: TrialPart | null): TrialAdvice[] => {
  const byTarget = new Map<string, TrialAdvice & { from: TrialPart }>();
  for (const { id, n, part } of wrong) {
    const review = trial.keys[id].review;
    if (!review) continue;
    const found = byTarget.get(review.target);
    if (found) found.questions.push(n);
    else byTarget.set(review.target, { ...review, part: partOf(review.target), from: part, free: isFreeAccountModule(review.moduleId), questions: [n] });
  }
  // Practice with gaps helps with every gap once it is on the list, also with those that have a rule of their own.
  const gaps = byTarget.get(GAPS.target);
  if (gaps) gaps.questions = wrong.filter((w) => w.part === 'language').map((w) => w.n);
  return [...byTarget.values()]
    .sort((a, b) => Number(b.from === weakest) - Number(a.from === weakest) || b.questions.length - a.questions.length)
    .slice(0, MAX_ADVICE)
    .sort((a, b) => Number(b.free) - Number(a.free))
    .map(({ moduleId, target, part, titlePl, free, questions }) => ({ moduleId, target, part, titlePl, free, questions }));
};

export const scoreTrial = (given: ExamAnswers): TrialResult => {
  const answers = cleanAnswers(given);
  const items = TRIAL_ITEMS.map(({ task, item, n }): TrialItemReview => {
    const { answer, explanationPl } = trial.keys[item.id];
    const text = (letter: string) => item.options?.[letter.charCodeAt(0) - 65] ?? '';
    const own = answers[item.id];
    return { id: item.id, n, part: task.part, prompt: item.prompt ?? trial.sentences[item.id], right: text(answer as string), own: own ? text(own) : null, correct: own === answer, explanationPl };
  });
  const parts = trial.tasks.map(({ part, items: own }) => ({ part, points: items.filter((x) => x.part === part && x.correct).length, max: own.length }));
  const least = Math.min(...parts.map((p) => p.points));
  const last = parts.filter((p) => p.points === least);
  const weakest = last.length === 1 ? last[0].part : null;
  const points = items.filter((x) => x.correct).length;
  return {
    points,
    max: items.length,
    percent: Math.round((100 * points) / items.length),
    band: bandOf(points),
    parts,
    weakest,
    items,
    advice: adviceFor(items.filter((x) => !x.correct), weakest),
    transcript: trial.recordings.flatMap((r) => r.texts.flatMap((t) => t.lines.map((l) => l.text))),
  };
};
