import { describe, expect, it } from 'vitest';
import { allModules } from './data/modulesData';
import { validateTopicTests } from './coverageCheck';
import { isTestAnswerCorrect, testTaskLabel } from './progressSummary';
import { groupTasks, orderedTasks } from './testOrder';
import type { TestQuestion } from './types';

const q = (over: Partial<TestQuestion>): TestQuestion => ({ id: 'x', type: 'key-word-transformation', prompt: '', correctAnswers: ['would rather you sent'], explanation: '', level: 'R', ...over });

describe('checking open answers in the topic test', () => {
  it('needs the whole string: an extra word makes a transformation wrong (Sprawozdanie 2026, s. 47)', () => {
    expect(isTestAnswerCorrect(q({}), 'would rather you sent')).toBe(true);
    expect(isTestAnswerCorrect(q({}), 'would rather you sent me')).toBe(false);
  });

  it('ignores case, curly apostrophes and spaces, not spelling', () => {
    const t = q({ correctAnswers: ["didn't use to"] });
    expect(isTestAnswerCorrect(t, '  Didn’t   use to ')).toBe(true);
    expect(isTestAnswerCorrect(t, "didnt use to")).toBe(false);
  });

  it('refuses an answer over the word limit', () => {
    const t = q({ correctAnswers: ['has been working'], maxWords: 2 });
    expect(isTestAnswerCorrect(t, 'has been working')).toBe(false);
  });

  it('counts a hyphenated word as one word against the limit (Zasady oceniania PP 2026, s. 36)', () => {
    expect(isTestAnswerCorrect(q({ type: 'open-cloze', correctAnswers: ['well-known'], maxWords: 1 }), 'well-known')).toBe(true);
    expect(isTestAnswerCorrect(q({ correctAnswers: ['is a well-known actor'], maxWords: 4 }), 'is a well-known actor')).toBe(true);
    expect(isTestAnswerCorrect(q({ correctAnswers: ['is a well-known actor'], maxWords: 4 }), 'is a well known actor')).toBe(false);
  });
});

describe('test data in every topic', () => {
  for (const m of allModules) {
    it(`${m.id}: closed tasks have the key among the options, passages match their tasks`, () => {
      expect(validateTopicTests([m])).toEqual([]);
    });
  }

  it('shows the tasks of a text together, after the rule groups', () => {
    const m = allModules.find((x) => x.id === 'czlowiek')!;
    const groups = groupTasks(m.testQuestions, m.grammarRules, m.testPassages);
    for (const p of m.testPassages ?? []) expect(groups.find((g) => g.passage?.id === p.id)?.questions.every((t) => t.passageId === p.id)).toBe(true);
    expect(orderedTasks(m)).toHaveLength(m.testQuestions.length);
  });
});

describe('a test task in the summary of answers', () => {
  it('names the task by its sentences, its gap or its highlighted fragment, never a bare gap', () => {
    expect(testTaskLabel(q({ type: 'one-word-two-sentences', sentences: ['She ___ a cold.', 'They ___ the bus.'] }))).toBe('1. She ___ a cold.\n2. They ___ the bus.');
    expect(testTaskLabel(q({ type: 'closest-meaning', sentencePrefix: 'I', highlight: 'came across', sentenceSuffix: 'an old photo.' }))).toBe('I „came across” an old photo.');
    expect(testTaskLabel(q({ sentencePrefix: 'I wish', sentenceSuffix: 'earlier.' }))).toBe('I wish ___ earlier.');
    expect(testTaskLabel(q({ prompt: 'Przetłumacz fragment.' }))).toBe('Przetłumacz fragment.');
    for (const m of allModules) for (const t of m.testQuestions) expect(testTaskLabel(t).trim(), `${m.id}/${t.id}`).not.toBe('___');
  });
});
