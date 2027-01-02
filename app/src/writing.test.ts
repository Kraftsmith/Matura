import { describe, expect, it } from 'vitest';
import {
  countWords,
  emptySelfCheckP,
  emptySelfCheckR,
  essayForTarget,
  formMarksR,
  essaysOf,
  legacyPromptId,
  scoreP,
  scoreR,
  trescP,
  validateWritingPrompts,
  withEssay,
  wordHint,
  zgodnoscR,
} from './writing';
import { writingPromptsByModule } from './data/writingPrompts';
import { allModules } from './data/modulesData';
import { emptyModuleProgress } from './progress-context';
import type { WritingPrompt } from './types';

describe('the word counter', () => {
  it('counts as the CKE does: a contraction or a hyphenated word is one word', () => {
    expect(countWords("I don't like well-known  places.\n\nReally")).toBe(6);
    expect(countWords('   ')).toBe(0);
  });

  it('does not count a dash standing between spaces, so the hint borders stay where the CKE puts them', () => {
    expect(countWords('I bought new clothes – jeans - and — shirts.')).toBe(7);
    expect(countWords('well-known e-mail -- ok')).toBe(3);
    const words = (n: number) => Array.from({ length: n }, () => 'word').join(' ');
    expect(wordHint('P', countWords(`${words(40)} – ${words(39)}`)).key).toBe('write.hintContentOnlyP');
    expect(wordHint('R', countWords(`${words(100)} — ${words(79)}`)).key).toBe('write.hintLengthLost');
  });

  // Acceptance criterion 8: the hints change exactly at these borders.
  it('gives the P hints at 79/80, 99/100 and 150/151', () => {
    const p = (n: number) => wordHint('P', n).key;
    expect(p(79)).toBe('write.hintContentOnlyP');
    expect(p(80)).toBe('write.hintShort');
    expect(wordHint('P', 80).missing).toBe(20);
    expect(p(98)).toBe('write.hintShort');
    expect(p(99)).toBe('write.hintShortOne');
    expect(p(100)).toBe('write.hintIn');
    expect(p(150)).toBe('write.hintIn');
    expect(p(151)).toBe('write.hintOverP');
  });

  it('gives the R hints at 159/160, 179/180, 199/200, 250/251 and 280/281', () => {
    const r = (n: number) => wordHint('R', n).key;
    expect(r(159)).toBe('write.hintContentOnlyR');
    expect(r(160)).toBe('write.hintLengthLost');
    expect(r(179)).toBe('write.hintLengthLost');
    expect(r(180)).toBe('write.hintLengthKept');
    expect(r(199)).toBe('write.hintLengthKept');
    expect(r(200)).toBe('write.hintIn');
    expect(r(250)).toBe('write.hintIn');
    expect(r(251)).toBe('write.hintLengthKept');
    expect(r(280)).toBe('write.hintLengthKept');
    expect(r(281)).toBe('write.hintLengthLost');
  });
});

describe('the self-check', () => {
  it('scores treść at P from the CKE table', () => {
    expect(trescP([2, 2, 2, 2])).toBe(5);
    expect(trescP([1, 1, 1, 1])).toBe(2);
    expect(trescP([2, 2, 2, 1])).toBe(4);
    expect(trescP([2, 2, 0, 0])).toBe(2);
    expect(trescP([2, 0, 0, 0])).toBe(1);
    expect(trescP([1, 0, 0, 0])).toBe(0);
    expect(trescP([0, 0, 0, 0])).toBe(0);
  });

  it('turns R content and form into zgodność from the CKE table', () => {
    expect(zgodnoscR(10, 4)).toBe(5);
    expect(zgodnoscR(10, 0)).toBe(3);
    expect(zgodnoscR(8, 2)).toBe(3);
    expect(zgodnoscR(5, 3)).toBe(2);
    expect(zgodnoscR(1, 4)).toBe(0);
  });

  it('applies the caps: content only below the limit, nothing after 0, at most 1 after 1', () => {
    const full = { bullets: [2, 2, 2, 2] as const, spojnosc: 2, zakres: 3, poprawnosc: 2 };
    expect(scoreP({ ...full, bullets: [...full.bullets] }, 120)).toBe(12);
    expect(scoreP({ ...full, bullets: [...full.bullets] }, 79)).toBe(5);
    expect(scoreP({ ...emptySelfCheckP(), spojnosc: 2, zakres: 3 }, 120)).toBe(0);
    expect(scoreP({ ...full, bullets: [2, 0, 0, 0] }, 120)).toBe(4);
    const r = { ...emptySelfCheckR(), content: [2, 2, 2, 2, 2], form: [1, 1, 1, 1], spojnosc: 2, zakres: 3, poprawnosc: 3 };
    expect(scoreR(r, 230)).toBe(13);
    expect(scoreR(r, 150)).toBe(5);
  });

  it('applies no length cap when the box is empty: the text was written on paper', () => {
    expect(scoreP({ bullets: [2, 2, 2, 2], spojnosc: 2, zakres: 3, poprawnosc: 2 }, 0)).toBe(12);
    expect(scoreR({ content: [2, 2, 2, 2, 2], form: [1, 1, 1, 1], spojnosc: 2, zakres: 3, poprawnosc: 3 }, 0)).toBe(13);
  });

  it('takes the R length point from the counter when there is text, from the learner when there is none', () => {
    const r = { ...emptySelfCheckR(), content: [2, 2, 2, 2, 2], form: [1, 1, 1, 0], spojnosc: 2, zakres: 3, poprawnosc: 3 };
    expect(formMarksR(r, 220)).toEqual([1, 1, 1, 1]);
    expect(formMarksR({ ...r, form: [1, 1, 1, 1] }, 179)).toEqual([1, 1, 1, 0]);
    expect(formMarksR({ ...r, form: [1, 1, 1, 1] }, 281)).toEqual([1, 1, 1, 0]);
    expect(formMarksR(r, 0)).toEqual([1, 1, 1, 0]);
    expect(scoreR(r, 220)).toBe(13);
    expect(scoreR({ ...r, form: [1, 1, 0, 1] }, 220)).toBe(13);
    expect(scoreR({ ...r, form: [1, 1, 0, 1] }, 179)).toBe(12);
  });
});

describe('saved essays', () => {
  it('puts the old single essay under the task of the level it was written for', () => {
    expect(legacyPromptId('czlowiek')).toBe('czlowiek-r');
    expect(legacyPromptId('zakupy')).toBe('zakupy-p');
    const m = { ...emptyModuleProgress(), essay: { text: 'Old text', at: '2026-11-01' } };
    expect(essaysOf(m, 'czlowiek')).toEqual({ 'czlowiek-r': { text: 'Old text', at: '2026-11-01' } });
  });

  it('shows the old essay under the topic\'s other task when the task of its level is missing', () => {
    const onlyP = writingPromptsByModule.edukacja.filter((p) => p.level === 'P');
    expect(legacyPromptId('edukacja', onlyP)).toBe('edukacja-p');
    expect(legacyPromptId('edukacja')).toBe('edukacja-r');
    const m = { ...emptyModuleProgress(), essay: { text: 'Old text of the essay', at: '2026-12-10' } };
    expect(essaysOf(m, 'edukacja')['edukacja-r']?.text).toBe('Old text of the essay');
    expect(essayForTarget(writingPromptsByModule.edukacja, m, 'edukacja', 'edukacja-r')?.essay?.at).toBe('2026-12-10');
  });

  it('keeps the time of writing when only the self-check or the topic changes', () => {
    const m = { ...emptyModuleProgress(), essays: { 'czlowiek-r': { text: 'Old text', at: '2026-11-01' } } };
    expect(withEssay(m, 'czlowiek', 'czlowiek-r', { selfCheck: emptySelfCheckR() }).essays?.['czlowiek-r']?.at).toBe('2026-11-01');
    expect(withEssay(m, 'czlowiek', 'czlowiek-r', { topicIndex: 1 }).essays?.['czlowiek-r']?.at).toBe('2026-11-01');
    expect(withEssay(m, 'czlowiek', 'czlowiek-r', { text: 'Old text' }).essays?.['czlowiek-r']?.at).toBe('2026-11-01');
    expect(withEssay(m, 'czlowiek', 'czlowiek-r', { text: 'Old text, longer' }).essays?.['czlowiek-r']?.at).not.toBe('2026-11-01');
    expect(withEssay(m, 'czlowiek', 'czlowiek-p', { topicIndex: 0 }).essays?.['czlowiek-p']?.at).toBeTruthy();
  });

  it('folds the old essay in on the first write and keeps both', () => {
    const m = { ...emptyModuleProgress(), essay: { text: 'Old text', at: '2026-11-01' } };
    const next = withEssay(m, 'czlowiek', 'czlowiek-p', { text: 'New P text' });
    expect(next.essay).toBeUndefined();
    expect(next.essays?.['czlowiek-r']?.text).toBe('Old text');
    expect(next.essays?.['czlowiek-p']?.text).toBe('New P text');
    expect(withEssay(next, 'czlowiek', 'czlowiek-p', { text: '' }).essays?.['czlowiek-p']).toBeUndefined();
    expect(withEssay(next, 'czlowiek', 'czlowiek-x', { topicIndex: 1 }).essays?.['czlowiek-x']?.topicIndex).toBe(1);
  });

  it('finds the essay a homework target points at; the old target takes the longest', () => {
    const prompts = writingPromptsByModule.czlowiek;
    const m = withEssay({ ...emptyModuleProgress(), essay: { text: 'one two three', at: 'x' } }, 'czlowiek', 'czlowiek-p', { text: 'one' });
    expect(essayForTarget(prompts, m, 'czlowiek', 'czlowiek-p')?.essay?.text).toBe('one');
    expect(essayForTarget(prompts, m, 'czlowiek', undefined)?.prompt.id).toBe('czlowiek-r');
    expect(essayForTarget(prompts, m, 'czlowiek', 'nope')).toBeUndefined();
  });
});

describe('the writing tasks', () => {
  // Acceptance criterion 9: model answers within their limit, four bullets at P, two topics of two elements at R.
  it('match the exam format in every topic', () => {
    expect(validateWritingPrompts(writingPromptsByModule, allModules.map((m) => m.id))).toEqual([]);
  });

  it('give each level its text types: e-mail, blog and forum at P, at least four times each across the course', () => {
    const types = Object.values(writingPromptsByModule).flat().flatMap((p) => (p.level === 'P' ? [p.type] : []));
    for (const type of ['E-mail', 'Wpis na blogu', 'Wpis na forum'] as const) expect(types.filter((t) => t === type).length, type).toBeGreaterThanOrEqual(4);
  });

  it('catch a task off the format', () => {
    const broken: WritingPrompt = { ...(writingPromptsByModule.czlowiek[0] as Extract<WritingPrompt, { level: 'P' }>), bulletPoints: ['a', 'b', 'c'], modelAnswer: 'too short' };
    const errors = validateWritingPrompts({ czlowiek: [broken] }, ['czlowiek']);
    expect(errors.some((e) => e.includes('3 bullets'))).toBe(true);
    expect(errors.some((e) => e.includes('model answer has 2 words'))).toBe(true);
  });

  it('number the later basic tasks of a topic', () => {
    const p = writingPromptsByModule.czlowiek[0];
    expect(validateWritingPrompts({ czlowiek: [{ ...p, id: 'czlowiek-p-2' }] }, ['czlowiek'])).toEqual([]);
    expect(validateWritingPrompts({ czlowiek: [{ ...p, id: 'czlowiek-px' }] }, ['czlowiek'])).toContain('czlowiek/czlowiek-px: id must be czlowiek-p');
  });

  it('catch empty texts: task prompt, a bullet at P, a topic title at R', () => {
    const p = writingPromptsByModule.czlowiek[0] as Extract<WritingPrompt, { level: 'P' }>;
    const r = writingPromptsByModule.czlowiek.find((x) => x.level === 'R') as Extract<WritingPrompt, { level: 'R' }>;
    const errors = validateWritingPrompts(
      { czlowiek: [{ ...p, taskPrompt: ' ', bulletPoints: ['a', 'b', 'c', '   '] }, { ...r, topics: [{ ...r.topics[0], title: '' }, r.topics[1]] }] },
      ['czlowiek'],
    );
    expect(errors).toEqual(['czlowiek/czlowiek-p: empty task prompt', 'czlowiek/czlowiek-p: empty bullet', 'czlowiek/czlowiek-r: topic 1 has no title']);
  });
});
