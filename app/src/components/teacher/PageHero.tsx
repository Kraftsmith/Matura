import React from 'react';

/** The pale band with the title at the top of a page, and its buttons: beside the title, under it on a phone. */
export const PageHero: React.FC<{ title: React.ReactNode; note?: React.ReactNode; children?: React.ReactNode }> = ({ title, note, children }) => (
  <div className="-mx-4 -mt-4 bg-hero px-4 pt-6 pb-6 sm:-mx-6 sm:-mt-6 sm:px-6 lg:-mx-8 lg:-mt-8 lg:px-8">
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
      <div className="min-w-0">
        <h1 className="text-3xl leading-10 font-medium sm:text-4xl sm:leading-12">{title}</h1>
        {note && <p className="mt-1 text-base leading-6 text-ink-2">{note}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-3 max-sm:w-full max-sm:gap-2 max-sm:*:flex-1 max-sm:*:px-2 max-sm:*:whitespace-nowrap">{children}</div>}
    </div>
  </div>
);
