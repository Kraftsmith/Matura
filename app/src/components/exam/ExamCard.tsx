import React from 'react';

/** One exam on the Egzamin page. `mark`: that it is the learner's homework. */
export const ExamCard: React.FC<{ title: string; note: string; chip?: React.ReactNode; mark?: React.ReactNode; children?: React.ReactNode; actions: React.ReactNode }> = ({ title, note, chip, mark, children, actions }) => (
  <li className="card flex flex-col gap-4 p-6">
    <div>
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xl leading-7 font-semibold">{title}</h3>
        {chip}
      </div>
      <p className="mt-1 text-sm leading-5 text-ink-2">{note}</p>
    </div>
    <div className="flex empty:hidden">{mark}</div>
    {children}
    <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2">{actions}</div>
  </li>
);
