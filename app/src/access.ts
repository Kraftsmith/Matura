import { useCallback } from 'react';
import { isFreeAccountModule } from './data/access';
import type { AccountUser } from './users';
import { useUser } from './useUser';

/** The one rule of the paywall: a free module opens for everybody, the others only with a subscription, signed in or not. */
export const canOpenModule = (user: Pick<AccountUser, 'fullAccess'>, moduleId: string): boolean => user.fullAccess === true || isFreeAccountModule(moduleId);

/** `canOpen(moduleId)` for the person at the screen. */
export const useCanOpen = (): ((moduleId: string) => boolean) => {
  const { fullAccess } = useUser().user;
  return useCallback((moduleId: string) => canOpenModule({ fullAccess }, moduleId), [fullAccess]);
};
