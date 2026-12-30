import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ExamPlayer, unlockSound, type RecordingStatus } from '../exam/recording';
import { recordingSteps } from '../exam/recordingSteps';
import type { ExamRecording } from '../exam/types';

export type TrialSound = { status: 'idle' | RecordingStatus; play: 1 | 2; progress: number };

const TICK_MS = 500;

/** The one recording of the trial: heard twice from the learner's click to the end, whichever part is open. Cut off by closing the page, it starts again. */
export const useTrialRecording = (recording: readonly ExamRecording[], heard: boolean, onHeard: () => void) => {
  const steps = useMemo(() => recordingSteps(recording), [recording]);
  const [sound, setSound] = useState<TrialSound>({ status: heard ? 'done' : 'idle', play: 1, progress: 0 });
  const player = useRef<ExamPlayer>(undefined);
  const told = useRef(onHeard);
  useEffect(() => {
    told.current = onHeard;
  }, [onHeard]);
  useEffect(() => () => player.current?.stop(), []);

  const start = useCallback(() => {
    if (player.current) return player.current.retry();
    unlockSound();
    const p = new ExamPlayer(steps, 0, {
      heard: () => {},
      status: (status, at) => {
        setSound({ status, play: steps[at]?.play ?? 2, progress: p.progress });
        if (status === 'done') told.current();
      },
    });
    player.current = p;
    p.start();
  }, [steps]);

  const playing = sound.status === 'playing';
  useEffect(() => {
    if (!playing) return;
    const tick = setInterval(() => player.current && setSound((s) => ({ ...s, progress: player.current?.progress ?? s.progress })), TICK_MS);
    return () => clearInterval(tick);
  }, [playing]);

  return { sound, start };
};
