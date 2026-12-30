import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, Check, ChevronRight, Clock, Volume2, WifiOff } from 'lucide-react';
import { ApiError } from '../../accountApi';
import { fetchRun } from '../../exam/api';
import { PARTS, WRITING_WORDS, clock, itemAnchor } from '../../exam/facts';
import { send } from '../../exam/outbox';
import type { ExamPart, ExamRun } from '../../exam/types';
import { useExamRun } from '../../exam/useExamRun';
import { useSettings } from '../../useSettings';
import { useUser } from '../../useUser';
import { countWords } from '../../writing';
import { setTold } from '../../exam/aiTold';
import { Button, Dialog } from '../ui';
import { fieldClass } from '../ui/TextField';
import { onRadioGroupKeyDown, radioTabIndex } from '../ui/radioGroup';
import { TaskCard } from './ExamTasks';

const TEXT_ID = 'exam-text';
const go = (address: string) => window.location.replace(`#${address}`);

/** A line under the header: calm news on grey, trouble on ochre. */
const Banner: React.FC<{ tone?: 'calm' | 'warning'; icon: React.ReactNode; action?: React.ReactNode; children: React.ReactNode }> = ({ tone = 'calm', icon, action, children }) => (
  <div className={`flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 text-base leading-6 sm:px-8 ${tone === 'warning' ? 'bg-warning-tint' : 'bg-page'}`}>
    <p className="flex min-w-0 items-center gap-3">
      <span aria-hidden className={`shrink-0 [&>svg]:h-5 [&>svg]:w-5 ${tone === 'warning' ? 'text-warning' : 'text-ink'}`}>
        {icon}
      </span>
      <span>{children}</span>
    </p>
    {action}
  </div>
);

const ExamScreen: React.FC<{ run: ExamRun; loadedAt: number; userId: string }> = ({ run, loadedAt, userId }) => {
  const { t } = useSettings();
  const { markSignedOut } = useUser();
  const { paper } = run;
  const id = run.attempt.id;
  const onClosed = useCallback(() => go(`egzamin/wynik/${id}`), [id]);
  const exam = useExamRun(run, loadedAt, userId, onClosed);
  const { answers, text, left } = exam;
  const [dialog, setDialog] = useState<'finish' | 'abort' | null>(null);
  const [abortFailed, setAbortFailed] = useState(false);
  const part = PARTS[exam.place] ?? 'listening';
  const words = countWords(text);
  const told = run.ai && part === 'writing';
  useEffect(() => {
    if (told) setTold(id);
  }, [told, id]);

  const missing = useMemo(
    () => PARTS.filter((p) => p !== 'writing').map((p) => ({ part: p, ids: paper.tasks.filter((x) => x.part === p).flatMap((x) => x.items.map((i) => i.id)).filter((i) => !answers[i]?.trim()) })),
    [paper, answers],
  );
  const total = (p: ExamPart) => paper.tasks.filter((x) => x.part === p).reduce((n, x) => n + x.items.length, 0);
  const missingCount = missing.reduce((n, m) => n + m.ids.length, 0);

  // Where to stand after the part has changed: its top, or the first question without an answer.
  const target = useRef<string | null>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const show = (p: ExamPart, anchor?: string) => {
    target.current = anchor ?? '';
    setDialog(null);
    exam.setPlace(PARTS.indexOf(p));
  };
  useEffect(() => {
    if (target.current === null) return;
    const el = target.current ? document.getElementById(target.current) : null;
    target.current = null;
    if (!el) {
      title.current?.focus({ preventScroll: true });
      // Not returned: in new browsers scrollTo gives a promise, and an effect may not return one.
      window.scrollTo(0, 0);
      return;
    }
    el.scrollIntoView({ block: 'center' });
    (el.matches('textarea') ? el : el.querySelector<HTMLElement>('[tabindex="0"], input'))?.focus({ preventScroll: true });
  });

  const { ending } = exam;
  useEffect(() => {
    if (ending) title.current?.focus();
  }, [ending]);

  if (ending)
    return (
      <main className="mx-auto grid min-h-screen max-w-xl content-center gap-4 p-4">
        <div className="card grid gap-3 p-8">
          <h1 ref={title} tabIndex={-1} className="outline-none heading-tight text-2xl leading-8 font-semibold">{t(ending === 'time' ? 'exam.timeUp' : 'exam.handingIn')}</h1>
          <p role="status" className="text-base leading-6">
            {t(exam.connection === 'offline' ? 'exam.handOffline' : exam.connection === 'server' ? 'exam.handServer' : exam.connection === 'signedOut' ? 'exam.handSignedOut' : 'exam.sending')}
          </p>
          {exam.connection === 'signedOut' && (
            <Button className="justify-self-start" onClick={markSignedOut}>
              {t('exam.signIn')}
            </Button>
          )}
        </div>
      </main>
    );

  const { step } = exam;
  const nextPart = PARTS[PARTS.indexOf(part) + 1];
  const abort = async () => {
    setAbortFailed(false);
    if (await exam.abort()) go('egzamin');
    else setAbortFailed(true);
  };
  const { writing } = paper;

  return (
    <div className="min-h-screen bg-page font-sans text-ink antialiased">
      <header className="sticky top-0 z-30 bg-surface shadow-sm">
        <div className="flex h-16 items-center justify-between gap-3 px-4 sm:gap-6 sm:px-8">
          <p className="min-w-0 text-base leading-6">
            <b className="font-semibold">{t('exam.paper', { n: paper.number })}</b>
            <span className="text-ink-2 max-sm:hidden"> · {t(`exam.level.${paper.level}`)}</span>
          </p>
          <div className="flex items-center gap-3 sm:gap-6">
            <span role="timer" aria-label={t('exam.timeLeft')} className="flex items-center gap-2 text-xl leading-8 font-semibold tabular-nums sm:text-2xl">
              <Clock aria-hidden className="h-5 w-5 text-ink-2" />
              {clock(left)}
            </span>
            <Button variant="secondary" size="sm" className="min-h-11 !px-4 !text-base" onClick={() => setDialog('finish')}>
              <span>
                {t('exam.finish')}
                <span className="max-sm:hidden"> {t('exam.finishWhat')}</span>
              </span>
            </Button>
          </div>
        </div>
        <nav aria-label={t('exam.partsNav')} className="grid grid-cols-2 border-t border-line-soft sm:flex sm:px-4">
          {PARTS.map((p) => {
            const lost = missing.find((m) => m.part === p)?.ids.length ?? 0;
            return (
              <button
                key={p}
                type="button"
                aria-current={p === part ? 'step' : undefined}
                onClick={() => show(p)}
                className={`cursor-pointer border-b-3 px-2 py-2 text-base leading-6 whitespace-nowrap hover:bg-hero focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary sm:px-4 sm:py-3 ${p === part ? 'border-primary font-semibold' : 'border-transparent'}`}
              >
                {t(`exam.part.${p}`)} <span className="font-normal text-ink-2 tabular-nums">{p === 'writing' ? t('exam.wordsShort', { n: words }) : `${total(p) - lost}/${total(p)}`}</span>
              </button>
            );
          })}
        </nav>
        <div aria-live="polite">
        {exam.soundLost ? (
          <Banner tone="warning" icon={<AlertTriangle />} action={<Button variant="secondary" size="sm" className="min-h-11 !text-base" onClick={exam.retrySound}>{t('exam.reload')}</Button>}>
            {exam.stopped && <b className="font-semibold">{t('exam.clockStands')} </b>}
            {t('exam.soundLost')}
          </Banner>
        ) : exam.recording === 'blocked' ? (
          <Banner tone="warning" icon={<Volume2 />} action={<Button variant="secondary" size="sm" className="min-h-11 !text-base" onClick={exam.retrySound}>{t('exam.soundOn')}</Button>}>
            {t('exam.soundBlocked')}
          </Banner>
        ) : null}
        {exam.connection === 'offline' ? (
          <Banner tone="warning" icon={<WifiOff />}>{t('exam.offline')}</Banner>
        ) : exam.connection === 'server' ? (
          <Banner tone="warning" icon={<AlertTriangle />}>{t('exam.server')}</Banner>
        ) : exam.connection === 'signedOut' ? (
          <Banner tone="warning" icon={<AlertTriangle />} action={<Button variant="secondary" size="sm" className="min-h-11 !text-base" onClick={markSignedOut}>{t('exam.signIn')}</Button>}>
            {t('exam.signedOut')}
          </Banner>
        ) : exam.connection === 'back' ? (
          <Banner icon={<Check />}>{t('exam.online')}</Banner>
        ) : exam.tenMinutes ? (
          <Banner icon={<Clock />}>{t(left > 540 ? 'exam.tenMinutes' : 'exam.underTenMinutes')}</Banner>
        ) : null}
        </div>
      </header>

      <main className="mx-auto grid max-w-[1264px] grid-cols-[minmax(0,1fr)] gap-6 p-4 sm:p-8 sm:pb-12">
        <h1 ref={title} tabIndex={-1} className="heading-tight text-3xl outline-none leading-10 font-medium sm:text-4xl sm:leading-12">{t(`exam.partFull.${part}`)}</h1>

        {part === 'listening' && !exam.soundLost && exam.recording !== 'blocked' && (
          <div className="flex items-center gap-4 rounded-lg bg-primary-tint px-4 py-4 sm:px-6">
            <Volume2 aria-hidden className="h-6 w-6 shrink-0 text-primary" />
            <div className="min-w-0 flex-1 text-base leading-6">
              <p role="status">
                {exam.recording === 'done' || !step ? (
                  t('exam.soundOver')
                ) : (
                  <>
                    <b className="font-semibold">{t('exam.nowPlaying', { n: step.task })}</b>
                    {`, ${step.label && exam.recording !== 'reading' ? `${step.label.toLowerCase()}, ` : ''}${t(exam.recording === 'reading' ? 'exam.readingTime' : step.play === 1 ? 'exam.play1' : 'exam.play2')}`}
                  </>
                )}
              </p>
              {exam.recording === 'playing' && step && (
                <span aria-hidden className="mt-2 block h-1.5 overflow-hidden rounded-full bg-surface">
                  <span className="block h-full rounded-full bg-primary transition-[width] duration-1000 ease-linear motion-reduce:transition-none" style={{ width: `${exam.heardPart * 100}%` }} />
                </span>
              )}
            </div>
          </div>
        )}

        {part !== 'writing' ? (
          paper.tasks.filter((x) => x.part === part).map((task) => <TaskCard key={task.n} task={task} answers={answers} onAnswer={exam.setAnswer} />)
        ) : (
          <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <section lang="pl" className="card grid gap-3 p-5 text-base leading-6 sm:p-8">
              <h2 className="heading-tight text-2xl leading-8 font-semibold">{t('exam.task', { n: paper.tasks.length + 1 })}</h2>
              <p>{writing.promptPl}</p>
              {writing.level === 'P' ? (
                <ul className="grid list-disc gap-1.5 pl-5">
                  {writing.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              ) : (
                <div role="radiogroup" aria-label={t('exam.topic')} onKeyDown={onRadioGroupKeyDown} className="grid gap-2">
                  {writing.topics.map((topic, i) => (
                    <button
                      key={topic.title}
                      type="button"
                      role="radio"
                      aria-checked={exam.topicIndex === i}
                      tabIndex={radioTabIndex(exam.topicIndex === i, i, exam.topicIndex !== undefined)}
                      onClick={() => exam.setTopic(i as 0 | 1)}
                      className={`cursor-pointer rounded-lg border px-4 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${exam.topicIndex === i ? 'border-primary bg-primary-tint' : 'border-ink-2 hover:bg-hero'}`}
                    >
                      <b className="font-semibold">{t('exam.topicN', { n: i + 1 })}</b> {topic.title}
                    </button>
                  ))}
                </div>
              )}
              <p className="text-ink-2">{t(`exam.writingNote.${paper.level}`, { range: WRITING_WORDS[paper.level] })}</p>
            </section>
            <section className="card p-5 sm:p-8">
              <label htmlFor={TEXT_ID} className="block text-xl leading-7 font-semibold">
                {writing.level === 'P' ? t('exam.yourText', { type: writing.type.toLowerCase() }) : t('exam.yourWork')}
              </label>
              {writing.level === 'R' && exam.topicIndex === undefined && <p className="mt-2 text-base leading-6">{t('exam.topicFirst')}</p>}
              <textarea
                id={TEXT_ID}
                disabled={writing.level === 'R' && exam.topicIndex === undefined}
                lang="en"
                value={text}
                onChange={(e) => exam.setText(e.target.value)}
                maxLength={10_000}
                spellCheck={false}
                autoComplete="off"
                autoCorrect="off"
                data-gramm="false"
                className={`${fieldClass} mt-3 min-h-[460px] resize-y !leading-7`}
              />
              <p className="mt-2 text-base leading-6 text-ink-2">
                <b className="font-semibold text-ink tabular-nums">{words}</b> {t('exam.wordsOf', { range: WRITING_WORDS[paper.level] })}
              </p>
              {run.ai && <p className="mt-2 text-base leading-6 text-ink-2">{t('ai.notice')}</p>}
            </section>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button variant="ghost" className="!px-0 hover:!bg-transparent hover:underline" onClick={() => setDialog('abort')}>
            {t('exam.abort')}
          </Button>
          {nextPart ? (
            <Button onClick={() => show(nextPart)}>{t('exam.next', { part: t(`exam.part.${nextPart}`) })}</Button>
          ) : (
            <Button onClick={() => setDialog('finish')}>{`${t('exam.finish')} ${t('exam.finishWhat')}`}</Button>
          )}
        </div>
      </main>

      {dialog === 'finish' && (
        <Dialog
          title={t('exam.finishAsk')}
          onClose={() => setDialog(null)}
          footer={
            <>
              <Button onClick={exam.finish}>{t('exam.handIn')}</Button>
              <Button variant="ghost" onClick={() => setDialog(null)}>
                {t('exam.backToTasks')}
              </Button>
            </>
          }
        >
          <p className="text-base leading-6">
            {t('exam.left')} <b className="font-semibold tabular-nums">{clock(left)}</b>. {t('exam.finishNote')}
          </p>
          {missingCount > 0 || words === 0 ? (
            <div className="rounded-lg bg-warning-tint px-4 py-3 text-base leading-6">
              <p className="flex items-center gap-2 font-semibold text-warning">
                <AlertTriangle aria-hidden className="h-5 w-5" />
                {missingCount > 0 ? t('exam.unanswered', { n: missingCount }) : t('exam.noText')}
              </p>
              <ul>
                {missing
                  .filter((m) => m.ids.length)
                  .map((m) => (
                    <li key={m.part}>
                      <button type="button" onClick={() => show(m.part, itemAnchor(m.ids[0]))} className="flex w-full cursor-pointer items-center justify-between gap-3 rounded py-2.5 text-left hover:underline focus-visible:outline-2 focus-visible:outline-primary">
                        <span>
                          <b className="font-semibold">{t(`exam.part.${m.part}`)}</b> <span className="tabular-nums">{m.ids.join(', ')}</span>
                        </span>
                        <ChevronRight aria-hidden className="h-5 w-5 shrink-0" />
                      </button>
                    </li>
                  ))}
                {words === 0 && (
                  <li>
                    <button type="button" onClick={() => show('writing', TEXT_ID)} className="flex w-full cursor-pointer items-center justify-between gap-3 rounded py-2.5 text-left hover:underline focus-visible:outline-2 focus-visible:outline-primary">
                      <span>
                        <b className="font-semibold">{t('exam.part.writing')}</b> {t('exam.wordsShort', { n: 0 })}
                      </span>
                      <ChevronRight aria-hidden className="h-5 w-5 shrink-0" />
                    </button>
                  </li>
                )}
              </ul>
            </div>
          ) : (
            <p className="text-base leading-6">{t('exam.allAnswered')}</p>
          )}
        </Dialog>
      )}
      {dialog === 'abort' && (
        <Dialog
          title={t('exam.abortAsk')}
          onClose={() => setDialog(null)}
          footer={
            <>
              <Button onClick={abort}>{t('exam.abort')}</Button>
              <Button variant="ghost" onClick={() => setDialog(null)}>
                {t('exam.backToTasks')}
              </Button>
            </>
          }
        >
          <p className="text-base leading-6">{t('exam.abortNote')}</p>
          {abortFailed && (
            <p role="alert" className="text-base leading-6 text-warning">
              {t('exam.abortFailed')}
            </p>
          )}
        </Dialog>
      )}
    </div>
  );
};

/** #egzamin/proba/<id>: the exam itself, without the menu of the service. */
const ExamRunPage: React.FC<{ attemptId: string }> = ({ attemptId }) => {
  const { t } = useSettings();
  const { user, markSignedOut } = useUser();
  const [state, setState] = useState<{ run: ExamRun; loadedAt: number } | 'failed' | 'missing' | null>(null);
  const load = useCallback(async () => {
    setState(null);
    // Answers from the last visit go first; work handed in without a connection goes straight to its result.
    if ((await send(user.id, attemptId)) === 'closed') return go(`egzamin/wynik/${attemptId}`);
    try {
      const run = await fetchRun(attemptId);
      setState({ run, loadedAt: Date.now() });
    } catch (e) {
      if (!(e instanceof ApiError) || e.status >= 500) setState('failed');
      else if (e.status === 409) go(`egzamin/wynik/${attemptId}`);
      else if (e.status === 401) markSignedOut();
      else setState('missing');
    }
  }, [attemptId, user.id, markSignedOut]);
  const [elsewhere, setElsewhere] = useState(false);
  useEffect(() => {
    // One tab at a time: two would play the recording twice and answer past each other. The next one waits for its turn.
    if (!navigator.locks) {
      // oxlint-disable-next-line react/set-state-in-effect
      void load();
      return;
    }
    const wait = new AbortController();
    let leave = () => {};
    const slow = setTimeout(() => setElsewhere(true), 500);
    navigator.locks
      .request(`matura.exam.${attemptId}`, { signal: wait.signal }, () => {
        clearTimeout(slow);
        if (wait.signal.aborted) return;
        setElsewhere(false);
        void load();
        return new Promise<void>((done) => (leave = done));
      })
      .catch(() => {});
    return () => {
      clearTimeout(slow);
      wait.abort();
      leave();
    };
  }, [load, attemptId]);

  if (state && typeof state === 'object') return <ExamScreen key={attemptId} {...state} userId={user.id} />;
  if (!state && !elsewhere) return <div className="min-h-screen bg-page" />;
  return (
    <main className="mx-auto grid min-h-screen max-w-xl content-center p-4">
      <div role="alert" className="card grid justify-items-start gap-4 p-8 text-base leading-6">
        <p>{t(elsewhere ? 'exam.otherTab' : state === 'failed' ? 'exam.runFailed' : 'exam.runMissing')}</p>
        {state === 'failed' ? (
          <Button onClick={() => void load()}>{t('auth.retry')}</Button>
        ) : (
          <a href="#egzamin" className="font-semibold text-primary hover:underline">
            {t('exam.toExams')}
          </a>
        )}
      </div>
    </main>
  );
};

export default ExamRunPage;
