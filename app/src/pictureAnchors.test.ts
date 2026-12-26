import { describe, expect, it } from 'vitest';
import { describeTarget, homeworkHref, parseTarget, targetString } from './courseTargets';
import { allModules } from './data/modulesData';
import { workForItem } from './homework';
import { pictureNoteKey, pictureOf, pictureTarget, pictureWorkKey } from './pictureAnchors';
import { emptyModuleProgress, emptyProgressState } from './progress-context';
import { summarizeModule } from './progressSummary';

const module = allModules.find((m) => m.id === 'czlowiek')!;
const second = module.pictureDescriptions[1];

describe('several pictures of one module', () => {
  it('keeps the keys and the address of the first one', () => {
    const first = module.pictureDescriptions[0];
    expect([pictureWorkKey(first), pictureNoteKey(first, 2), pictureTarget('czlowiek', first)]).toEqual(['opis', '2', 'czlowiek/opis-foto']);
    expect([pictureWorkKey(second), pictureNoteKey(second, 2), pictureTarget('czlowiek', second)]).toEqual(['opis/czl-foto-2', 'czl-foto-2/2', 'czlowiek/opis-foto/czl-foto-2']);
    expect(pictureOf(module, 'pytanie-2')).toBe(first);
    expect(pictureOf(module, 'czl-foto-2')).toBe(second);
  });

  it('has an address of its own, which other modules do not', () => {
    const t = parseTarget('czlowiek/opis-foto/czl-foto-2')!;
    expect(targetString(t)).toBe('czlowiek/opis-foto/czl-foto-2');
    expect(describeTarget(t)?.item?.text).toBe(second.title);
    expect(homeworkHref('czlowiek/opis-foto/czl-foto-2')).toBe('#czlowiek/opis-foto/czl-foto-2');
    expect(parseTarget('praca/opis-foto/czl-foto-2')).toBeUndefined();
  });

  it('shows the work on each picture apart', () => {
    const work = { ...emptyModuleProgress(), pictureNotes: { '1': 'About the kitchen.', 'czl-foto-2/1': 'About the station.' } };
    expect(summarizeModule(module, work, module.flashcards).work.notes).toEqual([
      { question: module.pictureDescriptions[0].examQuestions[0].questionText, text: 'About the kitchen.' },
      { question: second.examQuestions[0].questionText, text: 'About the station.' },
    ]);
    const state = emptyProgressState();
    state.modules.czlowiek = work;
    const item = { id: 'i', kind: 'link' as const, target: 'czlowiek/opis-foto/czl-foto-2', text: '', position: 0, createdAt: '2026-12-01T00:00:00Z' };
    expect(JSON.stringify(workForItem(item, state))).toContain('About the station.');
    expect(JSON.stringify(workForItem(item, state))).not.toContain('About the kitchen.');
  });
});
