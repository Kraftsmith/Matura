import type { DayCount } from './types';

export interface ChartLabel {
  day: number;
  /** Named under the first day, today and the first of a month. */
  month?: string;
  /** What a phone shows: the number only over the highest bar and today, the day only under every seventh and today. */
  phoneNumber: boolean;
  /** On a phone the highest number stands left of its bar, or it would run into today's. */
  phoneAside: boolean;
  phoneDay: boolean;
}

// American short months are always three letters: British ones have "Sept".
const MONTH = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' });
export const monthOf = (day: string): string => MONTH.format(new Date(`${day}T12:00:00Z`));

export const chartLabels = (days: DayCount[]): ChartLabel[] => {
  const last = days.length - 1;
  const max = Math.max(...days.map((d) => d.n));
  const highest = max > 0 ? days.findIndex((d) => d.n === max) : -1;
  return days.map(({ day }, i) => {
    const date = Number(day.slice(8));
    return {
      day: date,
      month: i === 0 || i === last || date === 1 ? monthOf(day) : undefined,
      phoneNumber: i === highest || i === last,
      phoneAside: i === highest && i < last && last - i <= 2,
      // The day before today would run into today's own label.
      phoneDay: i === last || (i % 7 === 0 && last - i > 2),
    };
  });
};

/** "186 people in the last 30 days". */
export const peopleText = (n: number): string => `${n} ${n === 1 ? 'person' : 'people'} in the last 30 days`;

/** The same data in words, for a screen reader. */
export const chartText = (title: string, days: DayCount[]): string => `${title}. ${days.map((d) => `${Number(d.day.slice(8))} ${monthOf(d.day)}: ${d.n}`).join(', ')}`;
