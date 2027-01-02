import type { AdminPayments } from '../../../src/admin/types.js';
import { hasFullAccess } from '../access.js';
import { db } from '../http.js';
import { TIME_ZONE, todayInWarsaw } from '../schedule.js';
import { fillDays, firstDay } from './days.js';

/**
 * The person met a closed module, rule or exam (AD-35.0). Only the first time is kept. The browser says that it
 * showed the lock; who the person is and that they have no full access is decided here.
 */
export const recordPaywallHit = async (userId: string): Promise<void> => {
  const sql = db();
  const [row] = await sql`select email from users where id = ${userId}`;
  if (!row || hasFullAccess(row.email)) return;
  await sql`insert into paywall_hits (user_id) values (${userId}) on conflict (user_id) do nothing`;
};

export const adminPayments = async (): Promise<AdminPayments> => {
  const today = todayInWarsaw();
  const rows = await db()`
    select to_char(h.hit_at at time zone ${TIME_ZONE}, 'YYYY-MM-DD') as day, count(*)::int as n from paywall_hits h join users u on u.id = h.user_id
    where u.email_verified_at is not null and (h.hit_at at time zone ${TIME_ZONE})::date >= ${firstDay(today)}::date
    group by 1`;
  return { paywall: fillDays(rows, today) };
};
