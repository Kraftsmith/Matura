import React from 'react';
import { useSettings } from '../../useSettings';

/** The page of the trial: its own header and colours, no menu of the service. */
export const TrialPage: React.FC<{ header?: React.ReactNode; children: React.ReactNode }> = ({ header, children }) => (
  <div className="trial-palette min-h-screen bg-page text-ink">
    {header || <TrialHeader />}
    {children}
  </div>
);

export const TrialHeader: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <header className="relative z-10 bg-surface shadow-card">
    <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-8">
      <a href="/" aria-label="maturaenglish" className="inline-flex -skew-x-12 border-2 border-primary text-lg leading-[26px] font-bold">
        <span className="bg-surface px-[7px] text-ink">matura</span>
        <span className="bg-primary px-[9px] text-white">english</span>
      </a>
      {children}
    </div>
  </header>
);

/** Back to the service for a signed-in learner, who came from its Egzamin page. */
export const ToExams: React.FC = () => (
  <a href="#egzamin" className="inline-flex min-h-11 items-center font-semibold hover:text-primary">
    {useSettings().t('exam.title')}
  </a>
);

/** One narrow column: the start, the email. */
export const Narrow: React.FC<{ children: React.ReactNode }> = ({ children }) => <main className="mx-auto max-w-[624px] px-4 pt-6 pb-16 sm:px-8 sm:pt-14">{children}</main>;

export const PAGE_TITLE = 'text-3xl leading-10 font-medium heading-tight outline-none sm:text-4xl sm:leading-12';

/** A card with one message and its buttons: an exam in progress, no connection. */
export const StateCard: React.FC<{ icon?: React.ReactNode; title: string; text?: React.ReactNode; children?: React.ReactNode; heading?: 'h1' | 'h2' }> = ({ icon, title, text, children, heading: Heading = 'h1' }) => (
  <section className="card p-6">
    <div className="flex gap-3">
      {icon}
      <div>
        <Heading className="mb-2 text-xl leading-7 font-semibold">{title}</Heading>
        {text && <p>{text}</p>}
      </div>
    </div>
    {children && <div className="mt-5 flex flex-wrap gap-3">{children}</div>}
  </section>
);
