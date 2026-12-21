import { describe, expect, it } from 'vitest';
import { allModules } from './data/modulesData';
import { isTestAnswerCorrect } from './progressSummary';
import { PASSAGE_GAP, groupTasks, orderedTasks } from './testOrder';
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
});

describe('test data in every topic', () => {
  for (const m of allModules) {
    it(`${m.id}: closed tasks have the key among the options, passages match their tasks`, () => {
      const problems: string[] = [];
      for (const t of m.testQuestions) {
        if (t.options?.length && !t.correctAnswers.every((a) => t.options!.includes(a))) problems.push(`${t.id}: key not among the options`);
        if (['multiple-choice', 'closest-meaning', 'cloze-abcd'].includes(t.type) && !t.options?.length) problems.push(`${t.id}: a closed task without options`);
        if (t.type === 'closest-meaning' && !t.highlight) problems.push(`${t.id}: no highlighted fragment`);
        if (t.type === 'one-word-two-sentences' && t.sentences?.length !== 2) problems.push(`${t.id}: needs two sentences`);
        if (t.type === 'lexical-set' && t.sentences?.length !== 3) problems.push(`${t.id}: needs three sentences`);
        if ((t.type === 'words-in-brackets' || t.type === 'grammaticalisation') && !t.words?.length) problems.push(`${t.id}: no words to use`);
        if (t.passageId && !m.testPassages?.some((p) => p.id === t.passageId)) problems.push(`${t.id}: unknown passage ${t.passageId}`);
        if (['open-cloze', 'word-bank-form', 'cloze-abcd'].includes(t.type) && !t.passageId) problems.push(`${t.id}: a text task without a passage`);
        if (t.maxWords && t.correctAnswers.some((a) => a.trim().split(/\s+/).length > t.maxWords!)) problems.push(`${t.id}: a key longer than the word limit`);
      }
      for (const p of m.testPassages ?? []) {
        const gaps = [...p.body.matchAll(PASSAGE_GAP)].map((g) => g[1]);
        const tasks = m.testQuestions.filter((t) => t.passageId === p.id).map((t) => t.id);
        if (gaps.join() !== tasks.join()) problems.push(`${p.id}: gaps ${gaps.join()} do not match tasks ${tasks.join()}`);
        if (p.words && p.words.length <= tasks.length) problems.push(`${p.id}: the word box needs an extra word`);
      }
      expect(problems).toEqual([]);
    });
  }

  it('shows the tasks of a text together, after the rule groups', () => {
    const m = allModules.find((x) => x.id === 'czlowiek')!;
    const groups = groupTasks(m.testQuestions, m.grammarRules, m.testPassages);
    for (const p of m.testPassages ?? []) expect(groups.find((g) => g.passage?.id === p.id)?.questions.every((t) => t.passageId === p.id)).toBe(true);
    expect(orderedTasks(m)).toHaveLength(m.testQuestions.length);
  });
});
