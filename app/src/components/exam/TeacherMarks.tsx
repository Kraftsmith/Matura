import React, { useState } from 'react';
import type { ExamLevel, ExamReview, WritingPoints } from '../../exam/types';
import { ownPoints } from '../../exam/writingDraft';
import type { I18nKey } from '../../i18n';
import { useLeaveGuard } from '../../leaveGuard';
import { useSettings } from '../../useSettings';
import { contentOnlyBelow, maxScore, totalWithCaps } from '../../writing';
import { Button, TextArea } from '../ui';
import { Scale } from './Scale';

const CRITERIA = ['tresc', 'spojnosc', 'zakres', 'poprawnosc'] as const;
type Criterion = (typeof CRITERIA)[number];
const maxOf = (k: Criterion, level: ExamLevel) => (k === 'tresc' ? 5 : k === 'spojnosc' ? 2 : k === 'zakres' ? 3 : maxScore[level] - 10);
const titleOf = (k: Criterion, level: ExamLevel): I18nKey => (k === 'tresc' ? (level === 'P' ? 'write.critTresc' : 'write.zgodnosc') : k === 'spojnosc' ? 'write.critSpojnosc' : k === 'zakres' ? 'write.critZakres' : 'write.critPoprawnosc');

/** The teacher's points for the text and a comment. They count instead of the learner's own. */
export const TeacherMarks: React.FC<{ review: ExamReview; onSave: (points: WritingPoints, comment: string) => Promise<boolean> }> = ({ review, onSave }) => {
  const { t } = useSettings();
  const { level } = review.paper;
  const { words } = review;
  const contentOnly = words < contentOnlyBelow[level];
  const shown = contentOnly ? (['tresc'] as const) : CRITERIA;
  const [draft, setDraft] = useState<Partial<WritingPoints>>(review.teacherPoints ?? {});
  const [comment, setComment] = useState(review.teacherComment);
  const [state, setState] = useState<'clean' | 'changed' | 'saving' | 'saved' | 'failed' | 'missing'>('clean');
  useLeaveGuard(state === 'clean' || state === 'saved' ? undefined : t('hwp.unsaved'));

  const full = shown.every((k) => draft[k] !== undefined);
  const points: WritingPoints = { tresc: draft.tresc ?? 0, spojnosc: draft.spojnosc ?? 0, zakres: draft.zakres ?? 0, poprawnosc: draft.poprawnosc ?? 0 };
  const rest = contentOnly ? [] : [points.spojnosc, points.zakres, points.poprawnosc];
  const total = totalWithCaps(points.tresc, rest, level, words);
  const capped = full && total < points.tresc + rest.reduce((a, b) => a + b, 0);

  const save = async () => {
    if (!full) return setState('missing');
    setState('saving');
    setState((await onSave(points, comment)) ? 'saved' : 'failed');
  };

  return (
    // What is typed while the points travel would look saved.
    <fieldset disabled={state === 'saving'} className="contents">
      <h4 className="text-xl leading-7 font-semibold">{t('exam.mark')}</h4>
      {review.check && <p className="text-base leading-6">{t('oral.selfMark', { x: ownPoints(review.check, words), y: maxScore[level] })}</p>}
      <div className="divide-y divide-line-soft">
        {shown.map((k) => (
          <Scale
            key={k}
            title={t(titleOf(k, level))}
            meanings={Array.from({ length: maxOf(k, level) + 1 }, (_, n) => (k === 'tresc' ? '' : t(`exam.${k}.${level}${n}` as I18nKey)))}
            value={draft[k]}
            onChange={(v) => {
              setDraft((d) => ({ ...d, [k]: v }));
              setState('changed');
            }}
          />
        ))}
      </div>
      {contentOnly && <p className="text-base leading-6">{t(level === 'P' ? 'write.hintContentOnlyP' : 'write.hintContentOnlyR')}</p>}
      {capped && <p className="text-base leading-6">{t(points.tresc === 0 ? 'exam.cap0' : 'exam.cap1')}</p>}
      <TextArea
        label={t('hw.commentLabel')}
        rows={4}
        maxLength={2000}
        value={comment}
        onChange={(e) => {
          setComment(e.target.value);
          setState('changed');
        }}
      />
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-line-soft pt-4">
        <p className="mr-auto text-base leading-6">
          {t('exam.total')} <b className="font-semibold tabular-nums">{t('exam.xOfY', { x: full ? total : '…', y: maxScore[level] })}</b>
        </p>
        <Button onClick={() => void save()}>
          {t('exam.saveMark')}
        </Button>
      </div>
      <p role="status" className={`text-base leading-6 empty:hidden ${state === 'saved' ? 'font-semibold text-primary' : 'text-warning'}`}>
        {state === 'saved' ? t('oral.saved') : state === 'missing' ? t('exam.markMissing') : state === 'failed' ? t('exam.markFailed') : ''}
      </p>
    </fieldset>
  );
};
