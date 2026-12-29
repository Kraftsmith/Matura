import React, { useState } from 'react';
import { ChevronDown, ClipboardCheck } from 'lucide-react';
import type { WritingPrompt } from '../../types';
import type { I18nKey } from '../../i18n';
import { useSettings } from '../../useSettings';
import {
  contentOnlyBelow,
  emptySelfCheckP,
  emptySelfCheckR,
  formMarksR,
  maxScore,
  scoreP,
  scoreR,
  trescP,
  zgodnoscR,
  type BulletMark,
  type SelfCheckP,
  type SelfCheckR,
} from '../../writing';
import { SaveOffer } from '../SaveOffer';

interface SelfCheckProps {
  prompt: WritingPrompt;
  topicIndex: number;
  words: number;
  value: SelfCheckP | SelfCheckR | undefined;
  onChange: (v: SelfCheckP | SelfCheckR) => void;
  title?: string;
}

/** Arrow keys move the choice and the focus within a radio group; Tab enters it only at the chosen button. */
const radioKeys = (e: React.KeyboardEvent<HTMLElement>, value: number, count: number, onChange: (v: number) => void) => {
  const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
  const next = e.key === 'Home' ? 0 : e.key === 'End' ? count - 1 : step === undefined ? undefined : (value + step + count) % count;
  if (next === undefined) return;
  e.preventDefault();
  onChange(next);
  e.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]')[next]?.focus();
};

/** A row of point buttons, 0..max, with an optional label per value. `locked`: set by the app, shown but not changed. */
const Points: React.FC<{ label: string; max: number; value: number; onChange: (v: number) => void; names?: string[]; hint?: string; locked?: boolean }> = ({ label, max, value, onChange, names, hint, locked }) => (
  <div className="grid gap-1.5 border-b border-line-soft py-3 last:border-b-0 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-4">
    <div className="grid gap-0.5">
      <span className="text-base leading-6 text-ink">{label}</span>
      {hint && <span className="text-sm leading-5 text-ink-2">{hint}</span>}
    </div>
    <div
      className="inline-flex flex-wrap gap-1 justify-self-start rounded-lg bg-chip p-1"
      role="radiogroup"
      aria-label={label}
      aria-disabled={locked || undefined}
      onKeyDown={locked ? undefined : (e) => radioKeys(e, value, max + 1, onChange)}
    >
      {Array.from({ length: max + 1 }, (_, v) => (
        <button
          key={v}
          type="button"
          role="radio"
          aria-checked={value === v}
          tabIndex={value === v ? 0 : -1}
          disabled={locked}
          onClick={() => onChange(v)}
          className={`min-w-9 rounded-md px-2.5 py-1 text-sm leading-5 font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary ${
            value === v ? 'bg-surface text-ink' : locked ? 'text-ink-2' : 'text-ink-2 hover:text-ink'
          } ${locked ? 'cursor-default' : 'cursor-pointer'}`}
        >
          {names?.[v] ?? v}
        </button>
      ))}
    </div>
  </div>
);

const Group: React.FC<{ title: string; result?: string; children: React.ReactNode }> = ({ title, result, children }) => (
  <div className="grid gap-1">
    <div className="flex items-baseline justify-between gap-3 border-b border-line pb-1">
      <h4 className="text-base leading-6 font-semibold text-ink">{title}</h4>
      {result && <span className="text-sm leading-5 font-semibold text-ink-2 tabular-nums">{result}</span>}
    </div>
    {children}
  </div>
);

/** "Sprawdź się jak egzaminator": the learner marks their own text against the CKE criteria (Spec - Egzamin i luki §11.3). */
export const SelfCheck: React.FC<SelfCheckProps> = ({ prompt, topicIndex, words, value, onChange, title }) => {
  const { t } = useSettings();
  // Open by default once there are marks, also when they arrive from the server after the first render.
  const [toggled, setToggled] = useState<boolean>();
  const open = toggled ?? !!value;

  const header = (
    <button type="button" onClick={() => setToggled(!open)} aria-expanded={open} className="flex w-full cursor-pointer items-center gap-2 text-left text-base leading-6 font-semibold text-primary hover:text-primary-hover">
      <ClipboardCheck className="h-5 w-5" aria-hidden />
      {title ?? t('write.selfCheck')}
      <ChevronDown className={`ml-auto h-5 w-5 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
    </button>
  );

  if (!open) return <section className="card p-6">{header}</section>;

  const total = (score: number, max: number) => (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-3 rounded-lg bg-hero px-4 py-3">
        <span className="text-2xl leading-8 font-semibold tabular-nums text-ink">
          {score}/{max}
        </span>
        <span className="text-sm leading-5 text-ink-2">{t('write.selfNote')}</span>
      </div>
      <SaveOffer done={!!value} />
    </>
  );

  const contentOnly = words > 0 && words < contentOnlyBelow[prompt.level];

  if (prompt.level === 'P') {
    const c = value && 'bullets' in value ? value : emptySelfCheckP();
    const set = (patch: Partial<SelfCheckP>) => onChange({ ...c, ...patch });
    const bulletNames = [t('write.bulletNone'), t('write.bulletAddressed'), t('write.bulletDeveloped')];
    return (
      <section className="card grid gap-5 p-6">
        {header}
        <p className="text-sm leading-5 text-ink-2">{t('write.selfIntro')}</p>
        <Group title={t('write.critTresc')} result={`${trescP(c.bullets)}/5`}>
          {prompt.bulletPoints.map((bp, i) => (
            <Points key={i} label={bp} max={2} names={bulletNames} value={c.bullets[i] ?? 0} onChange={(v) => set({ bullets: c.bullets.map((b, j) => (j === i ? (v as BulletMark) : b)) })} />
          ))}
          <p className="pt-2 text-sm leading-5 text-ink-2">{t('write.trescHint')}</p>
        </Group>
        <Group title={t('write.critOther')}>
          <Points label={t('write.critSpojnosc')} max={2} value={c.spojnosc} onChange={(v) => set({ spojnosc: v })} />
          <Points label={t('write.critZakres')} max={3} value={c.zakres} onChange={(v) => set({ zakres: v })} />
          <Points label={t('write.critPoprawnosc')} hint={t('write.noPunctuation')} max={2} value={c.poprawnosc} onChange={(v) => set({ poprawnosc: v })} />
        </Group>
        {contentOnly && <p className="text-sm leading-5 text-error">{t('write.hintContentOnlyP')}</p>}
        {total(scoreP(c, words), maxScore.P)}
      </section>
    );
  }

  const topic = prompt.topics[topicIndex];
  const c = value && 'content' in value ? value : emptySelfCheckR();
  const set = (patch: Partial<SelfCheckR>) => onChange({ ...c, ...patch });
  const contentLabels: string[] = [t(`write.introR.${topic.type}` as I18nKey), `${t('write.element')} 1: ${topic.elements[0]}`, `${t('write.element')} 2: ${topic.elements[1]}`, t('write.conclusion'), t('write.onTopic')];
  const formLabels: string[] = [t(`write.featuresR.${topic.type}` as I18nKey), t('write.composition'), t('write.paragraphs'), t('write.length280')];
  const form = formMarksR(c, words);
  const contentSum = c.content.reduce((a, b) => a + b, 0);
  const formSum = form.reduce((a, b) => a + b, 0);
  return (
    <section className="card grid gap-5 p-6">
      {header}
      <p className="text-sm leading-5 text-ink-2">{t('write.selfIntro')}</p>
      <Group title={t('write.critContentR')} result={`${contentSum}/10`}>
        {contentLabels.map((label, i) => (
          <Points key={i} label={label} max={2} value={c.content[i] ?? 0} onChange={(v) => set({ content: c.content.map((x, j) => (j === i ? v : x)) })} />
        ))}
      </Group>
      <Group title={t('write.critFormR')} result={`${formSum}/4`}>
        {formLabels.map((label, i) => (
          <Points
            key={i}
            label={label}
            max={1}
            value={form[i] ?? 0}
            locked={i === 3 && words > 0}
            hint={i === 3 && words > 0 ? t('write.lengthAuto') : undefined}
            onChange={(v) => set({ form: c.form.map((x, j) => (j === i ? v : x)) })}
          />
        ))}
        <p className="pt-2 text-sm leading-5 text-ink-2">{t('write.formHint')}</p>
      </Group>
      <p className="text-sm leading-5 text-ink">
        {t('write.zgodnosc')}: <span className="font-semibold tabular-nums">{zgodnoscR(contentSum, formSum)}/5</span>
      </p>
      <Group title={t('write.critOther')}>
        <Points label={t('write.critSpojnosc')} max={2} value={c.spojnosc} onChange={(v) => set({ spojnosc: v })} />
        <Points label={t('write.critZakres')} max={3} value={c.zakres} onChange={(v) => set({ zakres: v })} />
        <Points label={t('write.critPoprawnosc')} hint={t('write.withPunctuation')} max={3} value={c.poprawnosc} onChange={(v) => set({ poprawnosc: v })} />
      </Group>
      {contentOnly && <p className="text-sm leading-5 text-error">{t('write.hintContentOnlyR')}</p>}
      {total(scoreR(c, words), maxScore.R)}
    </section>
  );
};
