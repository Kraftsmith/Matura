import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AlertTriangle, Check, ChevronRight } from 'lucide-react';
import { useCanOpen } from '../../access';
import { ApiError } from '../../accountApi';
import { creditAnswer, fetchExams, fetchReview, saveCheck, saveTeacherMark } from '../../exam/api';
import { PARTS, WRITING_WORDS, dayMonth, hourMinute } from '../../exam/facts';
import { sendAll, unsent } from '../../exam/outbox';
import { useAiMarks } from '../../exam/useAiMarks';
import type { ExamMark, ExamReview, WritingCheck, WritingPoints } from '../../exam/types';
import { useProgress } from '../../useProgress';
import { useSettings } from '../../useSettings';
import { useUser } from '../../useUser';
import { maxScore } from '../../writing';
import { Button, Chip } from '../ui';
import { AiMarks, TextWithErrors } from '../writing/AiMarks';
import { AiFailed, AiWorking } from '../writing/AiState';
import { ReportMarks } from '../writing/ReportMarks';
import { TaskAnswers } from './ExamAnswers';
import { ExamHeader, ScoreBar } from './ExamShell';
import { TeacherMarks } from './TeacherMarks';
import { WritingMarks } from './WritingMarks';

const TEXT = 'exam-writing';
const heading = 'heading-tight text-2xl leading-8 font-semibold';

/** The points in all, what they mean, and the four parts. */
export const ScoreCard: React.FC<{ review: ExamReview; children?: React.ReactNode }> = ({ review, children }) => {
  const { t, uiLang } = useSettings();
  const { result, attempt } = review;
  const { threshold, percent } = result;
  const short = threshold !== null ? threshold - result.points : 0;
  return (
    <section className="card grid items-start gap-x-12 gap-y-6 p-5 sm:p-8 lg:grid-cols-2">
      <div className="grid gap-3">
        <p className="text-base leading-6 sm:text-xl sm:leading-7">
          <b className="heading-tight mr-1 text-4xl leading-10 font-semibold tabular-nums">{t('exam.xOfY', { x: result.points, y: result.max })}</b> {percent === null ? t('exam.textWaits') : t('exam.pointsPercent', { p: percent })}
        </p>
        <div>
          <ScoreBar value={result.points} max={result.max} threshold={threshold} />
          {threshold !== null && (
            <p className="mt-2 text-sm leading-5 text-ink-2">
              <span className="relative inline-block -translate-x-1/2 whitespace-nowrap" style={{ left: `${(threshold / result.max) * 100}%` }}>
                {t('exam.thresholdAt', { n: threshold })}
              </span>
            </p>
          )}
        </div>
        {threshold === null ? (
          <p className="text-base leading-6">{t('exam.noThreshold')}</p>
        ) : result.passed ? (
          <p className="flex items-center gap-2 text-base leading-6 font-semibold text-primary">
            <Check aria-hidden className="h-5 w-5" />
            {t('exam.thresholdMet')}
          </p>
        ) : result.passed === false && percent === null ? (
          <p className="flex items-center gap-2 text-base leading-6 font-semibold text-warning">
            <AlertTriangle aria-hidden className="h-5 w-5 shrink-0" />
            {t('exam.outOfReach')}
          </p>
        ) : result.passed === false ? (
          <p className="flex items-center gap-2 text-base leading-6 font-semibold text-warning">
            <AlertTriangle aria-hidden className="h-5 w-5" />
            {t(short === 1 ? 'exam.shortBy1' : 'exam.shortBy', { n: short })}
          </p>
        ) : null}
        {attempt.submittedAt === attempt.endsAt && <p className="text-base leading-6">{t('exam.timeRanOut', { time: hourMinute(attempt.endsAt, uiLang) })}</p>}
        <p className="text-base leading-6 text-ink-2">{t('exam.onlyMock')}</p>
        {children}
      </div>
      <ul className="divide-y divide-line-soft">
        {result.parts.map((p) => (
          <li key={p.part} className="grid gap-2 py-3 first:pt-0 last:pb-0">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-base leading-6">
              {t(`exam.part.${p.part}`)}
              {result.weakest === p.part && (
                <span className="max-sm:order-1">
                  <Chip tone="warning">
                    <AlertTriangle aria-hidden className="h-4 w-4" />
                    {t(review.learner ? 'exam.mostLost' : 'exam.weakest')}
                  </Chip>
                </span>
              )}
              <span className="ml-auto tabular-nums">{p.points === null ? t('exam.notMarked') : t('exam.xOfY', { x: p.points, y: p.max })}</span>
            </p>
            <ScoreBar value={p.points ?? 0} max={p.max} />
          </li>
        ))}
      </ul>
    </section>
  );
};

/** Every task with the answers, part by part. */
export const AnswersByPart: React.FC<{ review: ExamReview; onCredit: (item: string, on: boolean) => void; busy: boolean; failed?: string | null }> = (props) => {
  const { t } = useSettings();
  const { paper, result } = props.review;
  return (
    <section className="grid gap-4">
      <h2 className={heading}>{t('exam.walkthrough')}</h2>
      {PARTS.filter((p) => p !== 'writing').map((part) => {
        const score = result.parts.find((p) => p.part === part);
        return (
          <div key={part} className="grid gap-2">
            <h3 className="flex items-baseline justify-between text-xl leading-7 font-semibold">
              {t(`exam.part.${part}`)}
              <span className="text-base leading-6 font-normal tabular-nums">{t('exam.xOfY', { x: score?.points ?? 0, y: score?.max ?? 0 })}</span>
            </h3>
            <div className="card px-5 sm:px-8">
              {paper.tasks
                .filter((x) => x.part === part)
                .map((task) => (
                  <TaskAnswers key={task.n} task={task} {...props} />
                ))}
            </div>
          </div>
        );
      })}
    </section>
  );
};

/** The learner's text beside its marks (`children`). */
export const WritingCard: React.FC<{ review: ExamReview; children: React.ReactNode }> = ({ review, children }) => {
  const { t } = useSettings();
  const { paper, text, words, topicIndex, result, models } = review;
  const { writing } = paper;
  const score = result.parts.find((p) => p.part === 'writing');
  const topic = writing.level === 'R' ? writing.topics[topicIndex ?? 0] : undefined;
  return (
    <section id={TEXT} className="grid scroll-mt-24 gap-2">
      <h3 className="flex items-baseline justify-between text-xl leading-7 font-semibold">
        {t('exam.part.writing')}
        <span className="text-base leading-6 font-normal tabular-nums">{score?.points === null ? t('exam.notMarked') : t('exam.xOfY', { x: score?.points ?? 0, y: score?.max ?? 0 })}</span>
      </h3>
      <div className="card grid items-start gap-x-12 gap-y-8 p-5 sm:p-8 lg:grid-cols-2">
        <div className="grid gap-4 text-base leading-6">
          <h4 className="text-xl leading-7 font-semibold">{writing.level === 'P' ? writing.type : topic?.type}</h4>
          <details className="group/fold">
            <summary className="cursor-pointer font-semibold text-primary hover:underline">{t('exam.taskItself')}</summary>
            <div lang="pl" className="mt-2 grid gap-2 text-ink-2">
              <p>{writing.promptPl}</p>
              {writing.level === 'P' ? (
                <ul className="grid list-disc gap-1 pl-5">
                  {writing.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              ) : (
                <p>{topic?.title}</p>
              )}
            </div>
          </details>
          {words > 0 ? (
            <>
              <TextWithErrors text={text} marks={review.ai?.marks} />
              <p className="text-ink-2">
                <b className="font-semibold text-ink tabular-nums">{words}</b> {t('exam.wordsOf', { range: WRITING_WORDS[paper.level] })}
              </p>
            </>
          ) : (
            <p>{t('exam.noTextHanded')}</p>
          )}
          {models[topicIndex ?? 0] && (
            <details className="border-t border-line-soft pt-3">
              <summary className="cursor-pointer font-semibold text-primary hover:underline">{t('exam.model')}</summary>
              <p lang="en" className="mt-3 whitespace-pre-line">
                {models[topicIndex ?? 0]}
              </p>
            </details>
          )}
        </div>
        <div className="grid gap-4">{children}</div>
      </div>
    </section>
  );
};

/** The four criteria with the points given. */
export const Criteria: React.FC<{ review: ExamReview; title: string }> = ({ review, title }) => {
  const { t } = useSettings();
  const { writing } = review.result;
  if (!writing) return null;
  const { level } = review.paper;
  const rows = [
    [t(level === 'P' ? 'write.critTresc' : 'write.zgodnosc'), writing.tresc, 5],
    [t('write.critSpojnosc'), writing.spojnosc, 2],
    [t('write.critZakres'), writing.zakres, 3],
    [t('write.critPoprawnosc'), writing.poprawnosc, maxScore[level] - 10],
  ] as const;
  return (
    <>
      <h4 className="text-xl leading-7 font-semibold">{title}</h4>
      <dl className="divide-y divide-line-soft">
        {rows.map(([name, x, y]) => (
          <div key={name} className="flex justify-between gap-3 py-3 text-base leading-6 first:pt-0">
            <dt>{name}</dt>
            <dd className="font-semibold tabular-nums">{t('exam.xOfY', { x, y })}</dd>
          </div>
        ))}
      </dl>
    </>
  );
};

/** All results of this paper: the first one counts. */
const Attempts: React.FC<{ list: ExamMark[]; current: string; teacherView: boolean }> = ({ list, current, teacherView }) => {
  const { t, uiLang } = useSettings();
  return (
    <section className="card grid gap-4 p-5 sm:p-8">
      <ul className="flex flex-wrap gap-x-12 gap-y-4">
        {list.map((a) => {
          const points = a.points === null ? t('exam.seeResult') : t('exam.xOfY', { x: a.points, y: a.max ?? 0 });
          return (
            <li key={a.id} className="grid gap-1 text-base leading-6">
              {a.id === current ? (
                <b aria-current="page" className="text-2xl leading-8 font-semibold tabular-nums">
                  {points}
                </b>
              ) : (
                <a href={`#egzamin/wynik/${a.id}`} className="text-2xl leading-8 font-semibold text-primary tabular-nums hover:underline">
                  {points}
                </a>
              )}
              <span className="flex items-center gap-2 text-ink-2">
                {dayMonth(a.at, uiLang)}
                {a.repeat ? <Chip>{t('exam.repeatMark')}</Chip> : `, ${t('exam.mainResult')}`}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="text-base leading-6">{t(teacherView ? 'exam.firstIsMainLearner' : 'exam.firstIsMain')}</p>
    </section>
  );
};

const Result: React.FC<{ first: ExamReview; attempts: ExamMark[] }> = ({ first, attempts }) => {
  const { t, uiLang } = useSettings();
  const canOpen = useCanOpen();
  const [review, setReview] = useState(first);
  const [busy, setBusy] = useState(false);
  const { markSignedOut, refreshClass } = useUser();
  const { refresh } = useProgress();
  /** The answer whose point was not saved. */
  const [failed, setFailed] = useState<string | null>(null);
  const signedOut = (e: unknown) => e instanceof ApiError && e.status === 401 && markSignedOut();
  const [marking, setMarking] = useState(false);
  const { result, attempt, paper, learner } = review;
  const set = (patch: Partial<ExamReview>) => {
    setReview((r) => ({ ...r, ...patch }));
    // The points are on other pages too: the class of the teacher, the homework of the learner.
    void (learner ? refreshClass() : refresh());
  };

  const ai = useAiMarks(review, set, signedOut);
  const marks = review.ai?.marks;
  const pointsKnown = result.percent !== null;
  useEffect(() => {
    // The points of the text come while the page is open: the home page and the homework count them too.
    if (marks && pointsKnown) void refresh();
  }, [marks, pointsKnown, refresh]);

  const credit = async (item: string, on: boolean) => {
    setBusy(true);
    setFailed(null);
    try {
      set(await creditAnswer(attempt.id, item, on));
    } catch (e) {
      signedOut(e);
      setFailed(item);
    }
    setBusy(false);
  };
  const mark = async (check: WritingCheck): Promise<boolean> => {
    try {
      set({ check, ...(await saveCheck(attempt.id, check)) });
      setMarking(false);
      return true;
    } catch (e) {
      signedOut(e);
      return false;
    }
  };

  const grade = async (teacherPoints: WritingPoints, comment: string): Promise<boolean> => {
    try {
      set({ teacherPoints, teacherComment: comment.trim(), ...(await saveTeacherMark(attempt.id, teacherPoints, comment)) });
      return true;
    } catch (e) {
      signedOut(e);
      return false;
    }
  };

  // The points on this page may have changed since the list was read.
  const same = attempts.filter((a) => a.paperId === attempt.paperId).map((a) => (a.id === attempt.id ? { ...a, points: result.points, max: result.max } : a));
  const waits = result.percent === null;
  const { points: aiPoints, id: aiId, reported } = review.ai ?? {};
  const aiMarks = marks && aiPoints && aiId && paper.writing.level === 'P' && (
    <>
      {/* Beside the teacher's points these have a sum of their own. */}
      <AiMarks marks={marks} points={aiPoints} bullets={paper.writing.bullets} total={!!learner || review.teacherPoints !== null} />
      {!learner && <ReportMarks key={aiId} id={aiId} reported={reported} />}
    </>
  );
  const askFirst = review.aiOpen && !review.ai && (
    <div className="grid justify-items-start gap-2 text-base leading-6">
      <Button variant="secondary" onClick={ai.ask}>
        {t('ai.ask')}
      </Button>
      <p className="text-ink-2">{t('ai.notice')}</p>
    </div>
  );
  const teacher = review.teacherPoints !== null;
  const handedIn = attempt.submittedAt ?? attempt.endsAt;
  const date = dayMonth(handedIn, uiLang);
  const minutes = Math.max(1, Math.round((new Date(handedIn).getTime() - new Date(attempt.startedAt).getTime()) / 60_000));

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <ExamHeader
        title={t('exam.paper', { n: paper.number })}
        parent={learner && { href: `#dashboard/${learner.id}`, text: learner.name }}
        note={[t(`exam.written.${paper.level}`), ...(learner ? [t('exam.handedOn', { date }), t('exam.took', { h: Math.floor(minutes / 60), m: minutes % 60 })] : [date])].join(' · ')}
      />
      {same.length > 1 && <Attempts list={same} current={attempt.id} teacherView={!!learner} />}
      <ScoreCard review={review}>
        {marks && !teacher && <p className="text-base leading-6 text-ink-2">{t('ai.labelShort')}</p>}
        {waits && ai.working && <p className="text-base leading-6">{t('ai.workingScore')}</p>}
        {waits && !learner && !ai.working && (
          <>
            <p className="text-base leading-6">{t('exam.markToAdd')}</p>
            <Button variant="secondary" className="justify-self-start" onClick={() => document.getElementById(TEXT)?.scrollIntoView()}>
              {t('exam.markText')}
            </Button>
          </>
        )}
      </ScoreCard>

      {!learner && result.review.length > 0 && (
        <section className="grid gap-3">
          <h2 className={heading}>{t('exam.whatToRepeat')}</h2>
          <ul className="card divide-y divide-line-soft px-5 sm:px-8">
            {result.review.map((r) => (
              <li key={r.target}>
                <a href={`#${r.target}`} className="group flex items-center gap-4 rounded py-4 text-base leading-6 focus-visible:outline-2 focus-visible:outline-primary">
                  <span className="min-w-0 flex-1">
                    <b className="font-semibold group-hover:text-primary">{r.titlePl}</b>
                    <span className="block text-ink-2">
                      {t('exam.lostIn')} <span className="tabular-nums">{r.items.join(', ')}</span>
                    </span>
                  </span>
                  {!canOpen(r.moduleId) && <Chip>{t('exam.inPlan')}</Chip>}
                  <ChevronRight aria-hidden className="h-5 w-5 shrink-0 text-ink-2" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <AnswersByPart review={review} onCredit={credit} busy={busy} failed={failed} />

      <WritingCard review={review}>
        {review.words === 0 ? (
          <p className="text-base leading-6">{t(learner ? 'exam.noTextHanded' : 'exam.noTextPoints')}</p>
        ) : learner ? (
          <>
            <TeacherMarks review={review} onSave={grade} />
            {aiMarks}
          </>
        ) : teacher ? (
          <>
            <Criteria review={review} title={t('exam.teacherMark')} />
            {review.teacherComment && (
              <div className="tile px-4 py-3">
                <p className="text-sm leading-5 text-ink-2">{t('hw.teacherComment')}</p>
                <p className="text-base leading-6 whitespace-pre-wrap">{review.teacherComment}</p>
              </div>
            )}
            {aiMarks}
          </>
        ) : aiMarks ? (
          aiMarks
        ) : ai.working ? (
          <AiWorking />
        ) : review.check && !marking ? (
          <>
            {review.ai?.state === 'failed' && <AiFailed tooMany={ai.tooMany} onAgain={review.aiOpen ? ai.ask : undefined} />}
            <Criteria review={review} title={t('exam.ownMark')} />
            <Button variant="secondary" className="justify-self-start" onClick={() => setMarking(true)}>
              {t('exam.changeMark')}
            </Button>
            {askFirst}
          </>
        ) : (
          <>
            {review.ai?.state === 'failed' && <AiFailed tooMany={ai.tooMany} onAgain={review.aiOpen ? ai.ask : undefined} />}
            {askFirst}
            <div>
              <h4 className="text-xl leading-7 font-semibold">{t('exam.markText')}</h4>
              <p className="mt-1 text-base leading-6 text-ink-2">{t('exam.markHow')}</p>
            </div>
            <WritingMarks writing={paper.writing} topicIndex={review.topicIndex} words={review.words} check={review.check} onSave={mark} onCancel={review.check ? () => setMarking(false) : undefined} />
          </>
        )}
      </WritingCard>
    </div>
  );
};

/** #egzamin/wynik/<id>: the result and every answer explained. */
const ExamResultPage: React.FC<{ attemptId: string }> = ({ attemptId }) => {
  const { t } = useSettings();
  const { user, markSignedOut } = useUser();
  const { refresh, allStates } = useProgress();
  const [state, setState] = useState<{ review: ExamReview; attempts: ExamMark[] } | 'failed' | 'missing' | 'waiting' | null>(null);
  const asked = useRef(0);
  const load = useCallback(async () => {
    const my = ++asked.current;
    setState(null);
    try {
      await sendAll(user.id);
      // Reading the result closes an exam whose time is over: the answers of this browser have to be there first.
      if (unsent(user.id, attemptId)) return my === asked.current ? setState('failed') : undefined;
      const review = await fetchReview(attemptId);
      // The class loads by itself, maybe later than this: its attempts are read while drawing.
      const attempts = review.learner
        ? []
        : (await fetchExams()).attempts.filter((a) => a.state === 'done').map((a): ExamMark => ({ ...a, at: a.submittedAt ?? a.endsAt }));
      if (my !== asked.current) return;
      setState({ review, attempts });
      // The homework counts the finished paper from the learner's progress.
      void refresh();
    } catch (e) {
      if (my !== asked.current) return;
      if (e instanceof ApiError && e.state === 'waiting') setState('waiting');
      else if (e instanceof ApiError && e.state === 'open') window.location.replace(`#egzamin/proba/${attemptId}`);
      else if (e instanceof ApiError && e.status === 401) markSignedOut();
      else setState(e instanceof ApiError && (e.status === 404 || e.status === 409) ? 'missing' : 'failed');
    }
  }, [attemptId, user.id, markSignedOut, refresh]);
  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect
    void load();
  }, [load]);

  if (state && typeof state === 'object') {
    const { learner } = state.review;
    return <Result key={attemptId} first={state.review} attempts={learner ? (allStates[learner.id]?.exams ?? []) : state.attempts} />;
  }
  return (
    <div className="grid gap-6">
      <ExamHeader title={t('exam.result')} />
      {state && (
        <div role="alert" className="card grid justify-items-start gap-4 p-6 text-base leading-6">
          <p>{t(state === 'failed' ? 'exam.resultFailed' : state === 'waiting' ? 'exam.waiting' : 'exam.runMissing')}</p>
          {state === 'failed' ? (
            <Button onClick={() => void load()}>{t('auth.retry')}</Button>
          ) : (
            <a href="#egzamin" className="font-semibold text-primary hover:underline">
              {t('exam.toExams')}
            </a>
          )}
        </div>
      )}
    </div>
  );
};

export default ExamResultPage;
