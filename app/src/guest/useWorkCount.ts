import { pluralForm } from '../i18n';
import { useSettings } from '../useSettings';
import type { WorkCount } from './guestWork';

/** "3 ćwiczenia, 12 fiszek"; empty when there are only drafts. */
export const useWorkCount = () => {
  const { t } = useSettings();
  return ({ exercises, cards }: WorkCount): string =>
    [exercises > 0 && `${exercises} ${t(`plural.exercise${pluralForm(exercises)}`)}`, cards > 0 && `${cards} ${t(`plural.card${pluralForm(cards)}`)}`].filter(Boolean).join(', ');
};
