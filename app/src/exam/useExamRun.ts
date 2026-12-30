import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ApiError } from '../accountApi';
import { useNow } from '../useNow';
import { abortExam } from './api';
import { addUnsent, dropUnsent, send, unsent, type Unsent } from './outbox';
import { ExamPlayer, type RecordingStatus } from './recording';
import { recordingSteps } from './recordingSteps';
import { dropSpot, keepSpot, readSpot } from './spot';
import type { AttemptPatch, ExamRun } from './types';

const SAVE_AFTER_MS = 800;
const RETRY_MS = 10_000;
const BACK_ONLINE_MS = 6_000;
/** The most the server takes (MAX_PAUSE_SECONDS): a week. */
const MAX_PAUSE = 7 * 24 * 60 * 60;
const TEN_MINUTES = 600;

export type Connection = 'ok' | 'offline' | 'server' | 'back' | 'signedOut';

/** The exam as the browser knows it: what the server had, with what it has not confirmed yet on top. */
export const withUnsent = (run: ExamRun, left: Unsent | undefined): ExamRun =>
  left
    ? {
        ...run,
        answers: { ...run.answers, ...left.answers },
        text: left.text ?? run.text,
        topicIndex: left.topicIndex ?? run.topicIndex,
        heard: Math.max(run.heard, left.heard ?? 0),
        place: left.place ?? run.place,
        paused: Math.max(run.paused, left.paused ?? 0),
      }
    : run;

/** Seconds left. `late`: by how much the browser's clock is ahead of the server's; `paused`: seconds the clock has stood beyond those `endsAt` counts. */
export const secondsLeft = (endsAt: string, now: number, late: number, paused: number): number => (new Date(endsAt).getTime() - (now - late)) / 1000 + paused;

/** Everything that runs while the exam is on: the clock, the recording, the saving. `loadedAt`: the browser's time when `run` arrived. */
export const useExamRun = (run: ExamRun, loadedAt: number, userId: string, onClosed: () => void) => {
  const id = run.attempt.id;
  const first = useMemo(() => withUnsent(run, unsent(userId, id)), [run, userId, id]);
  const [answers, setAnswers] = useState(first.answers);
  const [text, setTextState] = useState(first.text);
  const [topicIndex, setTopicState] = useState(first.topicIndex);
  const [place, setPlaceState] = useState(first.place);
  const [connection, setConnection] = useState<Connection>('ok');
  const [ending, setEnding] = useState<'time' | 'learner' | null>(() => (unsent(userId, id)?.finish ? 'learner' : null));

  /* ---------- Saving ---------- */
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const alive = useRef(true);
  /** The work has been handed in here, though perhaps not yet sent. */
  const handedIn = useRef(ending !== null);
  const flush = useCallback(async () => {
    clearTimeout(timer.current);
    const result = await send(userId, id);
    if (!alive.current) return;
    // Sent, with nothing left: another tab was first with the hand-in.
    if (result === 'closed' || (result === 'sent' && handedIn.current && !unsent(userId, id))) onClosed();
    // Nothing to send says nothing about the connection.
    else if (result === 'sent') setConnection((c) => (c === 'ok' || c === 'back' || (c === 'offline' && !navigator.onLine) ? c : 'back'));
    else setConnection(result);
  }, [userId, id, onClosed]);
  const change = useCallback(
    (patch: AttemptPatch) => {
      addUnsent(userId, id, patch);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => void flush(), SAVE_AFTER_MS);
    },
    [userId, id, flush],
  );
  useEffect(() => {
    alive.current = true;
    const online = () => void flush();
    const offline = () => setConnection('offline');
    window.addEventListener('online', online);
    window.addEventListener('offline', offline);
    // oxlint-disable-next-line react/set-state-in-effect
    void flush();
    return () => {
      alive.current = false;
      clearTimeout(timer.current);
      window.removeEventListener('online', online);
      window.removeEventListener('offline', offline);
      // The last answer, when the learner leaves before the short wait is over.
      void send(userId, id);
    };
  }, [flush, userId, id]);
  useEffect(() => {
    if (connection === 'ok' || connection === 'back') return;
    const again = setInterval(() => void flush(), RETRY_MS);
    return () => clearInterval(again);
  }, [connection, flush]);
  useEffect(() => {
    if (connection !== 'back') return;
    const hide = setTimeout(() => setConnection('ok'), BACK_ONLINE_MS);
    return () => clearTimeout(hide);
  }, [connection]);

  /* ---------- The recording ---------- */
  const steps = useMemo(() => recordingSteps(run.paper.recording), [run]);
  const [recording, setRecording] = useState<{ status: RecordingStatus; at: number }>({ status: first.heard >= steps.length ? 'done' : 'playing', at: first.heard });
  const player = useRef<ExamPlayer>(undefined);
  /** Seconds the clock has stood, without the stop going on now; when that one began. */
  const paused = useRef(first.paused);
  const [stoppedAt, setStoppedAt] = useState<number | null>(null);
  const stopped = useRef<number | null>(null);
  const over = ending !== null;
  useEffect(() => {
    if (over) return;
    const heard = Math.max(first.heard, unsent(userId, id)?.heard ?? 0);
    const p = new ExamPlayer(steps, heard, {
      heard: (n) => change({ heard: n }),
      spot: (s) => keepSpot(userId, id, s),
      status: (status, at) => {
        setRecording({ status, at });
        if (status === 'failed' && stopped.current === null) {
          stopped.current = Date.now();
          setStoppedAt(stopped.current);
        } else if (status !== 'failed' && stopped.current !== null) {
          paused.current = Math.min(MAX_PAUSE, paused.current + Math.round((Date.now() - stopped.current) / 1000));
          stopped.current = null;
          setStoppedAt(null);
          change({ paused: paused.current });
        }
      },
    });
    player.current = p;
    p.start(readSpot(userId, id));
    return () => p.stop();
  }, [steps, first, over, change, userId, id]);
  // While the clock stands the server learns it from time to time: the page may be closed before the sound is back.
  useEffect(() => {
    if (stoppedAt === null || over) return;
    const tell = setInterval(() => change({ paused: Math.min(MAX_PAUSE, paused.current + Math.round((Date.now() - stoppedAt) / 1000)) }), RETRY_MS);
    return () => clearInterval(tell);
  }, [stoppedAt, over, change]);

  /* ---------- The clock ---------- */
  const now = useNow(1000);
  // oxlint-disable-next-line react/refs
  const stood = Math.min(MAX_PAUSE, paused.current + (stoppedAt === null ? 0 : Math.max(0, (now - stoppedAt) / 1000)));
  const left = secondsLeft(run.attempt.endsAt, now, loadedAt - new Date(run.now).getTime(), stood - run.paused);

  const finish = useCallback(
    (why: 'time' | 'learner') => {
      setEnding(why);
      handedIn.current = true;
      dropSpot(userId, id);
      addUnsent(userId, id, { finish: true });
      void flush();
    },
    [userId, id, flush],
  );
  const timeIsUp = left <= 0;
  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect
    if (timeIsUp && !over) finish('time');
  }, [timeIsUp, over, finish]);

  // oxlint-disable-next-line react/refs
  return {
    answers,
    text,
    topicIndex,
    place,
    connection,
    ending,
    left: Math.max(0, left),
    /** The clock stands: the recording did not load. */
    stopped: stoppedAt !== null && stood < MAX_PAUSE,
    soundLost: stoppedAt !== null,
    tenMinutes: left <= TEN_MINUTES,
    step: steps[recording.at],
    recording: recording.status,
    // oxlint-disable-next-line react/refs
    heardPart: player.current?.progress ?? 0,
    setAnswer: (item: string, value: string) => {
      setAnswers((a) => ({ ...a, [item]: value }));
      change({ answers: { [item]: value } });
    },
    setText: (value: string) => {
      setTextState(value);
      change({ text: value });
    },
    setTopic: (value: 0 | 1) => {
      setTopicState(value);
      change({ topicIndex: value });
    },
    setPlace: (value: number) => {
      setPlaceState(value);
      change({ place: value });
    },
    retrySound: () => player.current?.retry(),
    finish: () => finish('learner'),
    /** False: it did not work and can be tried again. An exam that is over already goes to its result. */
    abort: async (): Promise<boolean> => {
      try {
        await abortExam(id);
      } catch (e) {
        if (!(e instanceof ApiError) || e.status !== 409) return false;
        await send(userId, id);
        onClosed();
        return false;
      }
      dropUnsent(userId, id);
      dropSpot(userId, id);
      return true;
    },
  };
};
