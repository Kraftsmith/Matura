import React from 'react';
import { CheckCircle2, Eye, RotateCcw } from 'lucide-react';
import type { ReadingSet, ReadingText } from '../../types';
import { EXERCISE_PASS_SCORE, type ExerciseResult, type ListeningWork } from '../../progress-context';
import { scoreOfSet, solvedAnswers, type SetAnswers } from '../../listeningCheck';
import { readingRequirementsOf } from '../../data/reading';
import { GAP } from '../../readingCheck';
import { withSetResult } from '../../progressOps';
import { useProgress } from '../../useProgress';
import { useSettings } from '../../useSettings';
import { Button, Chip } from '../ui';
import { CopyLinkButton } from '../CopyLinkButton';
import { SaveWork } from '../SaveWork';
import { LevelChip } from '../LevelFilter';
import { ExamItemRow, type SetPhase } from '../exam/ExamItemRow';
import { marked } from '../exam/marked';

const NO_ANSWERS: SetAnswers = {};
const NO_IDS: string[] = [];

interface ReadingSetCardProps {
  moduleId: string;
  set: ReadingSet;
  number: number;
  /** Route of the set without the profile. */
  route: string;
  result?: ExerciseResult;
  showTranslations: boolean;
}

/** A paragraph with the answers marked once checked, and the gaps of a gapped text as numbered slots. */
const Paragraph: React.FC<{ text: string; evidence: string[]; answers: SetAnswers }> = ({ text, evidence, answers }) => {
  const { t } = useSettings();
  const parts = text.split(GAP);
  // split with a capture group alternates text and gap ids: [text, id, text, id, text]
  return (
    <p className="text-base leading-7 text-ink">
      {parts.map((part, i) =>
        i % 2 === 0 ? (
          <React.Fragment key={i}>{marked(part, evidence)}</React.Fragment>
        ) : (
          <span key={i} className="mx-0.5 inline-flex items-center gap-1 rounded-md border border-dashed border-primary bg-primary-tint px-2 text-sm leading-6 font-semibold text-primary" aria-label={t('read.gap', { n: part })}>
            {part}. {answers[part] || '…'}
          </span>
        ),
      )}
    </p>
  );
};

const TextPanel: React.FC<{ set: ReadingSet; texts: ReadingText[]; evidence: string[]; answers: SetAnswers }> = ({ set, texts, evidence, answers }) => {
  const { t } = useSettings();
  return (
    <div className="grid content-start gap-5 rounded-lg bg-hero p-5 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto">
      {texts.map((text, ti) => (
        <section key={ti} className="grid gap-3">
          {texts.length > 1 && <p className="text-sm leading-5 font-semibold text-ink-2">{t('read.textN', { n: ti + 1 })}</p>}
          {text.title && <h4 className="text-lg leading-7 font-semibold text-ink">{marked(text.title, evidence)}</h4>}
          {text.body.split(/\n\s*\n/).map((para, pi) => (
            <div key={pi} className="grid gap-1">
              {set.format === 'headings' && <span className="text-sm leading-5 font-semibold text-ink-2">{t('read.paragraph', { n: pi + 1 })}</span>}
              <Paragraph text={para.trim()} evidence={evidence} answers={answers} />
            </div>
          ))}
        </section>
      ))}
    </div>
  );
};

/** One reading set: the text beside the items, checking, the key and the marked evidence (Spec - Egzamin i luki §8.2). */
export const ReadingSetCard: React.FC<ReadingSetCardProps> = ({ moduleId, set, number, route, result, showTranslations }) => {
  const { t } = useSettings();
  const { getModule, updateModule } = useProgress();
  const work = getModule(moduleId).readingWork?.[set.id];
  const answers = work?.answers ?? NO_ANSWERS;
  const selfAccepted = work?.selfAccepted ?? NO_IDS;
  const phase: SetPhase = work?.revealed ? 'revealed' : work?.checked ? 'checked' : 'idle';
  const locked = phase !== 'idle';

  const score = scoreOfSet(set, answers, selfAccepted);
  const passed = !!result && result.best >= EXERCISE_PASS_SCORE;
  const typed = Object.values(answers).some((v) => v.trim());

  const saveWork = (patch: Partial<ListeningWork> | undefined, scoreToSave?: { percent: number; attempt: boolean; selfAccepted?: string[] }) =>
    updateModule(moduleId, (m) => {
      const next = { ...m.readingWork };
      if (patch) next[set.id] = { ...(next[set.id] ?? { answers: {}, checked: false }), ...patch, at: new Date().toISOString() };
      else delete next[set.id];
      const withWork = { ...m, readingWork: next };
      return scoreToSave ? withSetResult(withWork, 'reading', set.id, scoreToSave.percent, scoreToSave.attempt, scoreToSave.selfAccepted) : withWork;
    });

  const setAnswer = (itemId: string, value: string) => saveWork({ answers: { ...answers, [itemId]: value } });
  const check = () => saveWork({ checked: true, selfAccepted: [] }, typed ? { percent: scoreOfSet(set, answers).percent, attempt: true } : undefined);
  const reset = () => saveWork(undefined);
  const reveal = () => saveWork({ answers: solvedAnswers(set), checked: true, revealed: true, selfAccepted: [] });
  const accept = (itemId: string) => {
    const nextAccepted = [...selfAccepted, itemId];
    saveWork({ selfAccepted: nextAccepted }, { percent: scoreOfSet(set, answers, nextAccepted).percent, attempt: false, selfAccepted: nextAccepted });
  };

  const evidence = locked ? set.items.map((i) => i.evidence) : [];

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
              {t(`read.format.${set.format}`)}
            </Chip>
            <LevelChip level={set.level} />
            {set.texts.some((x) => x.literary) && <Chip size="sm">{t('read.literary')}</Chip>}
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
        <span className="font-semibold text-ink">{t('read.requirement')}:</span> {set.requirements.map((r) => `${r} ${readingRequirementsOf(set.level)[r]}`).join('; ')}
      </p>
      <p className="text-base leading-6 font-semibold text-ink">{set.instructionPl}</p>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-start">
        <TextPanel set={set} texts={set.texts} evidence={evidence} answers={answers} />

        <div className="grid content-start gap-5">
          {set.options && (
            <ol className="grid gap-2 rounded-lg border border-line-soft p-4">
              {set.options.map((o, i) => (
                <li key={o.id} className="grid grid-cols-[auto_1fr] gap-x-2 text-base leading-6 text-ink">
                  <span className="font-semibold">{String.fromCharCode(65 + i)}.</span>
                  <span>{o.text}</span>
                </li>
              ))}
            </ol>
          )}
          <ol className="grid gap-5">
            {set.items.map((item) => (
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
    </article>
  );
};
