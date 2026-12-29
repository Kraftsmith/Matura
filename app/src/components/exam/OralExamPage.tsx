import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Clock, Mic, MicOff, Pause, Play } from 'lucide-react';
import { useCanOpen } from '../../access';
import { freeAccountModules } from '../../data/access';
import { allModules } from '../../data/modulesData';
import { rolePlayByModule, stimulusByModule, warmUpQuestions } from '../../data/speaking';
import { ORAL_POINTS, ORAL_THRESHOLD } from '../../exam/facts';
import { useVoiceRecorder, type Clip, type VoiceRecorder } from '../../exam/useVoiceRecorder';
import { COMMUNICATION_MAX, ORAL_LANGUAGE_CRITERIA, ORAL_TASKS, ORAL_TIMES, WARM_UP_SECONDS, clock, drawOralSet, oralSum, pickTwoQuestions, pickWarmUp, type OralPoints, type OralTask } from '../../speaking';
import { speak } from '../../speech';
import { useProgress } from '../../useProgress';
import { useSettings } from '../../useSettings';
import { useUser } from '../../useUser';
import { SaveOffer } from '../SaveOffer';
import { Conversation } from '../speaking/RolePlay';
import { Picture } from '../speaking/Stimulus';
import { ListenButton } from '../speaking/parts';
import { useTaskClock } from '../speaking/useTaskClock';
import { Button, buttonClass } from '../ui';
import { Dialog } from '../ui/Dialog';
import { ExamHeader, ScoreBar } from './ExamShell';
import { Scale } from './Scale';

type Part = 'warmup' | OralTask;
const PARTS: readonly Part[] = ['warmup', ...ORAL_TASKS];
const TIMES: Record<Part, { read: number; total: number }> = { warmup: { read: 0, total: WARM_UP_SECONDS }, ...ORAL_TIMES };

interface OralSet {
  at: string;
  tasks: { task: OralTask; moduleId: string }[];
  warmUp: string[];
  /** Two of the four questions of task 3. */
  pair: [number, number];
}

const heading = 'heading-tight text-3xl leading-10 font-medium outline-none sm:text-4xl sm:leading-12';

/** The material of a task: between the title and the answer on a phone, on the left of both on a wide screen. */
const LEFT = 'lg:col-start-1 lg:row-span-2 lg:row-start-1';

/** The examiner's questions, each can be heard. */
const Questions: React.FC<{ list: string[] }> = ({ list }) => (
  <ol className="card divide-y divide-line-soft px-5 sm:px-6">
    {list.map((q, i) => (
      <li key={q} className="flex items-center gap-3 py-4 text-base leading-6">
        <b className="font-semibold">{i + 1}</b>
        <span lang="en" className="min-w-0 flex-1">
          {q}
        </span>
        <ListenButton text={q} />
      </li>
    ))}
  </ol>
);

/** The questions come after the candidate has said their part, as from an examiner. */
const AskedLater: React.FC<{ list: string[]; over: boolean }> = ({ list, over }) => {
  const { t } = useSettings();
  const [asked, setAsked] = useState(false);
  if (asked) return <Questions list={list} />;
  if (over) return null;
  return (
    <Button
      variant="secondary"
      className="justify-self-start"
      onClick={() => {
        setAsked(true);
        speak(list[0] ?? '');
      }}
    >
      {t('speak.toQuestions')}
      <ArrowRight aria-hidden className="h-4 w-4" />
    </Button>
  );
};

/** One part of the exam on the whole screen: its material, its clock and the recording. */
const PartScreen: React.FC<{ part: Part; set: OralSet; voice: VoiceRecorder; onDone: () => void; onQuit: () => void }> = ({ part, set, voice, onDone, onQuit }) => {
  const { t } = useSettings();
  const time = useTaskClock(TIMES[part]);
  const { phase, start, totalLeft } = time;
  const { begin, end, mic } = voice;
  const [asking, setAsking] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const over = phase === 'up';

  useEffect(() => {
    start();
    window.scrollTo(0, 0);
    title.current?.focus({ preventScroll: true });
    if (part === 'opis') speak('Describe the picture.');
    return () => window.speechSynthesis?.cancel();
  }, [start, part]);
  useEffect(() => {
    if (phase === 'answer' && mic === 'on') begin(part);
    if (phase === 'up') end();
  }, [phase, mic, part, begin, end]);

  const moduleId = set.tasks.find((x) => x.task === part)?.moduleId ?? '';
  const picture = part === 'opis' ? allModules.find((m) => m.id === moduleId)?.pictureDescriptions[0] : undefined;
  const role = part === 'rola' ? rolePlayByModule[moduleId] : undefined;
  const material = part === 'material' ? stimulusByModule[moduleId] : undefined;
  const talk = part === 'warmup';

  const strip =
    phase === 'read' ? (
      <>
        <Clock aria-hidden className="h-6 w-6 shrink-0 text-primary" />
        <span className="min-w-0 flex-1 tabular-nums">{t('oral.reading', { t: clock(time.readLeft) })}</span>
        <Button size="sm" className="min-h-11 shrink-0 !text-base" onClick={time.skipRead}>
          {t('oral.speakNow')}
        </Button>
      </>
    ) : over ? (
      <>
        <Clock aria-hidden className="h-6 w-6 shrink-0" />
        <span role="status">{t('speak.timeUp')}</span>
      </>
    ) : mic === 'on' ? (
      <>
        <Mic aria-hidden className="h-6 w-6 shrink-0 text-primary" />
        <span role="status">{t('oral.recording')}</span>
      </>
    ) : mic === 'off' ? (
      <>
        <MicOff aria-hidden className="h-6 w-6 shrink-0" />
        <span role="status" className="min-w-0 font-normal">
          {t('oral.noMic')}
        </span>
      </>
    ) : null;

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 bg-surface px-4 shadow-sm sm:px-8">
        <b className="text-base leading-6 font-semibold">{t('oral.title')}</b>
        <span role="timer" aria-label={t('exam.timeLeft')} className="flex items-center gap-2 text-xl leading-8 font-semibold tabular-nums sm:text-2xl">
          <Clock aria-hidden className="h-5 w-5 text-ink-2" />
          {clock(totalLeft)}
        </span>
      </header>
      <div className={`mx-auto grid grid-cols-[minmax(0,1fr)] items-start gap-6 p-4 sm:p-8 ${talk ? 'max-w-[768px]' : 'max-w-[1264px] lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:grid-rows-[auto_1fr] lg:gap-x-8 lg:gap-y-5'}`}>
        <div className={`grid gap-1 ${talk ? '' : 'lg:col-start-2'}`}>
          <h1 ref={title} tabIndex={-1} className={heading}>
            {talk ? t('oral.warmup') : t('oral.taskOf', { n: PARTS.indexOf(part) })}
          </h1>
          <p className="text-base leading-6">{t(talk ? 'oral.warmupHow' : `oral.how.${part}`)}</p>
        </div>
        {picture && <img src={picture.imageSrc} alt={picture.imageAlt} className={`w-full rounded-2xl ${LEFT}`} />}
        {role && (
          <section lang="pl" className={`card grid grid-cols-[minmax(0,1fr)] gap-5 p-5 text-base leading-6 sm:p-8 ${LEFT}`}>
            <p>{role.situationPl}</p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {role.elementsPl.map((e) => (
                <li key={e} className="grid place-items-center rounded-lg bg-hero px-4 py-4 text-center font-semibold">
                  {e}
                </li>
              ))}
            </ul>
            <p className="font-semibold">{t('speak.youStart')}</p>
          </section>
        )}
        {material && (
          <section className={`card grid grid-cols-[minmax(0,1fr)] gap-5 p-5 text-base leading-6 sm:p-8 ${LEFT}`}>
            <div lang="pl" className="grid gap-2">
              <p>{material.instructionPl}</p>
              <ul className="list-disc pl-5">
                {material.bulletsPl.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2">
              {material.options.map((o, i) => (
                <Picture key={o.image} option={o} n={i + 1} />
              ))}
            </div>
          </section>
        )}
        <div className={`grid grid-cols-[minmax(0,1fr)] gap-5 ${talk ? '' : 'lg:col-start-2'}`}>
          <div className={`flex min-h-14 items-center gap-3 rounded-lg px-5 py-3 text-base leading-6 font-semibold ${phase !== 'read' && (over || mic === 'off') ? 'bg-warning-tint' : 'bg-primary-tint'}`}>{strip}</div>
          {talk && <Questions list={set.warmUp} />}
          {picture && <AskedLater list={picture.examQuestions.slice(0, 3).map((q) => q.questionText)} over={over} />}
          {material && phase !== 'read' && <AskedLater list={set.pair.map((i) => material.questions[i])} over={over} />}
          {role && phase !== 'read' && (
            <div className="card p-5 sm:p-6">
              <Conversation task={role} />
            </div>
          )}
          <div className="grid gap-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Button
                variant={phase === 'read' ? 'secondary' : 'primary'}
                onClick={() => {
                  end();
                  onDone();
                }}
              >
                {t(over ? 'speak.next' : talk ? 'oral.endTalk' : 'oral.endTask')}
              </Button>
              <Button variant="ghost" onClick={() => setAsking(true)}>
                {t('oral.quit')}
              </Button>
            </div>
            {!over && <p className="text-base leading-6 text-ink-2">{t(talk ? 'oral.noReturnTalk' : 'oral.noReturn')}</p>}
          </div>
        </div>
      </div>
      {asking && (
        <Dialog
          title={t('exam.abortAsk')}
          onClose={() => setAsking(false)}
          footer={
            <>
              <Button variant="secondary" onClick={onQuit}>
                {t('oral.quit')}
              </Button>
              <Button onClick={() => setAsking(false)}>{t('exam.backToTasks')}</Button>
            </>
          }
        >
          <p className="text-base leading-6">{t('oral.quitNote')}</p>
        </Dialog>
      )}
    </>
  );
};

/** The learner's voice, part by part; one plays at a time. */
const Recordings: React.FC<{ clips: Record<string, Clip> }> = ({ clips }) => {
  const { t } = useSettings();
  const [playing, setPlaying] = useState<Part | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  useEffect(() => () => audio.current?.pause(), []);
  const toggle = (part: Part) => {
    audio.current?.pause();
    if (playing === part) return setPlaying(null);
    const next = new Audio(clips[part].url);
    audio.current = next;
    const stop = () => audio.current === next && setPlaying(null);
    next.onended = next.onerror = stop;
    setPlaying(part);
    next.play().catch(stop);
  };
  return (
    <section className="card p-5 sm:p-6">
      <h2 className="text-xl leading-7 font-semibold">{t('oral.recordings')}</h2>
      <ul className="mt-2 divide-y divide-line-soft">
        {PARTS.filter((p) => clips[p]).map((p) => {
          const name = p === 'warmup' ? t('oral.warmup') : t('oral.taskN', { n: PARTS.indexOf(p) });
          const Icon = playing === p ? Pause : Play;
          return (
            <li key={p} className="flex items-center gap-4 py-2 text-base leading-6">
              <button
                type="button"
                onClick={() => toggle(p)}
                aria-label={t(playing === p ? 'oral.stop' : 'oral.play', { name })}
                className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full bg-primary-tint text-primary hover:bg-primary-tint-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <Icon aria-hidden className="h-5 w-5" />
              </button>
              <span className="flex-1">{name}</span>
              <span className="text-ink-2 tabular-nums">{clock(clips[p].seconds)}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

type Draft = { tasks: (number | undefined)[] } & { [K in keyof typeof ORAL_LANGUAGE_CRITERIA]?: number };
const LANGUAGE = Object.keys(ORAL_LANGUAGE_CRITERIA) as (keyof typeof ORAL_LANGUAGE_CRITERIA)[];
const complete = (d: Draft): d is OralPoints => d.tasks.every((x) => x !== undefined) && LANGUAGE.every((k) => d[k] !== undefined);
const numbers = (max: number) => Array.from({ length: max + 1 }, (_, n) => n);

/** The learner listens to the recordings and gives the 30 points. */
const MarkScreen: React.FC<{ set: OralSet; clips: Record<string, Clip>; onAgain: () => void }> = ({ set, clips, onAgain }) => {
  const { t } = useSettings();
  const { saveOralMock } = useProgress();
  const [draft, setDraft] = useState<Draft>({ tasks: set.tasks.map(() => undefined) });
  const [state, setState] = useState<'idle' | 'missing' | 'saved'>('idle');
  const everSaved = useRef(false);
  const change = (fn: (d: Draft) => Draft) => {
    setDraft(fn);
    setState('idle');
  };
  const save = () => {
    if (!complete(draft)) return setState('missing');
    saveOralMock({ at: set.at, tasks: set.tasks, points: draft });
    everSaved.current = true;
    setState('saved');
  };
  // The recordings live in this page only.
  useEffect(() => {
    const ask = (e: BeforeUnloadEvent) => {
      if (!everSaved.current) e.preventDefault();
    };
    window.addEventListener('beforeunload', ask);
    return () => window.removeEventListener('beforeunload', ask);
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const sum = complete(draft) ? oralSum(draft) : null;
  const recorded = Object.keys(clips).length > 0;
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <ExamHeader title={t('oral.title')} />
      <p className="text-base leading-6">{t(recorded ? 'oral.markHow' : 'oral.markHowNoRec')}</p>
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:grid-rows-[auto_1fr]">
        {recorded && (
          <div className="lg:col-start-2 lg:row-start-2">
            <Recordings clips={clips} />
          </div>
        )}
        <section className="card p-5 sm:p-6 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <h2 className="mb-3 text-xl leading-7 font-semibold">{t('oral.markYourself')}</h2>
          <div className="divide-y divide-line-soft">
            {set.tasks.map(({ task }, i) => (
              <Scale
                key={task}
                title={t('oral.taskN', { n: i + 1 })}
                note={t(`oral.name.${task}`)}
                meanings={numbers(COMMUNICATION_MAX).map((n) => t(`oral.task.${n as 0}`))}
                value={draft.tasks[i]}
                onChange={(v) => change((d) => ({ ...d, tasks: d.tasks.map((x, j) => (j === i ? v : x)) }))}
              />
            ))}
            {LANGUAGE.map((k) => (
              <Scale key={k} title={t(`oral.${k}`)} meanings={numbers(ORAL_LANGUAGE_CRITERIA[k]).map((n) => t(`oral.${k}.${n as 0}`))} value={draft[k]} onChange={(v) => change((d) => ({ ...d, [k]: v }))} />
            ))}
          </div>
        </section>
        <div className="grid gap-4 lg:col-start-2 lg:row-start-1">
          <section className="card grid gap-3 p-5 text-base leading-6 sm:p-6">
            <h2 className="text-ink-2">{t('oral.yourMark')}</h2>
            <p>
              <b className="heading-tight text-4xl leading-10 font-semibold tabular-nums">{t('exam.xOfY', { x: sum ?? '…', y: ORAL_POINTS })}</b> {t('oral.points')}
            </p>
            <div>
              <ScoreBar value={sum ?? 0} max={ORAL_POINTS} threshold={ORAL_THRESHOLD} />
              <p className="mt-2 text-sm leading-5">
                <span className="relative inline-block -translate-x-1/2 whitespace-nowrap" style={{ left: `${(ORAL_THRESHOLD / ORAL_POINTS) * 100}%` }}>
                  {t('exam.thresholdAt', { n: ORAL_THRESHOLD })}
                </span>
              </p>
            </div>
            <p className="text-ink-2">{t('exam.onlyMock')}</p>
            {state !== 'saved' && <Button onClick={save}>{t('exam.saveMark')}</Button>}
            <p role="status" className={`empty:hidden ${state === 'saved' ? 'font-semibold text-primary' : 'text-warning'}`}>
              {state === 'saved' ? t('oral.saved') : state === 'missing' ? t('exam.markMissing') : ''}
            </p>
            {state === 'saved' && (
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" onClick={onAgain}>
                  {t('oral.newSet')}
                </Button>
                <a href="#egzamin" className={buttonClass('ghost')}>
                  {t('exam.toExams')}
                </a>
              </div>
            )}
          </section>
          {state === 'saved' && <SaveOffer done fresh />}
        </div>
      </div>
    </div>
  );
};

/** #egzamin/ustny: a drawn set of the oral exam, recorded and marked by the learner. `onRunning`: the exam takes the whole screen. */
const OralExamPage: React.FC<{ onRunning: (running: boolean) => void }> = ({ onRunning }) => {
  const { t } = useSettings();
  const { user } = useUser();
  const canOpen = useCanOpen();
  const voice = useVoiceRecorder();
  const { open, close, clear } = voice;
  const [set, setSet] = useState<OralSet | null>(null);
  const [step, setStep] = useState(0);
  const [none, setNone] = useState(false);
  const [asking, setAsking] = useState(false);

  const running = !!set && step < PARTS.length;
  useEffect(() => {
    onRunning(running);
    return () => onRunning(false);
  }, [running, onRunning]);

  const start = async () => {
    const tasks = drawOralSet(allModules.filter((m) => canOpen(m.id)));
    if (!tasks) return setNone(true);
    setAsking(true);
    // The clock waits for the answer about the microphone.
    await open();
    setAsking(false);
    setSet({ at: new Date().toISOString(), tasks, warmUp: pickWarmUp(warmUpQuestions, 3), pair: pickTwoQuestions() });
    setStep(0);
  };
  const leave = useCallback(() => {
    close();
    clear();
    setSet(null);
  }, [close, clear]);
  const next = () => {
    if (step === PARTS.length - 1) close();
    setStep(step + 1);
  };

  if (set && running) return <PartScreen key={step} part={PARTS[step]} set={set} voice={voice} onDone={next} onQuit={leave} />;
  if (set) return <MarkScreen key={set.at} set={set} clips={voice.clips} onAgain={leave} />;

  const free = allModules.find((m) => m.id === freeAccountModules[0]);
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8">
      <ExamHeader title={t('oral.title')} note={t('oral.note')} />
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="grid gap-4">
          <section className="card p-6">
            <h2 className="text-xl leading-7 font-semibold">{t('exam.contents')}</h2>
            <dl className="mt-2 divide-y divide-line-soft">
              {PARTS.map((p, i) => (
                <div key={p} className="flex justify-between gap-3 py-3 text-base leading-6">
                  <dt>
                    <b className="font-semibold">{p === 'warmup' ? t('oral.warmup') : t('oral.taskN', { n: i })}</b>
                    {p !== 'warmup' && <span className="text-ink-2">, {t(`oral.name.${p}`)}</span>}
                  </dt>
                  <dd className="shrink-0 tabular-nums">{t(p === 'warmup' ? 'oral.about' : 'oral.minutes', { n: TIMES[p].total / 60 })}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section className="card p-6">
            <h2 className="text-xl leading-7 font-semibold">{t('exam.rules')}</h2>
            <ul className="mt-2 grid list-disc gap-2 pl-5 text-base leading-6">
              <li>{t('oral.rule1')}</li>
              <li>{t('oral.noReturn')}</li>
              <li>{t('oral.rule2')}</li>
              <li>{t('oral.rule3')}</li>
            </ul>
          </section>
        </div>
        <section className="card grid gap-3 p-6 text-base leading-6">
          <p className="flex gap-3">
            <Mic aria-hidden className="h-6 w-6 shrink-0 text-ink-2" />
            {t('oral.needMic')}
          </p>
          {user.fullAccess !== true && user.role !== 'teacher' && <p>{t('exam.oral.textFree', { title: free?.titlePl ?? '' })}</p>}
          {none && <p role="alert">{t('speak.notReady')}</p>}
          <Button onClick={() => void start()} disabled={asking}>
            {t('exam.startNow')}
          </Button>
          <p className="text-sm leading-5 text-ink-2">{t('oral.starting')}</p>
        </section>
      </div>
    </div>
  );
};

export default OralExamPage;
