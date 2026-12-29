import React from 'react';
import { useSettings } from '../useSettings';
import { Card, buttonClass } from './ui';

/** A page about an account, opened by a guest: why it needs one. Nothing else in the app closes. */
export const AccountNeeded: React.FC<{ about: 'teacher' | 'account' }> = ({ about }) => {
  const { t } = useSettings();
  return (
    <Card as="section" className="grid max-w-[72ch] gap-3">
      <h1 className="text-2xl leading-8 font-semibold text-ink">{t(about === 'teacher' ? 'account.teacherTitle' : 'account.title')}</h1>
      <p className="text-base leading-6 text-ink-2">{t(about === 'teacher' ? 'account.teacherSees' : 'account.everyDevice')}</p>
      <div className="mt-1 flex flex-wrap gap-3">
        <a href="#register" className={buttonClass()}>
          {t('account.save')}
        </a>
        <a href="#login" className={buttonClass('secondary')}>
          {t('auth.signIn')}
        </a>
      </div>
    </Card>
  );
};
