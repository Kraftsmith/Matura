import React, { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { ApiError } from '../../accountApi';
import { fetchKey } from '../../exam/api';
import { LETTERS, PARTS, WRITING_WORDS, answerText } from '../../exam/facts';
import type { ExamItem, ExamKeyView, ExamTask } from '../../exam/types';
import { usePaywallHit } from '../../paywallHit';
import { useSettings } from '../../useSettings';
import { useUser } from '../../useUser';
import { Button, buttonClass } from '../ui';
import { Explanation, Fold, Transcript } from './ExamAnswers';
import { ExamHeader } from './ExamShell';
import { Marked, OptionList, TextBlock, WordBox } from './ExamTasks';

const Item: React.FC<{ view: ExamKeyView; task: ExamTask; item: ExamItem }> = ({ view, task, item }) => {
  const key = view.keys[item.id];
  const answers = Array.isArray(key.answer) ? key.answer : [key.answer];
  return (
    <li className="grid gap-x-8 gap-y-2 py-4 text-base leading-6 md:grid-cols-2">
      <div className="flex gap-4">
        <b className="w-9 shrink-0 font-semibold tabular-nums">{item.id}</b>
        <div lang="en" className="grid min-w-0 gap-2 whitespace-pre-line">
          {item.source && (
            <p>
              {item.source} <b className="ml-1 font-semibold">{item.keyword}</b>
            </p>
          )}
          {item.prompt && (
            <p>
              <Marked text={item.prompt} />
            </p>
          )}
          {item.options && (
            <ul className="grid gap-1">
              {item.options.map((o, i) => {
                const right = answers.includes(LETTERS[i]);
                return (
                  <li key={i} className={`flex gap-3 ${right ? 'font-semibold text-primary' : ''}`}>
                    <span className="w-3.5 shrink-0">{LETTERS[i]}</span>
                    {o}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
      <div className="flex gap-3 max-md:pl-13">
        <Check aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
        <div className="grid min-w-0 gap-1">
          <p lang="en" className="font-semibold whitespace-pre-wrap text-primary">
            {answers.map((a) => answerText(task, item, a)).join(' / ')}
          </p>
          <Explanation item={key} />
        </div>
      </div>
    </li>
  );
};

const View: React.FC<{ view: ExamKeyView }> = ({ view }) => {
  const { t } = useSettings();
  const { paper, transcripts, models } = view;
  const { writing } = paper;
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8">
      <ExamHeader title={t('exam.paper', { n: paper.number })} note={`${t(`exam.written.${paper.level}`)} · ${t('exam.answersNote')}`} />
      {PARTS.filter((p) => p !== 'writing').map((part) => (
        <section key={part} className="grid gap-3">
          <h2 className="heading-tight text-2xl leading-8 font-semibold">{t(`exam.part.${part}`)}</h2>
          {paper.tasks
            .filter((x) => x.part === part)
            .map((task) => {
              const recording = transcripts.find((x) => x.task === task.n);
              return (
                <article key={task.n} className="card px-5 pt-5 sm:px-8">
                  <h3 className="text-xl leading-7 font-semibold">
                    {t('exam.task', { n: task.n })} <span lang={task.part === 'language' ? 'pl' : 'en'}>{task.title}</span>
                  </h3>
                  <p lang="pl" className="mt-1 mb-2 text-base leading-6 text-ink-2">
                    {task.instructionPl}
                  </p>
                  {recording && (
                    <Fold title={t('exam.transcript')}>
                      <Transcript texts={recording.texts} />
                    </Fold>
                  )}
                  {!!task.texts?.length && (
                    <Fold title={t('exam.taskText')}>
                      {task.texts.map((text, i) => (
                        <TextBlock key={i} text={text} />
                      ))}
                    </Fold>
                  )}
                  {task.options && (
                    <Fold title={t('exam.taskOptions')}>
                      <OptionList options={task.options} />
                    </Fold>
                  )}
                  {task.box && <WordBox words={task.box} />}
                  <ul className="divide-y divide-line-soft border-t border-line-soft">
                    {task.items.map((item) => (
                      <Item key={item.id} view={view} task={task} item={item} />
                    ))}
                  </ul>
                </article>
              );
            })}
        </section>
      ))}
      <section className="grid gap-3">
        <h2 className="heading-tight text-2xl leading-8 font-semibold">{t('exam.part.writing')}</h2>
        <div className="card grid gap-4 p-5 text-base leading-6 sm:p-8">
          <div lang="pl" className="grid max-w-[80ch] gap-2">
            <p>{writing.promptPl}</p>
            {writing.level === 'P' && (
              <ul className="grid list-disc gap-1 pl-5">
                {writing.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
            <p className="text-ink-2">{t('exam.words', { range: WRITING_WORDS[paper.level] })}</p>
          </div>
          {models.map((model, i) => (
            <div key={i} className="grid gap-2 border-t border-line-soft pt-4">
              {writing.level === 'R' && (
                <h3 lang="pl" className="font-semibold">
                  {writing.topics[i]?.title}
                </h3>
              )}
              <h4 className="text-ink-2">{t('exam.model')}</h4>
              <p lang="en" className="max-w-[80ch] whitespace-pre-line">
                {model}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const ClosedKeyLink: React.FC<{ paperId: string }> = ({ paperId }) => {
  const { t } = useSettings();
  usePaywallHit(paperId);
  return (
    <a href="/cennik" className={buttonClass('secondary')}>
      {t('closed.pricing')}
    </a>
  );
};

/** #egzamin/odpowiedzi/p1: the teacher reads a paper with its answers, without sitting it. */
const ExamKeyPage: React.FC<{ paperId: string }> = ({ paperId }) => {
  const { t } = useSettings();
  const { markSignedOut } = useUser();
  const [state, setState] = useState<ExamKeyView | 'closed' | 'missing' | 'failed' | null>(null);
  const load = useCallback(() => {
    setState(null);
    fetchKey(paperId).then(setState, (e: unknown) => {
      const status = e instanceof ApiError ? e.status : 0;
      if (status === 401) markSignedOut();
      else setState(status === 403 ? 'closed' : status === 404 ? 'missing' : 'failed');
    });
  }, [paperId, markSignedOut]);
  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect
    load();
  }, [load]);

  if (state && typeof state === 'object') return <View view={state} />;
  return (
    <div className="grid gap-6">
      <ExamHeader title={t('exam.paper', { n: paperId.slice(1) })} />
      {state && (
        <div role="alert" className="card grid justify-items-start gap-4 p-6 text-base leading-6">
          <p>{t(state === 'closed' ? 'exam.keyClosed' : state === 'missing' ? 'exam.keyMissing' : 'exam.loadFailed')}</p>
          {state === 'closed' ? (
            <ClosedKeyLink paperId={paperId} />
          ) : state === 'missing' ? (
            <a href="#egzamin" className="font-semibold text-primary hover:underline">
              {t('exam.toExams')}
            </a>
          ) : (
            <Button onClick={load}>{t('auth.retry')}</Button>
          )}
        </div>
      )}
    </div>
  );
};

export default ExamKeyPage;
