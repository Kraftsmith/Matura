import type { ProgressState } from '../progress-context';
import { isProgressState, mergeGuestProgress } from '../progressOps';
import { GUEST_KEY } from './guestStorage';
import { PROMPT_KEY } from './savePrompt';
import { hasGuestWork, type WorkCount } from './guestWork';

/**
 * Moving a guest's work to an account (Spec "Работа без аккаунта", "Что происходит при регистрации"). The work goes from
 * the guest's key to a key of the account it moves to, and leaves the browser module by module as the server confirms.
 * Every step can be cut short: what is left is moved the next time the account opens here. All keys start with
 * `matura.guest.`, so signing out does not take them.
 */
export const CLAIM_KEY = 'matura.guest.claim';
export const DECLINED_KEY = 'matura.guest.declined';
export const pendingKey = (userId: string): string => `matura.guest.transfer.${userId}`;

type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

const parse = (raw: string | null): unknown => {
  try {
    return JSON.parse(raw ?? 'null');
  } catch {
    return undefined;
  }
};

/** Whoever registered in this browser has already seen what will be saved: their work moves without a question. */
export interface Claim {
  email: string;
  /** The app address to come back to: the mail opens a new tab. */
  returnTo?: string;
}

const plainEmail = (email: string) => email.trim().toLowerCase();

export const readClaim = (store: Store): Claim | undefined => {
  const claim = parse(store.getItem(CLAIM_KEY)) as Claim | null | undefined;
  return claim && typeof claim.email === 'string' ? { email: claim.email, ...(typeof claim.returnTo === 'string' ? { returnTo: claim.returnTo } : {}) } : undefined;
};

export const writeClaim = (store: Store, claim: Claim): void => store.setItem(CLAIM_KEY, JSON.stringify({ ...claim, email: plainEmail(claim.email) }));

export const claimedBy = (store: Store, email: string): Claim | undefined => {
  const claim = readClaim(store);
  return claim?.email === plainEmail(email) ? claim : undefined;
};

/** The account has opened: the next guest's work in this browser is asked about again. */
export const dropClaim = (store: Store, email: string): void => {
  if (claimedBy(store, email)) store.removeItem(CLAIM_KEY);
};

/** Tells one state of the guest's work from another, to ask again only about something new. */
const printOf = (guest: ProgressState) => `${JSON.stringify(guest).length}:${guest.updatedAt ?? ''}`;

const readDeclined = (store: Store): Record<string, string> => (parse(store.getItem(DECLINED_KEY)) ?? {}) as Record<string, string>;

/** "Nie, zostaw w przeglądarce": the work stays for whoever did it. */
export const decline = (store: Store, userId: string, guest: ProgressState): void =>
  store.setItem(DECLINED_KEY, JSON.stringify({ ...readDeclined(store), [userId]: printOf(guest) }));

/** What to do with the guest's work found when an account opens: 'move' it, 'ask' whose it is, or leave it alone. */
export const planTransfer = (store: Store, user: { id: string; email: string }, guest: ProgressState | undefined): 'move' | 'ask' | 'none' => {
  if (!hasGuestWork(guest)) return 'none';
  if (claimedBy(store, user.email)) return 'move';
  return readDeclined(store)[user.id] === printOf(guest) ? 'none' : 'ask';
};

export interface Pending {
  id: string;
  /** What the server has not confirmed yet. */
  state: ProgressState;
  /** The numbers shown before the transfer; the message after it shows the same ones. */
  count: WorkCount;
}

export const readPending = (store: Store, userId: string): Pending | undefined => {
  const p = parse(store.getItem(pendingKey(userId))) as Partial<Pending> | null | undefined;
  return p && typeof p.id === 'string' && isProgressState(p.state) ? { id: p.id, state: p.state, count: p.count ?? { exercises: 0, cards: 0 } } : undefined;
};

/** The guest's work becomes this account's. Written first and removed after: a crash in between leaves two copies of one id, not none. */
export const startTransfer = (store: Store, userId: string, guest: ProgressState, count: WorkCount, id: string): Pending => {
  const pending = { id, state: guest, count };
  store.setItem(pendingKey(userId), JSON.stringify(pending));
  store.removeItem(GUEST_KEY);
  store.removeItem(PROMPT_KEY);
  store.removeItem(CLAIM_KEY);
  return pending;
};

/** The account's work with the guest's in it. `moved` is the last transfer already in this copy: merging twice would double the attempts. */
export const withPending = (account: ProgressState, pending: Pending, moved: string | undefined): ProgressState => (moved === pending.id ? account : mergeGuestProgress(account, pending.state));

/** The server has this module (undefined: the mock exams and the last places): it need not be moved again. */
export const confirmModule = (store: Store, userId: string, moduleId: string | undefined): void => {
  const pending = readPending(store, userId);
  if (!pending) return;
  const state: ProgressState = { ...pending.state, modules: { ...pending.state.modules }, cards: { ...pending.state.cards } };
  if (moduleId === undefined) delete state.oralMocks;
  else {
    delete state.modules[moduleId];
    delete state.cards![moduleId];
  }
  store.setItem(pendingKey(userId), JSON.stringify({ ...pending, state }));
};

/** The server has the work: a browser that cannot note it down is not a failed save. */
const quietly = (note: () => void) => {
  try {
    note();
  } catch {
    /* storage full or unavailable: what stays is only sent again */
  }
};

/**
 * Sends modules one by one ('' is the mock exams and the last places). With a transfer under way, each leaves the
 * browser's copy only after its own answer, and the copy goes after the last one. Throws at the first refusal.
 */
export const sendAndConfirm = async (ids: string[], put: (id: string) => Promise<unknown>, onSent: (id: string) => void, transfer?: { store: Store; userId: string }): Promise<void> => {
  for (const id of ids) {
    await put(id);
    onSent(id);
    if (transfer) quietly(() => confirmModule(transfer.store, transfer.userId, id || undefined));
  }
  if (transfer) quietly(() => finishTransfer(transfer.store, transfer.userId));
};

/** Everything is on the server: the browser's copy goes. */
export const finishTransfer = (store: Store, userId: string): void => store.removeItem(pendingKey(userId));
