import { useEffect } from 'react';
import { isGuest } from './guest/guestUser';
import { useUser } from './useUser';

/** Sends once for a person: the server keeps only their first hit. After a failure the next lock tries again. */
export const hitTeller = (send: () => Promise<{ ok: boolean }>) => {
  let told: string | undefined;
  return async (userId: string): Promise<void> => {
    if (told === userId) return;
    told = userId;
    const ok = await send().then(
      (res) => res.ok,
      () => false,
    );
    if (!ok && told === userId) told = undefined;
  };
};

// keepalive: the price list is a page of its own, and the learner may leave for it at once.
const tell = hitTeller(() => fetch('/api/me?resource=paywall-hit', { method: 'POST', keepalive: true }));

/** Tells the server that this person met something closed, for the owner's chart. `lock`: what is closed on this page. */
export const usePaywallHit = (lock: string) => {
  const { user } = useUser();
  const id = isGuest(user) || user.fullAccess ? undefined : user.id;
  useEffect(() => {
    if (id) void tell(id);
  }, [id, lock]);
};
