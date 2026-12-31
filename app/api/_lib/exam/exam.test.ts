import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { WritingCheck } from '../../../src/exam/types.js';
import { fixtureAnswers, fixturePaper } from './fixture.js';
import { publicPaper } from './paper.js';
import { papers } from './papers.js';
import { examReport } from './report.js';
import { scorePaper, verdictOf } from './score.js';
import { validatePapers } from './validate.js';
import { pointsOfCheck, totalOf, validCheck, validPoints } from './writing.js';

const text = 'word '.repeat(110);
const points = (total: number) => ({ tresc: Math.min(total, 5), spojnosc: Math.min(Math.max(total - 5, 0), 2), zakres: Math.min(Math.max(total - 7, 0), 3), poprawnosc: Math.min(Math.max(total - 10, 0), 2) });

describe('the format of a paper', () => {
  it('passes a paper with the points of the CKE paper, at both levels', () => {
    expect(validatePapers([fixturePaper('P'), fixturePaper('R')])).toEqual([]);
    expect(examReport()).toEqual([]);
  });
  it('stops a paper with a point missing or a point too many', () => {
    const p = fixturePaper();
    p.tasks[0].items.pop();
    expect(validatePapers([p]).join()).toContain('listening has 14 points, the exam gives 15');
  });
  it('stops a broken key', () => {
    const p = fixturePaper();
    p.keys['1.1'] = { ...p.keys['1.1'], answer: 'D' };
    p.keys['2.1'] = { ...p.keys['2.1'], answer: ['one two three four'] };
    p.keys['3.1'] = { ...p.keys['3.1'], evidence: 'not there' };
    delete p.keys['5.1'];
    const found = validatePapers([p]).join('\n');
    for (const s of ['1.1: the key is not one', '2.1: the accepted answer', '3.1: the evidence is not', '5.1: no key']) expect(found).toContain(s);
  });
  it('takes two options, and a gap that stands in the text', () => {
    const p = fixturePaper();
    p.tasks[4].items[0].options = ['one', 'two'];
    const task = p.tasks[3];
    task.items.forEach((item) => delete item.prompt);
    task.texts = [{ body: `SECRETevidence ${task.items.map((x) => `[[${x.id}]]`).join(' and ')}` }];
    expect(validatePapers([p])).toEqual([]);
    p.tasks[4].items[0].options = ['one'];
    task.texts = [{ body: 'SECRETevidence [[4.2]] and [[4.1]]' }];
    const found = validatePapers([p]).join('\n');
    for (const x of ['5.1: fewer than two options', '4.3: an open item has no gap', 'task 4: the gaps do not match']) expect(found).toContain(x);
  });
  it('wants the key word in every accepted answer', () => {
    const p = fixturePaper();
    p.tasks[5].items[0].keyword = 'RED';
    expect(validatePapers([p])).toEqual([]);
    p.keys['6.1'] = { ...p.keys['6.1'], answer: ['red car', 'blue car'] };
    expect(validatePapers([p]).join()).toContain('6.1: an accepted answer lacks the key word');
  });
  it('stops a paper on too few topics, with short texts or without a recording', () => {
    const p = fixturePaper('P', { topics: ['praca'], recordings: [] });
    p.tasks[2].texts = [{ body: 'SECRETevidence' }];
    const found = validatePapers([p]).join('\n');
    for (const s of ['covers 1 topics', 'the reading texts have 2 words', 'task 1 has 0 recordings']) expect(found).toContain(s);
  });
});

describe('what the exam screen gets', () => {
  it('has no key, evidence, transcript, explanation or model text', () => {
    for (const level of ['P', 'R'] as const) {
      const p = fixturePaper(level);
      p.tasks[2].texts = [{ body: 'A text.' }];
      p.tasks[3].texts = [{ body: 'A text.' }];
      const sent = JSON.stringify(publicPaper(p));
      expect(sent).not.toMatch(/SECRET|"answer"|red car|"keys"|"recordings"|"models"|"review"|"say"/);
      expect(publicPaper(p).tasks.flatMap((t) => t.items)).toHaveLength(level === 'P' ? 48 : 47);
    }
  });
  it('drops a field nobody has allowed', () => {
    const p = fixturePaper();
    Object.assign(p.tasks[0].items[0], { hint: 'LEAK' });
    Object.assign(p.tasks[0], { note: 'LEAK' });
    expect(JSON.stringify(publicPaper(p))).not.toContain('LEAK');
  });
});

describe('the score', () => {
  const paper = fixturePaper();
  const score = (right: number, writing: number | null, credited: string[] = [], body = text) =>
    scorePaper(paper, { answers: fixtureAnswers(paper, right), text: body }, credited, writing === null ? null : points(writing));

  it('passes at 18 points and fails at 17', () => {
    expect(score(18, 0)).toMatchObject({ points: 18, max: 60, percent: 30, threshold: 18, passed: true });
    expect(score(17, 0)).toMatchObject({ points: 17, percent: 28, passed: false });
    expect(score(6, 12)).toMatchObject({ points: 18, passed: true });
  });
  it('counts out of 48 until the text is marked, and says passed only when it cannot change', () => {
    expect(score(35, null)).toMatchObject({ points: 35, max: 48, percent: null, passed: true });
    expect(score(10, null).passed).toBeNull();
    expect(score(5, null).passed).toBeNull();
    // Nothing left to count and a full text would still not be enough.
    expect(scorePaper(paper, { answers: { '1.1': 'B', '1.2': 'B', '1.3': 'B', '1.4': 'B', '1.5': 'B' }, text }, [], null).passed).toBe(false);
    // A text under 80 words can get 5 points at most.
    const ten = Object.fromEntries(Array.from({ length: 10 }, (_, i) => [`1.${i + 1}`, 'B']));
    expect(scorePaper(paper, { answers: ten, text: 'word '.repeat(50) }, [], null).passed).toBe(false);
    expect(scorePaper(paper, { answers: ten, text }, [], null).passed).toBeNull();
    expect(score(35, null).parts.at(-1)).toEqual({ part: 'writing', points: null, max: 12 });
  });
  it('gives an empty text 0 without waiting for marks', () => {
    expect(score(48, null, [], '  ')).toMatchObject({ points: 48, max: 60, percent: 80, weakest: 'writing' });
  });
  it('has no threshold at the extended level', () => {
    const r = fixturePaper('R');
    expect(scorePaper(r, { answers: {}, text: '' }, [], null)).toMatchObject({ points: 0, max: 60, threshold: null, passed: null });
    // 47 points without the text: the extended text is worth 13.
    expect(scorePaper(r, { answers: {}, text }, [], null)).toMatchObject({ points: 0, max: 47, percent: null });
  });
  it('names the part with the most points lost, and none for a full score', () => {
    expect(score(15, 12).weakest).toBe('reading');
    // Five lost in listening and five in language: language is the shorter part, so the weaker one.
    const tie = Object.fromEntries(Object.entries(fixtureAnswers(paper, 48)).slice(5, 43));
    expect(scorePaper(paper, { answers: tie, text }, [], points(12))).toMatchObject({ points: 50, weakest: 'language' });
  });
  it('gives the text criterion by criterion, after the CKE caps', () => {
    expect(score(48, 12).writing).toEqual(points(12));
    expect(score(48, null).writing).toBeNull();
    expect(score(48, null, [], '  ').writing).toBeNull();
    // Under 80 words only the content counts.
    expect(score(48, 12, [], 'word '.repeat(50)).writing).toMatchObject({ spojnosc: 0, zakres: 0, poprawnosc: 0 });
    expect(score(48, 12)).toMatchObject({ points: 60, percent: 100, weakest: null, review: [] });
  });
  it('lets the learner count an open answer in reading and listening, not in środki językowe', () => {
    const none = score(0, 0);
    expect(none.creditable).toEqual(['2.1', '2.2', '2.3', '2.4', '4.1', '4.2', '4.3', '4.4']);
    expect(score(0, 0, ['2.1', '6.1', '1.1'])).toMatchObject({ points: 1, credited: ['2.1'] });
  });
  it('does not let a strict item be counted', () => {
    const strict = fixturePaper();
    strict.keys['2.1'].strict = true;
    expect(scorePaper(strict, { answers: { '2.1': 'blue' }, text: '' }, ['2.1'], null).points).toBe(0);
  });
  it('advises at most three pages, the most points first', () => {
    const p = fixturePaper();
    Object.values(p.keys).forEach((k, i) => { k.review = { moduleId: 'praca', target: `praca/${i % 5 ? i % 4 : 'most'}`, titlePl: 'x' }; });
    const { review } = scorePaper(p, { answers: {}, text: '' }, [], null);
    expect(review).toHaveLength(3);
    expect(review.map((r) => r.lost)).toEqual([...review.map((r) => r.lost)].sort((a, b) => b - a));
    expect(review[0].items).toHaveLength(review[0].lost);
  });
});

describe('one answer', () => {
  const one = (answer: string[], value: string) => {
    const p = fixturePaper();
    p.keys['2.1'].answer = answer;
    return verdictOf(p, p.tasks[1], p.tasks[1].items[0], value);
  };
  it('ignores case, spaces and the kind of apostrophe, not spelling', () => {
    expect(one(["don't have to"], '  Don’t  have to ')).toBe('right');
    expect(one(['knives'], 'knifes')).toBe('wrong');
  });
  it('keeps hyphens apart in środki językowe only', () => {
    const p = papers.find((x) => x.id === 'p1')!;
    const of = (id: string, value: string) => {
      const task = p.tasks.find((t) => t.items.some((i) => i.id === id))!;
      return verdictOf(p, task, task.items.find((i) => i.id === id)!, value);
    };
    expect(one(['well-known'], 'well known')).toBe('right');
    const hyphened = { ...p, keys: { ...p.keys, '10.3': { ...p.keys['10.3'], answer: ['well-known'] } } };
    const task = p.tasks.find((t) => t.items.some((i) => i.id === '10.3'))!;
    const item = task.items.find((i) => i.id === '10.3')!;
    expect(['well–known', 'well known'].map((v) => verdictOf(hyphened, task, item, v))).toEqual(['right', 'wrong']);
    for (const [id, value] of [['10.3', 'was-built'], ['10.3', 'was–built'], ['11.2', 'don’t-have-to-book'], ['11.2', 'do-not-have-to-book']]) expect([value, of(id, value)]).toEqual([value, 'wrong']);
    for (const [id, value] of [['11.1', 'last time when I saw'], ['10.3', 'Was  built'], ['10.3', 'got built'], ['11.2', "don't have to book"], ['11.2', 'have no need to reserve'], ['11.2', 'have no obligation to book'], ['11.3', 'isn’t spacious enough'], ['11.3', 'hasn’t enough room'], ['11.3', 'doesn’t offer enough space']])
      expect([value, of(id, value)]).toEqual([value, 'right']);
  });
  it('gives 0 for good to an answer too long, empty or in Polish', () => {
    for (const [value, verdict] of [['a very red car', 'tooLong'], [' ', 'empty'], ['czerwień', 'wrongLanguage'], ['na dworcu', 'wrongLanguage']] as const) {
      expect(one(['red'], value)).toBe(verdict);
      expect(scorePaper(fixturePaper(), { answers: { '2.1': value }, text: '' }, ['2.1'], null)).toMatchObject({ points: 0, credited: [], creditable: [] });
    }
  });
});

describe('the text', () => {
  it('counts only treść below 80 words', () => {
    const full: WritingCheck = { level: 'P', bullets: [2, 2, 2, 2], spojnosc: 2, zakres: 3, poprawnosc: 2 };
    expect(pointsOfCheck(full, 79)).toEqual({ tresc: 5, spojnosc: 0, zakres: 0, poprawnosc: 0 });
    expect(totalOf(pointsOfCheck(full, 80))).toBe(12);
  });
  it('puts the caps on marks given criterion by criterion too', () => {
    const p = fixturePaper();
    const of = (tresc: number, words: number) => scorePaper(p, { answers: {}, text: 'word '.repeat(words) }, [], { tresc, spojnosc: 2, zakres: 3, poprawnosc: 2 }).points;
    expect([of(5, 100), of(5, 50), of(1, 100), of(0, 100)]).toEqual([12, 5, 4, 0]);
  });
  it('refuses marks out of range', () => {
    const c = { level: 'P', bullets: [2, 2, 2, 2], spojnosc: 2, zakres: 3, poprawnosc: 2 };
    expect(validCheck(c, 'P')).toBe(true);
    for (const bad of [{ ...c, poprawnosc: 3 }, { ...c, bullets: [2, 2, 2] }, { ...c, zakres: 1.5 }, { ...c, level: 'R' }, null]) expect(validCheck(bad, 'P')).toBe(false);
    expect(validPoints({ tresc: 5, spojnosc: 2, zakres: 3, poprawnosc: 3 }, 'P')).toBe(false);
    expect(validPoints({ tresc: 5, spojnosc: 2, zakres: 3, poprawnosc: 3 }, 'R')).toBe(true);
  });
});

describe('the recordings', () => {
  it('are all made before a paper is released', () => {
    // The transcript of a released paper is not sent before the end, so no browser voice can stand in for a file.
    const manifest = JSON.parse(readFileSync('src/data/audioManifest.json', 'utf8')) as Record<string, { file: string } | undefined>;
    for (const p of papers.filter((x) => x.released)) {
      const keys = publicPaper(p).recording.flatMap(({ texts }) => texts.flatMap(({ clips }) => clips.map((x) => x.key)));
      expect([p.id, keys.filter((k) => !existsSync(`public/${manifest[k]?.file ?? 'missing'}`))]).toEqual([p.id, []]);
    }
  });
});

describe('the released papers', () => {
  it('are paper 1 of both levels, open to any account', () => {
    expect(papers.map((p) => [p.id, p.released, p.free])).toEqual([
      ['p1', true, true],
      ['p2', false, false],
      ['p3', false, false],
      ['r1', true, true],
      ['r2', false, false],
    ]);
  });
  it.each([
    ['p1', '3.2', 'parents’ organization'],
    ['p1', '3.3', 'a blanket to keep warm'],
    ['p1', '3.4', 'watch a film on Mars'],
    ['r1', '3.3', 'never leave'],
    ['p1', '3.3', 'their blanket'],
    ['r1', '3.4', 'someone walks on the pavement'],
    ['r1', '6.6', 'the cleaning lady'],
    ['r1', '6.6', 'the janitor'],
  ])('accept another right answer: %s %s %s', (paper, id, answer) => {
    const p = papers.find((x) => x.id === paper)!;
    const task = p.tasks.find((x) => x.items.some((i) => i.id === id))!;
    expect(verdictOf(p, task, task.items.find((i) => i.id === id)!, answer)).toBe('right');
  });
});
