import { useSyncExternalStore } from 'react';

const subscribe = (tell: () => void) => {
  window.addEventListener('hashchange', tell);
  return () => window.removeEventListener('hashchange', tell);
};

export const useHash = (): string => useSyncExternalStore(subscribe, () => window.location.hash, () => '');
