import { describe, expect, it } from 'vitest';
import { unitsByModule, unitsComplete, type CourseUnit } from './data/courseUnits';
import { allModules } from './data/modulesData';
import { MIN_QUESTIONS, exerciseSizes, validateUnits } from './unitsCheck';
import { hasUnits, placeOf, unitDeck, unitOfCard, unitsOf } from './units';
import { pageTargets, parseHash, siteUrl, toHash, defaultSectionOf } from './routing';
import { parseTarget } from './courseTargets';
import { exerciseTarget, questionsAt } from './testOrder';
import { assignRows } from './unitAssign';

/** Człowiek's lessons with one change. */
const changed = (change: (units: CourseUnit[]) => void) => {
  const units = structuredClone(unitsByModule.czlowiek);
  change(units);
  return validateUnits({ czlowiek: units }).errors;
};

describe('the lessons of a module (Spec - Lekcje w tematach §6)', () => {
  it('holds every task and hand-written card once', () => {
    expect(validateUnits().errors).toEqual([]);
  });

  it('only warns about a section that still waits for its basic-level task, until the module is complete', () => {
    const units = { czlowiek: structuredClone(unitsByModule.czlowiek) };
    const target = units.czlowiek[0].sections.writing[0];
    units.czlowiek[0].sections.writing = [];
    expect(validateUnits(units, []).warnings).toContain('czl-l1/writing: no basic-level task');
    expect(validateUnits(units, []).errors).toEqual([`czlowiek: ${target} is in no lesson`]);
    expect(validateUnits(units, ['czlowiek']).errors).toContain('czl-l1/writing: no basic-level task');
  });

  it('finds a missing task, question of the test and card', () => {
    expect(changed((u) => u[1].sections.reading.pop())).toEqual(['czlowiek: czlowiek/slownictwo/czl-txt-3 is in no lesson']);
    expect(changed((u) => u[0].sections['use-of-english'].pop())).toEqual(['czlowiek: czlowiek/gramatyka/test/czl-r14 is in no lesson']);
    expect(changed((u) => u[2].cards.pop())).toEqual(['czlowiek: card czl-23 is in no lesson']);
  });

  it('finds a task or a card that stands twice', () => {
    expect(changed((u) => u[1].sections.listening.push('czlowiek/sluchanie/czl-sl-1'))).toEqual(['czl-l2/listening: czlowiek/sluchanie/czl-sl-1 already stands in czl-l1/listening']);
    expect(changed((u) => u[2].cards.push('czl-6'))).toEqual(['czl-l3: czl-6 already stands in czl-l1']);
  });

  it('finds an unknown task or card, a task in the wrong section, a wrong number of lessons', () => {
    expect(changed((u) => u[0].sections.reading.push('czlowiek/czytanie/nie-ma'))).toEqual(['czl-l1/reading: no task czlowiek/czytanie/nie-ma']);
    expect(changed((u) => u[0].cards.push('czl-99'))).toContain('czl-l1: no card czl-99');
    expect(changed((u) => u[0].sections.writing.push(u[0].sections.listening.pop()!))).toContain('czl-l1/writing: czlowiek/sluchanie/czl-sl-1 belongs to another section');
    expect(changed((u) => u.pop())).toContain('czlowiek: 2 lessons instead of 3');
  });

  it('keeps a question of the test beside the rule it checks', () => {
    expect(changed((u) => u[0].sections['use-of-english'].push(u[0].sections.grammar.pop()!))).toEqual(['czl-l1/use-of-english: czl-adj-9 checks gram-3 and belongs to grammar']);
    expect(changed((u) => u[0].sections.grammar.push(u[0].sections['use-of-english'].pop()!))).toEqual(['czl-l1/grammar: czl-r14 checks no rule of the lesson']);
  });

  it('wants questions after each part of a tense and a picture beside every example (§5.9)', () => {
    const modules = structuredClone(allModules);
    const czlowiek = modules.find((m) => m.id === 'czlowiek')!;
    for (const q of czlowiek.testQuestions) if (q.grammarRef?.part === 'use') q.grammarRef.part = 'form';
    const { errors } = validateUnits(undefined, undefined, modules);
    expect(errors).toEqual(['czlowiek/gram-1: no questions on "use"']);
    delete czlowiek.testQuestions.find((x) => x.id === 'czl-pc-1')!.grammarRef!.part;
    expect(validateUnits(undefined, undefined, modules).errors).toContain('czlowiek/gram-1: czl-pc-1 stands after no part of the page');
    const only = { czlowiek: unitsByModule.czlowiek };
    expect(validateUnits(only, undefined, undefined, () => false, false).warnings).toHaveLength(10);
    expect(validateUnits(only, undefined, undefined, () => false, true).errors).toHaveLength(10);
  });

  it('has nothing missing in Miejsce zamieszkania but the pictures, before it is marked as complete', () => {
    const only = { 'miejsce-zamieszkania': unitsByModule['miejsce-zamieszkania'] };
    expect(validateUnits(only, ['miejsce-zamieszkania'])).toEqual({ errors: [], warnings: [] });
    const module = allModules.find((m) => m.id === 'miejsce-zamieszkania')!;
    expect(unitsOf('miejsce-zamieszkania').map((u) => unitDeck('miejsce-zamieszkania', u, module.flashcards).length)).toEqual([30, 31, 30]);
  });

  it('has nothing missing in Edukacja but the pictures and recordings, before it is marked as complete', () => {
    const only = { edukacja: unitsByModule.edukacja };
    expect(validateUnits(only, ['edukacja'])).toEqual({ errors: [], warnings: [] });
    const module = allModules.find((m) => m.id === 'edukacja')!;
    expect(unitsOf('edukacja').map((u) => unitDeck('edukacja', u, module.flashcards).length)).toEqual([30, 30, 30]);
  });

  it('wants at least five questions in every exercise, as an error only for a complete module', () => {
    const modules = structuredClone(allModules);
    const czlowiek = modules.find((m) => m.id === 'czlowiek')!;
    expect(exerciseSizes(czlowiek).filter(([, n]) => n < MIN_QUESTIONS)).toEqual([]);
    czlowiek.testQuestions.find((x) => x.id === 'czl-r14')!.level = 'P';
    const short = 'czlowiek/gramatyka/test/cw-czl-l1-r-wpis: 4 questions instead of 5';
    expect(validateUnits(undefined, undefined, modules).errors).toEqual([short]);
    expect(validateUnits(undefined, [], modules)).toMatchObject({ errors: [], warnings: [short] });
  });

  it('opens the lessons to learners only in a complete module, to the teacher in every one', () => {
    expect(parseHash('#czlowiek').section).toBe('lekcja');
    for (const id of Object.keys(unitsByModule).filter((m) => !unitsComplete.includes(m))) {
      expect(parseHash(`#${id}`).section).toBe('opis-foto');
      expect(parseHash(`#${id}`, true).section).toBe('lekcja');
    }
  });

  it('offers a lesson as homework line by line, each task once (§5.6)', () => {
    const module = allModules.find((m) => m.id === 'czlowiek')!;
    for (const unit of unitsOf('czlowiek')) {
      const rows = assignRows(module, unit);
      const targets = rows.map((r) => r.target);
      // The questions on a rule come with the rule, the others as whole exercises.
      const covered = targets.flatMap((x) => { const t = parseTarget(x); return t?.task ? questionsAt(module, t.task).map((q) => exerciseTarget(module.id, q)) : [x]; });
      const expected = Object.entries(unit.sections).flatMap(([s, list]) => (s === 'grammar' ? list.filter((x) => !x.includes('/test/')) : list));
      expect(covered.filter((x) => !x.includes('/fiszki/')).sort()).toEqual(expected.sort());
      expect(targets.every((x) => parseTarget(x))).toBe(true);
      expect(rows.filter((r) => !r.title && !r.nameKey)).toEqual([]);
    }
    const rows = assignRows(module, unitsOf('czlowiek')[1]);
    expect(rows.slice(0, 5).map((r) => [r.section, r.level, r.title])).toEqual([
      ['speaking', 'oral', 'wspólne gotowanie i relacje domowe'],
      ['grammar', 'P', module.grammarRules.find((r) => r.id === 'gram-2')!.title],
      ['vocabulary', 'words', undefined],
      ['use-of-english', 'P', expect.any(String)],
      ['use-of-english', 'P', expect.any(String)],
    ]);
  });

  it('gives every built-in card of the module to one lesson', () => {
    const deck = allModules.find((m) => m.id === 'czlowiek')!.flashcards;
    const byUnit = unitsOf('czlowiek').map((u) => unitDeck('czlowiek', u, deck).map((c) => c.id));
    expect(byUnit.flat().sort()).toEqual(deck.map((c) => c.id).sort());
    expect(byUnit[1]).toHaveLength(26);
    expect(unitOfCard('czlowiek', 'czl-txt-1-g3')?.id).toBe('czl-l1');
    expect(unitOfCard('czlowiek', 'u-czlowiek-1')).toBeUndefined();
  });
});

describe('addresses of the lessons', () => {
  const at = (hash: string) => {
    const place = placeOf(parseHash(hash, true));
    return place && [place.unit.id, place.section, place.focus?.target];
  };

  it('parses and writes the lessons tab, a lesson and its sections', () => {
    for (const hash of ['czlowiek/lekcja', 'czlowiek/lekcja/czl-l1', 'czlowiek/lekcja/czl-l2/srodki', 'czlowiek/fiszki/lekcja-1']) expect(toHash(parseHash(`#${hash}`, true))).toBe(hash);
    expect(toHash(parseHash('#czlowiek/lekcja/nie-ma/srodki', true))).toBe('czlowiek/lekcja');
    expect(toHash(parseHash('#czlowiek/fiszki/lekcja-4', true))).toBe('czlowiek/fiszki');
    expect(at('#czlowiek/lekcja/czl-l2/srodki')).toEqual(['czl-l2', 'use-of-english', undefined]);
    expect(at('#czlowiek/lekcja')).toBeUndefined();
  });

  it('opens a module with lessons on them, other modules as before', () => {
    expect(parseHash('#czlowiek', true).section).toBe('lekcja');
    expect(parseHash('#praca', true).section).toBe('opis-foto');
    expect(parseHash('#praca/lekcja', true).section).toBe('opis-foto');
    expect(defaultSectionOf('praca', true)).toBe('opis-foto');
    expect(hasUnits('praca')).toBe(false);
  });

  it('hides the lessons where they are off: their addresses open the old tabs', () => {
    expect(parseHash('#czlowiek', false).section).toBe('opis-foto');
    expect(parseHash('#czlowiek/lekcja', false)).toEqual({ moduleId: 'czlowiek', section: 'opis-foto' });
    expect(parseHash('#czlowiek/lekcja/czl-l1/gramatyka', false)).toEqual({ moduleId: 'czlowiek', section: 'gramatyka' });
    expect(parseHash('#czlowiek/fiszki/lekcja-1', false).item).toBeUndefined();
  });

  it('opens the address of every task on its lesson', () => {
    for (const unit of unitsOf('czlowiek'))
      for (const [section, targets] of Object.entries(unit.sections)) for (const target of targets) expect(at(`#${target}`)).toEqual([unit.id, section, target]);
    expect(placeOf(parseHash('#czlowiek/opis-foto/pytanie-2', true))).toMatchObject({ unit: { id: 'czl-l2' }, section: 'speaking', focus: { question: 'pytanie-2' } });
    const card = allModules.find((m) => m.id === 'czlowiek')!.flashcards.find((c) => c.id.startsWith('czl-txt-2-g'))!.id;
    expect(placeOf(parseHash(`#czlowiek/fiszki/${card}`, true))).toMatchObject({ unit: { id: 'czl-l3' }, section: 'vocabulary', focus: { cardId: card } });
  });

  it('keeps the old pages for whole sections, the whole test and decks', () => {
    for (const hash of ['czlowiek/gramatyka', 'czlowiek/gramatyka/test', 'czlowiek/pisanie', 'czlowiek/fiszki', 'czlowiek/fiszki/od-nauczyciela', 'fiszki/czlowiek', 'praca/opis-foto']) expect(at(`#${hash}`)).toBeUndefined();
  });

  it('has no homework address and no page on the site of its own', () => {
    expect(parseTarget('czlowiek/lekcja')).toBeUndefined();
    expect(siteUrl(parseHash('#czlowiek/lekcja/czl-l1/czytanie', true))).toBe('/tematy/czlowiek');
    expect(pageTargets(parseHash('#czlowiek/lekcja/czl-l1/sluchanie', true))).toEqual(['czlowiek/sluchanie/czl-sl-1']);
  });
});
