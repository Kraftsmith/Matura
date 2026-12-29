import React, { useState } from 'react';
import { allModules } from '../../data/modulesData';
import { readGuestProgress } from '../../guest/guestStorage';
import { countGuestWork, hasGuestWork } from '../../guest/guestWork';
import { useWorkCount } from '../../guest/useWorkCount';
import { useSettings } from '../../useSettings';
import { Callout } from '../ui';

/** Before signing up: what of the work in this browser goes to the account, and what the account is for. */
export const WhatIsSaved: React.FC = () => {
  const { t } = useSettings();
  const countOf = useWorkCount();
  const [guest] = useState(readGuestProgress);
  const work = hasGuestWork(guest) ? countOf(countGuestWork(guest, allModules)) : undefined;
  return (
    <Callout title={work === undefined ? undefined : work ? t('move.willSave', { work }) : t('move.willSaveDrafts')}>
      <p>{t('account.everyDevice')}</p>
      <p>{t('account.teacherSees')}</p>
    </Callout>
  );
};
