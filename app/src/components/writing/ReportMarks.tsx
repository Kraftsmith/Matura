import React, { useState } from 'react';
import { ApiError } from '../../accountApi';
import { reportAi } from '../../exam/api';
import { useSettings } from '../../useSettings';
import { useUser } from '../../useUser';
import { Button } from '../ui';

/** "Zgłoś ocenę": the learner does not agree with the AI, and we look at the work. */
export const ReportMarks: React.FC<{ id: string; reported?: boolean }> = ({ id, reported }) => {
  const { t } = useSettings();
  const { markSignedOut } = useUser();
  const [state, setState] = useState<'idle' | 'busy' | 'sent' | 'failed'>(reported ? 'sent' : 'idle');
  const send = async () => {
    setState('busy');
    try {
      await reportAi(id);
      setState('sent');
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) markSignedOut();
      setState('failed');
    }
  };
  return (
    <div className="grid justify-items-start gap-2 border-t border-line-soft pt-4 text-base leading-6">
      {state === 'sent' ? null : (
        <>
          <p className="text-ink-2">{t('ai.reportWhy')}</p>
          <Button variant="ghost" disabled={state === 'busy'} onClick={() => void send()}>
            {t('ai.report')}
          </Button>
        </>
      )}
      <p role="status" className="empty:hidden">
        {state === 'sent' ? t('ai.reported') : state === 'failed' ? t('ai.reportFailed') : ''}
      </p>
    </div>
  );
};
