import React, { lazy, Suspense, useState } from 'react';
import { LEVEL_FACTS, ORAL_POINTS, dayMonth } from '../../exam/facts';
import type { ExamStanding, PaperCard } from '../../exam/types';
import { assignmentsOf } from '../../homeworkBoard';
import { ORAL_MOCK_ITEM } from '../../routing';
import { oralScore, type OralMockResult } from '../../speaking';
import { useNow } from '../../useNow';
import { useProgress } from '../../useProgress';
import { useSchedule } from '../../useSchedule';
import { useSettings } from '../../useSettings';
import { useUser } from '../../useUser';
import { Button, Chip } from '../ui';
import { ExamCard } from './ExamCard';
import { cardLink } from './cardLink';
import { OralMarkDialog } from './OralMarkDialog';

const AssignDialog = lazy(() => import('../schedule/AssignDialog'));
const TEXT_LINK = 'inline-flex min-h-11 items-center text-base leading-6 font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

/** Who has the exam as homework, and the button that gives it. */
const useAssign = (target: string, note?: string) => {
  const { t, uiLang } = useSettings();
  const { students } = useUser();
  const { allStates } = useProgress();
  const { homework } = useSchedule();
  const now = useNow();
  const [open, setOpen] = useState(false);
  const given = assignmentsOf(target, homework, students.map((s) => s.id), allStates, now);
  const nameOf = (id: string) => students.find((s) => s.id === id)?.name ?? '';
  return {
    lines: given.map((a) => (
      <p key={a.homeworkId} className="text-base leading-6 text-ink-2">
        {t('exam.given', { names: a.learners.map((l) => nameOf(l.id)).join(', '), date: dayMonth(a.dueAt, uiLang) })}
      </p>
    )),
    button: (
      <Button variant="secondary" size="sm" className="min-h-11 !px-4 !text-base" onClick={() => setOpen(true)}>
        {t('hw.assign')}
      </Button>
    ),
    dialog: open && (
      <Suspense fallback={null}>
        <AssignDialog target={target} given={given} note={note} onClose={() => setOpen(false)} />
      </Suspense>
    ),
  };
};

/** A paper as the teacher sees it: the results of the class, who has it to do, and the paper with its answers. */
export const TeacherPaperItem: React.FC<{ paper: PaperCard; attempts: ExamStanding[] }> = ({ paper, attempts }) => {
  const { t, uiLang } = useSettings();
  const { students } = useUser();
  const { allStates } = useProgress();
  const assign = useAssign(`egzamin/${paper.id}`, paper.free ? undefined : t('exam.assignPaid'));
  const results = students.flatMap((s) => (allStates[s.id]?.exams ?? []).filter((e) => e.paperId === paper.id && !e.repeat).map((e) => ({ student: s, mark: e })));
  const running = attempts.find((a) => a.paperId === paper.id && a.state === 'open');
  const done = attempts.find((a) => a.paperId === paper.id && a.state === 'done' && !a.repeat);
  return (
    <ExamCard
      title={t('exam.paper', { n: paper.number })}
      note={t('exam.size', { min: paper.minutes, n: LEVEL_FACTS[paper.level].points })}
      chip={paper.released ? undefined : <Chip>{t('exam.unreleased')}</Chip>}
      actions={
        <>
          {paper.released && assign.button}
          {/* A learner does not see an unreleased paper; a teacher can look at it and sit it. */}
          {(running || (!paper.released && paper.open)) && (
            <a href={running ? `#egzamin/proba/${running.id}` : `#egzamin/${paper.id}`} className={cardLink('secondary')}>
              {t(running ? 'exam.continue' : 'exam.sitIt')}
            </a>
          )}
          {paper.open ? (
            <a href={`#egzamin/odpowiedzi/${paper.id}`} className={TEXT_LINK}>
              {t('exam.withAnswers')}
            </a>
          ) : (
            <a href="/cennik" className={TEXT_LINK}>
              {t('closed.pricing')}
            </a>
          )}
        </>
      }
    >
      {(results.length > 0 || assign.lines.length > 0 || done) && (
        <div className="grid gap-1">
          {done && (
            <p className="text-base leading-6">
              {t('exam.yourResult')}{' '}
              <a href={`#egzamin/wynik/${done.id}`} className="font-semibold text-primary tabular-nums hover:underline">
                {done.points === null ? t('exam.seeResult') : t('exam.xOfY', { x: done.points, y: done.max ?? 0 })}
              </a>
            </p>
          )}
          {results.map(({ student, mark }) => (
            <p key={mark.id} className="text-base leading-6">
              {student.name}:{' '}
              <a href={`#egzamin/wynik/${mark.id}`} className="font-semibold text-primary tabular-nums hover:underline">
                {mark.points === null ? t('exam.handedOn', { date: dayMonth(mark.at, uiLang) }) : t('exam.xOfY', { x: mark.points, y: mark.max ?? 0 })}
              </a>
            </p>
          ))}
          {assign.lines}
        </div>
      )}
      {assign.dialog}
    </ExamCard>
  );
};

/** The oral exam: the latest result of every learner, which the teacher may mark anew. */
export const TeacherOralItem: React.FC = () => {
  const { t } = useSettings();
  const { students } = useUser();
  const { allStates } = useProgress();
  const assign = useAssign(`egzamin/${ORAL_MOCK_ITEM}`);
  const [marking, setMarking] = useState<{ learner: { id: string; name: string }; mock: OralMockResult }>();
  const results = students.flatMap((s) => {
    const mock = allStates[s.id]?.oralMocks?.at(-1);
    return mock ? [{ student: s, mock }] : [];
  });
  return (
    <ExamCard title={t('exam.oral.title')} note={t('exam.oral.size', { n: ORAL_POINTS })} actions={assign.button}>
      <p className="text-base leading-6">{t('exam.oral.teacherText')}</p>
      {(results.length > 0 || assign.lines.length > 0) && (
        <div className="grid gap-1">
          {results.map(({ student, mock }) => {
            const { points, max } = oralScore(mock);
            const score = t('exam.xOfY', { x: points, y: max });
            return (
              <p key={student.id} className="text-base leading-6">
                {student.name}:{' '}
                {/* An old result has no points for the language, so there is nothing to mark anew. */}
                {mock.points ? (
                  <button type="button" aria-label={`${score}, ${t('oral.changeMark')}`} onClick={() => setMarking({ learner: student, mock })} className="cursor-pointer font-semibold text-primary tabular-nums hover:underline focus-visible:outline-2 focus-visible:outline-primary">
                    {score}
                  </button>
                ) : (
                  <b className="font-semibold tabular-nums">{score}</b>
                )}
                {mock.teacher && <span className="text-ink-2">, {t('oral.byYou')}</span>}
              </p>
            );
          })}
          {assign.lines}
        </div>
      )}
      {assign.dialog}
      {marking && <OralMarkDialog {...marking} onClose={() => setMarking(undefined)} />}
    </ExamCard>
  );
};
