import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { ElementMark, PictureDescriptionData } from '../../types';
import { pictureElements } from './elements';
import { useSettings } from '../../useSettings';
import { speak } from '../../speech';
import { ORAL_TIMES } from '../../speaking';
import { Button } from '../ui';
import { useTaskClock } from './useTaskClock';
import { TaskClockBar } from './TaskClockBar';
import { SelfCheck } from './SelfCheck';
import { Recorder } from './Recorder';
import { ListenButton } from './parts';

interface PictureRunnerProps {
  data: PictureDescriptionData;
  marks: ElementMark[] | undefined;
  onMarks: (marks: ElementMark[]) => void;
  onEnd?: () => void;
}

/** Task 2 in the mock exam: "Describe the picture", then three questions, all within 3 minutes (§7.3). */
export const PictureRunner: React.FC<PictureRunnerProps> = ({ data, marks, onMarks, onEnd }) => {
  const { t } = useSettings();
  const clock = useTaskClock(ORAL_TIMES.opis);
  const { start, phase } = clock;
  const [asked, setAsked] = useState(false);
  useEffect(() => {
    start();
    speak('Describe the picture.');
  }, [start]);
  const ended = phase === 'done' || phase === 'up';
  useEffect(() => {
    if (ended) onEnd?.();
  }, [ended, onEnd]);
  const questions = data.examQuestions.slice(0, 3);
  const ask = () => {
    setAsked(true);
    speak(questions[0]?.questionText ?? '');
  };

  return (
    <div className="grid gap-4">
      <TaskClockBar clock={clock} total={ORAL_TIMES.opis.total} inMock />
      <div className="grid gap-3 rounded-lg border border-line bg-surface p-5">
        <p className="flex items-center gap-2 text-base leading-6 text-ink">
          <span className="font-semibold">{t('speak.examiner')}:</span> Describe the picture.
        </p>
        <img src={data.imageSrc} alt={data.imageAlt} className="max-h-[420px] w-full rounded-lg border border-line object-cover" />
      </div>
      {asked ? (
        <ol className="grid gap-2" aria-live="polite">
          {questions.map((q, i) => (
            <li key={q.questionNumber} className="flex items-start gap-2 rounded-lg bg-hero px-3 py-2 text-base leading-6 text-ink">
              <span className="font-semibold">{i + 1}.</span>
              <span className="flex-1">{q.questionText}</span>
              <ListenButton text={q.questionText} />
            </li>
          ))}
        </ol>
      ) : (
        !ended && (
          <Button size="sm" className="justify-self-start" onClick={ask}>
            {t('speak.toQuestions')}
            <ArrowRight className="h-4 w-4" />
          </Button>
        )
      )}
      <Recorder />
      {ended && <SelfCheck elements={pictureElements(data, t)} marks={marks} onChange={onMarks} inMock />}
    </div>
  );
};
