import React, { useEffect } from 'react';
import { Button, Dialog, Toast } from '../components/ui';
import { useSettings } from '../useSettings';
import type { WorkCount } from './guestWork';
import { useWorkCount } from './useWorkCount';

const NOTICE_MS = 8000;

export type TransferNotice = { kind: 'saved' | 'failed'; count: WorkCount };

interface GuestTransferProps {
  /** Work found in this browser that may be somebody else's. */
  ask: WorkCount | undefined;
  name: string;
  onAnswer: (mine: boolean) => void;
  /** Closed without an answer: asked again the next time the app opens. */
  onDismiss: () => void;
  notice: TransferNotice | undefined;
  onNoticeEnd: () => void;
}

/** The question before the transfer, and the word that it is done. */
export const GuestTransfer: React.FC<GuestTransferProps> = ({ ask, name, onAnswer, onDismiss, notice, onNoticeEnd }) => {
  const { t } = useSettings();
  const countOf = useWorkCount();

  useEffect(() => {
    if (!notice) return;
    const id = window.setTimeout(onNoticeEnd, NOTICE_MS);
    return () => window.clearTimeout(id);
  }, [notice, onNoticeEnd]);

  const found = ask && countOf(ask);
  const saved = notice && countOf(notice.count);
  return (
    <>
      {ask && (
        <Dialog
          title={t('move.askTitle')}
          onClose={onDismiss}
          footer={
            <>
              <Button onClick={() => onAnswer(true)}>{t('move.mine')}</Button>
              <Button variant="secondary" onClick={() => onAnswer(false)}>
                {t('move.notMine')}
              </Button>
            </>
          }
        >
          <p className="text-base leading-6 text-ink">{found ? t('move.askFound', { work: found }) : t('move.askDrafts')}</p>
          <p className="text-base leading-6 text-ink-2">{t('move.askWhy', { name })}</p>
        </Dialog>
      )}
      {notice && <Toast>{notice.kind === 'failed' ? t('move.failed') : saved ? t('move.saved', { work: saved }) : t('move.savedDrafts')}</Toast>}
    </>
  );
};
