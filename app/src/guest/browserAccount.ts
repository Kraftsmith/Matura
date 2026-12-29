/**
 * Whether this browser belongs to somebody with an account. If it does and the session is over, the app asks them to sign
 * in instead of opening as a guest: otherwise the learner's work would quietly go past their account.
 */
export const ACCOUNT_KEY = 'matura.account';
/** Every signed-in browser has this copy; it tells who had an account before ACCOUNT_KEY existed. */
const CACHE_PREFIX = 'matura.progress.cache.';

export type BrowserMode = 'account' | 'guest';

export const browserMode = (storage: Pick<Storage, 'getItem' | 'key' | 'length'>): BrowserMode => {
  const mode = storage.getItem(ACCOUNT_KEY);
  if (mode === 'account' || mode === 'guest') return mode;
  for (let i = 0; i < storage.length; i++) if (storage.key(i)?.startsWith(CACHE_PREFIX)) return 'account';
  return 'guest';
};

export const readBrowserMode = (): BrowserMode => {
  try {
    return browserMode(window.localStorage);
  } catch {
    return 'guest';
  }
};

export const writeBrowserMode = (mode: BrowserMode): void => {
  try {
    window.localStorage.setItem(ACCOUNT_KEY, mode);
  } catch {
    /* storage unavailable: nothing is remembered here, the browser opens as a guest's */
  }
};

/**
 * What to show when the server did not say who this is. Without an account in this browser there is nothing to wait
 * for, with or without a connection; a lost connection must not look like being signed out.
 */
export const statusWithoutUser = (mode: BrowserMode, unauthorized: boolean): 'guest' | 'anon' | 'offline' =>
  mode === 'guest' ? 'guest' : unauthorized ? 'anon' : 'offline';

/** Stay on the device after signing out: this browser's preferences, and an old copy that may belong to someone else. */
const KEPT_KEYS = ['matura.translationLang', 'matura.uiLang', 'matura.progress.v3'];
/** So does what was done without an account: it was never the signed-out user's. */
const GUEST_PREFIX = 'matura.guest.';

export const goesOnSignOut = (key: string): boolean => key.startsWith('matura.') && !KEPT_KEYS.includes(key) && !key.startsWith(GUEST_PREFIX);
