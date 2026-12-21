import { useSyncExternalStore } from 'react';

/**
 * „Pokaż transkrypcję od razu” (Spec - Egzamin i luki §9.3): for learners with hearing loss the transcript is open
 * before checking. Kept on this device, like the choice of a voice, not in the account.
 */
const KEY = 'matura.listening.transcriptEarly';
const listeners = new Set<() => void>();

const read = (): boolean => {
  try {
    return window.localStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
};

export const setTranscriptEarly = (on: boolean) => {
  try {
    if (on) window.localStorage.setItem(KEY, '1');
    else window.localStorage.removeItem(KEY);
  } catch {
    // Private mode without storage: the choice lasts until the page is closed.
  }
  listeners.forEach((l) => l());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useTranscriptEarly = (): boolean => useSyncExternalStore(subscribe, read, () => false);
