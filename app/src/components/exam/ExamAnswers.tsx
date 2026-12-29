import React from 'react';
import { Check, ChevronDown, X } from 'lucide-react';
import type { ExamItem, ExamKey, ExamKeyView, ExamReview, ExamTask, ItemVerdict } from '../../exam/types';
import type { I18nKey } from '../../i18n';
import { useSettings } from '../../useSettings';
import { Button } from '../ui';
import { answerText, itemAnchor } from '../../exam/facts';
import { Marked, OptionList, TextBlock, WordBox } from './ExamTasks';

const WHY: Partial<Record<ItemVerdict, I18nKey>> = { tooLong: 'exam.tooLong', wrongLanguage: 'exam.wrongLanguage' };

interface AnswersProps {
  review: ExamReview;
  /** Counts an answer the key does not have, or takes that back. */
  onCredit: (item: string, on: boolean) => void;
  busy: boolean;
  /** The answer whose point was not saved just now. */
  failed?: string | null;
}

/** Why the answer is right, with the place in the text it comes from. */
export const Explanation: React.FC<{ item: ExamKey }> = ({ item }) => (
  <p lang="pl" className="text-ink-2">
    {item.explanationPl}
    {item.evidence && (
      <>
        {' '}
        <q lang="en" className="[quotes:'„'_'”']">
          {item.evidence}
        </q>
      </>
    )}
  </p>
);

/** Who counted the open answer, or the question whether to count it; with a button for whoever has the last word. */
const Credit: React.FC<AnswersProps & { id: string }> = ({ review, onCredit, busy, id }) => {
  const { t } = useSettings();
  const { result, teacherCredits, learner } = review;
  const credited = result.credited.includes(id);
  if (!credited && !result.creditable.includes(id)) return null;
  const ruled = teacherCredits[id];
  const text: I18nKey = credited
    ? ruled
      ? learner
        ? 'exam.creditedByYou'
        : 'exam.creditedByTeacher'
      : learner
        ? 'exam.creditedByLearner'
        : 'exam.creditedByYou'
    : learner
      ? 'exam.alsoGood'
      : ruled === false
        ? 'exam.notCredited'
        : 'exam.sameMeaning';
  return (
    <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-2">
      {t(text)}
      {/* What the teacher has decided the learner does not change. */}
      {(learner || ruled === undefined) && (
        <Button variant="secondary" size="sm" className="min-h-11 !text-base" disabled={busy} onClick={() => onCredit(id, !credited)}>
          {t(credited ? 'exam.takeBack' : 'exam.credit')}
        </Button>
      )}
    </p>
  );
};

const Item: React.FC<AnswersProps & { task: ExamTask; item: ExamItem }> = ({ task, item, ...props }) => {
  const { t } = useSettings();
  const { review, failed } = props;
  const { keys, answers, result } = review;
  const key = keys[item.id];
  const verdict = result.verdicts[item.id];
  const credited = result.credited.includes(item.id);
  const good = verdict === 'right' || credited;
  const right = Array.isArray(key.answer) ? key.answer[0] : key.answer;
  const why = WHY[verdict];
  return (
    <li id={itemAnchor(item.id)} className="grid scroll-mt-24 gap-x-8 gap-y-2 py-4 text-base leading-6 md:grid-cols-2">
      <div className="flex gap-4">
        <b className="w-9 shrink-0 font-semibold tabular-nums">{item.id}</b>
        <div lang="en" className="min-w-0 whitespace-pre-line">
          {item.source && (
            <p>
              {item.source} <b className="ml-1 font-semibold">{item.keyword}</b>
            </p>
          )}
          {item.prompt && <Marked text={item.prompt} />}
        </div>
      </div>
      <div className="flex gap-3 max-md:pl-13">
        {good ? <Check aria-label={t('exam.right')} className="mt-0.5 h-5 w-5 shrink-0 text-primary" /> : <X aria-label={t('exam.wrong')} className="mt-0.5 h-5 w-5 shrink-0 text-warning" />}
        <div className="grid min-w-0 gap-1">
          <p lang={answers[item.id] ? 'en' : undefined} className={`font-semibold whitespace-pre-wrap [overflow-wrap:anywhere] ${good ? 'text-primary' : 'text-warning'}`}>
            {answers[item.id]?.trim() ? answerText(task, item, answers[item.id].trim()) : t('exam.noAnswer')}
          </p>
          {verdict !== 'right' && (
            <p>
              {t('exam.correct')}{' '}
              <b lang="en" className="font-semibold whitespace-pre-wrap">
                {answerText(task, item, right)}
              </b>
            </p>
          )}
          {why && !credited && <p>{t(why, { n: item.open?.maxWords ?? 0 })}</p>}
          <Explanation item={key} />
          <Credit {...props} id={item.id} />
          {failed === item.id && (
            <p role="alert" className="text-warning">
              {t('exam.markFailed')}
            </p>
          )}
        </div>
      </div>
    </li>
  );
};

const summary = 'flex cursor-pointer list-none items-center gap-3 rounded py-4 text-base leading-6 focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden';

/** A fold inside a task: the text of the reading or the words of the recording. */
export const Fold: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <details className="group/fold border-t border-line-soft">
    <summary className={`${summary} font-semibold text-primary hover:underline`}>
      {title}
      <ChevronDown aria-hidden className="h-5 w-5 transition-transform group-open/fold:rotate-180" />
    </summary>
    <div lang="en" className="grid max-w-[80ch] gap-5 pb-5 text-base leading-6">
      {children}
    </div>
  </details>
);

/** The words of a recording. */
export const Transcript: React.FC<{ texts: ExamKeyView['transcripts'][number]['texts'] }> = ({ texts }) =>
  texts.map((text, i) => (
    <div key={i} className="grid gap-2">
      {text.label && (
        <h4 lang="pl" className="font-semibold">
          {text.label}
        </h4>
      )}
      {text.lines.map((line, j) => (
        <p key={j}>
          {line.speaker && <b className="font-semibold">{line.speaker}: </b>}
          {line.text}
        </p>
      ))}
    </div>
  ));

/** One task of the paper, answer by answer. Opens by itself where at least half is lost or an answer can still be counted. */
export const TaskAnswers: React.FC<AnswersProps & { task: ExamTask }> = ({ task, ...props }) => {
  const { t } = useSettings();
  const { result, transcripts } = props.review;
  const got = task.items.filter((i) => result.verdicts[i.id] === 'right' || result.credited.includes(i.id)).length;
  const [open] = React.useState(() => got * 2 <= task.items.length || task.items.some((i) => result.creditable.includes(i.id)));
  const recording = transcripts.find((x) => x.task === task.n);
  return (
    <details open={open} className="group border-t border-line-soft first:border-t-0">
      <summary className={summary}>
        <span className="min-w-0 flex-1">
          <b className="mr-2 font-semibold">{t('exam.task', { n: task.n })}</b>
          <span lang={task.part === 'language' ? 'pl' : 'en'}>{task.title}</span>
        </span>
        <span className="tabular-nums">{t('exam.xOfY', { x: got, y: task.items.length })}</span>
        <ChevronDown aria-hidden className="h-5 w-5 text-ink-2 transition-transform group-open:rotate-180" />
      </summary>
      {task.box && <WordBox words={task.box} />}
      <ul className="divide-y divide-line-soft border-t border-line-soft">
        {task.items.map((item) => (
          <Item key={item.id} task={task} item={item} {...props} />
        ))}
      </ul>
      {task.options && (
        <Fold title={t('exam.taskOptions')}>
          <OptionList options={task.options} />
        </Fold>
      )}
      {recording && (
        <Fold title={t('exam.transcript')}>
          <Transcript texts={recording.texts} />
        </Fold>
      )}
      {!!task.texts?.length && (
        <Fold title={t('exam.taskText')}>
          {task.texts.map((text, i) => (
            <TextBlock key={i} text={text} title={text.title} />
          ))}
        </Fold>
      )}
    </details>
  );
};
