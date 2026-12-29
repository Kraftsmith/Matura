import type { ExamItem, ExamKey, ExamLevel, ExamTask } from '../../../src/exam/types.js';
import { PART_POINTS, type ExamPaper } from './paper.js';

/** A made-up paper for the tests: right in its form, empty in its content. Choices have the key B, gaps the key "red car". */
export const fixturePaper = (level: ExamLevel = 'P', patch: Partial<ExamPaper> = {}): ExamPaper => {
  const tasks: ExamTask[] = [];
  const keys: Record<string, ExamKey> = {};
  const add = (part: ExamTask['part'], count: number, open: boolean) => {
    const n = tasks.length + 1;
    const items: ExamItem[] = Array.from({ length: count }, (_, i) => ({
      id: `${n}.${i + 1}`,
      ...(open ? { prompt: 'She has a ___ now.', open: { maxWords: 3, lang: 'en' as const } } : { prompt: 'Which one?', options: ['one', 'two', 'three'] }),
    }));
    for (const item of items) {
      keys[item.id] = {
        answer: open ? ['red car', 'red automobile'] : 'B',
        explanationPl: 'SECRET-explanation',
        ...(part === 'language' ? {} : { evidence: 'SECRETevidence' }),
        review: { moduleId: 'czlowiek', target: `czlowiek/${part}`, titlePl: `Człowiek ${part}` },
      };
    }
    const body = `${'word '.repeat(level === 'P' ? 1198 : 1598)}SECRETevidence`;
    tasks.push({ n, part, title: `Task ${n}`, instructionPl: 'Zrób zadanie.', items, ...(part === 'reading' && !tasks.some((t) => t.part === 'reading') ? { texts: [{ body }] } : part === 'reading' ? { texts: [{ body: 'SECRETevidence' }] } : {}) });
  };
  for (const part of ['listening', 'reading', 'language'] as const) {
    const total = PART_POINTS[level][part];
    add(part, total - 4, false);
    add(part, 4, true);
  }
  const model = 'word '.repeat(level === 'P' ? 120 : 220).trim();
  return {
    id: level === 'P' ? 'p1' : 'r1',
    level,
    number: 1,
    released: true,
    free: false,
    tasks,
    keys,
    recordings: tasks.filter((t) => t.part === 'listening').map((t) => ({ task: t.n, readingSeconds: 30, texts: [{ lines: [{ voice: 'gb-f-1', text: 'SECRETevidence in the SECRET-transcript' }] }] })),
    writing: level === 'P'
      ? { level: 'P', type: 'E-mail', promptPl: 'Napisz e-mail.', bullets: ['a', 'b', 'c', 'd'] }
      : { level: 'R', promptPl: 'Wybierz temat.', topics: [{ type: 'Rozprawka', title: 'x' }, { type: 'Artykuł', title: 'y' }] },
    models: level === 'P' ? [`SECRETmodel ${model}`] : [`SECRETmodel ${model}`, model],
    topics: ['czlowiek', 'praca', 'sport', 'zdrowie', 'kultura', 'edukacja', 'zakupy', 'podroze'],
    ...patch,
  };
};

/** Answers with the first `right` items of the paper right and the others wrong. */
export const fixtureAnswers = (paper: ExamPaper, right: number): Record<string, string> =>
  Object.fromEntries(
    paper.tasks.flatMap((t) => t.items).map((item, i) => {
      const answer = paper.keys[item.id].answer;
      return [item.id, i < right ? (Array.isArray(answer) ? answer[0] : answer) : item.open ? 'blue bike' : 'A'];
    }),
  );
