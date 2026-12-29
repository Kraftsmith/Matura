import React from 'react';
import { ChevronDown } from 'lucide-react';
import { matura, passRule } from '../../data/exam';
import { LEVEL_FACTS, ORAL_POINTS, ORAL_THRESHOLD, PASS_PERCENT, dayMonth, dayRange } from '../../exam/facts';
import { useSettings } from '../../useSettings';

const longDate = (iso: string, lang: 'pl' | 'en') => new Date(`${iso}T12:00:00`).toLocaleDateString(lang === 'en' ? 'en-GB' : 'pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });

/** "Matura 2027" on the exam page: the dates and what one has to pass. The rest of the rules stay on #matura. */
export const MaturaFacts: React.FC = () => {
  const { t, uiLang } = useSettings();
  const day = (iso: string) => dayMonth(iso, uiLang);
  const dates: [string, string][] = [
    [day(matura.declarationDeadline), t('exam.dates.declaration')],
    [`${day(matura.writtenDate)}, ${matura.writtenTime}`, t('exam.written.P')],
    [`${day(matura.extendedDate)}, ${matura.writtenTime}`, t('exam.written.R')],
    [dayRange(matura.oralFrom, matura.oralTo, uiLang), t('exam.dates.oral')],
    [day(matura.resultsDate), t('exam.dates.results')],
    [dayRange(matura.retakeWrittenDate, matura.retakeOralDate, uiLang), t('exam.dates.retake')],
  ];
  const basic = LEVEL_FACTS.P;
  const extra = passRule(matura.year).additionalSubjectMin;
  const rules: [string, string][] = [
    [t('exam.rules.pass'), t('exam.rules.passText', { p: PASS_PERCENT, k: basic.threshold ?? 0, n: basic.points, ko: ORAL_THRESHOLD, no: ORAL_POINTS })],
    [t('exam.rules.extended'), extra ? t('exam.rules.extendedMin', { p: extra }) : t('exam.rules.extendedNone', { year: matura.year })],
    [t('exam.rules.bring'), t('exam.rules.bringText')],
  ];
  return (
    <section className="grid gap-4">
      <h2 className="heading-tight text-2xl leading-8 font-semibold">{t('matura.nav', { year: matura.year })}</h2>
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <dl className="card divide-y divide-line-soft px-6 py-3">
          {dates.map(([date, what]) => (
            <div key={what} className="grid grid-cols-[minmax(110px,160px)_minmax(0,1fr)] gap-3 py-3 text-base leading-6">
              <dt className="font-semibold tabular-nums">{date}</dt>
              <dd>{what}</dd>
            </div>
          ))}
        </dl>
        <div className="card divide-y divide-line-soft px-6 py-2">
          {rules.map(([title, text], i) => (
            <details key={title} open={i === 0} className="group">
              <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-3 text-base leading-6 font-semibold focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                {title}
                <ChevronDown aria-hidden className="h-5 w-5 shrink-0 text-ink-2 transition-transform group-open:rotate-180" />
              </summary>
              <p className="pb-4 text-base leading-6">{text}</p>
            </details>
          ))}
        </div>
      </div>
      <p className="text-sm leading-5 text-ink-2">
        {t('exam.dates.source', { published: longDate(matura.publishedOn, uiLang), checked: longDate(matura.checkedOn, uiLang) })}{' '}
        <a href="#matura" className="font-semibold text-primary hover:underline">
          {t('exam.rules.more')}
        </a>
      </p>
    </section>
  );
};
