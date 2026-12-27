import React from 'react';
import { useSettings } from '../../useSettings';
import { ClassInvite } from './ClassInvite';
import { Dialog } from '../ui';

/** "Zaproś ucznia": the class link and a way to mail it. */
export const InviteDialog: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { t } = useSettings();
  return (
    <Dialog title={t('nav.invite')} onClose={onClose}>
      <ClassInvite />
    </Dialog>
  );
};
