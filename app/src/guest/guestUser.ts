import type { AccountUser, ExamLevel } from '../users';

/** The person without an account: the same screens as a learner's, the work in this browser only. */
export const GUEST_USER_ID = 'guest';

export const GUEST_USER: AccountUser = {
  id: GUEST_USER_ID,
  name: 'Gość',
  initials: 'G',
  role: 'student',
  email: '',
  uiLang: 'pl',
  translationLang: 'pl',
  onboarded: true,
  termsAccepted: true,
  notifyMailMessage: false,
  notifyMailDigest: false,
  notifyMailDone: false,
};

export const isGuest = (user: { id: string }): boolean => user.id === GUEST_USER_ID;

/** The guest's exam level; an account keeps its own on the server. */
export const GUEST_LEVEL_KEY = 'matura.guest.level';

export const readGuestUser = (): AccountUser => {
  try {
    const level = window.localStorage.getItem(GUEST_LEVEL_KEY);
    return level === 'podstawowa' || level === 'rozszerzona' ? { ...GUEST_USER, level } : GUEST_USER;
  } catch {
    return GUEST_USER;
  }
};

/** False when the browser keeps nothing: the choice then lasts until the page is closed. */
export const writeGuestLevel = (level: ExamLevel | undefined): boolean => {
  try {
    if (level) window.localStorage.setItem(GUEST_LEVEL_KEY, level);
    else window.localStorage.removeItem(GUEST_LEVEL_KEY);
    return true;
  } catch {
    return false;
  }
};
