import React, { useEffect, useRef, useState } from 'react';
import { Headphones, Square, Volume2 } from 'lucide-react';
import { ApiError } from '../../accountApi';
import { formatPrice, planById } from '../../data/access';
import { startExam } from '../../exam/api';
import { unlockSound } from '../../exam/recording';
import { LEVEL_FACTS, PARTS, WRITING_WORDS } from '../../exam/facts';
import type { ExamHome, PaperCard } from '../../exam/types';
import { isGuest } from '../../guest/guestUser';
import { sampleFile } from '../../listeningAudio';
import { usePaywallHit } from '../../paywallHit';
import { useSettings } from '../../useSettings';
import { useUser } from '../../useUser';
import { Button, buttonClass } from '../ui';
import { ExamHeader } from './ExamShell';

const SoundCheck: React.FC = () => {
  const { t } = useSettings();
  const audio = useRef<HTMLAudioElement | null>(null);
  const [state, setState] = useState<'idle' | 'on' | 'failed'>('idle');
  useEffect(() => () => audio.current?.pause(), []);
  const toggle = () => {
    audio.current?.pause();
    if (state === 'on') return setState('idle');
    const file = sampleFile();
    if (!file) return setState('failed');
    const next = new Audio(file);
    audio.current = next;
    next.onended = () => setState('idle');
    next.onerror = () => setState('failed');
    setState('on');
    next.play().catch(() => audio.current === next && setState((s) => (s === 'on' ? 'failed' : s)));
  };
  const Icon = state === 'on' ? Square : Volume2;
  return (
    <section className="card p-6">
      <h2 className="text-xl leading-7 font-semibold">{t('exam.sound')}</h2>
      <div className="mt-3 flex items-center gap-4">
        <button
          type="button"
          onClick={toggle}
          aria-label={t(state === 'on' ? 'exam.soundStop' : 'exam.soundPlay')}
          className="grid h-14 w-14 shrink-0 cursor-pointer place-items-center rounded-full bg-primary-tint text-primary hover:bg-primary-tint-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <Icon aria-hidden className="h-6 w-6" />
        </button>
        <p role="status" className="text-base leading-6">
          {t(state === 'failed' ? 'exam.soundFailed' : 'exam.soundText')}
        </p>
      </div>
    </section>
  );
};

/** #egzamin/p1: what waits in the paper and the button that starts the clock. */
/** What a paper that takes a subscription says instead of the button to start it. */
const ClosedExam: React.FC<{ paperId: string }> = ({ paperId }) => {
  const { t } = useSettings();
  const { user } = useUser();
  usePaywallHit(paperId);
  const plan = planById(user.role === 'teacher' ? 'teacher' : 'student');
  return (
    <>
      <p>{t('exam.price', { price: formatPrice(plan?.monthly ?? 0) })}</p>
      <a href="/cennik" className={buttonClass()}>
        {t('closed.pricing')}
      </a>
    </>
  );
};

export const ExamStartPage: React.FC<{ paper: PaperCard; home: ExamHome }> = ({ paper, home }) => {
  const { t } = useSettings();
  const { user } = useUser();
  const guest = isGuest(user);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<'exam.startFailed' | 'exam.tooMany'>();
  const { parts, points, threshold } = LEVEL_FACTS[paper.level];
  const running = home.attempts.find((a) => a.paperId === paper.id && a.state === 'open');
  const before = home.attempts.some((a) => a.paperId === paper.id && a.state === 'done');

  const start = async () => {
    unlockSound();
    setBusy(true);
    setError(undefined);
    try {
      const run = await startExam(paper.id);
      window.location.hash = `egzamin/proba/${run.attempt.id}`;
    } catch (e) {
      setBusy(false);
      setError(e instanceof ApiError && e.status === 429 ? 'exam.tooMany' : 'exam.startFailed');
    }
  };

  const min = paper.minutes;
  return (
    <div className="grid gap-8">
      <ExamHeader title={t('exam.paper', { n: paper.number })} note={t(`exam.written.${paper.level}`)} />
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="grid gap-4">
          <section className="card p-6">
            <h2 className="text-xl leading-7 font-semibold">{t('exam.contents')}</h2>
            <dl className="mt-2">
              {PARTS.map((part) => {
                const own = paper.parts.find((p) => p.part === part);
                return (
                  <div key={part} className="grid grid-cols-[minmax(0,1fr)_auto] border-b border-line-soft py-3 text-base leading-6">
                    <dt className="font-semibold">{t(`exam.part.${part}`)}</dt>
                    <dd className="row-span-2 tabular-nums">{t('exam.pts', { n: parts[part] })}</dd>
                    <dd className="text-sm leading-5 text-ink-2">
                      {own ? t('exam.partSize', { tasks: own.tasks, items: own.items }) : `${paper.writingTypes.length > 1 ? t('exam.oneOfTwo') : paper.writingTypes[0]}, ${t('exam.words', { range: WRITING_WORDS[paper.level] })}`}
                    </dd>
                  </div>
                );
              })}
              <div className="flex justify-between gap-3 border-t border-ink pt-3 text-base leading-6 font-semibold">
                <dt>{t('exam.total')}</dt>
                <dd>{threshold === null ? t('exam.pts', { n: points }) : t('exam.totalPts', { n: points, k: threshold })}</dd>
              </div>
            </dl>
          </section>
          <section className="card p-6">
            <h2 className="text-xl leading-7 font-semibold">{t('exam.rules')}</h2>
            <ul className="mt-2 grid list-disc gap-2 pl-5 text-base leading-6">
              <li>{t('exam.rule1')}</li>
              <li>{t('exam.rule2')}</li>
              <li>{t('exam.rule3')}</li>
              <li>{t('exam.rule4', { min })}</li>
              {paper.ai && <li>{t('ai.notice')}</li>}
            </ul>
          </section>
        </div>
        <div className="grid gap-4">
          {paper.open && <SoundCheck />}
          <section className="card grid gap-3 p-6 text-base leading-6">
            {paper.open ? (
              <>
                <p className="flex gap-3">
                  <Headphones aria-hidden className="h-6 w-6 shrink-0 text-ink-2" />
                  {t('exam.need', { min })}
                </p>
                {before && !running && <p>{t('exam.firstCounts')}</p>}
                {error && <p role="alert">{t(error)}</p>}
                {running ? (
                  <a href={`#egzamin/proba/${running.id}`} className={buttonClass()}>
                    {t('exam.continue')}
                  </a>
                ) : (
                  <Button onClick={start} disabled={busy}>
                    {t('exam.startNow')}
                  </Button>
                )}
                <p className="text-sm leading-5 text-ink-2">{t(running ? 'exam.runsOn' : 'exam.clockStarts')}</p>
              </>
            ) : guest && paper.free ? (
              <>
                <p>{t('exam.whyAccount', { min })}</p>
                <a href={`#register?next=egzamin/${paper.id}`} className={buttonClass()}>
                  {t('exam.registerAndStart')}
                </a>
                <a href={`#login?next=egzamin/${paper.id}`} className={buttonClass('ghost')}>
                  {t('exam.haveAccount')}
                </a>
              </>
            ) : (
              <ClosedExam paperId={paper.id} />
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
