import { describe, expect, it } from 'vitest';
import { fixturePaper } from '../../api/_lib/exam/fixture';
import { verdictOf } from '../../api/_lib/exam/score';
import { countWords, normalise } from '../../api/_lib/exam/words';
import { capPoints, pointsOfCheck, totalOf } from '../../api/_lib/exam/writing';
import { openVerdict } from '../listeningCheck';
import { normalise as appNormalise } from '../text';
import { countWords as appWords, scoreP, scoreR, totalWithCaps, type BulletMark } from '../writing';

/** The functions keep their own copy of these rules; here the copies are held together. */
describe('the exam on the server and the module tasks', () => {
  it('gives the points of the module writing tasks for every set of marks', () => {
    for (const words of [0, 79, 80, 120, 200]) for (let n = 0; n < 81 * 36; n += 1) {
      const bullets = [n % 3, Math.floor(n / 3) % 3, Math.floor(n / 9) % 3, Math.floor(n / 27) % 3] as BulletMark[];
      const rest = Math.floor(n / 81);
      const c = { bullets, spojnosc: rest % 3, zakres: Math.floor(rest / 3) % 4, poprawnosc: Math.floor(rest / 12) };
      // With no text the module cannot tell a paper answer from none; the exam can, and gives 0.
      expect(totalOf(pointsOfCheck({ level: 'P', ...c }, words))).toBe(words === 0 ? 0 : scoreP(c, words));
    }
  });
  it('does the same at the extended level', () => {
    for (const words of [159, 160, 179, 180, 280, 281]) for (let content = 0; content <= 10; content += 1) for (let form = 0; form <= 4; form += 1) {
      const c = { content: Array.from({ length: 5 }, (_, i) => Math.max(0, Math.min(2, content - 2 * i))), form: Array.from({ length: 4 }, (_, i) => (i < form ? 1 : 0)), spojnosc: 2, zakres: 3, poprawnosc: 3 };
      expect(totalOf(pointsOfCheck({ level: 'R', ...c }, words))).toBe(scoreR(c, words));
    }
  });
  it('caps the teacher’s points as the page shows them', () => {
    for (const level of ['P', 'R'] as const) for (const words of [79, 80, 159, 160]) for (let tresc = 0; tresc <= 5; tresc += 1) for (const other of [0, 1, 2])
      expect(totalOf(capPoints({ tresc, spojnosc: other, zakres: other, poprawnosc: other }, level, words))).toBe(totalWithCaps(tresc, [other, other, other], level, words));
  });
  it('counts words and compares text as the app does', () => {
    for (const s of ['', ' - ', 'I don’t – know', 'well-known  thing', "It's\nfine", 'A — b']) {
      expect(countWords(s)).toBe(appWords(s));
      expect(normalise(s)).toBe(appNormalise(s));
    }
  });
  it('takes the English words of a listening task from its recording', () => {
    const line = 'He keeps a big red dog in his flat in Leeds.';
    const p = fixturePaper();
    const task = p.tasks[1];
    p.recordings.find((r) => r.task === task.n)!.texts = [{ lines: [{ voice: 'gb-f-1', text: line }] }];
    task.items[0].open = { maxWords: 4, lang: 'pl' };
    p.keys['2.1'] = { answer: ['duży pies'], explanationPl: '' };
    const item = { id: '2.1', prompt: 'x ___', answer: ['duży pies'], answerLanguage: 'pl' as const, maxWords: 4, evidence: '', explanation: { pl: '' } };
    const set = { instructionPl: task.instructionPl, recordings: [{ lines: [{ text: line }] }], items: [item] };
    for (const value of ['big red dog', 'w domu', 'kot'])
      expect([value, verdictOf(p, task, task.items[0], value)]).toEqual([value, openVerdict(set as unknown as Parameters<typeof openVerdict>[0], item, value)]);
    expect(verdictOf(p, task, task.items[0], 'big red dog')).toBe('wrongLanguage');
  });
  it('judges an open answer the same way', () => {
    const body = 'He keeps a big red dog in his flat in Leeds and rides a bike to work.';
    const instructionPl = 'Przeczytaj tekst i uzupełnij luki.';
    for (const lang of ['en', 'pl'] as const) for (const answer of [['by bike'], ['dla nich'], ['szkolenie IT']]) {
      const p = fixturePaper();
      const task = p.tasks[3];
      Object.assign(task, { texts: [{ body }], instructionPl });
      task.items[0].open = { maxWords: 4, lang };
      p.keys['4.1'] = { answer, explanationPl: 'Jeździ rowerem do pracy.' };
      const item = { id: '4.1', prompt: 'x ___', answer, answerLanguage: lang, maxWords: 4, evidence: '', explanation: { pl: 'Jeździ rowerem do pracy.' } };
      const set = { instructionPl, texts: [{ body }], items: [item] };
      for (const value of ['', 'by bike', 'na rowerze', 'big red dog', 'dla was', 'kurs IT', 'w domu', 'at the house', 'w pracy', 'jeździ', 'a dog', 'one two three four five', 'Leeds'])
        expect([lang, value, verdictOf(p, task, task.items[0], value)]).toEqual([lang, value, openVerdict(set, item, value)]);
    }
  });
});
