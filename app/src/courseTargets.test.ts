import { describe, expect, it } from 'vitest';
import { autoCounted, describeTarget, homeworkHref, moduleTargets, parseTarget, targetKind, targetString } from './courseTargets';
import { allModules } from './data/modulesData';
import { orderedTasks } from './testOrder';

describe('course targets', () => {
  it('accepts real pages and rejects everything else', () => {
    expect(parseTarget('czlowiek/slownictwo/czl-txt-2')).toEqual({ moduleId: 'czlowiek', section: 'slownictwo', item: 'czl-txt-2' });
    expect(parseTarget('czlowiek/gramatyka/test')).toEqual({ moduleId: 'czlowiek', section: 'gramatyka', item: 'test' });
    expect(parseTarget('czlowiek/pisanie')).toEqual({ moduleId: 'czlowiek', section: 'pisanie', item: undefined });
    expect(parseTarget('fiszki/czlowiek')).toEqual({ moduleId: 'czlowiek', section: 'fiszki' });
    expect(parseTarget('czlowiek/slownictwo/nope')).toBeUndefined();
    expect(parseTarget('nope/slownictwo')).toBeUndefined();
    expect(parseTarget('czlowiek/dashboard')).toBeUndefined();
    expect(parseTarget('czlowiek/fiszki')).toBeUndefined();
    expect(parseTarget('fiszki/czlowiek/extra')).toBeUndefined();
    expect(parseTarget('czlowiek/slownictwo/czl-txt-2/more')).toBeUndefined();
    expect(parseTarget('czlowiek/gramatyka/test/test-4')).toEqual({ moduleId: 'czlowiek', section: 'gramatyka', item: 'test', task: 'test-4' });
    expect(parseTarget('czlowiek/gramatyka/test/edu-t1')).toBeUndefined();
    expect(parseTarget('czlowiek/gramatyka/gram-1/test-4')).toBeUndefined();
    expect(parseTarget('czlowiek/gramatyka/test/test-4/more')).toBeUndefined();
    expect(parseTarget('czlowiek/opis-foto/pytanie-2')).toEqual({ moduleId: 'czlowiek', section: 'opis-foto', item: 'pytanie-2' });
    expect(parseTarget('czlowiek/opis-foto/pytanie-9')).toBeUndefined();
  });

  it('writes a target back as the same route', () => {
    for (const route of ['czlowiek/slownictwo/czl-txt-2', 'czlowiek/gramatyka/test/test-4', 'czlowiek/opis-foto/pytanie-2', 'czlowiek/pisanie', 'fiszki/czlowiek']) expect(targetString(parseTarget(route)!)).toBe(route);
  });

  it('knows which pages count by themselves', () => {
    expect(targetKind(parseTarget('czlowiek/slownictwo/czl-txt-1')!)).toBe('gap');
    expect(targetKind(parseTarget('czlowiek/srodki/czl-sj-1')!)).toBe('exercise');
    expect(targetKind(parseTarget('czlowiek/gramatyka/test')!)).toBe('test');
    expect(targetKind(parseTarget('czlowiek/gramatyka/test/test-4')!)).toBe('task');
    expect(targetKind(parseTarget('czlowiek/opis-foto/pytanie-2')!)).toBe('manual');
    expect(autoCounted(parseTarget('czlowiek/gramatyka/test/test-4')!)).toBe(true);
    expect(targetKind(parseTarget('czlowiek/pisanie')!)).toBe('essay');
    expect(targetKind(parseTarget('fiszki/czlowiek')!)).toBe('deck');
    expect(targetKind(parseTarget('czlowiek/gramatyka/gram-1')!)).toBe('manual');
    expect(targetKind(parseTarget('czlowiek/opis-foto')!)).toBe('manual');
    expect(autoCounted(parseTarget('czlowiek/pisanie')!)).toBe(true);
    expect(autoCounted(parseTarget('fiszki/czlowiek')!)).toBe(false);
    expect(autoCounted(parseTarget('czlowiek/slownictwo')!)).toBe(false);
  });

  it('names a target for the screen', () => {
    const text = describeTarget(parseTarget('czlowiek/slownictwo/czl-txt-1')!)!;
    expect(text.topic).toBe('Człowiek');
    expect(text.section).toBe('tab.vocabulary');
    expect(text.item?.text.length).toBeGreaterThan(0);
    const exercise = describeTarget(parseTarget('czlowiek/srodki/czl-sj-2')!)!;
    expect(exercise.item).toMatchObject({ key: 'hw.exerciseN', n: 2 });
    expect(describeTarget(parseTarget('czlowiek/gramatyka/test')!)!.item).toEqual({ text: '', key: 'hdr.test' });
    const question = describeTarget(parseTarget('czlowiek/opis-foto/pytanie-2')!)!;
    expect(question.item).toMatchObject({ key: 'hw.questionN', n: 2 });
    expect(question.item?.text.length).toBeGreaterThan(0);
    // The number is the one the test shows: the tasks of the first rule come first, whatever their ids.
    const czlowiek = allModules.find((m) => m.id === 'czlowiek')!;
    orderedTasks(czlowiek).forEach((q, i) => expect(describeTarget({ moduleId: 'czlowiek', section: 'gramatyka', item: 'test', task: q.id })!.item).toMatchObject({ key: 'hw.testTaskN', n: i + 1 }));
    expect(describeTarget({ moduleId: 'nope', section: 'pisanie' })).toBeUndefined();
  });

  it('lists every page of a topic once, in tab order', () => {
    const list = moduleTargets('czlowiek').map(targetString);
    expect(list[0]).toBe('czlowiek/opis-foto');
    expect(list).toContain('czlowiek/gramatyka/test');
    expect(list).toContain('czlowiek/slownictwo/czl-txt-1');
    expect(list).toContain('czlowiek/srodki/czl-sj-1');
    expect(list.slice(-5, -1)).toEqual(['czlowiek/pisanie/czlowiek-p', 'czlowiek/pisanie/czlowiek-p-2', 'czlowiek/pisanie/czlowiek-p-3', 'czlowiek/pisanie/czlowiek-r']);
    expect(list.at(-1)).toBe('fiszki/czlowiek');
    expect(new Set(list).size).toBe(list.length);
    // Homework is an exercise, never one question: neither of the test nor of the examiner.
    expect(list.some((x) => x.includes('/pytanie-'))).toBe(false);
    expect(list.filter((x) => x.startsWith('czlowiek/gramatyka/test/')).every((x) => x.startsWith('czlowiek/gramatyka/test/cw-'))).toBe(true);
    expect(list).toEqual(expect.arrayContaining(['czlowiek/gramatyka/test/cw-gram-3-p-wybor', 'czlowiek/gramatyka/test/cw-gram-1-use-p-wybor', 'czlowiek/gramatyka/test/cw-czl-p-bank-p-wpis', 'czlowiek/gramatyka/test/cw-czl-l1-r-wpis']));
    // Every page of every topic is one parseTarget accepts, and the server's shape check too.
    for (const m of allModules) for (const x of moduleTargets(m.id)) expect(parseTarget(targetString(x))).toEqual(x.item ? x : expect.objectContaining({ moduleId: m.id, section: x.section }));
    expect(moduleTargets('nope')).toEqual([]);
  });
});

describe('homework links (Spec - Egzamin i luki §15)', () => {
  it('opens the writing task of the learner level for an old target without a task', () => {
    expect(homeworkHref('czlowiek/pisanie', 'rozszerzona')).toBe('#czlowiek/pisanie/czlowiek-r');
    expect(homeworkHref('czlowiek/pisanie', 'podstawowa')).toBe('#czlowiek/pisanie/czlowiek-p');
    expect(homeworkHref('czlowiek/pisanie')).toBe('#czlowiek/pisanie/czlowiek-p');
    expect(homeworkHref('edukacja/pisanie', 'rozszerzona')).toBe('#edukacja/pisanie/edukacja-r');
    expect(homeworkHref('czlowiek/gramatyka/test')).toBe('#czlowiek/gramatyka/test');
    expect(homeworkHref('czlowiek/pisanie/czlowiek-r', 'podstawowa')).toBe('#czlowiek/pisanie/czlowiek-r');
  });
});
