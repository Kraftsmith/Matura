import React, { useState } from 'react';
import { saveOralMark } from '../../exam/api';
import { ORAL_POINTS } from '../../exam/facts';
import { isOralComplete, type OralDraft } from '../../exam/oralDraft';
import { oralSum, type OralMockResult } from '../../speaking';
import { useSettings } from '../../useSettings';
import { useUser } from '../../useUser';
import { Button, Dialog } from '../ui';
import { OralScales } from './OralScales';

/** The teacher gives their own 30 points for a learner's oral exam, by the answers heard live: the recordings stay with the learner. */
export const OralMarkDialog: React.FC<{ learner: { id: string; name: string }; mock: OralMockResult; onClose: () => void }> = ({ learner, mock, onClose }) => {
  const { t } = useSettings();
  const { refreshClass } = useUser();
  const [draft, setDraft] = useState<OralDraft>(mock.teacher ?? mock.points ?? { tasks: mock.tasks.map(() => undefined) });
  const [state, setState] = useState<'idle' | 'saving' | 'missing' | 'failed'>('idle');
  const [changed, setChanged] = useState(false);
  const sum = isOralComplete(draft) ? oralSum(draft) : '…';

  const close = () => {
    // The answer of the server closes the dialog; by then it could be the one of another learner.
    if (state === 'saving') return;
    if (!changed || window.confirm(t('hwp.unsaved'))) onClose();
  };
  const save = async () => {
    if (!isOralComplete(draft)) return setState('missing');
    setState('saving');
    try {
      await saveOralMark(learner.id, mock.at, draft);
      await refreshClass();
      onClose();
    } catch {
      setState('failed');
    }
  };

  return (
    <Dialog
      title={t('oral.markLearner', { name: learner.name })}
      onClose={close}
      footer={
        <>
          <Button disabled={state === 'saving'} onClick={() => void save()}>
            {t('exam.saveMark')}
          </Button>
          <Button variant="secondary" disabled={state === 'saving'} onClick={close}>
            {t('add.cancel')}
          </Button>
          <b className="ml-auto font-semibold tabular-nums">{t('exam.xOfY', { x: sum, y: ORAL_POINTS })}</b>
        </>
      }
    >
      {mock.points && <p className="text-base leading-6">{t('oral.selfMark', { x: oralSum(mock.points), y: ORAL_POINTS })}</p>}
      {/* What is chosen while the points travel would be lost with the closing dialog. */}
      <fieldset disabled={state === 'saving'} className="contents">
        <OralScales
          tasks={mock.tasks.map((x) => x.task)}
          draft={draft}
          onChange={(fn) => {
            setDraft(fn);
            setChanged(true);
            setState('idle');
          }}
        />
      </fieldset>
      <p role="status" className="text-base leading-6 text-warning empty:hidden">
        {state === 'missing' ? t('exam.markMissing') : state === 'failed' ? t('exam.markFailed') : ''}
      </p>
    </Dialog>
  );
};
