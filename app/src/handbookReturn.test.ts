import { afterEach, describe, expect, it, vi } from 'vitest';
import { markExercises, takeExercisesMark } from './handbookReturn';

afterEach(() => vi.unstubAllGlobals());

describe('the way back to the exercises of a rule', () => {
  it('is used once and keeps what else the history entry holds', () => {
    const history = { state: { other: 1 } as unknown, replaceState: (state: unknown) => void (history.state = state) };
    vi.stubGlobal('window', { history });
    expect(takeExercisesMark()).toBe(false);
    markExercises();
    expect(takeExercisesMark()).toBe(true);
    expect(history.state).toEqual({ other: 1 });
    expect(takeExercisesMark()).toBe(false);
  });

  it('works on an entry without a state', () => {
    const history = { state: null as unknown, replaceState: (state: unknown) => void (history.state = state) };
    vi.stubGlobal('window', { history });
    markExercises();
    expect(takeExercisesMark()).toBe(true);
  });
});
