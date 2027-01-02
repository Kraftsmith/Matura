import { afterEach, describe, expect, it, vi } from 'vitest';
import { readGuestUser, writeGuestLevel } from './guestUser';

afterEach(() => vi.unstubAllGlobals());

describe("the guest's level", () => {
  it('is kept in the browser', () => {
    const kept = new Map<string, string>();
    vi.stubGlobal('window', { localStorage: { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => kept.set(k, v), removeItem: (k: string) => kept.delete(k) } });
    expect(writeGuestLevel('rozszerzona')).toBe(true);
    expect(readGuestUser().level).toBe('rozszerzona');
  });

  it('says so when the browser refuses to keep it', () => {
    vi.stubGlobal('window', { localStorage: { getItem: () => null, setItem: () => { throw new Error('QuotaExceededError'); } } });
    expect(writeGuestLevel('rozszerzona')).toBe(false);
  });
});
