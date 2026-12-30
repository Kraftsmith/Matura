import { describe, expect, it } from 'vitest';
import { workForItem } from './homework';
import { emptyModuleProgress, type ProgressState } from './progress-context';
import type { HomeworkItem } from './schedule';
import { listeningSetsByModule } from './data/listening';
import { readingSetsByModule } from './data/reading';
import { isOpen } from './listeningCheck';
import { allModules } from './data/modulesData';

const item = (target: string): HomeworkItem => ({ id: `item-${target}`, position: 0, kind: 'link', target, text: '', createdAt: '2026-11-01T10:00:00Z' });

const state = (module: Partial<ReturnType<typeof emptyModuleProgress>>): ProgressState => ({ version: 1, modules: { czlowiek: { ...emptyModuleProgress(), ...module } }, cards: {} });

describe('workForItem', () => {
  it('lists a matching exercise as prompt → chosen reply, marked once checked', () => {
    const s = state({ exerciseWork: { 'czl-sj-1': { answers: { '1': 'c', '2': 'a' }, checked: true, at: '2026-11-02T10:00:00Z' } } });
    const work = workForItem(item('czlowiek/srodki/czl-sj-1'), s);
    expect(work?.answers?.slice(0, 2)).toEqual([
      { label: 'Thank you very much for your help.', answer: "C. Don't mention it.", correct: true },
      { label: 'Could you help me for a second?', answer: "A. It's OK, don't worry about it.", correct: false, expected: 'E. With pleasure.' },
    ]);
    expect(work?.answers?.slice(2).every((a) => a.answer === '' && a.correct === false && !!a.expected)).toBe(true);
    expect(work?.score).toEqual({ correct: 1, total: 5 });
  });

  it('leaves the marks out until the exercise is checked', () => {
    const s = state({ exerciseWork: { 'czl-sj-1': { answers: { '1': 'c' }, checked: false, at: '2026-11-02T10:00:00Z' } } });
    const work = workForItem(item('czlowiek/srodki/czl-sj-1'), s);
    expect(work?.answers).toHaveLength(1);
    expect(work?.answers?.[0].correct).toBeUndefined();
    expect(work?.answers?.[0].expected).toBeUndefined();
    expect(work?.score).toBeUndefined();
  });

  it('shows nothing once the key was revealed, or when nothing was done', () => {
    const s = state({ exerciseWork: { 'czl-sj-1': { answers: { '1': 'c' }, checked: true, revealed: true, at: '2026-11-02T10:00:00Z' } } });
    expect(workForItem(item('czlowiek/srodki/czl-sj-1'), s)).toBeUndefined();
    expect(workForItem(item('czlowiek/srodki/czl-sj-1'), state({}))).toBeUndefined();
    expect(workForItem(item('czlowiek/srodki/czl-sj-1'), undefined)).toBeUndefined();
  });

  it('shows the answer to one task of the test, from the test or from the last check', () => {
    const task = item('czlowiek/gramatyka/test/test-4');
    const typed = workForItem(task, state({ testWork: { answers: { 'test-4': 'zzz', 'test-5': 'other' }, checked: {} } }));
    expect(typed?.answers).toHaveLength(1);
    expect(typed?.answers?.[0]).toMatchObject({ answer: 'zzz', correct: undefined });
    expect(workForItem(task, state({ testWork: { answers: { 'test-4': 'zzz' }, checked: { 'test-4': true } } }))?.answers?.[0].correct).toBe(false);
    // The test was started over: the answer of the last check is still there for the teacher.
    const kept = workForItem(task, state({ testTasks: { 'test-4': { answer: 'zzz', correct: false, attempts: 1, lastAt: '2026-11-02T10:00:00Z' } } }));
    expect(kept?.answers?.[0]).toMatchObject({ answer: 'zzz', correct: false });
    expect(workForItem(task, state({}))).toBeUndefined();
  });

  it('shows the notes to the question of the examiner, or to all of them', () => {
    const s = state({ pictureNotes: { 1: 'first', 2: ' second ', 3: '  ' } });
    expect(workForItem(item('czlowiek/opis-foto/pytanie-2'), s)?.answers?.map((a) => a.answer)).toEqual(['second']);
    expect(workForItem(item('czlowiek/opis-foto'), s)?.answers?.map((a) => a.answer)).toEqual(['first', 'second']);
    expect(workForItem(item('czlowiek/opis-foto/pytanie-3'), s)).toBeUndefined();
  });

  it('returns the essay text', () => {
    const s = state({ essay: { text: 'Dear Sir,\nI am writing…', at: '2026-11-02T10:00:00Z' } });
    expect(workForItem(item('czlowiek/pisanie'), s)).toEqual({ text: 'Dear Sir,\nI am writing…', prompt: expect.objectContaining({ id: 'czlowiek-r' }) });
  });

  it('knows nothing about pages the site cannot count', () => {
    expect(workForItem(item('fiszki/czlowiek'), state({}))).toBeUndefined();
    expect(workForItem({ id: 't', position: 0, kind: 'text', text: 'Read chapter 3', createdAt: '2026-11-01T10:00:00Z' }, state({}))).toBeUndefined();
  });

  it('marks for the teacher an open answer the learner counted as right themselves', () => {
    for (const [section, sets] of [['sluchanie', listeningSetsByModule.czlowiek], ['czytanie', readingSetsByModule.czlowiek]] as const) {
      const set = sets?.find((x) => x.items.some((i) => isOpen(x, i) && !i.strict));
      if (!set) continue;
      const open = set.items.find((i) => isOpen(set, i) && !i.strict)!;
      const right = Array.isArray(open.answer) ? open.answer[0] : open.answer;
      const at = '2026-11-02T10:00:00Z';
      const work = { answers: { [open.id]: 'zzqx' }, checked: true, selfAccepted: [open.id], at };
      const s = state(section === 'sluchanie' ? { listeningWork: { [set.id]: work } } : { readingWork: { [set.id]: work } });
      expect(workForItem(item(`czlowiek/${section}/${set.id}`), s)?.answers?.find((a) => a.answer)).toMatchObject({ answer: 'zzqx', correct: true, selfAccepted: true });
      // The key's own answer is right by the key, whatever the learner pressed.
      const keyed = state(section === 'sluchanie' ? { listeningWork: { [set.id]: { ...work, answers: { [open.id]: right } } } } : { readingWork: { [set.id]: { ...work, answers: { [open.id]: right } } } });
      expect(workForItem(item(`czlowiek/${section}/${set.id}`), keyed)?.answers?.find((a) => a.answer)?.selfAccepted).toBeUndefined();
    }
    expect(listeningSetsByModule.czlowiek?.some((x) => x.items.some((i) => isOpen(x, i) && !i.strict))).toBe(true);
  });

  it('shows the teacher the sentences of a one-word task and the highlighted fragment of a closest-meaning task', () => {
    const found = (pick: (q: (typeof allModules)[number]['testQuestions'][number]) => boolean) =>
      allModules.flatMap((m) => m.testQuestions.filter(pick).map((q) => ({ moduleId: m.id, q })))[0];
    const labelOf = ({ moduleId, q }: NonNullable<ReturnType<typeof found>>) => {
      const s: ProgressState = { version: 1, modules: { [moduleId]: { ...emptyModuleProgress(), testTasks: { [q.id]: { answer: 'x', correct: false, attempts: 1, lastAt: '2026-11-02T10:00:00Z' } } } }, cards: {} };
      return workForItem(item(`${moduleId}/gramatyka/test/${q.id}`), s)?.answers?.[0].label;
    };
    const oneWord = found((q) => !!q.sentences?.length);
    expect(oneWord).toBeDefined();
    expect(labelOf(oneWord!)).toBe(oneWord!.q.sentences!.map((x, i) => `${i + 1}. ${x}`).join('\n'));
    const closest = found((q) => q.type === 'closest-meaning' && !!q.highlight);
    if (closest) expect(labelOf(closest)).toContain(`„${closest.q.highlight}”`);
  });
});

