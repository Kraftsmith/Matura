import { describe, expect, it } from 'vitest';
import { daysSince, formatRelative } from './progressSummary';

const t = (key: string, vars?: Record<string, string | number>) => (vars ? `${key} ${vars.n}` : key);
const label = (iso: string | undefined, now: string) => formatRelative(iso, t, 'pl-PL', Date.parse(now));

describe('the day of the last activity', () => {
  it('counts calendar days in Warsaw, not spans of 24 hours', () => {
    // 20:00 in Warsaw, seen at 8:00 the next morning: 12 hours later, and yesterday.
    expect(label('2026-11-10T19:00:00.000Z', '2026-11-11T07:00:00.000Z')).toBe('dash.yesterday');
    // Half past midnight in Warsaw is a new day, though in UTC it is not.
    expect(label('2026-11-10T22:30:00.000Z', '2026-11-10T23:30:00.000Z')).toBe('dash.yesterday');
    expect(label('2026-11-10T00:30:00.000Z', '2026-11-10T22:30:00.000Z')).toBe('dash.today');
  });

  it('says how many days ago, then the date', () => {
    expect(label('2026-11-03T22:30:00.000Z', '2026-11-11T07:00:00.000Z')).toBe('dash.daysAgo 8');
    expect(label('2026-09-01T10:00:00.000Z', '2026-11-11T07:00:00.000Z')).toBe('1.09.2026');
    // Already 2 September in Warsaw, whatever the zone of the browser.
    expect(label('2026-09-01T22:30:00.000Z', '2026-11-11T07:00:00.000Z')).toBe('2.09.2026');
  });

  it('has nothing to say without a moment', () => {
    expect(label(undefined, '2026-11-11T07:00:00.000Z')).toBe('dash.never');
    expect(label('nonsense', '2026-11-11T07:00:00.000Z')).toBe('dash.never');
    expect(daysSince(undefined)).toBeUndefined();
  });
});
