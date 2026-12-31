import { describe, expect, it, vi } from 'vitest';
import { hitTeller } from './paywallHit';

describe('telling the server about a closed page', () => {
  it('sends one request for a person, however many locks they meet', async () => {
    const send = vi.fn(async () => ({ ok: true }));
    const tell = hitTeller(send);
    await Promise.all([tell('ola'), tell('ola')]);
    await tell('ola');
    expect(send).toHaveBeenCalledTimes(1);
    await tell('jan');
    expect(send).toHaveBeenCalledTimes(2);
  });
  it('tries again at the next lock after a refusal or without a connection', async () => {
    const send = vi.fn<() => Promise<{ ok: boolean }>>().mockRejectedValueOnce(new TypeError('offline')).mockResolvedValueOnce({ ok: false }).mockResolvedValue({ ok: true });
    const tell = hitTeller(send);
    for (let i = 0; i < 5; i++) await tell('ola');
    expect(send).toHaveBeenCalledTimes(3);
  });
});
