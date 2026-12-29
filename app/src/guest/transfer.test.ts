import { describe, expect, it } from 'vitest';
import { emptyModuleProgress, emptyProgressState, type ProgressState } from '../progress-context';
import { goesOnSignOut } from './browserAccount';
import { GUEST_KEY } from './guestStorage';
import { CLAIM_KEY, DECLINED_KEY, claimedBy, confirmModule, decline, dropClaim, finishTransfer, pendingKey, planTransfer, readPending, sendAndConfirm, startTransfer, withPending, writeClaim } from './transfer';

const at = '2026-12-01T10:00:00.000Z';
const result = { best: 50, last: 50, attempts: 2, lastAt: at };
const work = (ids = ['czlowiek']): ProgressState => ({
  ...emptyProgressState(),
  updatedAt: at,
  modules: Object.fromEntries(ids.map((id) => [id, { ...emptyModuleProgress(), mastered: ['c1'], exercises: { e1: result } }])),
});
const count = { exercises: 1, cards: 1 };
const ania = { id: 'u1', email: 'Ania@Example.test ' };
const ola = { id: 'u2', email: 'ola@example.test' };

/** A browser with room for `room` writes; after that it refuses, as a full one does. */
const browser = (guest?: ProgressState, room = Infinity) => {
  const map = new Map<string, string>(guest ? [[GUEST_KEY, JSON.stringify(guest)]] : []);
  return {
    map,
    getItem: (k: string) => map.get(k) ?? null,
    removeItem: (k: string) => void map.delete(k),
    setItem: (k: string, v: string) => {
      if (room-- <= 0) throw new Error('QuotaExceededError');
      map.set(k, v);
    },
  };
};

describe('whose work it is', () => {
  it('moves without a question for whoever registered here, asks everybody else', () => {
    const store = browser(work());
    writeClaim(store, { email: 'ania@example.test', returnTo: 'czlowiek/srodki' });
    expect(planTransfer(store, ania, work())).toBe('move');
    expect(claimedBy(store, ania.email)?.returnTo).toBe('czlowiek/srodki');
    expect(planTransfer(store, ola, work())).toBe('ask');
  });

  it('has nothing to ask about without work', () => {
    expect(planTransfer(browser(), ola, undefined)).toBe('none');
    expect(planTransfer(browser(), ola, emptyProgressState())).toBe('none');
  });

  it('"not mine" leaves the work in the browser and asks again only about new work, and only that person', () => {
    const store = browser(work());
    decline(store, ola.id, work());
    expect(store.map.has(GUEST_KEY)).toBe(true);
    expect(planTransfer(store, ola, work())).toBe('none');
    expect(planTransfer(store, ola, { ...work(['czlowiek', 'praca']), updatedAt: '2026-12-02T10:00:00.000Z' })).toBe('ask');
    expect(planTransfer(store, ania, work())).toBe('ask');
  });

  it('a claim is spent when the account opens: the next guest is not taken for the same person', () => {
    const store = browser();
    writeClaim(store, { email: ania.email });
    dropClaim(store, ola.email);
    expect(claimedBy(store, ania.email)).toBeDefined();
    dropClaim(store, ania.email);
    expect(planTransfer(store, ania, work())).toBe('ask');
  });
});

describe('the transfer', () => {
  it('keeps every module the server has not confirmed, over a closed page and a sign-out', () => {
    const store = browser(work(['czlowiek', 'praca']));
    startTransfer(store, ania.id, work(['czlowiek', 'praca']), count, 't1');
    expect(store.map.has(GUEST_KEY)).toBe(false);
    confirmModule(store, ania.id, 'czlowiek');
    // The connection broke here. Signing out takes the account's copy, not this one.
    expect(goesOnSignOut(pendingKey(ania.id))).toBe(false);
    const pending = readPending(store, ania.id)!;
    expect(Object.keys(pending.state.modules)).toEqual(['praca']);
    expect(pending.count).toEqual(count);
    expect(readPending(store, ola.id)).toBeUndefined();
    finishTransfer(store, ania.id);
    expect(readPending(store, ania.id)).toBeUndefined();
  });

  it('a refusal in the middle keeps the rest, and the next try finishes', async () => {
    const store = browser(work(['czlowiek', 'praca']));
    startTransfer(store, ania.id, work(['czlowiek', 'praca']), count, 't1');
    const sent: string[] = [];
    const put = (fails: string) => (id: string) => (id === fails ? Promise.reject(new Error('down')) : Promise.resolve());
    await expect(sendAndConfirm(['czlowiek', 'praca'], put('praca'), (id) => sent.push(id), { store, userId: ania.id })).rejects.toThrow('down');
    expect(sent).toEqual(['czlowiek']);
    expect(Object.keys(readPending(store, ania.id)!.state.modules)).toEqual(['praca']);
    await sendAndConfirm(['praca'], put(''), (id) => sent.push(id), { store, userId: ania.id });
    expect(readPending(store, ania.id)).toBeUndefined();
  });

  it('nothing goes when the first request fails', async () => {
    const store = browser(work());
    startTransfer(store, ania.id, work(), count, 't1');
    await expect(sendAndConfirm(['czlowiek'], () => Promise.reject(new Error('down')), () => {}, { store, userId: ania.id })).rejects.toThrow();
    expect(readPending(store, ania.id)!.state).toEqual(work());
  });

  it('a browser that cannot note a confirmation down does not make the save fail', async () => {
    const store = browser(work());
    startTransfer(store, ania.id, work(), count, 't1');
    const refuses = () => {
      throw new Error('storage');
    };
    await expect(sendAndConfirm(['czlowiek'], () => Promise.resolve(), () => {}, { store: { ...store, getItem: refuses, setItem: refuses, removeItem: refuses }, userId: ania.id })).resolves.toBeUndefined();
  });

  it('merges once: a repeated transfer does not double the attempts', () => {
    const pending = startTransfer(browser(), ania.id, work(), count, 't1');
    const account = work();
    const once = withPending(account, pending, undefined);
    expect(once.modules.czlowiek.exercises?.e1.attempts).toBe(4);
    expect(withPending(once, pending, 't1')).toBe(once);
  });

  it('a browser without room for the second copy keeps the first', () => {
    const store = browser(work(), 0);
    expect(() => startTransfer(store, ania.id, work(), count, 't1')).toThrow();
    expect(store.map.has(GUEST_KEY)).toBe(true);
  });

  it('survives broken values in the storage', () => {
    const store = browser(work());
    for (const key of [CLAIM_KEY, DECLINED_KEY, pendingKey(ania.id)]) store.map.set(key, '{oops');
    expect(planTransfer(store, ania, work())).toBe('ask');
    expect(readPending(store, ania.id)).toBeUndefined();
  });
});
