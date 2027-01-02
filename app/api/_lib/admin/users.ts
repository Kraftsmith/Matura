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

const activity = async (today: string): Promise<Pick<AdminUsers, 'active' | 'activePeople'>> => {
  const sql = db();
  const from = firstDay(today);
  const [rows, [all]] = await Promise.all([
    sql`
      select to_char(a.day, 'YYYY-MM-DD') as day, count(*)::int as n from activity_days a join users u on u.id = a.user_id
      where u.email_verified_at is not null and a.day between ${from}::date and ${today}::date
      group by 1`,
    sql`
      select count(distinct a.user_id)::int as n from activity_days a join users u on u.id = a.user_id
      where u.email_verified_at is not null and a.day between ${from}::date and ${today}::date`,
  ]);
  return { active: fillDays(rows, today), activePeople: all.n as number };
};

export const adminUsers = async (): Promise<AdminUsers> => {
  const today = todayInWarsaw();
  const [created, active] = await Promise.all([signUps(today), activity(today)]);
  return { signUps: created, ...active };
};
