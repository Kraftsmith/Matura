import React, { useCallback, useEffect, useState } from 'react';
import { ArrowRight, ImageOff } from 'lucide-react';
import type { ElementMark, StimulusOption, StimulusTask } from '../../types';
import { useSettings } from '../../useSettings';
import { useProgress } from '../../useProgress';
import { speak } from '../../speech';
import { ORAL_TIMES, pickTwoQuestions } from '../../speaking';
import { withSpeaking } from '../../progressOps';
import { Button, Callout } from '../ui';
import { AssignButton } from '../schedule/AssignButton';
import { ImageLightbox } from '../ImageLightbox';
import { useTaskClock } from './useTaskClock';
import { TaskClockBar } from './TaskClockBar';
import { SelfCheck } from './SelfCheck';
import { Recorder } from './Recorder';
import { ListenButton, Phrases, Reveal, Requirements, TaskHeading } from './parts';

/** One picture of task 3; while the file is missing, a placeholder with its description. */
export const Picture: React.FC<{ option: StimulusOption; n: number }> = ({ option, n }) => {
  const { t } = useSettings();
  const [missing, setMissing] = useState(false);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <figure className="grid gap-2">
      <figcaption className="text-sm leading-5 font-semibold text-ink">{t('speak.photo', { n })}</figcaption>
      {missing ? (
        <div className="grid aspect-[3/2] place-content-center gap-2 rounded-lg border border-dashed border-line bg-hero p-4 text-center">
          <ImageOff className="mx-auto h-6 w-6 text-ink-3" aria-hidden />
          <span className="text-sm leading-5 font-semibold text-ink-2">{t('speak.imageSoon')}</span>
          <span className="text-sm leading-5 text-ink-2">{option.alt}</span>
        </div>
      ) : (
        <button type="button" onClick={() => setOpen(true)} className="cursor-zoom-in overflow-hidden rounded-lg border border-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
          <img src={option.image} alt={option.alt} onError={() => setMissing(true)} className="aspect-[3/2] w-full object-cover" loading="lazy" />
        </button>
      )}
      {!missing && <ImageLightbox isOpen={open} src={option.image} alt={option.alt} caption={option.alt} onClose={close} />}
    </figure>
  );
};

/** The card of task 3 as the candidate gets it: the situation, the two bullets, three pictures. */
export const StimulusCard: React.FC<{ task: StimulusTask }> = ({ task }) => {
  const { t } = useSettings();
  return (
    <div className="grid gap-4 rounded-lg border border-line bg-surface p-5">
      <div className="grid gap-2 text-base leading-7 text-ink">
        <p>{t('speak.lookAt')}</p>
        <p>{task.instructionPl}</p>
        <ul className="list-disc pl-5">
          {task.bulletsPl.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {task.options.map((o, i) => (
          <Picture key={o.image} option={o} n={i + 1} />
        ))}
      </div>
    </div>
  );
};

interface RunnerProps {
  task: StimulusTask;
  marks: ElementMark[] | undefined;
  onMarks: (marks: ElementMark[]) => void;
  inMock?: boolean;
  onEnd?: () => void;
}

/** Task 3 as in the exam: a minute to read, the choice and two of the four questions within 5 minutes (§7.4). */
export const StimulusRunner: React.FC<RunnerProps> = ({ task, marks, onMarks, inMock, onEnd }) => {
  const { t } = useSettings();
  const clock = useTaskClock(ORAL_TIMES.material);
  const { start, phase } = clock;
  const [asked, setAsked] = useState(false);
  // A new pair after "Od nowa", as a different examiner might ask.
  const [pair, setPair] = useState(() => pickTwoQuestions());
  useEffect(() => {
    if (inMock) start();
  }, [inMock, start]);
  const reset = clock.reset;
  const again = useCallback(() => {
    reset();
    setAsked(false);
    setPair(pickTwoQuestions());
  }, [reset]);
  const ended = phase === 'done' || phase === 'up';
  useEffect(() => {
    if (ended) onEnd?.();
  }, [ended, onEnd]);

  const questions = pair.map((i) => task.questions[i]);
  const ask = () => {
    setAsked(true);
    speak(questions[0]);
  };
  const elements = [t('speak.choice'), t('speak.rejection'), `${t('speak.question', { n: 1 })}: ${questions[0]}`, `${t('speak.question', { n: 2 })}: ${questions[1]}`];
  const speaking = phase === 'answer' || ended || (!inMock && phase === 'idle');

  return (
    <div className="grid gap-4">
      <TaskClockBar clock={{ ...clock, reset: again }} total={ORAL_TIMES.material.total} inMock={inMock} />
      <StimulusCard task={task} />
      {speaking &&
        (asked ? (
          <section className="grid gap-2" aria-live="polite">
            <h3 className="text-lg leading-7 font-semibold text-ink">{t('speak.questions')}</h3>
            <ol className="grid gap-2">
              {questions.map((q, i) => (
                <li key={q} className="flex items-start gap-2 rounded-lg bg-hero px-3 py-2 text-base leading-6 text-ink">
                  <span className="font-semibold">{i + 1}.</span>
                  <span className="flex-1">{q}</span>
                  <ListenButton text={q} />
                </li>
              ))}
            </ol>
            <p className="text-sm leading-5 text-ink-2">{t('speak.questionsNote')}</p>
          </section>
        ) : (
          <Button size="sm" className="justify-self-start" onClick={ask}>
            {t('speak.toQuestions')}
            <ArrowRight className="h-4 w-4" />
          </Button>
        ))}
      <Recorder />
      {(!inMock || ended) && <SelfCheck elements={elements} marks={marks} onChange={onMarks} inMock={inMock} />}
    </div>
  );
};

interface StimulusViewProps {
  moduleId: string;
  moduleTitle: string;
  task: StimulusTask | undefined;
}

/** The page of task 3 of a topic (#<topic>/material). */
export const StimulusView: React.FC<StimulusViewProps> = ({ moduleId, moduleTitle, task }) => {
  const { t } = useSettings();
  const { getModule, updateModule } = useProgress();
  const marks = getModule(moduleId).speaking?.material?.marks;

  return (
    <div className="grid gap-6 py-6">
      <TaskHeading kicker={`${t('speak.task3')} · ${moduleTitle}`} title={task?.title ?? t('speak.task3')} action={task && <AssignButton target={`${moduleId}/material`} />} />
      {!task ? (
        <Callout>{t('speak.notReady')}</Callout>
      ) : (
        <>
          <StimulusRunner task={task} marks={marks} onMarks={(m) => updateModule(moduleId, (p) => withSpeaking(p, 'material', m))} />
          <Reveal label={t('speak.modelAnswer')}>
            <div className="grid gap-3 rounded-lg bg-hero px-4 py-3 text-base leading-6 text-ink">
              <p className="font-semibold">{t('speak.chosen', { n: task.modelAnswer.chosen + 1 })}</p>
              <ModelPart title={t('speak.choice')} text={task.modelAnswer.choice} />
              <ModelPart title={t('speak.rejection')} text={task.modelAnswer.rejection} />
              {task.questions.map((q, i) => (
                <ModelPart key={q} title={`${t('speak.question', { n: i + 1 })}: ${q}`} text={task.modelAnswer.answers[i]} />
              ))}
            </div>
          </Reveal>
          <Phrases phrases={task.usefulPhrases} />
          <Requirements ids={task.requirements} />
        </>
      )}
    </div>
  );
};

const ModelPart: React.FC<{ title: string; text: string }> = ({ title, text }) => (
  <div className="grid gap-1">
    <div className="flex items-start justify-between gap-2">
      <span className="text-sm leading-5 font-semibold text-ink-2">{title}</span>
      <ListenButton text={text} />
    </div>
    <p>{text}</p>
  </div>
);
