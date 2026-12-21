import { useState } from 'react';
import { defaultLevelFilter, type LevelFilterValue } from './levelFilter';
import { useUser } from './useUser';

/**
 * The level switch starts from the profile and lasts until the page is left; it never changes the profile. Only the
 * learner's own choice is kept: until they make one, the switch follows the profile, so a level the teacher sets
 * shows at the next load of the data (Spec - Egzamin i luki §17, point 4).
 */
export const useLevelFilter = (): [LevelFilterValue, (v: LevelFilterValue) => void] => {
  const { user } = useUser();
  const [choice, setChoice] = useState<LevelFilterValue | null>(null);
  return [choice ?? defaultLevelFilter(user.role, user.level), setChoice];
};
