import { describe, expect, it } from 'vitest';
import { cardState, levelOrder } from './card';
import type { ExamStanding, PaperCard } from './types';

const paper = (p: Partial<PaperCard> = {}) => ({ id: 'p1', level: 'P', number: 1, free: false, open: false, released: true, ...p }) as PaperCard;
const attempt = (p: Partial<ExamStanding>) => ({ id: 'a', paperId: 'p1', state: 'done', repeat: false, points: 41, ...p }) as ExamStanding;

describe('the card of a paper', () => {
  it('sends a guest to the account for the free paper and to the price for the others', () => {
    expect(cardState(paper({ free: true }), [], true).kind).toBe('register');
    expect(cardState(paper(), [], true).kind).toBe('price');
  });
  it('opens the free paper to an account and the others to a subscription', () => {
    expect(cardState(paper({ free: true, open: true }), [], false).kind).toBe('new');
    expect(cardState(paper(), [], false).kind).toBe('price');
    expect(cardState(paper({ open: true }), [], false).kind).toBe('new');
  });
  it('shows the first result, not the repeat, and a running attempt before both', () => {
    const list = [attempt({ id: 'second', repeat: true }), attempt({ id: 'first' }), attempt({ id: 'other', paperId: 'p2' })];
    expect(cardState(paper({ open: true }), list, false)).toMatchObject({ kind: 'done', attempt: { id: 'first' } });
    expect(cardState(paper({ open: true }), [...list, attempt({ id: 'now', state: 'open' })], false)).toMatchObject({ kind: 'running', attempt: { id: 'now' } });
  });
  it('keeps a result after the subscription has ended', () => {
    expect(cardState(paper(), [attempt({})], false).kind).toBe('done');
  });
  it('puts the level of the profile first', () => {
    expect(levelOrder('rozszerzona')).toEqual(['R', 'P']);
    expect(levelOrder('podstawowa')).toEqual(['P', 'R']);
    expect(levelOrder(undefined)).toEqual(['P', 'R']);
  });
});
