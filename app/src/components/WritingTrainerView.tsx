import React, { useEffect, useState } from 'react';
import { Check, CheckCircle2, ChevronDown, ChevronUp, Copy, Sparkles } from 'lucide-react';
import type { WritingPrompt, WritingPromptR } from '../types';
import { LevelChip } from './LevelFilter';
import { SaveWork } from './SaveWork';
import { CopyLinkButton } from './CopyLinkButton';
import { SelfCheck } from './writing/SelfCheck';
import { TextCheckCard } from './writing/TextCheckCard';
import { useEssayWork } from '../useTaskWork';
import { useSettings } from '../useSettings';
import { countWords } from '../writing';
import { pluralForm } from '../i18n';

interface WritingTrainerViewProps {
  moduleId: string;
  prompt: WritingPrompt;
  moduleTitle: string;
}

const hintTone = {
  neutral: 'bg-chip text-ink-2',
  success: 'bg-success-tint text-success',
  warning: 'bg-warning-tint text-warning',
  error: 'bg-error-tint text-error',
} as const;

/** The two topics of an extended-level task, one to choose. */
export const TopicPicker: React.FC<{ prompt: WritingPromptR; topicIndex: number; onPick: (i: number) => void }> = ({ prompt, topicIndex, onPick }) => {
  const { t } = useSettings();
  /** Arrow keys move the choice and the focus between the two topics; Tab enters at the chosen one. */
  const topicKeys = (e: React.KeyboardEvent<HTMLElement>) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (step === undefined) return;
    e.preventDefault();
    const next = (topicIndex + step + prompt.topics.length) % prompt.topics.length;
    onPick(next);
    e.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]')[next]?.focus();
  };

  return (
    <div className="grid gap-3" role="radiogroup" aria-label={t('write.chooseTopic')} onKeyDown={topicKeys}>
      <span className="text-sm leading-5 text-ink-2">{t('write.chooseTopic')}</span>
      {prompt.topics.map((tp, i) => (
        <button
          key={i}
          type="button"
          role="radio"
          aria-checked={topicIndex === i}
          tabIndex={topicIndex === i ? 0 : -1}
          onClick={() => onPick(i)}
          className={`grid cursor-pointer gap-1 rounded-lg border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-primary ${
            topicIndex === i ? 'border-primary bg-primary-tint' : 'border-line bg-surface hover:border-primary'
          }`}
        >
          <span className="text-sm leading-5 font-semibold text-ink-2">
            {t('write.topicN', { n: i + 1 })} · {tp.type}
          </span>
          <span className="text-base leading-6 text-ink">{tp.title}</span>
        </button>
      ))}
    </div>
  );
};

/** One writing task as in the exam: P with four bullets, R with two topics to choose from (Spec - Egzamin i luki §11). */
export const WritingTrainerView: React.FC<WritingTrainerViewProps> = ({ moduleId, prompt, moduleTitle }) => {
  const { t } = useSettings();
  const { text, topicIndex, words, selfCheck, limits, hint, model, type, plan, save, pickTopic } = useEssayWork(moduleId, prompt);
  const modelWords = countWords(model);
  const [showModel, setShowModel] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(id);
  }, [copied]);

  const copyModel = async () => {
    try {
      await navigator.clipboard.writeText(model);
      setCopied(true);
    } catch {
      // Clipboard refused or unavailable: nothing was copied, so no tick.
    }
  };

  return (
    <article className="grid gap-6">
      <header className="grid gap-2">
        <span className="text-sm leading-5 text-ink-2">
          {t('write.kicker')} · {moduleTitle}
        </span>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h2 className="text-2xl leading-8 font-semibold text-ink">{prompt.title}</h2>
          <CopyLinkButton rest={`${moduleId}/pisanie/${prompt.id}`} />
        </div>
        <div className="flex flex-wrap items-center gap-2 text-sm leading-5 text-ink-2">
          <LevelChip level={prompt.level} />
          <span>{type}</span>
          <span>·</span>
          <span>{t('write.limit', { min: limits.min, max: limits.max })}</span>
        </div>
      </header>

      <section className="card grid gap-4 p-6">
        <h3 className="text-base leading-6 font-semibold text-ink">{t('write.task')}</h3>
        <p className="max-w-[72ch] text-base leading-7 text-ink">{prompt.taskPrompt}</p>

        {prompt.level === 'P' ? (
          <ul className="grid gap-2">
            {prompt.bulletPoints.map((bp, i) => (
              <li key={i} className="flex items-start gap-2 text-base leading-6 text-ink">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                <span>{bp}</span>
              </li>
            ))}
          </ul>
        ) : (
          <TopicPicker prompt={prompt} topicIndex={topicIndex} onPick={pickTopic} />
        )}
      </section>

      <section className="card grid gap-3 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base leading-6 font-semibold text-ink">{t('write.yourText')}</h3>
          <span className={`rounded-full px-3 py-1 text-sm leading-5 font-semibold tabular-nums ${hintTone[hint.tone]}`}>
            {t('write.words', { n: words })} / {limits.min}–{limits.max}
          </span>
        </div>
        <textarea
          rows={12}
          value={text}
          onChange={(e) => save({ text: e.target.value })}
          placeholder={t('write.placeholder')}
          aria-label={t('write.yourText')}
          spellCheck={false}
          className="w-full resize-y rounded-lg border border-line p-4 text-base leading-7 text-ink outline-hidden focus:border-primary focus:ring-1 focus:ring-primary"
        />
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm leading-5">
          <span role="status" className={hint.tone === 'neutral' ? 'text-ink-2' : hint.tone === 'success' ? 'text-success' : hint.tone === 'warning' ? 'text-warning' : 'text-error'}>
            {t(hint.key, { n: hint.missing ?? 0 })}
          </span>
          <span className="flex items-center gap-3">
            <SaveWork active={!!text.trim()} />
            {text && (
              <button type="button" onClick={() => save({ text: '' })} className="cursor-pointer text-ink-2 underline hover:text-ink">
                {t('write.clear')}
              </button>
            )}
          </span>
        </div>
        <p className="text-sm leading-5 text-ink-2">{t('write.countRule')}</p>
      </section>

      <TextCheckCard key={prompt.id} prompt={prompt} text={text} />

      <SelfCheck prompt={prompt} topicIndex={topicIndex} words={words} value={selfCheck} onChange={(selfCheck) => save({ selfCheck })} />

      <div className="grid gap-4 md:grid-cols-2">
        <section className="card grid content-start gap-3 p-5">
          <h3 className="text-sm leading-5 font-semibold text-ink">{t('write.phrases')}</h3>
          <ul className="grid gap-1.5">
            {prompt.usefulPhrases.map((phrase, i) => (
              <li key={i} className="rounded-lg bg-hero px-3 py-2 text-sm leading-5 text-ink">
                {phrase}
              </li>
            ))}
          </ul>
        </section>
        <section className="card grid content-start gap-3 p-5">
          <h3 className="text-sm leading-5 font-semibold text-ink">{t('write.plan')}</h3>
          <ol className="grid gap-1.5">
            {plan.map((step, i) => (
              <li key={i} className="rounded-lg bg-hero px-3 py-2 text-sm leading-5 text-ink">
                {step}
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className="card grid gap-4 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button type="button" onClick={() => setShowModel((v) => !v)} aria-expanded={showModel} className="flex cursor-pointer items-center gap-2 text-base leading-6 font-semibold text-primary hover:text-primary-hover">
            <Sparkles className="h-5 w-5" aria-hidden />
            {showModel ? t('write.hideModel') : t('write.showModel')}
            {showModel ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          {showModel && (
            <button type="button" onClick={copyModel} className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-chip px-2.5 py-1 text-sm leading-5 font-semibold text-ink-2 hover:text-ink">
              {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
              {copied ? t('write.copied') : t('write.copy')}
            </button>
          )}
        </div>
        {showModel && (
          <>
            <p className="text-sm leading-5 text-ink-2">{t('write.modelNote', { words: t(`work.words${pluralForm(modelWords)}`, { n: modelWords }) })}</p>
            <div className="rounded-lg bg-hero p-5 text-base leading-7 whitespace-pre-line text-ink">{model}</div>
          </>
        )}
      </section>
    </article>
  );
};
