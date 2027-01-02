import React, { useId, useState } from 'react';
import { patchMe } from '../accountApi';
import { isGuest, writeGuestLevel } from '../guest/guestUser';
import type { ExamLevel } from '../users';
import { useSettings } from '../useSettings';
import { useUser } from '../useUser';
import { Button } from './ui';

const LEVELS: ExamLevel[] = ['podstawowa', 'rozszerzona'];

/** "Na jakim poziomie zdajesz?" on the dashboard of whoever has no level yet: one tap saves it, a guest's in the browser. The question stays until the level is really saved. */
export const LevelQuestion: React.FC = () => {
  const { t } = useSettings();
  const { user, setAccount } = useUser();
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const id = useId();

  const pick = (level: ExamLevel) => {
    if (isGuest(user)) {
      if (writeGuestLevel(level)) setAccount({ ...user, level });
      else setFailed(true);
      return;
    }
    setSaving(true);
    setFailed(false);
    patchMe({ level }).then(setAccount, () => {
      setFailed(true);
      setSaving(false);
    });
  };

  return (
    <div className="mt-4">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <span id={id} className="text-base leading-6">
          {t('dash.levelQuestion')}
        </span>
        <div role="group" aria-labelledby={id} className="flex flex-wrap gap-2">
          {LEVELS.map((level) => (
            <Button key={level} variant="secondary" disabled={saving} onClick={() => pick(level)}>
              {t(level === 'rozszerzona' ? 'dash.levelExtended' : 'dash.levelBasic')}
            </Button>
          ))}
        </div>
      </div>
      {failed && (
        <p role="alert" className="mt-2 text-sm leading-5 text-error">
          {t(isGuest(user) ? 'save.failedGuest' : 'hw.saveFailed')}
        </p>
      )}
    </div>
  );
};
