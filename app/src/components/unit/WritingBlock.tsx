import React from 'react';
import type { WritingPrompt } from '../../types';
import { useSettings } from '../../useSettings';
import { useEssayWork } from '../../useTaskWork';
import { SaveWork } from '../SaveWork';
import { TextArea } from '../ui';
import { SelfCheck } from '../writing/SelfCheck';
import { TextCheckCard } from '../writing/TextCheckCard';
import { TopicPicker } from '../WritingTrainerView';
import { Column, Columns, Fold, FoldCard, TaskBlock } from './parts';

/** A writing task: the task and the learner's text on the left, help and the self-check on the right. */
export const WritingBlock: React.FC<{ moduleId: string; prompt: WritingPrompt }> = ({ moduleId, prompt }) => {
  const { t } = useSettings();
  const { text, topicIndex, words, selfCheck, limits, hint, model, plan, save, pickTopic } = useEssayWork(moduleId, prompt);
  const isEmail = prompt.level === 'P' && prompt.type === 'E-mail';
  const title = prompt.level === 'P' ? `${prompt.type}: ${prompt.title.charAt(0).toLowerCase()}${prompt.title.slice(1)}` : prompt.title;
  const hintTone = hint.tone === 'error' ? 'text-error' : hint.tone === 'warning' ? 'text-warning' : 'text-ink-2';

  return (
    <TaskBlock target={`${moduleId}/pisanie/${prompt.id}`} title={title}>
      <Columns wideLeft>
        <Column>
          <section className="card grid gap-3 p-6 text-base leading-6 text-ink">
            <p>{prompt.taskPrompt}</p>
            {prompt.level === 'P' ? (
              <ul className="grid list-disc gap-1.5 pl-5">
                {prompt.bulletPoints.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            ) : (
              <TopicPicker prompt={prompt} topicIndex={topicIndex} onPick={pickTopic} />
            )}
          </section>
          <section className="card grid gap-4 p-6">
            <TextArea label={t(isEmail ? 'unit.yourEmail' : 'unit.yourText')} lang="en" rows={14} spellCheck={false} value={text} onChange={(e) => save({ text: e.target.value })} />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-base leading-6 text-ink-2">
                <span className="tabular-nums">
                  <b className="font-semibold text-ink">{words}</b> {t('unit.wordCount', { min: limits.min, max: limits.max })}
                </span>
                {/* Only what costs points is said beside the count: too short or too long a text. */}
                {(hint.tone === 'warning' || hint.tone === 'error') && (
                  <span role="status" className={`block text-sm leading-5 ${hintTone}`}>
                    {t(hint.key, { n: hint.missing ?? 0 })}
                  </span>
                )}
              </p>
              <SaveWork active={!!text.trim()} />
            </div>
          </section>
        </Column>
        <Column>
          <FoldCard title={t('unit.help')}>
            <Fold title={t('speak.phrases')}>
              <ul lang="en" className="grid list-disc gap-1.5 pl-5">
                {prompt.usefulPhrases.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Fold>
            <Fold title={t('unit.writingPlan')}>
              <ol className="grid list-decimal gap-1.5 pl-5">
                {plan.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ol>
            </Fold>
            <Fold title={t(isEmail ? 'unit.modelEmail' : 'unit.modelText')}>
              <p lang="en" className="whitespace-pre-line">
                {model}
              </p>
            </Fold>
          </FoldCard>
          <TextCheckCard key={prompt.id} prompt={prompt} text={text} />
          <SelfCheck title={t('unit.selfCheck')} prompt={prompt} topicIndex={topicIndex} words={words} value={selfCheck} onChange={(v) => save({ selfCheck: v })} />
        </Column>
      </Columns>
    </TaskBlock>
  );
};
