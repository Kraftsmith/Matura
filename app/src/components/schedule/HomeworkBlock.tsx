import React from 'react';
import { Check, ClipboardList, LockKeyhole } from 'lucide-react';
import { myHomeworkProgress, myItemStatus, selfTickable, workForItem } from '../../homework';
import type { MyHomework } from '../../schedule';
import { byStart } from '../../schedule';
import { dayOf, formatDate, formatMoment } from '../../time';
import { useNow } from '../../useNow';
import { useProgress } from '../../useProgress';
import { useSchedule } from '../../useSchedule';
import { useSettings } from '../../useSettings';
import { useUser } from '../../useUser';
import { useCanOpen } from '../../access';
import { homeworkHref, parseTarget } from '../../courseTargets';
import { Button, Card, Chip } from '../ui';
import { useItemParts, useItemResult, useLocale } from './scheduleFormat';
import { useOpenHomework } from './useOpenHomework';

/** One homework with its items, as the learner works through it. */
export const MyHomeworkCard: React.FC<{ homework: MyHomework; compact?: boolean }> = ({ homework, compact = false }) => {
  const { t } = useSettings();
  const { user } = useUser();
  const locale = useLocale();
  const parts = useItemParts();
  const result = useItemResult();
  const { state } = useProgress();
  const { tickMine } = useSchedule();
  const canOpen = useCanOpen();
  const now = useNow();
  const p = myHomeworkProgress(homework, state, now);

  if (compact && p.complete && !p.checked) {
    return (
      <p className="flex items-center gap-2 text-base leading-6 font-semibold text-success">
        <ClipboardList className="h-5 w-5" />
        {t('hw.allDone')}
      </p>
    );
  }

  return (
    <Card as="article" className="grid gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-lg leading-6 font-semibold">{t('hw.dueTitle', { date: formatMoment(homework.dueAt, locale) })}</h3>
        <Chip tone={p.checked || p.complete ? 'success' : p.overdue ? 'error' : 'neutral'}>
          {p.checked && homework.checkedAt
            ? t('hw.checkedOn', { date: formatDate(dayOf(homework.checkedAt), locale) })
            : p.complete
              ? t('hw.done')
              : `${p.overdue ? `${t('hw.overdue')} · ` : ''}${t('hwp.countOf', { done: p.done, total: p.total })}`}
        </Chip>
      </div>
      {homework.comment && (
        <div className="tile px-4 py-3">
          <p className="text-sm leading-5 text-ink-2">{t('hw.teacherComment')}</p>
          <p className="max-w-[72ch] text-base leading-6 whitespace-pre-wrap">{homework.comment}</p>
        </div>
      )}
      <ul className="divide-y divide-line-soft border-t border-line-soft">
        {homework.items.map((item) => {
          const status = myItemStatus(homework, item, state);
          const href = status.evidence.href ?? (item.kind === 'link' && item.target ? homeworkHref(item.target, user.level) : undefined);
          const done = status.state === 'done';
          const target = item.kind === 'link' && item.target ? parseTarget(item.target) : undefined;
          const closed = !done && !!target && target.section !== 'egzamin' && !canOpen(target.moduleId);
          const { section, title } = parts(item);
          // A page the site cannot count and a task of the teacher's own are ticked by hand; an old tick of the teacher stays.
          const manual = selfTickable(item) && status.tick?.by !== 'teacher';
          return (
            <li key={item.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3">
              <div className="min-w-0 flex-1">
                <p className="text-sm leading-5 text-ink-2">{section}</p>
                {href ? (
                  <a href={href} className="text-base leading-6 text-ink hover:text-primary hover:underline">
                    {title}
                  </a>
                ) : (
                  <p className="text-base leading-6 whitespace-pre-wrap text-ink">{title}</p>
                )}
                {item.kind === 'link' && item.text && <p className="text-sm leading-5 text-ink-2">{item.text}</p>}
                {closed && (
                  <p className="mt-1 flex items-start gap-1.5 text-sm leading-5 text-ink-2">
                    <LockKeyhole aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
                    {t('closed.homework')}
                  </p>
                )}
              </div>
              <span className="flex shrink-0 items-center gap-3">
                {done && (
                  <span className="flex items-center gap-1.5 text-base leading-6 font-semibold text-success">
                    <Check aria-hidden className="h-5 w-5" />
                    {result(item, status, workForItem(item, state), false).text}
                  </span>
                )}
                {!done && href && !closed && (
                  <a href={href} className="text-base leading-6 font-semibold text-primary hover:underline">
                    {t('hw.open')}
                  </a>
                )}
                {manual && !closed && (
                  <Button size="sm" variant={done ? 'ghost' : 'secondary'} onClick={() => void tickMine(item.id, !done)}>
                    {done ? t('hw.untick') : t('hw.done')}
                  </Button>
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
};

/** The first thing on a learner's dashboard when homework is waiting. */
export const HomeworkBlock: React.FC = () => {
  const { t } = useSettings();
  const locale = useLocale();
  const { myLessons } = useSchedule();
  const open = useOpenHomework();
  const now = useNow();
  const next = myLessons.filter((l) => l.status === 'planned' && new Date(l.startsAt).getTime() > now).sort(byStart)[0];
  if (open.length === 0) return null;
  return (
    <section className="grid gap-3">
      {open.map((h) => (
        <MyHomeworkCard key={h.id} homework={h} compact />
      ))}
      {next && <p className="text-sm leading-5 text-ink-2">{t('zaj.next', { when: formatMoment(next.startsAt, locale) })}</p>}
    </section>
  );
};
