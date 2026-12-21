import { useState } from 'react';
import { defaultLevelFilter, type LevelFilterValue } from './levelFilter';
import { useUser } from './useUser';

/** The level switch starts from the profile and lasts until the page is left; it never changes the profile. */
export const useLevelFilter = () => {
  const { user } = useUser();
  return useState<LevelFilterValue>(() => defaultLevelFilter(user.role, user.level));
};
