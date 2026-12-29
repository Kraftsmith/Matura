import React from 'react';
import { CheckCircle2, Circle, Lock, LockKeyhole } from 'lucide-react';
import { Chip, type ChipTone } from '../ui';
import type { ItemStatus } from '../../homework';
import type { HomeworkItem, LessonStatus } from '../../schedule';
import { useSettings } from '../../useSettings';
import { statusKey, useEvidenceText, useItemLabel } from './scheduleFormat';

const statusTone: Record<LessonStatus, ChipTone> = { planned: 'neutral', held: 'success', cancelled: 'neutral', moved: 'neutral' };

export const StatusChip: React.FC<{ status: LessonStatus; size?: 'sm' | 'md' }> = ({ status, size = 'sm' }) => {
  const { t } = useSettings();
  return (
    <Chip tone={statusTone[status]} size={size} className={status === 'cancelled' || status === 'moved' ? 'line-through' : ''}>
      {t(statusKey[status])}
    </Chip>
  );
};

interface ItemLineProps {
  /** In a module that does not open for this learner: a lock and the reason. */
  closed?: boolean;
  item: HomeworkItem;
  status: ItemStatus;
  /** Link items open their page. */
  href?: string;
  /** Buttons at the end of the line. */
  action?: React.ReactNode;
  /** Last words of the state line: when it was done, or that it was started (the teacher's view). */
  note?: string;
  /** The learner's work, folded under the line (the teacher's view). */
  details?: React.ReactNode;
}

/** One homework item with its state: the same line for the learner and for the teacher. */
export const ItemLine: React.FC<ItemLineProps> = ({ item, status, href, action, note, details, closed }) => {
  const { t } = useSettings();
  const label = useItemLabel();
  const evidence = useEvidenceText();
  const text = label(item);
  const comment = item.kind === 'link' && item.text ? item.text : undefined;
  const bits = [...evidence(status), ...(note ? [note] : []), ...(closed ? [t('closed.homework')] : [])];
  const icon =
    status.state === 'done' ? (
      status.tick?.by === 'teacher' ? <Lock className="h-5 w-5 shrink-0 text-success" aria-label={t('hw.teacherTick')} /> : <CheckCircle2 className="h-5 w-5 shrink-0 text-success" aria-label={t('hw.done')} />
    ) : closed ? (
      <LockKeyhole aria-hidden className="h-5 w-5 shrink-0 text-ink-2" />
    ) : (
      <Circle className="h-5 w-5 shrink-0 text-ink-3" aria-label={t('hw.todo')} />
    );
  return (
    <li className="flex flex-wrap items-start gap-x-3 gap-y-1 py-2">
      <span className="mt-0.5">{icon}</span>
      <span className="min-w-0 flex-1">
        {href ? (
          <a href={href} className="text-base leading-6 font-semibold text-ink hover:text-primary hover:underline">
            {text}
          </a>
        ) : (
          <span className="text-base leading-6 text-ink">{text}</span>
        )}
        {comment && <span className="block text-sm leading-5 text-ink-2">{comment}</span>}
        {bits.length > 0 && <span className={`block text-sm leading-5 ${status.evidence.warn ? 'text-warning' : 'text-ink-2'}`}>{bits.join(' · ')}</span>}
        {details && (
          <details className="mt-1">
            <summary className="cursor-pointer text-sm leading-5 font-semibold text-primary hover:underline">{t('hw.showWork')}</summary>
            <div className="mt-1 mb-2 rounded-lg bg-hero px-3 py-2">{details}</div>
          </details>
        )}
      </span>
      {action && <span className="flex shrink-0 items-center gap-2">{action}</span>}
    </li>
  );
};
