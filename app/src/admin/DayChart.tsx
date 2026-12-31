import React from 'react';
import { Card } from '../components/ui';
import { chartLabels, chartText } from './chart';
import type { DayCount } from './types';

interface DayChartProps {
  title: string;
  /** The line under the title: how many over all the days. */
  total: string;
  note?: string;
  days: DayCount[];
}

/** One bar a day, the number above and the day below. A phone has no room for every label (chart.ts). */
export const DayChart: React.FC<DayChartProps> = ({ title, total, note, days }) => {
  const labels = chartLabels(days);
  const max = Math.max(1, ...days.map((d) => d.n));
  return (
    <Card as="section" padding="none" className="p-4 lg:p-6">
      <h2 className="text-xl leading-7 font-semibold">{title}</h2>
      <p className="mt-1">{total}</p>
      {note && <p className="mt-0.5 text-sm leading-5 text-ink-2">{note}</p>}
      <div role="img" aria-label={chartText(title, days)} className="mt-1 flex tabular-nums lg:mt-2">
        {days.map((d, i) => (
          <span key={d.day} className="flex min-w-0 flex-1 flex-col items-center">
            <span className="flex h-[132px] flex-col items-center justify-end lg:h-44">
              <span className={`text-[11px] leading-4 lg:text-[13px] ${labels[i].phoneNumber ? '' : 'max-lg:hidden'} ${labels[i].phoneAside ? 'max-lg:-translate-x-1/2' : ''}`}>{d.n}</span>
              <span
                className="h-[calc(var(--part)*96px)] w-[7px] rounded-t-sm bg-primary lg:h-[calc(var(--part)*140px)] lg:w-[clamp(12px,1.6vw,22px)] lg:rounded-t"
                style={{ '--part': d.n / max, minHeight: d.n ? 2 : 0 } as React.CSSProperties}
              />
            </span>
            <span className="h-[39px] self-stretch border-t border-chip pt-1.5 text-center text-[11px] leading-4 whitespace-nowrap text-ink-2 lg:text-xs">
              {/* Wider than its bar on a phone: centred under it all the same. */}
              <span className={`flex flex-col items-center ${labels[i].phoneDay ? '' : 'max-lg:hidden'}`}>
                <span>{labels[i].day}</span>
                {labels[i].month && <span>{labels[i].month}</span>}
              </span>
            </span>
          </span>
        ))}
      </div>
    </Card>
  );
};
