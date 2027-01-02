import React, { useId } from 'react';
import { useCanOpen } from '../access';
import { nextStep } from '../nextStep';
import type { ProgressState } from '../progress-context';
import { stepLabel } from '../stepLabel';
import { useProgress } from '../useProgress';
import { useSettings } from '../useSettings';
import type { ExamLevel } from '../users';
import { buttonClass } from './ui';

/** "Co dalej": one press back to the task the learner stopped at, or on to the next one (spec Dashboard, DB-5.0, DB-15.0). */
export const NextStepBlock: React.FC<{ state: ProgressState | undefined; level: ExamLevel | undefined }> = ({ state, level }) => {
  const { t } = useSettings();
  const { loaded } = useProgress();
  const canOpen = useCanOpen();
  const id = useId();
  const step = nextStep(state, level, canOpen);
  const label = step && stepLabel(t, step);
  // Until the account's work has come, an empty progress does not mean a new learner.
  if (!step || !label || (step.isNew && !loaded)) return null;
  return (
    <section className="grid gap-3" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="text-2xl leading-8 font-semibold text-ink">
        {t('dash.next')}
      </h2>
      <div className="flex items-center justify-between gap-3 card px-4 py-3.5 sm:px-6">
        <p id={`${id}-task`} className="min-w-0 text-base leading-6 break-words text-ink">
          <span className="block text-sm leading-5 text-ink-2">{label.place}</span>
          {label.name}
        </p>
        <a href={`#${step.target}`} aria-describedby={`${id}-task`} className={`${buttonClass()} shrink-0 !px-4 !py-[9px]`}>
          {t(step.isNew ? 'dash.start' : 'dash.continue')}
        </a>
      </div>
    </section>
  );
};
