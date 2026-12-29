import React, { useEffect, useRef, useState } from 'react';
import { Headphones, TriangleAlert, Volume2 } from 'lucide-react';
import type { ExamItem, ExamTask } from '../../exam/types';
import { pluralForm } from '../../i18n';
import { TRIAL_PARTS, type Attempt } from '../../trial/attempt';
import type { PublicTrial, TrialPart } from '../../trial/types';
import { numberList } from '../../trial/words';
import { useTrialRecording, type TrialSound } from '../../trial/useTrialRecording';
import { useSettings } from '../../useSettings';
import { Button, Dialog } from '../ui';
import { PAGE_TITLE, TrialPage } from './TrialShell';

interface RunProps {
  trial: PublicTrial;
  attempt: Attempt;
  onAnswer: (id: string, letter: string) => void;
  onPart: (part: TrialPart) => void;
  onHeard: () => void;
  onFinish: () => void;
}

const LETTERS = 'ABCD';

/** The exam: three parts in any order. Nothing here says what is right. */
export const TrialRun: React.FC<RunProps> = ({ trial, attempt, onAnswer, onPart, onHeard, onFinish }) => {
  const { t } = useSettings();
  const { sound, start } = useTrialRecording(trial.recording, attempt.heard, onHeard);
  const [asking, setAsking] = useState(false);
  const { answers, part } = attempt;
  const items = trial.tasks.flatMap((task) => task.items.map((item) => ({ item, part: task.part })));
  const numberOf = (id: string) => items.findIndex((x) => x.item.id === id) + 1;
  const blank = items.filter((x) => !answers[x.item.id]);
  const done = items.length - blank.length;
  const task = trial.tasks.find((x) => x.part === part) as ExamTask;
  const next = TRIAL_PARTS[TRIAL_PARTS.indexOf(part) + 1];

  // A new part opens at its top, and a screen reader hears its name.
  const heading = useRef<HTMLHeadingElement>(null);
  const shown = useRef(part);
  useEffect(() => {
    if (shown.current === part) return;
    shown.current = part;
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [part]);

  const list = blank.map((x) => numberOf(x.item.id));
  const listed = numberList(list, t('trial.and'));
  const questions = (columns: string, row?: boolean) => (
    <ul className="divide-y divide-line-soft">
      {task.items.map((item) => (
        <Question key={item.id} n={numberOf(item.id)} item={item} chosen={answers[item.id]} columns={columns} row={row} onPick={(letter) => onAnswer(item.id, letter)} />
      ))}
    </ul>
  );

  return (
    <TrialPage
      header={
        <header className="sticky top-0 z-10 bg-surface shadow-card">
          <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-8">
            <b className="text-lg font-semibold">{t('trial.title')}</b>
            <span role="status" className="tabular-nums">
              <b className="font-semibold">{t('trial.count', { n: done })}</b>
              <span className="text-ink-2">{t('trial.left', { n: blank.length })}</span>
            </span>
          </div>
          <nav aria-label={t('trial.partsNav')} className="no-scrollbar flex overflow-x-auto border-t border-line-soft px-1.5 sm:px-4">
            {TRIAL_PARTS.map((p) => {
              const own = items.filter((x) => x.part === p);
              return (
                <button
                  key={p}
                  type="button"
                  aria-current={p === part ? 'page' : undefined}
                  onClick={() => onPart(p)}
                  className={`shrink-0 cursor-pointer border-b-[3px] px-2.5 py-3 whitespace-nowrap focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary sm:px-4 ${p === part ? 'border-primary font-semibold' : 'border-transparent'}`}
                >
                  {p === 'language' ? (
                    <>
                      <span className="sm:hidden">{t('trial.languageShort')}</span>
                      <span className="max-sm:hidden">{t('trial.language')}</span>
                    </>
                  ) : (
                    t(`trial.${p}`)
                  )}{' '}
                  <span className="font-normal text-ink-2 tabular-nums">
                    {own.filter((x) => answers[x.item.id]).length}/{own.length}
                  </span>
                </button>
              );
            })}
          </nav>
        </header>
      }
    >
      <main className={`mx-auto grid gap-6 px-4 pt-6 pb-16 sm:px-8 sm:pt-8 ${part === 'reading' ? 'max-w-[1264px]' : 'max-w-[960px]'}`}>
        <h1 ref={heading} tabIndex={-1} className={PAGE_TITLE}>
          {t(`trial.head.${part}`)}
        </h1>
        {(part === 'listening' || sound.status === 'failed' || sound.status === 'blocked') && <Sound sound={sound} onStart={start} />}
        {part === 'listening' && (
          <section className="card p-6 sm:p-8">
            <Instruction task={task} />
            {questions('min-[901px]:grid-cols-3')}
          </section>
        )}
        {part === 'reading' && (
          <div className="grid items-start gap-6 min-[901px]:grid-cols-2">
            <section className="card p-6 min-[901px]:sticky min-[901px]:top-36 min-[901px]:max-h-[calc(100vh-10rem)] min-[901px]:overflow-y-auto sm:p-8" lang="en">
              <h2 className="mb-4 text-2xl leading-8 font-semibold heading-tight">{task.texts?.[0].title}</h2>
              <div className="grid gap-4 text-lg leading-[30px]">
                {task.texts?.[0].body.split('\n\n').map((p) => <p key={p}>{p}</p>)}
              </div>
            </section>
            <section className="card p-6 sm:p-8">
              <Instruction task={task} />
              {questions('')}
            </section>
          </div>
        )}
        {part === 'language' && (
          <section className="card p-6 sm:p-8">
            <Instruction task={task} />
            <div lang="en" className="mt-4 mb-3 grid gap-3 text-lg leading-[34px]">
              {task.texts?.[0].body.split('\n\n').map((p) => (
                <p key={p}>
                  {p.split(/\[\[([\d.]+)\]\]/).map((bit, i) =>
                    i % 2 ? (
                      <b key={bit} className="inline-block min-w-16 border-b-2 border-ink-2 px-2 text-center font-semibold">
                        {numberOf(bit)}
                      </b>
                    ) : (
                      bit
                    ),
                  )}
                </p>
              ))}
            </div>
            <div className="border-t border-line-soft">{questions('min-[901px]:grid-cols-3', true)}</div>
          </section>
        )}
        <div className="flex justify-end">
          <Button className="w-full sm:w-auto sm:min-w-60" onClick={() => (next ? onPart(next) : blank.length ? setAsking(true) : onFinish())}>
            {t(next === 'reading' ? 'trial.next.reading' : next ? 'trial.next.language' : 'trial.finish')}
          </Button>
        </div>
      </main>
      {asking && (
        <Dialog
          title={t(`trial.blank${pluralForm(blank.length)}`, { n: blank.length })}
          onClose={() => setAsking(false)}
          footer={
            <>
              <Button
                onClick={() => {
                  setAsking(false);
                  onPart(blank[0].part);
                }}
              >
                {t('trial.backToQuestions')}
              </Button>
              <Button variant="secondary" onClick={onFinish}>
                {t('trial.finishAnyway')}
              </Button>
            </>
          }
        >
          <p>{t(blank.length === 1 ? 'trial.blankWhich1' : 'trial.blankWhich', { list: listed })}</p>
        </Dialog>
      )}
    </TrialPage>
  );
};

const Instruction: React.FC<{ task: ExamTask }> = ({ task }) => (
  <p lang="pl" className="mb-1 max-w-[70ch] text-ink-2">
    {task.instructionPl}
  </p>
);

const Question: React.FC<{ n: number; item: ExamItem; chosen?: string; columns: string; row?: boolean; onPick: (letter: string) => void }> = ({ n, item, chosen, columns, row, onPick }) => {
  const { t } = useSettings();
  return (
    <li className={row ? 'flex items-center gap-3 py-4' : 'py-5'}>
      {row ? (
        <b className="w-6 shrink-0 text-lg leading-[26px] font-semibold">{n}</b>
      ) : (
        <p lang="en" className="mb-3 text-lg leading-[26px]">
          <b className="mr-2.5 font-semibold">{n}</b>
          {item.prompt}
        </p>
      )}
      <div role="group" aria-label={t('trial.question', { n })} className={`grid flex-1 gap-2 ${columns}`}>
        {item.options?.map((option, i) => {
          const letter = LETTERS[i];
          const on = chosen === letter;
          return (
            <button
              key={letter}
              type="button"
              lang="en"
              aria-pressed={on}
              onClick={() => onPick(letter)}
              className={`flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-lg border px-4 py-[11px] text-left transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${on ? 'border-primary bg-primary-tint' : 'border-[#8E9193] bg-surface'}`}
            >
              <b className="font-semibold">{letter}</b>
              <span>{option}</span>
            </button>
          );
        })}
      </div>
    </li>
  );
};

const PANEL = 'flex gap-4 rounded-2xl bg-primary-tint px-6 py-5';

const Sound: React.FC<{ sound: TrialSound; onStart: () => void }> = ({ sound, onStart }) => {
  const { t } = useSettings();
  if (sound.status === 'done') {
    return (
      <p role="status" className={`${PANEL} items-center`}>
        <Volume2 aria-hidden className="h-6 w-6 shrink-0 text-primary" />
        {t('exam.soundOver')}
      </p>
    );
  }
  if (sound.status === 'playing' || sound.status === 'reading') {
    return (
      <div className={`${PANEL} items-center`}>
        <Volume2 aria-hidden className="h-6 w-6 shrink-0 text-primary" />
        <div className="min-w-0 flex-1">
          <p role="status" className="mb-2">
            <b className="font-semibold">{t('trial.recording')}</b>, {t(sound.play === 1 ? 'exam.play1' : 'exam.play2')}
          </p>
          <span aria-hidden className="block h-1.5 overflow-hidden rounded-full bg-surface">
            <span className="block h-full rounded-full bg-primary" style={{ width: `${Math.round(sound.progress * 100)}%` }} />
          </span>
        </div>
      </div>
    );
  }
  const failed = sound.status === 'failed';
  return (
    <div className={`${PANEL} flex-col sm:flex-row sm:items-center sm:justify-between`}>
      <span className="flex gap-4" role={sound.status === 'idle' ? undefined : 'status'}>
        {failed ? <TriangleAlert aria-hidden className="h-6 w-6 shrink-0 text-warning" /> : <Headphones aria-hidden className="h-6 w-6 shrink-0 text-primary" />}
        {sound.status === 'idle' ? (
          <span>
            <b className="block font-semibold">{t('trial.readFirst')}</b>
            {t('trial.twice')}
          </span>
        ) : (
          t(failed ? 'exam.soundLost' : 'trial.soundBlocked')
        )}
      </span>
      <Button className="shrink-0" onClick={onStart}>
        {t(failed ? 'trial.retry' : 'trial.play')}
      </Button>
    </div>
  );
};
