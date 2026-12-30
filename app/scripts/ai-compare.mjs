// How close the AI's points for writing are to a teacher's, and to its own when the same text is marked again (basic level).
// Run: npm run ai:compare -- <folder>          checks the works, sends nothing
//      npm run ai:compare -- <folder> --send   sends every text twice to the AI (paid, ANTHROPIC_API_KEY), writes wyniki.csv
// The folder stays outside the repository, which is public. It holds one text file for each work and punkty.csv:
//   plik;zadanie;tresc;spojnosc;zakres;poprawnosc
//   praca-01.txt;p1;4;2;2;1
// `zadanie`: the id of an exam paper (p1) or of a writing task of a module (czlowiek-p). No names in the files.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const CRITERIA = ['tresc', 'spojnosc', 'zakres', 'poprawnosc'];
/** The spec: at most a point apart in 80% of the works, and never more than a point apart when marked again. */
const CLOSE = 1;
const ENOUGH = 0.8;
const WORKS = 30;
const AT_ONCE = 4;

const sum = (p) => CRITERIA.reduce((n, c) => n + p[c], 0);
const say = (n) => n.toFixed(2).replace('.', ',');

/** The rows of punkty.csv with their texts; every fault is named at once. */
export const readWorks = (csv, readText, taskOf, validPoints) => {
  const [head, ...lines] = csv.replace(/^\uFEFF/, '').trim().split(/\r?\n/);
  const columns = ['plik', 'zadanie', ...CRITERIA];
  if (head.trim() !== columns.join(';')) throw new Error(`punkty.csv has to begin with: ${columns.join(';')}`);
  const faults = [];
  const seen = new Set();
  const works = lines.filter((l) => l.trim()).map((line, i) => {
    const [file, taskId, ...numbers] = line.split(';').map((v) => v.trim());
    const teacher = Object.fromEntries(CRITERIA.map((c, n) => [c, numbers[n] ? Number(numbers[n]) : NaN]));
    const text = readText(file);
    const task = taskOf(taskId);
    const where = `line ${i + 2} (${file})`;
    if (seen.has(file)) faults.push(`${where}: the file is there twice`);
    seen.add(file);
    if (!text?.trim()) faults.push(`${where}: no such text`);
    if (!task) faults.push(`${where}: no writing task "${taskId}" of the basic level`);
    if (numbers.length !== CRITERIA.length || !validPoints(teacher)) faults.push(`${where}: the points are not of the scale 0–5, 0–2, 0–3, 0–2`);
    return { file, task, text, teacher };
  });
  if (faults.length) throw new Error(faults.join('\n'));
  if (!works.length) throw new Error('punkty.csv has no works');
  return works;
};

/** Marks every work twice, a few at a time. A work the AI could not mark keeps its error. */
export const compareWorks = async (works, mark) => {
  const rows = [];
  const queue = works.entries();
  const worker = async () => {
    for (const [i, { file, task, text, teacher }] of queue) {
      try {
        const [first, second] = [await mark(task, text), await mark(task, text)];
        rows[i] = { file, teacher, first, second };
      } catch (e) {
        rows[i] = { file, teacher, error: e instanceof Error ? e.message : String(e) };
      }
    }
  };
  await Promise.all(Array.from({ length: AT_ONCE }, worker));
  return rows;
};

export const summaryOf = (rows) => {
  const done = rows.filter((r) => !r.error);
  const apart = done.map((r) => Math.abs(sum(r.first) - sum(r.teacher)));
  const again = done.map((r) => Math.abs(sum(r.first) - sum(r.second)));
  const close = apart.filter((n) => n <= CLOSE).length;
  // A work without marks counts against the AI: the learner would have none either.
  const share = rows.length ? close / rows.length : 0;
  const mostAgain = Math.max(0, ...again);
  return {
    works: rows.length,
    failed: rows.length - done.length,
    close,
    share,
    mostApart: Math.max(0, ...apart),
    mostAgain,
    againFar: again.filter((n) => n > CLOSE).length,
    /** Above zero: the AI gives more than the teacher. */
    lean: Object.fromEntries(CRITERIA.map((c) => [c, done.length ? done.reduce((n, r) => n + r.first[c] - r.teacher[c], 0) / done.length : 0])),
    passed: rows.length >= WORKS && done.length === rows.length && share >= ENOUGH && mostAgain <= CLOSE,
  };
};

export const csvOf = (rows) =>
  [
    ['plik', ...['nauczyciel', 'ai_1', 'ai_2'].flatMap((who) => [...CRITERIA, 'razem'].map((c) => `${who}_${c}`)), 'blad'].join(';'),
    ...rows.map((r) => [r.file, ...[r.teacher, r.first, r.second].flatMap((p) => (p ? [...CRITERIA.map((c) => p[c]), sum(p)] : Array(CRITERIA.length + 1).fill(''))), (r.error ?? '').replace(/[;\r\n]+/g, ' ')].join(';')),
  ].join('\r\n');

const main = async () => {
  const args = process.argv.slice(2);
  const send = args.includes('--send');
  const [given, ...more] = args.filter((a) => a !== '--send');
  if (!given || more.length) throw new Error('Use: npm run ai:compare -- <folder> [--send]');
  const app = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const folder = resolve(given);
  const inRepo = relative(resolve(app, '..'), folder);
  if (!inRepo.startsWith('..') && !isAbsolute(inRepo)) throw new Error('Keep the works outside the repository: it is public');
  if (!existsSync(join(folder, 'punkty.csv'))) throw new Error(`No punkty.csv in ${folder}`);

  // The same code as on the server, read by Vite because it is TypeScript.
  const { createServer } = await import('vite');
  const vite = await createServer({ root: app, configFile: false, logLevel: 'error', appType: 'custom', server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true, include: [] } });
  try {
    const { markWriting } = await vite.ssrLoadModule('/api/_lib/ai/writing.ts');
    const { moduleTask } = await vite.ssrLoadModule('/api/_lib/ai/tasks.ts');
    const { papers } = await vite.ssrLoadModule('/api/_lib/exam/papers.ts');
    const { pointsOfCheck, validPoints } = await vite.ssrLoadModule('/api/_lib/exam/writing.ts');
    const { countWords } = await vite.ssrLoadModule('/api/_lib/exam/words.ts');
    const taskOf = (id) => {
      const w = papers.find((p) => p.id === id)?.writing;
      return w?.level === 'P' ? { type: w.type, promptPl: w.promptPl, bullets: w.bullets } : moduleTask(id)?.task;
    };
    const readText = (file) => (file && existsSync(join(folder, file)) ? readFileSync(join(folder, file), 'utf8').replace(/^\uFEFF/, '') : undefined);
    const works = readWorks(readFileSync(join(folder, 'punkty.csv'), 'utf8'), readText, taskOf, (p) => validPoints(p, 'P'));
    console.log(`Works: ${works.length}${works.length < WORKS ? ` (the spec asks for ${WORKS})` : ''}`);
    if (!send) return console.log(`Everything is in place. With --send ${works.length * 2} texts go to the AI, which costs money.`);
    if (!process.env.ANTHROPIC_API_KEY) throw new Error('No ANTHROPIC_API_KEY');
    const rows = await compareWorks(works, async (task, text) => pointsOfCheck((await markWriting(task, text)).marks.check, countWords(text)));
    const out = join(folder, 'wyniki.csv');
    writeFileSync(out, `\uFEFF${csvOf(rows)}`);
    const s = summaryOf(rows);
    console.log(
      [
        `At most ${CLOSE} point from the teacher: ${s.close} of ${s.works} (${Math.round(s.share * 100)}%, needed ${ENOUGH * 100}%); the most: ${s.mostApart}`,
        `Marked again more than ${CLOSE} point apart: ${s.againFar}; the most: ${s.mostAgain}`,
        `Not marked: ${s.failed}`,
        `AI minus teacher on average: ${CRITERIA.map((c) => `${c} ${say(s.lean[c])}`).join(', ')}`,
        s.passed ? 'PASSED' : 'NOT PASSED',
        out,
      ].join('\n'),
    );
  } finally {
    await vite.close();
  }
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((e) => {
    console.error(e.message);
    process.exitCode = 1;
  });
}
