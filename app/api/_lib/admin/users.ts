import type { AdminUsers, DayCount } from '../../../src/admin/types.js';
import { db } from '../http.js';
import { TIME_ZONE, todayInWarsaw } from '../schedule.js';
import { fillDays, firstDay } from './days.js';

/**
 * Only accounts with a confirmed address: the others are deleted after a week (api/auth.ts), and the bars of past days
 * would shrink with them.
 */
const signUps = async (today: string): Promise<DayCount[]> =>
  fillDays(
    await db()`
      select to_char(created_at at time zone ${TIME_ZONE}, 'YYYY-MM-DD') as day, count(*)::int as n from users
      where email_verified_at is not null and (created_at at time zone ${TIME_ZONE})::date >= ${firstDay(today)}::date
      group by 1`,
    today,
  );

export const adminUsers = async (): Promise<AdminUsers> => ({ signUps: await signUps(todayInWarsaw()) });
