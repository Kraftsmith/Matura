import React from 'react';
import { useSettings } from '../../useSettings';

/** The grey band with the page title, edge to edge, as on the module pages. */
export const ExamHeader: React.FC<{ title: string; note?: React.ReactNode; back?: boolean; parent?: { href: string; text: string } }> = ({ title, note, back = true, parent }) => {
  const { t } = useSettings();
  return (
    <div className="-mx-4 -mt-4 bg-hero px-4 pt-6 pb-5 sm:-mx-6 sm:-mt-6 sm:px-6 lg:-mx-8 lg:-mt-8 lg:px-8">
      <h1 className="heading-tight text-3xl leading-10 font-medium sm:text-4xl sm:leading-12">
        {back && (
          <>
            <a href={parent?.href ?? '#egzamin'} className="text-ink-2 hover:text-primary">
              {parent?.text ?? t('exam.title')}
            </a>
            <span className="text-ink-2"> › </span>
          </>
        )}
        {title}
      </h1>
      {note && <p className="mt-1 text-base leading-6 text-ink-2">{note}</p>}
    </div>
  );
};

/** Points on a line, with a mark where the exam is passed. */
export const ScoreBar: React.FC<{ value: number; max: number; threshold?: number | null }> = ({ value, max, threshold }) => (
  <span aria-hidden className="relative block h-2 rounded-full bg-line-soft">
    <span className="block h-2 rounded-full bg-primary" style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
    {!!threshold && <span className="absolute -top-1 h-4 w-0.5 bg-ink" style={{ left: `${(threshold / max) * 100}%` }} />}
  </span>
);
