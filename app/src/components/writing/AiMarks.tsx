import React from 'react';
import { ArrowRight } from 'lucide-react';
import { markErrors } from '../../exam/errorMarks';
import type { AiMarks as Marks, WritingCriterion, WritingPoints } from '../../exam/types';
import type { I18nKey } from '../../i18n';
import { useSettings } from '../../useSettings';
import { maxScore } from '../../writing';
import { Chip } from '../ui';

const CRITERIA: { id: WritingCriterion; title: I18nKey; max: number }[] = [
  { id: 'tresc', title: 'write.critTresc', max: 5 },
  { id: 'spojnosc', title: 'write.critSpojnosc', max: 2 },
  { id: 'zakres', title: 'write.critZakres', max: 3 },
  { id: 'poprawnosc', title: 'write.critPoprawnosc', max: 2 },
];

const sum = (p: WritingPoints) => p.tresc + p.spojnosc + p.zakres + p.poprawnosc;

/** The learner's text with the mistakes the AI found, marked where they stand. */
export const TextWithErrors: React.FC<{ text: string; marks?: Marks }> = ({ text, marks }) => (
  <p lang="en" className="[overflow-wrap:anywhere] whitespace-pre-line">
    {markErrors(text, marks?.errors.map((e) => e.place) ?? []).map((part, i) =>
      part.wrong ? (
        <mark key={i} className="rounded bg-warning-tint px-0.5 font-semibold text-warning">
          {part.text}
        </mark>
      ) : (
        part.text
      ),
    )}
  </p>
);

/** What the AI says about a text of the basic level: points with a reason, the four points of the task, mistakes and one advice. */
export const AiMarks: React.FC<{
  marks: Marks;
  points: WritingPoints;
  /** The points of the text before this one, shown beside. */
  before?: WritingPoints;
  bullets: readonly string[];
  /** With the sum, where nothing else on the page gives it. */
  total?: boolean;
}> = ({ marks, points, before, bullets, total }) => {
  const { t } = useSettings();
  const ok = marks.subject === 'ok';
  return (
    <>
      <div>
        <h4 className="text-xl leading-7 font-semibold">{t('ai.title')}</h4>
        <p className="mt-1 text-base leading-6 text-ink-2">{t('ai.label')}</p>
      </div>
      {total && (
        <p className="text-base leading-6">
          <b className="text-2xl leading-8 font-semibold tabular-nums">{t('exam.xOfY', { x: sum(points), y: maxScore.P })}</b>
          {before && <span className="text-ink-2 tabular-nums"> {t('ai.was', { n: sum(before) })}</span>}
        </p>
      )}
      {!ok && (
        <div className="tile px-4 py-3 text-base leading-6">
          <p className="font-semibold">{t('ai.noPoints')}</p>
          <p lang="pl">{marks.why.tresc}</p>
        </div>
      )}
      <dl className="divide-y divide-line-soft">
        {CRITERIA.map(({ id, title, max }) => (
          <div key={id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-1 py-3 text-base leading-6 first:pt-0">
            <dt className="font-semibold">{t(title)}</dt>
            <dd className="text-right font-semibold tabular-nums">
              {t('exam.xOfY', { x: points[id], y: max })}
              {before && <span className="block text-sm leading-5 font-normal text-ink-2">{t('ai.was', { n: before[id] })}</span>}
            </dd>
            {ok && (
              <dd className="col-span-2 text-ink-2">
                <span lang="pl">{marks.why[id]}</span>
                {id === 'tresc' && marks.check.level === 'P' && (
                  <ul className="mt-3 grid gap-3">
                    {marks.check.bullets.map((mark, i) => (
                      <li key={i} className="grid justify-items-start gap-1">
                        <span lang="pl" className="text-ink">
                          {bullets[i]}
                        </span>
                        <Chip tone={mark === 2 ? 'primary' : mark === 1 ? 'neutral' : 'warning'}>{t(`ai.bullet${mark as 0 | 1 | 2}`)}</Chip>
                        {marks.quotes[i] && (
                          <q lang="en" className="[overflow-wrap:anywhere] italic">
                            {marks.quotes[i]}
                          </q>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </dd>
            )}
          </div>
        ))}
      </dl>
      {ok && (
        <>
          <div className="tile px-4 py-3 text-base leading-6">
            <h5 className="font-semibold">{t('ai.advice')}</h5>
            <p lang="pl">{marks.advice}</p>
          </div>
          <div className="text-base leading-6">
            <h5 className="font-semibold">{t('ai.errors')}</h5>
            {marks.errors.length ? (
              <ul className="mt-1 divide-y divide-line-soft">
                {marks.errors.map((e, i) => (
                  <li key={i} className="py-2.5">
                    <p lang="en" className="[overflow-wrap:anywhere]">
                      {e.place} <ArrowRight aria-hidden className="inline h-4 w-4 text-ink-2" /> <b className="font-semibold">{e.right}</b>
                    </p>
                    <p lang="pl" className="text-ink-2">
                      {e.whyPl}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-1 text-ink-2">{t('ai.noErrors')}</p>
            )}
          </div>
        </>
      )}
    </>
  );
};
