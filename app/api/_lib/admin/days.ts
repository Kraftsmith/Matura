import type { DayCount } from '../../../src/admin/types.js';
import { addDays } from '../schedule.js';

/** The charts of the panel show this many days, today included. */
export const CHART_DAYS = 30;

export const firstDay = (today: string): string => addDays(today, 1 - CHART_DAYS);

/** Every day of the chart, the oldest first; a day without a row is 0. */
export const fillDays = (rows: Record<string, unknown>[], today: string): DayCount[] => {
  const found = new Map(rows.map((r) => [r.day as string, r.n as number]));
  return Array.from({ length: CHART_DAYS }, (_, i) => {
    const day = addDays(firstDay(today), i);
    return { day, n: found.get(day) ?? 0 };
  });
};
