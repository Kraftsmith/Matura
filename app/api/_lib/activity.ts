import { db } from './http.js';
import { todayInWarsaw } from './schedule.js';

/**
 * The person was here today: opened the service signed in, or did an exercise (Spec "Панель администратора", AD-25.0).
 * One row for a person and a Warsaw day, with the last moment in it. It only counts: a failure never stops the learner's own request.
 */
export const recordActivity = async (userId: string): Promise<void> => {
  try {
    await db()`
      insert into activity_days (user_id, day) values (${userId}, ${todayInWarsaw()}::date)
      on conflict (user_id, day) do update set last_at = now() where activity_days.last_at < now() - interval '1 minute'`;
  } catch (e) {
    console.error('activity_error', (e as { code?: string }).code ?? 'unknown');
  }
};
