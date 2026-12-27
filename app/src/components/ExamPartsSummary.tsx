import React from 'react';
import { courseCoverage, type CoveragePart } from '../maturaCoverage';
import type { ProgressState } from '../progress-context';
import type { I18nKey } from '../i18n';
import type { ExamLevel } from '../users';
import { useSettings } from '../useSettings';
import { Meter } from './ui';

const PARTS: { part: CoveragePart; key: I18nKey }[] = [
  { part: 'listening', key: 'tab.listening' },
  { part: 'reading', key: 'tab.reading' },
  { part: 'language', key: 'tab.srodki' },
  { part: 'writing', key: 'tab.writing' },
  { part: 'speaking', key: 'matura.speaking' },
];

/**
 * The course by exam part and level: "Czytanie P: 1/2 · R: 0/0" (Spec - Egzamin i luki §15). The learner sees their
 * own, the teacher each learner's. The oral exam has no level, so it has one count. Only the extended level counts R:
 * the numbers add up to the ones in the teacher's panel.
 */
export const ExamPartsSummary: React.FC<{ state: ProgressState | undefined; level: ExamLevel | undefined }> = ({ state, level }) => {
  const { t } = useSettings();
  const extended = level === 'rozszerzona';
  const p = Object.fromEntries(courseCoverage('P', state).map((c) => [c.part, c]));
  const r = Object.fromEntries(courseCoverage('R', state).map((c) => [c.part, c]));
  const cell = (c: { done: number; total: number } | undefined, label?: string) =>
    !c || c.total === 0 ? (
      <span className="text-ink-3">{label ? `${label}: ` : ''}{t('matura.soon')}</span>
    ) : (
      <span className="tabular-nums">
        {label ? `${label}: ` : ''}
        <b className="font-semibold text-ink">{c.done}</b>/{c.total}
      </span>
    );
  return (
    <section className="grid gap-3 card p-6" aria-label={t('dash.parts')}>
      <h2 className="text-lg leading-7 font-semibold text-ink">{t('dash.parts')}</h2>
      <ul className="grid gap-3">
        {PARTS.map(({ part, key }) => {
          const all = part === 'speaking' || !extended ? p[part] : { done: p[part].done + r[part].done, total: p[part].total + r[part].total };
          return (
            <li key={part} className="grid gap-1 sm:grid-cols-[10rem_minmax(0,1fr)_14rem] sm:items-center sm:gap-4">
              <span className="text-base leading-6 font-semibold text-ink">{t(key)}</span>
              <Meter value={all.total ? (all.done / all.total) * 100 : 0} tone="success" label={t(key)} />
              <span className="flex gap-3 text-sm leading-5 text-ink-2">
                {part === 'speaking' || !extended ? cell(p[part]) : (
                  <>
                    {cell(p[part], 'P')}
                    {cell(r[part], 'R')}
                  </>
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
