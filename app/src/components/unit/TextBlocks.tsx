import React, { useState } from 'react';
import type { ExamSetItem, GapFillItem, ListeningSet, ReadingSet, VocabularyText } from '../../types';
import { vocabularyExercisesByText } from '../../data/vocabularyExercises';
import { isGapCorrect } from '../../languageUse';
import { useTranscriptEarly } from '../../listeningPrefs';
import { useExamSetWork, useGapWork } from '../../useTaskWork';
import { useSettings } from '../../useSettings';
import { ExamItemRow } from '../exam/ExamItemRow';
import { groupItems } from '../listening/groupItems';
import { ListeningPlayer, type ListeningMode } from '../listening/ListeningPlayer';
import { Transcript } from '../listening/Transcript';
import { TextPanel } from '../reading/ReadingSetCard';
import { ListenButton } from '../speaking/parts';
import { ContentPicture, InlineInput } from '../ui';
import { Paragraph } from '../VocabularyView';
import { CardTitle, CheckFooter, Column, Columns, Fold, FoldCard, LetterList, TaskBlock, Verdict } from './parts';

const GapFill: React.FC<{ moduleId: string; textId: string; items: GapFillItem[]; number: number }> = ({ moduleId, textId, items, number }) => {
  const { t } = useSettings();
  const { values, correct, complete, phase, setValue, check, reset } = useGapWork(moduleId, textId, items);
  const locked = phase !== 'idle';
  return (
    <section className="card grid gap-4 p-6">
      <div className="grid gap-1">
        <CardTitle>{t('unit.exercise', { n: number })}</CardTitle>
        <p className="text-base leading-6 text-ink-2">{t('unit.gapFill')}</p>
      </div>
      <ol className="grid divide-y divide-line-soft">
        {items.map((item, i) => {
          const [before, after] = item.sentence.split('___');
          const right = isGapCorrect(item, values[i]);
          return (
            <li key={item.sentence} className="grid gap-1.5 py-3 text-base leading-9 text-ink first:pt-0">
              <p>
                <span className="mr-1.5 font-semibold tabular-nums">{i + 1}.</span>
                <span lang="en">{before}</span>
                <InlineInput
                  lang="en"
                  value={values[i]}
                  state={!locked ? 'idle' : right ? 'correct' : 'wrong'}
                  disabled={locked}
                  aria-label={`${t('vocab.gapLabel')} ${i + 1}`}
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  className="mx-1"
                  onChange={(e) => setValue(i, e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && complete) check();
                  }}
                />
                <span lang="en">{after}</span>
              </p>
              {locked && <Verdict correct={right} answer={item.answer} />}
            </li>
          );
        })}
      </ol>
      <CheckFooter phase={phase} complete={complete} hint={t('unit.fillAll')} correct={correct} total={items.length} onCheck={check} onReset={reset} />
    </section>
  );
};

/** A text with its words and questions to talk about, and the gap-fill on its words beside it. */
export const TextBlock: React.FC<{ moduleId: string; text: VocabularyText; number: number }> = ({ moduleId, text, number }) => {
  const { t, tr } = useSettings();
  const exercise = vocabularyExercisesByText[text.id];
  return (
    <TaskBlock target={`${moduleId}/slownictwo/${text.id}`} title={text.title} instruction={t('unit.readText')}>
      <Columns>
        <Column>
          <article lang="en" className="card overflow-hidden">
            <ContentPicture src={text.image.src} alt={text.image.alt} className="aspect-[2/1] w-full object-cover" />
            <div className="grid gap-4 p-6">
              {text.paragraphs.map((p) => (
                <Paragraph key={p} text={p} textId={text.id} />
              ))}
            </div>
          </article>
          <FoldCard>
            <Fold title={t('unit.glossary', { n: text.glossary.length })}>
              <ul className="grid divide-y divide-line-soft">
                {text.glossary.map((g) => (
                  <li key={g.term} className="flex items-start gap-2 py-2.5 first:pt-0">
                    <div className="min-w-0 flex-1">
                      <p lang="en">
                        <b className="font-semibold">{g.term}</b>, {g.definition}
                      </p>
                      <p className="text-ink-2">{tr(g.polish, g.russian) || g.polish}</p>
                    </div>
                    <ListenButton text={g.term} label={`${t('speak.listen')}: ${g.term}`} />
                  </li>
                ))}
              </ul>
            </Fold>
            <Fold title={t('unit.talk')}>
              <ol lang="en" className="grid list-decimal gap-2 pl-5">
                {text.talkAbout.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ol>
            </Fold>
          </FoldCard>
        </Column>
        {exercise && <GapFill moduleId={moduleId} textId={text.id} items={exercise.items} number={number} />}
      </Columns>
    </TaskBlock>
  );
};

type SetWork = ReturnType<typeof useExamSetWork>;

const Items: React.FC<{ set: ReadingSet | ListeningSet; items: ExamSetItem[]; work: SetWork }> = ({ set, items, work }) => (
  <ol className="grid gap-6">
    {items.map((item) => (
      <ExamItemRow
        key={item.id}
        set={set}
        item={item}
        value={work.answers[item.id] ?? ''}
        phase={work.phase}
        accepted={work.selfAccepted.includes(item.id)}
        onChange={(v) => work.setAnswer(item.id, v)}
        onAccept={() => work.accept(item.id)}
        showTranslations={false}
        verdictLine
      />
    ))}
  </ol>
);

/** A reading set in the exam's format: the text on the left, the questions on the right. */
export const ReadingBlock: React.FC<{ moduleId: string; set: ReadingSet; number: number }> = ({ moduleId, set, number }) => {
  const { t } = useSettings();
  const work = useExamSetWork(moduleId, 'reading', set);
  const locked = work.phase !== 'idle';
  return (
    <TaskBlock target={`${moduleId}/czytanie/${set.id}`} title={set.title} instruction={set.instructionPl}>
      <Columns>
        <div lang="en">
          <TextPanel set={set} texts={set.texts} evidence={locked ? set.items.map((i) => i.evidence) : []} answers={work.answers} className="card p-6" />
        </div>
        <Column>
          {set.options && (
            <section className="card grid gap-4 p-6">
              <CardTitle>{t(set.format === 'headings' ? 'unit.headings' : 'unit.statements')}</CardTitle>
              <LetterList items={set.options} />
            </section>
          )}
          <section className="card grid gap-5 p-6">
            <CardTitle>{t('unit.exercise', { n: number })}</CardTitle>
            <Items set={set} items={set.items} work={work} />
            <CheckFooter phase={work.phase} complete={work.complete} hint={t('unit.answerAll')} correct={work.score.correct} total={work.score.total} onCheck={work.check} onReset={work.reset} />
          </section>
        </Column>
      </Columns>
    </TaskBlock>
  );
};

/** A listening set: the player and the statements on the left, the answers on the right, the transcript once checked. */
export const ListeningBlock: React.FC<{ moduleId: string; set: ListeningSet }> = ({ moduleId, set }) => {
  const { t } = useSettings();
  const work = useExamSetWork(moduleId, 'listening', set);
  const transcriptEarly = useTranscriptEarly();
  const locked = work.phase !== 'idle';
  const [mode, setMode] = useState<ListeningMode>('exam');
  // A new key remounts the player: exam mode plays once per mount.
  const [playerKey, setPlayerKey] = useState(0);
  const [current, setCurrent] = useState<{ recordingId: string; line: number }>();
  const reset = () => {
    work.reset();
    setPlayerKey((k) => k + 1);
  };

  return (
    <TaskBlock target={`${moduleId}/sluchanie/${set.id}`} title={set.title} instruction={set.instructionPl}>
      <Columns>
        <Column>
          <section className="card grid gap-4 p-6">
            <div className="inline-grid grid-cols-2 gap-1 justify-self-start rounded-lg bg-chip p-1" role="group" aria-label={t('unit.listenMode')}>
              {(['exam', 'practice'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={mode === m}
                  onClick={() => {
                    setMode(m);
                    setPlayerKey((k) => k + 1);
                  }}
                  className={`min-h-10 cursor-pointer rounded-md px-4 text-base leading-6 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary ${mode === m ? 'bg-surface text-ink' : 'text-ink-2 hover:text-ink'}`}
                >
                  {t(m === 'exam' ? 'unit.exam' : 'unit.practice')}
                </button>
              ))}
            </div>
            <ListeningPlayer key={`${mode}-${playerKey}`} recordings={set.recordings} mode={mode} readingSeconds={set.readingSeconds} onLine={(recordingId, line) => setCurrent({ recordingId, line })} />
          </section>
          {set.options && (
            <section className="card grid gap-4 p-6">
              <CardTitle>{t('unit.statements')}</CardTitle>
              <LetterList items={set.options} />
            </section>
          )}
        </Column>
        <Column>
          <section className="card grid gap-5 p-6">
            <CardTitle>{t('unit.answers')}</CardTitle>
            {groupItems(set).map((g) => (
              <div key={g.label ?? 'all'} className="grid gap-4">
                {g.label && !set.options && <h4 className="text-base leading-6 font-semibold text-ink-2">{g.label}</h4>}
                <Items set={set} items={g.items} work={work} />
              </div>
            ))}
            <CheckFooter phase={work.phase} complete={work.complete} hint={t('unit.answerAll')} correct={work.score.correct} total={work.score.total} onCheck={work.check} onReset={reset} />
          </section>
          {(locked || transcriptEarly) && (
            <FoldCard>
              <Fold title={t('unit.transcript')}>
                <div lang="en">
                  <Transcript plain recordings={set.recordings} evidence={locked ? set.items.map((i) => i.evidence) : []} current={mode === 'practice' ? current : undefined} />
                </div>
              </Fold>
            </FoldCard>
          )}
        </Column>
      </Columns>
    </TaskBlock>
  );
};
