import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { ElementMark, RolePlayTask } from '../../types';
import { useSettings } from '../../useSettings';
import { useProgress } from '../../useProgress';
import { speak } from '../../speech';
import { ORAL_TIMES } from '../../speaking';
import { withSpeaking } from '../../progressOps';
import { Button, Callout } from '../ui';
import { AssignButton } from '../schedule/AssignButton';
import { useTaskClock } from './useTaskClock';
import { TaskClockBar } from './TaskClockBar';
import { SelfCheck } from './SelfCheck';
import { Recorder } from './Recorder';
import { Dialogue, ListenButton, Phrases, Reveal, Requirements, TaskHeading } from './parts';

/** The card of task 1 as the candidate gets it ("Wersja dla zdającego"). */
export const RolePlayCard: React.FC<{ task: RolePlayTask }> = ({ task }) => {
  const { t } = useSettings();
  return (
    <div className="grid gap-4 rounded-lg border border-line bg-surface p-5">
      <p className="text-base leading-7 text-ink">{task.situationPl}</p>
      <div className="grid gap-2">
        <p className="text-sm leading-5 font-semibold text-ink-2">{t('speak.points')}</p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {task.elementsPl.map((e, i) => (
            <li key={i} className="rounded-lg border border-line-soft bg-hero px-4 py-3 text-center text-base leading-6 font-semibold text-ink">
              {e}
            </li>
          ))}
        </ul>
      </div>
      <p className="text-base leading-6 font-semibold text-ink">{t('speak.youStart')}</p>
    </div>
  );
};

/** The examiner's side: lines one by one, each read aloud, after the candidate's opening. */
const Conversation: React.FC<{ task: RolePlayTask }> = ({ task }) => {
  const { t } = useSettings();
  const [shown, setShown] = useState(0);
  const next = () => {
    const line = task.examinerLines[shown];
    if (!line) return;
    setShown(shown + 1);
    speak(line.text);
  };
  return (
    <div className="grid gap-2" aria-live="polite">
      <p className="rounded-lg bg-primary-tint/50 px-3 py-2 text-base leading-6 text-ink">
        <span className="font-semibold">{t('speak.you')}:</span> {t('speak.yourTurn')}
      </p>
      {task.examinerLines.slice(0, shown).map((l, i) => (
        <p key={i} className="flex items-start gap-2 rounded-lg bg-hero px-3 py-2 text-base leading-6 text-ink">
          <span className="font-semibold">{t('speak.examiner')}:</span>
          <span className="flex-1">{l.text}</span>
          <ListenButton text={l.text} />
        </p>
      ))}
      {shown < task.examinerLines.length ? (
        <Button size="sm" className="justify-self-start" onClick={next}>
          {t('speak.next')}
          <ArrowRight className="h-4 w-4" />
        </Button>
      ) : (
        <p className="text-sm leading-5 text-ink-2">{t('speak.linesEnd')}</p>
      )}
    </div>
  );
};

interface RunnerProps {
  task: RolePlayTask;
  marks: ElementMark[] | undefined;
  onMarks: (marks: ElementMark[]) => void;
  /** In the mock exam the clock starts at once, the self-check opens only when the task ends and there is no second try. */
  inMock?: boolean;
  /** The mock exam moves on when the time is up. */
  onEnd?: () => void;
}

/** Task 1 as in the exam: 30 s to read, the conversation within 4 minutes, a recording, the self-check (§7.2). */
export const RolePlayRunner: React.FC<RunnerProps> = ({ task, marks, onMarks, inMock, onEnd }) => {
  const clock = useTaskClock(ORAL_TIMES.rola);
  const { start } = clock;
  useEffect(() => {
    if (inMock) start();
  }, [inMock, start]);
  const ended = clock.phase === 'done' || clock.phase === 'up';
  useEffect(() => {
    if (ended) onEnd?.();
  }, [ended, onEnd]);
  const talking = clock.phase === 'answer' || ended || (!inMock && clock.phase === 'idle');

  return (
    <div className="grid gap-4">
      <TaskClockBar clock={clock} total={ORAL_TIMES.rola.total} inMock={inMock} />
      <RolePlayCard task={task} />
      {talking && <Conversation key={clock.phase === 'idle' ? 'practice' : 'timed'} task={task} />}
      <Recorder />
      {(!inMock || ended) && <SelfCheck elements={task.elementsPl} marks={marks} onChange={onMarks} inMock={inMock} />}
    </div>
  );
};

interface RolePlayViewProps {
  moduleId: string;
  moduleTitle: string;
  task: RolePlayTask | undefined;
}

/** The page of task 1 of a topic (#<topic>/rola). */
export const RolePlayView: React.FC<RolePlayViewProps> = ({ moduleId, moduleTitle, task }) => {
  const { t } = useSettings();
  const { getModule, updateModule } = useProgress();
  const marks = getModule(moduleId).speaking?.rola?.marks;

  return (
    <div className="grid gap-6 py-6">
      <TaskHeading kicker={`${t('speak.task1')} · ${moduleTitle}`} title={task?.title ?? t('speak.task1')} action={task && <AssignButton target={`${moduleId}/rola`} />} />
      {!task ? (
        <Callout>{t('speak.notReady')}</Callout>
      ) : (
        <>
          <RolePlayRunner task={task} marks={marks} onMarks={(m) => updateModule(moduleId, (p) => withSpeaking(p, 'rola', m))} />
          <Reveal label={t('speak.examinerRole')}>
            <p className="whitespace-pre-line rounded-lg bg-hero px-4 py-3 text-base leading-6 text-ink">{task.examinerRolePl}</p>
          </Reveal>
          <Reveal label={t('speak.model')}>
            <Dialogue lines={task.modelDialogue} />
          </Reveal>
          <Phrases phrases={task.usefulPhrases} />
          <Requirements ids={task.requirements} />
        </>
      )}
    </div>
  );
};
