import { describe, expect, it } from 'vitest';
import { addDays } from '../time';
import { chartLabels, chartText, peopleText } from './chart';
import type { DayCount } from './types';

/** 30 days up to 14 February 2027, as on the design. */
const numbers = [9, 14, 11, 8, 6, 7, 5, 8, 10, 9, 6, 5, 7, 6, 8, 12, 15, 11, 9, 7, 8, 6, 9, 13, 11, 8, 7, 9, 10, 8];
const days: DayCount[] = numbers.map((n, i) => ({ day: addDays('2027-01-16', i), n }));

describe('labels of a chart by day', () => {
  it('names the month under the first day, the first of a month and today', () => {
    expect(chartLabels(days).flatMap((l) => (l.month ? [`${l.day} ${l.month}`] : []))).toEqual(['16 Jan', '1 Feb', '14 Feb']);
  });
  it('leaves a phone the highest number and today, and every seventh day', () => {
    const labels = chartLabels(days);
    expect(labels.flatMap((l, i) => (l.phoneNumber ? [numbers[i]] : []))).toEqual([15, 8]);
    expect(labels.flatMap((l) => (l.phoneDay ? [l.day] : []))).toEqual([16, 23, 30, 6, 14]);
  });
  it('marks one bar of two equal ones and none without data', () => {
    const count = (list: number[]) => chartLabels(list.map((n, i) => ({ day: addDays('2027-01-16', i), n }))).filter((l) => l.phoneNumber).length;
    expect(count([3, 5, 5, 1])).toBe(2);
    expect(count([0, 0, 0])).toBe(1);
  });
  it('moves the highest number aside when it is next to today', () => {
    const aside = (list: number[]) => chartLabels(list.map((n, i) => ({ day: addDays('2027-01-16', i), n }))).map((l) => l.phoneAside);
    expect(aside([1, 1, 15, 14])).toEqual([false, false, true, false]);
    expect(aside([1, 1, 14, 15])).toEqual([false, false, false, false]);
    expect(aside([15, 1, 1, 14])).toEqual([false, false, false, false]);
  });
  it('counts people in words', () => {
    expect([0, 1, 186].map(peopleText)).toEqual(['0 people in the last 30 days', '1 person in the last 30 days', '186 people in the last 30 days']);
  });
  it('reads out every day', () => {
    expect(chartText('New sign-ups', days.slice(0, 2))).toBe('New sign-ups. 16 Jan: 9, 17 Jan: 14');
  });
});
