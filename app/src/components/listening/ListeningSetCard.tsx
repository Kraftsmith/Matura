import React, { useState } from 'react';
import { CheckCircle2, Eye, FileText, RotateCcw } from 'lucide-react';
import type { ListeningSet } from '../../types';
import { EXERCISE_PASS_SCORE, type ExerciseResult } from '../../progress-context';
import { ExamItemRow } from '../exam/ExamItemRow';
import { listeningRequirementsOf } from '../../data/listening';
import { useTranscriptEarly } from '../../listeningPrefs';
import { useExamSetWork } from '../../useTaskWork';
import { useSettings } from '../../useSettings';
import { Button, Chip } from '../ui';
import { CopyLinkButton } from '../CopyLinkButton';
import { SaveWork } from '../SaveWork';
import { groupItems } from './groupItems';
import { ListeningPlayer, type ListeningMode } from './ListeningPlayer';
import { Transcript } from './Transcript';
import { SaveOffer } from '../SaveOffer';


interface ListeningSetCardProps {
  moduleId: string;
  set: ListeningSet;
  number: number;
  /** Route of the set without the profile. */
  route: string;
  result?: ExerciseResult;
  showTranslations: boolean;
}

/** One listening set: the player, the items, checking, the key and the transcript (Spec - Egzamin i luki §9.2). */
export const ListeningSetCard: React.FC<ListeningSetCardProps> = ({ moduleId, set, number, route, result, showTranslations }) => {
  const { t } = useSettings();
  const transcriptEarly = useTranscriptEarly();
  const work = useExamSetWork(moduleId, 'listening', set);
  const { answers, selfAccepted, phase, score, typed, setAnswer, check, reveal, accept } = work;
  const locked = phase !== 'idle';

  const [mode, setMode] = useState<ListeningMode>('exam');
  // A new key remounts the player: exam mode plays once per mount.
  const [playerKey, setPlayerKey] = useState(0);
  const [transcriptOpen, setTranscriptOpen] = useState(false);
  const [current, setCurrent] = useState<{ recordingId: string; line: number }>();

  const passed = !!result && result.best >= EXERCISE_PASS_SCORE;
  const transcriptAllowed = locked || transcriptEarly;

  const reset = () => {
    work.reset();
    setTranscriptOpen(false);
    setPlayerKey((k) => k + 1);
  };
  const switchMode = (next: ListeningMode) => {
    setMode(next);
    setPlayerKey((k) => k + 1);
  };

  const groups = groupItems(set);

  return (
    <article className="grid gap-5 card p-6 sm:p-8">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="grid min-w-0 gap-2">
          <h3 className="text-xl leading-7 font-semibold">
            <a href={`#${route}`} className="hover:text-primary hover:underline">
              {t('listen.set')} {number}. {set.title}
            </a>
          </h3>
          <div className="flex flex-wrap items-center gap-2">
            <Chip size="sm" tone="primary">
              {t(`listen.format.${set.format}`)}
            </Chip>
            <Chip size="sm">{t(set.level === 'R' ? 'gram.levelR' : 'gram.levelP')}</Chip>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          {phase === 'checked' ? (
            <Chip tone={score.percent >= EXERCISE_PASS_SCORE ? 'success' : 'primary'}>
              {score.correct} / {score.total}
            </Chip>
          ) : (
            result &&
            !passed && (
              <Chip>
                {t('srodki.result')}: {result.best}%
              </Chip>
            )
          )}
          {passed && (
            <Chip tone="success">
              <CheckCircle2 className="h-4 w-4" />
              {t('srodki.passed')}
            </Chip>
          )}
          <CopyLinkButton rest={route} />
        </div>
      </header>

      <p className="text-sm leading-5 text-ink-2">
        <span className="font-semibold text-ink">{t('read.requirement')}:</span> {set.requirements.map((r) => `${r} ${listeningRequirementsOf(set.level)[r]}`).join('; ')}
      </p>
      <p className="text-base leading-6 font-semibold text-ink">{set.instructionPl}</p>

      <div className="grid gap-3">
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-chip p-1 sm:w-80" role="radiogroup" aria-label={t('listen.examMode')}>
          {(['exam', 'practice'] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={mode === m}
              onClick={() => switchMode(m)}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-sm leading-5 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary ${
                mode === m ? 'bg-surface text-ink' : 'text-ink-2 hover:text-ink'
              }`}
            >
              {t(m === 'exam' ? 'listen.examMode' : 'listen.practiceMode')}
            </button>
          ))}
        </div>
        <ListeningPlayer key={`${mode}-${playerKey}`} recordings={set.recordings} mode={mode} readingSeconds={set.readingSeconds} onLine={(recordingId, line) => setCurrent({ recordingId, line })} />
      </div>

      {set.options && (
        <ol className="grid gap-2 rounded-lg bg-hero p-4">
          {set.options.map((o, i) => (
            <li key={o.id} className="grid grid-cols-[auto_1fr] gap-x-2 text-base leading-6 text-ink">
              <span className="font-semibold">{String.fromCharCode(65 + i)}.</span>
              <span>{o.text}</span>
            </li>
          ))}
        </ol>
      )}

      <div className="grid gap-6">
        {groups.map((g) => (
          <div key={g.label ?? 'all'} className="grid gap-4">
            {g.label && <h4 className="text-base leading-6 font-semibold text-ink-2">{g.label}</h4>}
            <ol className="grid gap-5">
              {g.items.map((item) => (
                <ExamItemRow
                  key={item.id}
                  set={set}
                  item={item}
                  value={answers[item.id] ?? ''}
                  phase={phase}
                  accepted={selfAccepted.includes(item.id)}
                  onChange={(v) => setAnswer(item.id, v)}
                  onAccept={() => accept(item.id)}
                  showTranslations={showTranslations}
                />
              ))}
            </ol>
          </div>
        ))}
      </div>

      <div className="grid gap-3">
        {transcriptAllowed ? (
          <Button size="sm" variant="ghost" className="justify-self-start" onClick={() => setTranscriptOpen((v) => !v)} aria-expanded={transcriptOpen}>
            <FileText className="h-4 w-4" />
            {t(transcriptOpen ? 'listen.hideTranscript' : 'listen.showTranscript')}
          </Button>
        ) : (
          <p className="text-sm leading-5 text-ink-3">{t('listen.transcriptAfter')}</p>
        )}
        {transcriptAllowed && transcriptOpen && <Transcript recordings={set.recordings} evidence={locked ? set.items.map((i) => i.evidence) : []} current={mode === 'practice' ? current : undefined} />}
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-line-soft pt-5">
        {phase === 'idle' ? (
          <Button size="sm" onClick={check}>
            {t('srodki.check')}
          </Button>
        ) : (
          <Button size="sm" variant="secondary" onClick={reset}>
            <RotateCcw className="h-4 w-4" />
            {t('srodki.tryAgain')}
          </Button>
        )}
        {phase !== 'revealed' && (
          <Button size="sm" variant="ghost" onClick={reveal} disabled={phase === 'checked' && score.correct === score.total}>
            <Eye className="h-4 w-4" />
            {t('srodki.showAnswers')}
          </Button>
        )}
        <SaveWork active={typed && phase !== 'revealed'} className="ml-auto" />
      </div>
      <SaveOffer done={phase === 'checked' && typed} />
    </article>
  );
};
