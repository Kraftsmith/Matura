import { describe, expect, it } from 'vitest';
import { trial } from './content.js';
import { TRIAL_ITEMS, bandOf, cleanAnswers, publicTrial, scoreTrial } from './score.js';

const key = Object.fromEntries(TRIAL_ITEMS.map(({ item }) => [item.id, trial.keys[item.id].answer as string]));
/** Every answer right but these question numbers. */
const wrongAt = (...numbers: number[]) =>
  scoreTrial(Object.fromEntries(TRIAL_ITEMS.map(({ item, n }) => [item.id, numbers.includes(n) ? (key[item.id] === 'A' ? 'B' : 'A') : key[item.id]])));

describe('the key', () => {
  it('is the one reviewed in tresc.md', () => {
    expect(TRIAL_ITEMS.map(({ item }) => key[item.id]).join('')).toBe('BACBCACDBABACBA');
  });
  it('never leaves with the questions', () => {
    const sent = JSON.stringify(publicTrial());
    for (const { explanationPl } of Object.values(trial.keys)) expect(sent).not.toContain(JSON.stringify(explanationPl).slice(1, -1));
    for (const { text } of trial.recordings[0].texts[0].lines) expect(sent).not.toContain(text.slice(0, 40));
    expect(sent).not.toMatch(/"(answer|evidence|review|explanationPl|say|lines|sentences)"/);
  });
  it('leaves behind whole questions and the names of the recordings', () => {
    const { tasks, recording } = publicTrial();
    expect(tasks.map((t) => [t.part, t.items.map((i) => i.options?.length)])).toEqual([['listening', [3, 3, 3, 3, 3]], ['reading', [4, 4, 4, 4, 4]], ['language', [3, 3, 3, 3, 3]]]);
    expect(tasks.map((t) => t.texts?.[0].body.length ?? 0).map((n) => n > 300)).toEqual([false, true, true]);
    expect(tasks[2].texts?.[0].body).toContain('[[3.5]]');
    expect(recording[0].texts[0].clips).toEqual([0, 1, 2].map((i) => ({ key: `exam-probna-1-1/${i}` })));
  });
});

describe('the result', () => {
  it('changes its verdict at 11 and at 7', () => {
    expect([15, 11, 10, 7, 6, 0].map(bandOf)).toEqual(['likely', 'likely', 'close', 'close', 'low', 'low']);
    expect(wrongAt(1, 6, 11)).toMatchObject({ points: 12, max: 15, percent: 80, band: 'likely' });
  });
  it('names the weakest part only when there is one', () => {
    expect(wrongAt(9, 11, 15).weakest).toBe('language');
    expect(wrongAt(1, 6, 11).weakest).toBeNull();
    expect(wrongAt(1, 2, 6, 7).weakest).toBeNull();
    expect(wrongAt()).toMatchObject({ weakest: null, advice: [] });
  });
  it('shows the own answer, and that there was none', () => {
    const { items } = scoreTrial({ '1.1': 'A', '1.2': 'A' });
    expect(items[0]).toMatchObject({ n: 1, correct: false, own: 'to listen to concerts for free', right: 'to get better at talking to people' });
    expect(items[1]).toMatchObject({ correct: true });
    expect(items[2]).toMatchObject({ own: null, correct: false });
    expect(items).toHaveLength(15);
  });
  it('counts the parts and has the words of every question', () => {
    const { parts, items, transcript } = wrongAt(9, 11, 15);
    expect(parts).toEqual([{ part: 'listening', points: 5, max: 5 }, { part: 'reading', points: 4, max: 5 }, { part: 'language', points: 3, max: 5 }]);
    for (const x of items) expect([x.n, !!x.prompt, !!x.right, !!x.explanationPl]).toEqual([x.n, true, true, true]);
    for (const x of items.slice(10)) expect(x.prompt).toContain('___');
    expect(transcript).toHaveLength(3);
  });
  it('takes only letters of the options', () => {
    expect(cleanAnswers({ '1.1': 'D', '1.2': 'C', '2.1': 'D', '3.1': 'had slept', '9.9': 'A', '1.3': 5 })).toEqual({ '1.2': 'C', '2.1': 'D' });
    expect(cleanAnswers(null)).toEqual({});
    expect(cleanAnswers('A')).toEqual({});
    expect(scoreTrial({ '1.1': 'D' }).items[0]).toMatchObject({ own: null, correct: false });
  });
});

describe('what to revise', () => {
  const short = (...numbers: number[]) => wrongAt(...numbers).advice.map((a) => [a.target, a.free, a.questions]);
  it('is the list of the design for its two examples', () => {
    expect(short(9, 11, 15)).toEqual([['czlowiek/czytanie/czl-czyt-2', true, [9]], ['zycie-prywatne/gramatyka/zp-g1', false, [11]]]);
    expect(short(2, 4, 8, 9, 11, 14, 15)).toEqual([['czlowiek/srodki/czl-sj-2', true, [11, 14, 15]], ['czlowiek/sluchanie/czl-sl-2', true, [2, 4]], ['zycie-prywatne/gramatyka/zp-g1', false, [11]]]);
  });
  it('says what kind of section it is', () => {
    expect(scoreTrial({}).advice.map((a) => a.part).sort()).toEqual(['language', 'listening', 'reading']);
    expect(wrongAt(11).advice.map((a) => a.part)).toEqual(['grammar']);
  });
  it('is empty when only the question without a page was wrong', () => {
    expect(short(15)).toEqual([]);
  });
  it('always starts with a free section after a weak result', () => {
    const { advice, band } = scoreTrial({});
    expect(band).toBe('low');
    expect(advice).toHaveLength(3);
    expect(advice[0].free).toBe(true);
  });
});
