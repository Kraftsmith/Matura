import React from 'react';
import { Clock, Play, RotateCcw, Square } from 'lucide-react';
import { Button } from '../ui';
import { useSettings } from '../../useSettings';
import { clock as fmt } from '../../speaking';
import type { TaskClock } from './useTaskClock';

interface TaskClockBarProps {
  clock: TaskClock;
  /** The whole task's limit in seconds, shown before the start. */
  total: number;
  /** The mock exam starts the clock itself and gives no second try. */
  inMock?: boolean;
}

/** The timer of an oral task: reading time first (tasks 1 and 3), then the rest of the limit for speaking. */
export const TaskClockBar: React.FC<TaskClockBarProps> = ({ clock, total, inMock }) => {
  const { t } = useSettings();
  const { phase } = clock;
  const low = phase === 'answer' && clock.totalLeft <= 30;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-hero px-4 py-3" role="timer" aria-live="off">
      <div className="flex items-center gap-2.5">
        <Clock className="h-5 w-5 text-ink-2" aria-hidden />
        <div className="grid">
          <span className="text-sm leading-5 text-ink-2">
            {phase === 'read' ? t('speak.readTime') : phase === 'up' ? t('speak.timeUp') : t('speak.answerTime')}
          </span>
          <span className={`text-2xl leading-8 font-semibold tabular-nums ${low ? 'text-error' : 'text-ink'}`}>
            {phase === 'idle' ? fmt(total) : phase === 'read' ? fmt(clock.readLeft) : fmt(clock.totalLeft)}
          </span>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {phase === 'idle' && !inMock && (
          <Button size="sm" onClick={clock.start}>
            <Play className="h-4 w-4" />
            {t('speak.startTask')}
          </Button>
        )}
        {phase === 'read' && (
          <Button size="sm" onClick={clock.skipRead}>
            {t('speak.start')}
          </Button>
        )}
        {phase === 'answer' && (
          <Button size="sm" variant="secondary" onClick={clock.finish}>
            <Square className="h-4 w-4" />
            {t('speak.finish')}
          </Button>
        )}
        {(phase === 'done' || phase === 'up' || phase === 'answer' || phase === 'read') && !inMock && (
          <Button size="sm" variant="ghost" onClick={clock.reset}>
            <RotateCcw className="h-4 w-4" />
            {t('speak.again')}
          </Button>
        )}
      </div>
    </div>
  );
};
