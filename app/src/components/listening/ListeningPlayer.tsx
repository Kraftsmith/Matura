import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2 } from 'lucide-react';
import type { Recording } from '../../types';
import { RecordingPlayer, canPlay, hasRecordedAudio } from '../../listeningAudio';
import { useSettings } from '../../useSettings';
import { Button, Callout } from '../ui';

export type ListeningMode = 'exam' | 'practice';

/** Silence between the two plays of a recording, and before the next recording. */
const BREAK_MS = 5000;
const NEXT_MS = 2500;

type ExamPhase = { kind: 'idle' } | { kind: 'reading'; left: number } | { kind: 'playing'; rec: number; pass: 1 | 2 } | { kind: 'break'; rec: number } | { kind: 'done' };

const wait = (ms: number, alive: () => boolean) =>
  new Promise<boolean>((resolve) => {
    setTimeout(() => resolve(alive()), ms);
  });

/**
 * Exam mode: time to read the items, then every recording twice with a break, with no pause or rewind, as in the
 * exam (Informator 2024/2025, s. 15; Informacja CKE 2026/2027, pkt 2.3.1). Plays once per mount: the card remounts
 * it on "Spróbuj ponownie". Practice mode: any recording, any number of times, pause, 5 s back, 0.75×.
 */
export const ListeningPlayer: React.FC<{ recordings: Recording[]; mode: ListeningMode; readingSeconds: number; onLine?: (recordingId: string, line: number) => void }> = ({
  recordings,
  mode,
  readingSeconds,
  onLine,
}) => {
  const { t } = useSettings();
  const playable = recordings.every(canPlay);
  const recorded = recordings.every(hasRecordedAudio);

  return (
    <div className="grid gap-3 rounded-lg bg-hero p-4">
      {!playable ? (
        <Callout>{t('listen.noAudio')}</Callout>
      ) : mode === 'exam' ? (
        <ExamPlayer recordings={recordings} readingSeconds={readingSeconds} onLine={onLine} />
      ) : (
        <PracticePlayer recordings={recordings} onLine={onLine} />
      )}
      {playable && !recorded && <p className="text-sm leading-5 text-ink-2">{t('listen.browserVoice')}</p>}
    </div>
  );
};

const ExamPlayer: React.FC<{ recordings: Recording[]; readingSeconds: number; onLine?: (recordingId: string, line: number) => void }> = ({ recordings, readingSeconds, onLine }) => {
  const { t } = useSettings();
  const [phase, setPhase] = useState<ExamPhase>({ kind: 'idle' });
  const alive = useRef(true);
  const player = useRef<RecordingPlayer | undefined>(undefined);
  const skipReading = useRef<() => void>(() => {});
  const onLineRef = useRef(onLine);
  useEffect(() => {
    onLineRef.current = onLine;
  });

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      player.current?.stop();
    };
  }, []);

  const playAll = async () => {
    for (let rec = 0; rec < recordings.length; rec++) {
      for (const pass of [1, 2] as const) {
        if (!alive.current) return;
        setPhase({ kind: 'playing', rec, pass });
        const p = new RecordingPlayer(recordings[rec]);
        p.onLine = (line) => onLineRef.current?.(recordings[rec].id, line);
        player.current = p;
        if ((await p.play()) === 'stopped') return;
        if (pass === 1) {
          setPhase({ kind: 'break', rec });
          if (!(await wait(BREAK_MS, () => alive.current))) return;
        }
      }
      if (rec < recordings.length - 1 && !(await wait(NEXT_MS, () => alive.current))) return;
    }
    if (alive.current) setPhase({ kind: 'done' });
  };

  const start = () => {
    let left = readingSeconds;
    setPhase({ kind: 'reading', left });
    const timer = setInterval(() => {
      left -= 1;
      if (!alive.current) clearInterval(timer);
      else if (left <= 0) skipReading.current();
      else setPhase({ kind: 'reading', left });
    }, 1000);
    skipReading.current = () => {
      clearInterval(timer);
      skipReading.current = () => {};
      void playAll();
    };
  };

  const label = (rec: number) => recordings[rec].label ?? `${rec + 1}`;

  if (phase.kind === 'idle') {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <Button size="sm" onClick={start}>
          <Play className="h-4 w-4" />
          {t('listen.start')}
        </Button>
        <p className="text-sm leading-5 text-ink-2">{t('listen.examHint')}</p>
      </div>
    );
  }
  if (phase.kind === 'reading') {
    return (
      <div className="flex flex-wrap items-center gap-3" aria-live="polite">
        <p className="text-base leading-6 font-semibold text-ink tabular-nums">{t('listen.reading', { s: phase.left })}</p>
        <Button size="sm" variant="secondary" onClick={() => skipReading.current()}>
          {t('listen.ready')}
        </Button>
      </div>
    );
  }
  if (phase.kind === 'done') return <p className="text-base leading-6 text-ink">{t('listen.finished')}</p>;
  return (
    <p className="flex items-center gap-2 text-base leading-6 font-semibold text-ink" aria-live="polite">
      <Volume2 className={`h-5 w-5 ${phase.kind === 'playing' ? 'text-primary' : 'text-ink-3'}`} aria-hidden />
      {label(phase.rec)} · {phase.kind === 'playing' ? t('listen.playsLeft', { n: phase.pass }) : t('listen.break')}
    </p>
  );
};

const PracticePlayer: React.FC<{ recordings: Recording[]; onLine?: (recordingId: string, line: number) => void }> = ({ recordings, onLine }) => {
  const { t } = useSettings();
  const [active, setActive] = useState<{ rec: number; paused: boolean } | null>(null);
  const [slow, setSlow] = useState(false);
  const player = useRef<RecordingPlayer | undefined>(undefined);
  const onLineRef = useRef(onLine);
  useEffect(() => {
    onLineRef.current = onLine;
  });

  useEffect(() => () => player.current?.stop(), []);

  const play = (rec: number) => {
    if (active?.rec === rec && player.current) {
      if (active.paused) player.current.resume();
      else player.current.pause();
      setActive({ rec, paused: !active.paused });
      return;
    }
    player.current?.stop();
    const p = new RecordingPlayer(recordings[rec], slow ? 0.75 : 1);
    p.onLine = (line) => onLineRef.current?.(recordings[rec].id, line);
    player.current = p;
    setActive({ rec, paused: false });
    void p.play().then((end) => {
      if (end === 'ended' && player.current === p) setActive(null);
    });
  };

  const toggleSlow = () => {
    const next = !slow;
    setSlow(next);
    player.current?.setRate(next ? 0.75 : 1);
  };

  return (
    <div className="grid gap-3">
      <p className="text-sm leading-5 text-ink-2">{t('listen.practiceHint')}</p>
      <ul className="grid gap-2">
        {recordings.map((r, i) => {
          const on = active?.rec === i;
          return (
            <li key={r.id} className="flex flex-wrap items-center gap-2">
              <Button size="sm" variant={on ? 'primary' : 'secondary'} onClick={() => play(i)} aria-label={`${on && !active?.paused ? t('listen.pause') : t('listen.play')}: ${r.label ?? i + 1}`}>
                {on && !active?.paused ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {r.label ?? `${i + 1}`}
              </Button>
              {on && (
                <Button size="sm" variant="ghost" onClick={() => player.current?.back()}>
                  <RotateCcw className="h-4 w-4" />
                  {t('listen.back')}
                </Button>
              )}
            </li>
          );
        })}
      </ul>
      <label className="flex cursor-pointer items-center gap-2 text-sm leading-5 text-ink">
        <input type="checkbox" checked={slow} onChange={toggleSlow} className="h-4 w-4 accent-primary" />
        {t('listen.slow')}
      </label>
    </div>
  );
};
