import React from 'react';
import { CheckCircle2, Eye, RotateCcw } from 'lucide-react';
import type { LanguageUseExercise } from '../../types';
import { EXERCISE_PASS_SCORE, type ExerciseResult } from '../../progress-context';
import { itemKeys, type ExerciseAnswers } from '../../languageUse';
import { useExerciseWork, type WorkPhase } from '../../useTaskWork';
import { useSettings } from '../../useSettings';
import { Button, Callout, Chip } from '../ui';
import { CopyLinkButton } from '../CopyLinkButton';
import { SaveWork } from '../SaveWork';
import { MatchingBody } from './MatchingBody';
import { MiniDialogueBody } from './MiniDialogueBody';
import { WordBankBody } from './WordBankBody';
import { SaveOffer } from '../SaveOffer';
import { AnswerFooter } from '../unit/parts';
import { RETRY, focusRetry } from '../unit/focus';

/** idle: the learner is answering; checked: their answers are marked; revealed: the key is shown, nothing is saved. */
export type ExercisePhase = WorkPhase;

export interface ExerciseBodyProps<E extends LanguageUseExercise> {
  exercise: E;
  answers: ExerciseAnswers;
  phase: ExercisePhase;
  onChange: (answers: ExerciseAnswers) => void;
  onCheck: () => void;
  /** Checked at once, for good. */
  onAnswer: (key: string, value: string) => void;
  isAnswered: (key: string) => boolean;
  /** Whether the answer shown is the learner's, not the key's. */
  isOwn: (key: string) => boolean;
  showTranslations: boolean;
}

interface ExerciseCardProps {
  moduleId: string;
  exercise: LanguageUseExercise;
  number: number;
  /** Route of the exercise without the profile. */
  route: string;
  result?: ExerciseResult;
  onResult: (scorePercent: number) => void;
  showTranslations: boolean;
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({ moduleId, exercise, number, route, result, onResult, showTranslations }) => {
  const { t } = useSettings();
  const { answers, phase, score, typed, tally, isAnswered, isOwn, setAnswers, answer, check, reset, reveal } = useExerciseWork(moduleId, exercise, onResult);
  const passed = !!result && result.best >= EXERCISE_PASS_SCORE;

  const bodyProps = { answers, phase, onChange: setAnswers, onCheck: check, onAnswer: answer, isAnswered, isOwn, showTranslations };
  // The key opens for the questions without an answer; the answers given stay as they are.
  const showAnswers = phase !== 'revealed' && itemKeys(exercise).some((k) => !isAnswered(k) || !answers[k]?.trim()) && (
    <Button size="sm" variant="ghost" onClick={(e) => {
      reveal();
      focusRetry(e.currentTarget);
    }}>
      <Eye className="h-4 w-4" />
      {t('srodki.showAnswers')}
    </Button>
  );
  const saveWork = <SaveWork active={typed && phase !== 'revealed'} className="ml-auto" />;

  return (
    <article data-exercise className="grid gap-5 card p-6 sm:p-8">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="grid min-w-0 gap-2">
          <h3 className="text-xl leading-7 font-semibold">
            <a href={`#${route}`} className="hover:text-primary hover:underline">
              {t('srodki.exercise')} {number}
            </a>
          </h3>
          <div className="flex flex-wrap items-center gap-2">
            <Chip size="sm" tone="primary" className="whitespace-normal!">
              {exercise.functionLabel}
            </Chip>
            <Chip size="sm">{t(`srodki.type.${exercise.type}`)}</Chip>
            <Chip size="sm">{t(exercise.level === 'R' ? 'gram.levelR' : 'gram.levelP')}</Chip>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          {phase === 'checked' ? (
            <Chip tone={score.percent >= EXERCISE_PASS_SCORE ? 'success' : 'primary'}>
              {score.correct} / {score.total}
            </Chip>
          ) : (
            result && !passed && (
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

      {exercise.tip && <Callout>{exercise.tip}</Callout>}
      <p className="text-base leading-6 font-semibold text-ink">{exercise.instruction}</p>

      {exercise.type === 'matching' && <MatchingBody exercise={exercise} {...bodyProps} />}
      {exercise.type === 'word-bank' && <WordBankBody exercise={exercise} {...bodyProps} />}
      {exercise.type === 'mini-dialogue' && <MiniDialogueBody exercise={exercise} {...bodyProps} />}

      {exercise.type === 'mini-dialogue' ? (
        <div className="border-t border-line-soft pt-5">
          <AnswerFooter tally={tally} phase={phase} onReset={reset}>
            {showAnswers}
            {saveWork}
          </AnswerFooter>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-2 border-t border-line-soft pt-5">
            {phase === 'idle' ? (
              <Button size="sm" onClick={check}>
                {t('srodki.check')}
              </Button>
            ) : (
              <Button size="sm" variant="secondary" onClick={reset} {...RETRY}>
                <RotateCcw className="h-4 w-4" />
                {t('srodki.tryAgain')}
              </Button>
            )}
            {showAnswers}
            {saveWork}
          </div>
          <SaveOffer done={phase === 'checked' && typed} />
        </>
      )}
    </article>
  );
};
