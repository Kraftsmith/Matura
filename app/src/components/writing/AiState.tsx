import React from 'react';
import { LoaderCircle } from 'lucide-react';
import { useSettings } from '../../useSettings';
import { Button } from '../ui';

/** While the AI reads the text. */
export const AiWorking: React.FC = () => {
  const { t } = useSettings();
  return (
    <p role="status" className="flex items-start gap-3 text-base leading-6">
      <LoaderCircle aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-primary motion-safe:animate-spin" />
      {t('ai.working')}
    </p>
  );
};

/** It did not work out: once more, or the learner's own marks below. */
export const AiFailed: React.FC<{ onAgain?: () => void; tooMany?: boolean }> = ({ onAgain, tooMany }) => {
  const { t } = useSettings();
  return (
    <div role="alert" className="tile grid justify-items-start gap-3 px-4 py-3 text-base leading-6">
      <p>
        {t(tooMany ? 'ai.tooMany' : 'ai.failed')} {t('ai.failedOwn')}
      </p>
      {onAgain && !tooMany && (
        <Button variant="secondary" onClick={onAgain}>
          {t('ai.again')}
        </Button>
      )}
    </div>
  );
};
