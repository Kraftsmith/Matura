import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ApiError } from '../accountApi';
import { fetchLastTrial, openTrial } from './api';
import { changeAttempt, readAttempt, startAttempt } from './attempt';
import { loadLast } from './last';

vi.mock('./api', () => ({ fetchLastTrial: vi.fn(), openTrial: vi.fn() }));
const data = new Map<string, string>();
const localStorage = { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v), removeItem: (k: string) => void data.delete(k) };
const handIn = () => {
  const { secret } = startAttempt();
  changeAttempt(secret, () => ({ stage: 'handedIn' }));
  return secret;
};

beforeEach(() => {
  data.clear();
  vi.stubGlobal('window', { localStorage });
  vi.resetAllMocks();
});

describe('the latest trial for the card', () => {
  it('of an account is only its own, whatever this browser remembers', async () => {
    const secret = handIn();
    vi.mocked(fetchLastTrial).mockResolvedValue(null);
    expect(await loadLast(false)).toBeNull();
    expect(openTrial).not.toHaveBeenCalled();
    // The guest's way back to the result stays.
    expect(readAttempt()?.secret).toBe(secret);
  });
  it('without an account is the one this browser has handed in, with its date', async () => {
    const secret = handIn();
    vi.mocked(openTrial).mockResolvedValue({ at: '2026-12-01T10:00:00.000Z', email: 'a@x.pl', mail: 'sent', exam: null, result: { points: 9, max: 15, parts: [] } as never });
    expect(await loadLast(true)).toMatchObject({ points: 9, at: '2026-12-01T10:00:00.000Z' });
    expect(openTrial).toHaveBeenCalledWith({ secret });
    expect(fetchLastTrial).not.toHaveBeenCalled();
  });
  it('is none before handing in', async () => {
    startAttempt();
    expect(await loadLast(true)).toBeNull();
    expect(openTrial).not.toHaveBeenCalled();
  });
  it('that is gone from the server gives way to a new start', async () => {
    handIn();
    vi.mocked(openTrial).mockRejectedValue(new ApiError(404));
    expect(await loadLast(true)).toBeNull();
    expect(readAttempt()).toBeUndefined();
  });
  it('that could not be read now is not lost', async () => {
    const secret = handIn();
    vi.mocked(openTrial).mockRejectedValue(new ApiError(500));
    await expect(loadLast(true)).rejects.toThrow();
    expect(readAttempt()?.secret).toBe(secret);
  });
});
