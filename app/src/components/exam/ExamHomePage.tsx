import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Clock } from 'lucide-react';
import { formatPrice, freeAccountModules, planById } from '../../data/access';
import { allModules } from '../../data/modulesData';
import { fetchExams } from '../../exam/api';
import { cardState, levelOrder } from '../../exam/card';
import { LEVEL_FACTS, ORAL_POINTS, ORAL_THRESHOLD, clock, dayMonth } from '../../exam/facts';
import { sendAll } from '../../exam/outbox';
import type { ExamHome, ExamLevel, ExamStanding, PaperCard } from '../../exam/types';
import { isGuest } from '../../guest/guestUser';
import { ORAL_MOCK_ITEM } from '../../routing';
import { useNow } from '../../useNow';
import { oralScore } from '../../speaking';
import { useProgress } from '../../useProgress';
import { useSettings } from '../../useSettings';
import { useUser } from '../../useUser';
import { Button, Chip, buttonClass } from '../ui';
import { ExamHeader, ScoreBar } from './ExamShell';
import { ExamStartPage } from './ExamStartPage';
import { MaturaFacts } from './MaturaFacts';

const link = (variant: 'primary' | 'secondary' | 'ghost') => buttonClass(variant, 'sm') + ' min-h-11 !px-4 !text-base';

const Card: React.FC<{ title: string; note: string; chip?: React.ReactNode; children?: React.ReactNode; actions: React.ReactNode }> = ({ title, note, chip, children, actions }) => (
  <li className="card flex flex-col gap-4 p-6">
    <div>
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xl leading-7 font-semibold">{title}</h3>
        {chip}
      </div>
      <p className="mt-1 text-sm leading-5 text-ink-2">{note}</p>
    </div>
    {children}
    <div className="mt-auto flex flex-wrap gap-2">{actions}</div>
  </li>
);

/** The time left of an attempt that goes on, by the server's clock. `late`: how far the browser's clock is ahead. */
const TimeLeft: React.FC<{ endsAt: string; late: number; onOver: () => void }> = ({ endsAt, late, onOver }) => {
  const { t } = useSettings();
  const left = (new Date(endsAt).getTime() - (useNow(1000) - late)) / 1000;
  const over = left <= 0;
  useEffect(() => {
    if (over) onOver();
  }, [over, onOver]);
  return (
    <>
      <p className="flex items-center gap-2 text-base leading-6">
        <Clock aria-hidden className="h-5 w-5 shrink-0 text-ink-2" />
        <span>
          {t('exam.left')} <b className="font-semibold tabular-nums">{clock(left)}</b>
        </span>
      </p>
      <p className="text-base leading-6 text-ink-2">{t('exam.runsOn')}</p>
    </>
  );
};

const Score: React.FC<{ attempt: ExamStanding; level: ExamLevel }> = ({ attempt, level }) => {
  const { t, uiLang } = useSettings();
  const date = dayMonth(attempt.submittedAt ?? attempt.endsAt, uiLang);
  if (attempt.points === null || attempt.max === null) return <p className="text-base leading-6">{t('exam.handedIn', { date })}</p>;
  const { threshold } = LEVEL_FACTS[level];
  return (
    <div className="grid gap-2">
      <p>
        <b className="text-4xl leading-10 font-semibold tabular-nums">{attempt.points}</b> <span className="text-ink-2">{t('exam.ofPoints', { n: attempt.max })}</span>
      </p>
      <ScoreBar value={attempt.points} max={attempt.max} threshold={threshold} />
      <p className="flex justify-between gap-3 text-sm leading-5 text-ink-2">
        <span>{date}</span>
        {threshold !== null && attempt.passed !== null && <span>{t(attempt.passed ? 'exam.passed' : 'exam.notPassed')}</span>}
      </p>
    </div>
  );
};

const PaperItem: React.FC<{ paper: PaperCard; attempts: ExamStanding[]; late: number; onOver: () => void }> = ({ paper, attempts, late, onOver }) => {
  const { t } = useSettings();
  const { user } = useUser();
  const state = cardState(paper, attempts, isGuest(user));
  const start = `egzamin/${paper.id}`;
  const unreleased = paper.released ? undefined : <Chip>{t('exam.unreleased')}</Chip>;
  const free = paper.free && user.fullAccess !== true;
  const chip = unreleased ?? (free ? <Chip tone="primary">{t('exam.free')}</Chip> : undefined);
  const card = { title: t('exam.paper', { n: paper.number }), note: t('exam.size', { min: paper.minutes, n: LEVEL_FACTS[paper.level].points }) };

  if (state.kind === 'running')
    return (
      <Card
        {...card}
        chip={
          <span className="flex flex-wrap justify-end gap-1">
            {unreleased}
            <Chip>{t('exam.running')}</Chip>
          </span>
        }
        actions={<a href={`#egzamin/proba/${state.attempt.id}`} className={link('primary')}>{t('exam.continue')}</a>}
      >
        <TimeLeft endsAt={state.attempt.endsAt} late={late} onOver={onOver} />
      </Card>
    );
  if (state.kind === 'done')
    return (
      <Card
        {...card}
        chip={unreleased}
        actions={
          <>
            <a href={`#egzamin/wynik/${state.attempt.id}`} className={link('secondary')}>
              {t('exam.seeResult')}
            </a>
            {paper.open && (
              <a href={`#${start}`} className={link('ghost')}>
                {t('exam.repeat')}
              </a>
            )}
          </>
        }
      >
        <Score attempt={state.attempt} level={paper.level} />
      </Card>
    );
  if (state.kind === 'new')
    return (
      <Card {...card} chip={chip} actions={<a href={`#${start}`} className={link('secondary')}>{t('exam.start')}</a>}>
        {free && <p className="text-base leading-6">{t('exam.freeText')}</p>}
      </Card>
    );
  if (state.kind === 'register')
    return (
      <Card {...card} chip={chip} actions={<a href={`#register?next=${start}`} className={link('primary')}>{t('exam.registerAndStart')}</a>}>
        <p className="text-base leading-6">{t('exam.whyAccount', { min: paper.minutes })}</p>
      </Card>
    );
  const plan = planById(user.role === 'teacher' ? 'teacher' : 'student');
  return (
    <Card {...card} chip={unreleased} actions={<a href="/cennik" className={link('secondary')}>{t('closed.pricing')}</a>}>
      <p className="text-base leading-6">{t('exam.price', { price: formatPrice(plan?.monthly ?? 0) })}</p>
    </Card>
  );
};

const OralItem: React.FC = () => {
  const { t, uiLang } = useSettings();
  const full = useUser().user.fullAccess === true;
  const last = useProgress().state.oralMocks?.at(-1);
  const score = last && oralScore(last);
  const free = allModules.find((m) => m.id === freeAccountModules[0]);
  return (
    <Card
      title={t('exam.oral.title')}
      note={t('exam.oral.size', { n: ORAL_POINTS })}
      chip={full ? undefined : <Chip tone="primary">{t('exam.free')}</Chip>}
      actions={<a href={`#egzamin/${ORAL_MOCK_ITEM}`} className={link('secondary')}>{t(last ? 'exam.repeat' : 'exam.start')}</a>}
    >
      {last && score ? (
        <div className="grid gap-2">
          <p>
            <b className="text-4xl leading-10 font-semibold tabular-nums">{score.points}</b> <span className="text-ink-2">{t('exam.ofPoints', { n: score.max })}</span>
          </p>
          <ScoreBar value={score.points} max={score.max} threshold={score.max === ORAL_POINTS ? ORAL_THRESHOLD : null} />
          <p className="text-sm leading-5 text-ink-2">{t(last.teacher ? 'oral.lastTeacher' : 'oral.last', { date: dayMonth(last.at, uiLang) })}</p>
        </div>
      ) : (
      <p className="text-base leading-6">{full ? t('exam.oral.text') : t('exam.oral.textFree', { title: free?.titlePl ?? '' })}</p>
      )}
    </Card>
  );
};

const SPAN = ['', '', 'md:col-span-2', 'md:col-span-2 xl:col-span-3'];
const INNER = ['', '', 'md:grid-cols-2', 'md:grid-cols-2 xl:grid-cols-3'];

/** One kind of exam: as wide as it has cards, so short ones share a row. `last`: after the oral exam on a wide screen, where two extended papers and the oral fill one row. */
const Group: React.FC<{ title: string; note: string; count: number; last?: boolean; children: React.ReactNode }> = ({ title, note, count, last, children }) => {
  const size = Math.min(count, 3);
  return (
    <section className={`flex flex-col ${SPAN[size]} ${last ? 'xl:order-last' : ''}`}>
      <h2 className="heading-tight text-2xl leading-8 font-semibold">{title}</h2>
      <p className="mt-1 mb-4 text-base leading-6 text-ink-2">{note}</p>
      <ul className={`grid flex-1 gap-4 ${INNER[size]}`}>{children}</ul>
    </section>
  );
};

/** #egzamin: the papers with the learner's results, the oral exam and the facts of this year's matura. */
const ExamHomePage: React.FC<{ paperId?: string }> = ({ paperId }) => {
  const { t } = useSettings();
  const { user } = useUser();
  const [home, setHome] = useState<ExamHome>();
  const [late, setLate] = useState(0);
  const [failed, setFailed] = useState(false);

  const asked = useRef(0);
  const load = useCallback(() => {
    // A slow answer for the guest must not cover the one for the account.
    const my = ++asked.current;
    // Work handed in without a connection reaches the server before the list is read.
    sendAll(user.id)
      .then(fetchExams)
      .then((next) => {
        if (my !== asked.current) return;
        setLate(Date.now() - new Date(next.now).getTime());
        setHome(next);
        setFailed(false);
      })
      .catch(() => my === asked.current && setFailed(true));
  }, [user.id]);
  useEffect(load, [load]);

  const paper = home?.papers.find((p) => p.id === paperId);
  if (paper && home) return <ExamStartPage key={paper.id} paper={paper} home={home} />;
  // The list would flash before the paper it was opened for.
  if (paperId && !home && !failed) return <ExamHeader title={t('exam.title')} back={false} />;

  const levels = levelOrder(user.level);
  const written = levels.map((level, i) => {
    const papers = home?.papers.filter((p) => p.level === level) ?? [];
    if (!papers.length) return null;
    const { parts, threshold } = LEVEL_FACTS[level];
    return (
      <Group key={level} last={levels[0] === 'R' && i === 1 && home?.papers.filter((p) => p.level === 'R').length === 2} title={t(`exam.written.${level}`)} count={papers.length} note={`${t('exam.parts', { ...parts })}${threshold === null ? '' : ` ${t('exam.threshold', { n: threshold })}`}`}>
        {papers.map((p) => (
          <PaperItem key={p.id} paper={p} attempts={home?.attempts ?? []} late={late} onOver={load} />
        ))}
      </Group>
    );
  });
  const oral = (
    <Group key="oral" title={t('exam.oral.section')} note={`${t('exam.oral.parts')} ${t('exam.threshold', { n: ORAL_THRESHOLD })}`} count={1}>
      <OralItem />
    </Group>
  );

  return (
    <div className="grid gap-8">
      <ExamHeader title={t('exam.title')} back={false} />
      {failed && (
        <div role="alert" className="card flex flex-wrap items-center justify-between gap-3 p-6">
          <p className="text-base leading-6">{t('exam.loadFailed')}</p>
          <Button variant="secondary" size="sm" onClick={load}>
            {t('auth.retry')}
          </Button>
        </div>
      )}
      {(home || failed) && <div className="grid gap-x-4 gap-y-10 md:grid-cols-2 xl:grid-cols-3">{written}{oral}</div>}
      <MaturaFacts />
    </div>
  );
};

export default ExamHomePage;
