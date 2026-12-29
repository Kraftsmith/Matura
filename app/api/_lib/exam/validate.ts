import type { ExamItem, ExamTask } from '../../../src/exam/types.js';
import { PART_POINTS, type ExamPaper } from './paper.js';
import { countWords } from './words.js';

const letters = (n: number) => Array.from({ length: n }, (_, i) => String.fromCharCode(65 + i));
const GAP = /\[\[([^\]]+)\]\]/g;
const MIN_TOPICS = 8;
const READING_WORDS = { P: [1100, 1500], R: [1400, 1800] } as const;
const MODEL_WORDS = { P: [100, 150], R: [200, 250] } as const;
const outside = (n: number, [min, max]: readonly [number, number]) => n < min || n > max;

/** What the checks of the tasks and keys need: a full paper or the short trial. */
type Sheet = Pick<ExamPaper, 'tasks' | 'keys' | 'recordings'>;

const checkItem = (paper: Sheet, task: ExamTask, item: ExamItem): string[] => {
  const problems: string[] = [];
  const key = paper.keys[item.id];
  if (!key) return ['no key'];
  if (!key.explanationPl.trim()) problems.push('no explanation');
  const choices = item.options ?? (item.open ? undefined : task.options);
  if (choices) {
    if (item.open) problems.push('both options and a gap');
    if (choices.length < 2) problems.push('fewer than two options');
    if (typeof key.answer !== 'string' || !letters(choices.length).includes(key.answer)) problems.push('the key is not one of the letters');
  } else if (!item.open) problems.push('neither options nor a gap');
  else {
    if (!Array.isArray(key.answer) || !key.answer.length || key.answer.some((a) => !a.trim())) problems.push('an open item needs a list of accepted answers');
    else for (const a of key.answer) if (item.open.maxWords && countWords(a) > item.open.maxWords) problems.push(`the accepted answer "${a}" is over the word limit`);
    if (!item.prompt?.includes('___') && !task.texts?.some((t) => t.body.includes(`[[${item.id}]]`))) problems.push('an open item has no gap');
  }
  if (item.keyword && !(Array.isArray(key.answer) && key.answer.every((a) => ` ${a.toLowerCase()} `.includes(` ${item.keyword?.toLowerCase()} `)))) problems.push('an accepted answer lacks the key word');
  if (task.part !== 'language') {
    const source = task.part === 'listening'
      ? paper.recordings.filter((r) => r.task === task.n).flatMap((r) => r.texts.flatMap((t) => t.lines.map((l) => l.text)))
      : [...(task.texts ?? []).flatMap((t) => [t.title ?? '', ...t.body.split(/\n\s*\n/)]), ...(task.options ?? [])];
    if (!key.evidence?.trim()) problems.push('no evidence');
    else if (!source.some((s) => s.includes(key.evidence as string))) problems.push('the evidence is not in the text');
  }
  return problems;
};

/** Numbering, keys, gaps and recordings. */
export const sheetProblems = (paper: Sheet): string[] => {
  const problems: string[] = [];
  const add = (text: string) => problems.push(text);
  const ids = paper.tasks.flatMap((t) => t.items.map((i) => i.id));
  if (new Set(ids).size !== ids.length) add('an item id is used twice');
  for (const id of Object.keys(paper.keys)) if (!ids.includes(id)) add(`a key for ${id}, which is not in the paper`);
  paper.tasks.forEach((task, i) => {
    if (task.n !== i + 1) add(`task ${task.n} stands in place ${i + 1}`);
    task.items.forEach((item, j) => {
      if (item.id !== `${task.n}.${j + 1}`) add(`item ${item.id} should be ${task.n}.${j + 1}`);
      for (const p of checkItem(paper, task, item)) add(`${item.id}: ${p}`);
    });
    const gaps = (task.texts ?? []).flatMap((t) => [...t.body.matchAll(GAP)].map((m) => m[1]));
    if (gaps.length && gaps.join() !== task.items.map((x) => x.id).join()) add(`task ${task.n}: the gaps do not match the items`);
    const played = paper.recordings.filter((r) => r.task === task.n).length;
    if (played !== (task.part === 'listening' ? 1 : 0)) add(`task ${task.n} has ${played} recordings`);
  });
  return problems;
};

/** Stops the build on a paper off the CKE format or with a broken key. */
export const validatePapers = (papers: readonly ExamPaper[]): string[] => {
  const problems: string[] = [];
  if (new Set(papers.map((p) => p.id)).size !== papers.length) problems.push('a paper id is used twice');
  for (const paper of papers) {
    const add = (text: string) => problems.push(`${paper.id}: ${text}`);
    const max = PART_POINTS[paper.level];
    for (const part of ['listening', 'reading', 'language'] as const) {
      const n = paper.tasks.filter((t) => t.part === part).reduce((sum, t) => sum + t.items.length, 0);
      if (n !== max[part]) add(`${part} has ${n} points, the exam gives ${max[part]}`);
    }
    sheetProblems(paper).forEach(add);
    const reading = paper.tasks.filter((t) => t.part === 'reading').flatMap((t) => t.texts ?? []).reduce((n, t) => n + countWords(`${t.title ?? ''} ${t.body.replace(GAP, '')}`), 0);
    if (outside(reading, READING_WORDS[paper.level])) add(`the reading texts have ${reading} words, need ${READING_WORDS[paper.level].join('–')}`);
    if (new Set(paper.topics).size < MIN_TOPICS) add(`covers ${new Set(paper.topics).size} topics, needs ${MIN_TOPICS}`);
    if (paper.writing.level !== paper.level) add('the writing task is of another level');
    const wanted = paper.writing.level === 'P' ? 1 : 2;
    if (paper.writing.level === 'P' ? paper.writing.bullets.length !== 4 : paper.writing.topics.length !== 2) add('the writing task is off the exam format');
    if (paper.models.length !== wanted) add(`has ${paper.models.length} model texts, needs ${wanted}`);
    for (const m of paper.models) if (outside(countWords(m), MODEL_WORDS[paper.level])) add(`a model text has ${countWords(m)} words, needs ${MODEL_WORDS[paper.level].join('–')}`);
  }
  return problems;
};
