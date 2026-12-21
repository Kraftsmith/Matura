import { useCallback, useEffect, useState } from 'react';

/** Where a timed oral task is: not started, reading the card, speaking, finished by the learner, or out of time. */
export type ClockPhase = 'idle' | 'read' | 'answer' | 'done' | 'up';

export interface TaskClock {
  phase: ClockPhase;
  /** Seconds left of the reading time (phase 'read'). */
  readLeft: number;
  /** Seconds left of the whole task: the reading time counts in it, as in the exam. */
  totalLeft: number;
  start: () => void;
  /** "Zaczynam": the learner ends the reading time early. */
  skipRead: () => void;
  /** "Kończę": the learner ends the task. */
  finish: () => void;
  reset: () => void;
}

/**
 * The time of one oral task (Informator 2024/2025, s. 9–10): an optional reading time, then speaking, both inside
 * one limit. Counts from the start time, so a tab in the background does not slow it down.
 */
export const useTaskClock = (times: { read: number; total: number }, onUp?: () => void): TaskClock => {
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [readSkippedAt, setReadSkippedAt] = useState<number | null>(null);
  const [finishedAt, setFinishedAt] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());

  const running = startedAt !== null && finishedAt === null;
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(id);
  }, [running]);

  const end = finishedAt ?? now;
  const elapsed = startedAt === null ? 0 : Math.floor((end - startedAt) / 1000);
  const totalLeft = Math.max(0, times.total - elapsed);
  const readLeft = Math.max(0, times.read - elapsed);
  const reading = times.read > 0 && readSkippedAt === null && elapsed < times.read;

  let phase: ClockPhase = 'idle';
  if (startedAt !== null) phase = finishedAt !== null ? 'done' : totalLeft === 0 ? 'up' : reading ? 'read' : 'answer';

  useEffect(() => {
    if (phase === 'up') onUp?.();
  }, [phase, onUp]);

  const start = useCallback(() => {
    const t = Date.now();
    setStartedAt(t);
    setNow(t);
    setReadSkippedAt(null);
    setFinishedAt(null);
  }, []);
  const skipRead = useCallback(() => setReadSkippedAt(Date.now()), []);
  const finish = useCallback(() => setFinishedAt(Date.now()), []);
  const reset = useCallback(() => {
    setStartedAt(null);
    setReadSkippedAt(null);
    setFinishedAt(null);
  }, []);

  return { phase, readLeft, totalLeft, start, skipRead, finish, reset };
};
