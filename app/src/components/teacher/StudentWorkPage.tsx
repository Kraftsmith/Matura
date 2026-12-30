import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { assignedAtOf, homeworkItemStatus, homeworkProgress, workForItem } from '../../homework';
import type { BoardWork } from '../../homeworkBoard';
import type { ProgressState } from '../../progress-context';
import type { HomeworkItem } from '../../schedule';
import { checkHomework, uncheckHomework } from '../../scheduleApi';
import { dayOf, formatDate, formatMoment } from '../../time';
import { useSettings } from '../../useSettings';
import type { ClassStudent } from '../../users';
import { WorkAnswers } from '../CompletedTasks';
import { useItemParts, useItemResult, useLocale } from '../schedule/scheduleFormat';
import { Button, Card, Chip, TextArea } from '../ui';
import { StudentTextChecks } from '../writing/TextCheckCard';
import { HomeworkDialog } from './HomeworkDialog';
import { PageHero } from './PageHero';

const MAX_COMMENT = 1000;

/** One item with what the learner did for it, open at once. */
const ItemCard: React.FC<{ work: BoardWork; item: HomeworkItem; number: number; state: ProgressState | undefined }> = ({ work, item, number, state }) => {
  const { t } = useSettings();
  const locale = useLocale();
  const parts = useItemParts();
  const result = useItemResult();
  const { homework: hw, studentId } = work;
  const status = homeworkItemStatus(item, state, assignedAtOf(hw, item, studentId), hw.ticks[item.id]?.[studentId]);
  const done = workForItem(item, state);
  const { section, title } = parts(item);
  const chip = result(item, status, done, true);
  return (
    <Card as="article" className="grid gap-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm leading-5 text-ink-2">{section}</p>
          <h2 className="text-xl leading-7 font-semibold">
            {number}. {title}
          </h2>
          {item.kind === 'link' && item.text && <p className="text-sm leading-5 text-ink-2">{item.text}</p>}
          {status.earlier && status.evidence.at && <p className="text-sm leading-5 text-ink-2">{t('hw.earlier', { date: formatDate(dayOf(status.evidence.at), locale) })}</p>}
        </div>
        <Chip tone={chip.tone}>{chip.text}</Chip>
      </div>
      {status.evidence.href && (
        <a href={status.evidence.href} className="justify-self-start text-base leading-6 font-semibold text-primary hover:underline">
          {t('exam.seeResult')}
        </a>
      )}
      {done?.answers && <WorkAnswers answers={done.answers} />}
      {done?.text && <p lang="en" className="max-w-[72ch] text-base leading-6 whitespace-pre-wrap text-ink">{done.text}</p>}
      {done?.prompt?.level === 'P' && <StudentTextChecks task={done.prompt.id} student={studentId} bullets={done.prompt.bulletPoints} />}
    </Card>
  );
};

/** The comment and "Oznacz jako sprawdzone", or the mark with "Cofnij". */
const CheckPanel: React.FC<{ work: BoardWork; doneItems: string[]; onChanged: () => Promise<void> }> = ({ work, doneItems, onChanged }) => {
  const { t } = useSettings();
  const { homework: hw, studentId } = work;
  const saved = hw.students.find((s) => s.id === studentId)?.comment ?? '';
  const [comment, setComment] = useState(saved);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  const run = async (action: () => Promise<unknown>) => {
    setBusy(true);
    setFailed(false);
    try {
      await action();
      await onChanged();
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };
  const error = failed && <p className="text-sm leading-5 text-error">{t('hw.saveFailed')}</p>;

  if (work.group === 'checked') {
    return (
      <Card className="grid gap-3">
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-base leading-6 font-semibold">
            <Check aria-hidden className="h-5 w-5 text-success" />
            {t('hw.checked')}
          </p>
          <Button size="sm" variant="ghost" disabled={busy} onClick={() => void run(() => uncheckHomework(hw.id, studentId))}>
            {t('hwp.undo')}
          </Button>
        </div>
        {saved && (
          <div className="border-t border-line-soft pt-3">
            <p className="text-sm leading-5 text-ink-2">{t('hw.commentLabel')}</p>
            <p className="text-base leading-6 whitespace-pre-wrap">{saved}</p>
          </div>
        )}
        {error}
      </Card>
    );
  }
  return (
    <Card className="grid gap-3">
      <TextArea label={t('hw.commentLabel')} rows={5} maxLength={MAX_COMMENT} value={comment} onChange={(e) => setComment(e.target.value)} />
      <Button full disabled={busy} onClick={() => void run(() => checkHomework(hw.id, studentId, { comment: comment.trim(), items: doneItems }))}>
        {t('hwp.check')}
      </Button>
      {error}
    </Card>
  );
};

interface Props {
  work: BoardWork;
  student: ClassStudent;
  state: ProgressState | undefined;
  onChanged: () => Promise<void>;
}

/** One learner's work on one homework: every item with the answers, and the teacher's check beside them. */
export const StudentWorkPage: React.FC<Props> = ({ work, student, state, onChanged }) => {
  const { t } = useSettings();
  const locale = useLocale();
  const [editing, setEditing] = useState(false);
  const hw = work.homework;
  const given = hw.students.find((s) => s.id === student.id)?.assignedAt ?? hw.createdAt;
  const { doneItems } = homeworkProgress(hw, student.id, state);

  return (
    <div className="grid gap-6">
      <PageHero
        title={
          <>
            <a href="#zadania" className="font-normal text-ink-2 hover:text-primary hover:underline">
              {t('hw.titlePlural')}
            </a>
            <span aria-hidden className="font-normal text-ink-2">
              {' › '}
            </span>
            {student.name}
          </>
        }
        note={[t('hwp.givenShort', { date: formatDate(dayOf(given), locale) }), t('hw.due', { date: formatMoment(hw.dueAt, locale) }), t('hwp.doneOf', { done: work.done, total: work.total })].join(' · ')}
      >
        <Button variant="secondary" className="max-sm:flex-none!" onClick={() => setEditing(true)}>
          {t('hw.edit')}
        </Button>
      </PageHero>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="grid gap-4">
          {hw.items.map((item, i) => (
            <ItemCard key={item.id} work={work} item={item} number={i + 1} state={state} />
          ))}
        </div>
        <div className="lg:sticky lg:top-24">
          <CheckPanel work={work} doneItems={doneItems} onChanged={onChanged} />
        </div>
      </div>

      {editing && (
        <HomeworkDialog
          homework={hw}
          onClose={() => setEditing(false)}
          onSaved={(ids) => {
            setEditing(false);
            // Deleted, or no longer this learner's: there is nothing here to show.
            if (!ids.includes(student.id)) window.location.hash = 'zadania';
            void onChanged();
          }}
        />
      )}
    </div>
  );
};
