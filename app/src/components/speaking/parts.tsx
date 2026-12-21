import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Volume2 } from 'lucide-react';
import type { OralDialogueLine } from '../../types';
import { useSettings } from '../../useSettings';
import { speak } from '../../speech';
import { speakingRequirements } from '../../data/speaking';

/** A "Posłuchaj" button: the line is read aloud by the browser until recorded audio exists (§7.2, step 2). */
export const ListenButton: React.FC<{ text: string; label?: string }> = ({ text, label }) => {
  const { t } = useSettings();
  return (
    <button
      type="button"
      onClick={() => speak(text)}
      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg p-1.5 text-sm font-semibold text-primary hover:bg-primary-tint focus-visible:outline-2 focus-visible:outline-primary"
      title={t('speak.listen')}
      aria-label={label ?? t('speak.listen')}
    >
      <Volume2 className="h-4 w-4" aria-hidden />
    </button>
  );
};

/** A part of the page the learner opens when they want it: the model, the examiner's role. */
export const Reveal: React.FC<{ label: string; openLabel?: string; children: React.ReactNode }> = ({ label, openLabel, children }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="grid gap-3">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="inline-flex cursor-pointer items-center gap-1.5 justify-self-start text-base font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary"
      >
        {open ? <ChevronUp className="h-4 w-4" aria-hidden /> : <ChevronDown className="h-4 w-4" aria-hidden />}
        {open ? (openLabel ?? label) : label}
      </button>
      {open && children}
    </div>
  );
};

/** A model conversation, candidate and examiner by turns. */
export const Dialogue: React.FC<{ lines: OralDialogueLine[] }> = ({ lines }) => {
  const { t } = useSettings();
  return (
    <ol className="grid gap-2">
      {lines.map((l, i) => (
        <li key={i} className={`flex items-start gap-2 rounded-lg px-3 py-2 ${l.speaker === 'candidate' ? 'bg-primary-tint/50' : 'bg-hero'}`}>
          <span className="w-28 shrink-0 text-sm leading-6 font-semibold text-ink-2">{l.speaker === 'candidate' ? t('speak.you') : t('speak.examiner')}</span>
          <span className="flex-1 text-base leading-6 text-ink">{l.text}</span>
          <ListenButton text={l.text} />
        </li>
      ))}
    </ol>
  );
};

export const Phrases: React.FC<{ phrases: string[] }> = ({ phrases }) => {
  const { t } = useSettings();
  return (
    <section className="grid gap-2">
      <h3 className="text-lg leading-7 font-semibold text-ink">{t('speak.phrases')}</h3>
      <ul className="flex flex-wrap gap-2">
        {phrases.map((p) => (
          <li key={p} className="rounded-lg border border-line-soft bg-hero px-3 py-1.5 text-sm leading-5 text-ink">
            {p}
          </li>
        ))}
      </ul>
    </section>
  );
};

/** „Co sprawdza”: the requirements of the podstawa, as in Czytanie and Słuchanie. */
export const Requirements: React.FC<{ ids: string[] }> = ({ ids }) => {
  const { t } = useSettings();
  if (!ids.length) return null;
  return (
    <p className="text-sm leading-5 text-ink-2">
      <span className="font-semibold text-ink">{t('speak.requirement')}:</span>{' '}
      {ids.map((id) => `${id} ${speakingRequirements[id] ?? ''}`.trim()).join('; ')}
    </p>
  );
};

/** The heading of an oral task page: the task, the topic and the note that the oral exam has no level. */
export const TaskHeading: React.FC<{ kicker: string; title: string; action?: React.ReactNode }> = ({ kicker, title, action }) => {
  const { t } = useSettings();
  return (
    <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
      <div className="grid gap-1">
        <span className="text-sm leading-5 font-semibold text-primary">{kicker}</span>
        <h2 className="text-2xl leading-8 font-semibold text-ink">{title}</h2>
        <p className="text-sm leading-5 text-ink-2">{t('speak.noLevel')}</p>
      </div>
      {action}
    </div>
  );
};
