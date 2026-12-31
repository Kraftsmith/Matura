import type { AdminPerson } from '../../../src/admin/types.js';
import { db } from '../http.js';
import { resultsOf } from './results.js';

/** The latest of the moments, null when there is none. */
const latest = (moments: unknown[]): string | null => {
  const times = moments.map((m) => (m ? new Date(m as string).getTime() : NaN)).filter((t) => !Number.isNaN(t));
  return times.length ? new Date(Math.max(...times)).toISOString() : null;
};
/** The `at` of an oral exam came from a browser with its own clock: a moment that has not come yet is left out. */
const past = (at: unknown): boolean => typeof at === 'string' && Date.parse(at) <= Date.now();

/**
 * Every account with a confirmed address (the same people as in the charts), the newest first.
 * An exam is finished as in stateOf (../exam/attempts.ts): handed in or out of time, and not broken off.
 * Whoever worked only before the days were recorded has the moment of their last saved work.
 */
export const adminPeople = async (): Promise<AdminPerson[]> => {
  const sql = db();
  const [users, work] = await Promise.all([
    sql`
      select u.id, u.name, u.email, u.role, u.level, u.created_at,
        (select max(last_at) from activity_days where user_id = u.id) as active_at,
        greatest((select max(updated_at) from progress where user_id = u.id), (select max(greatest(started_at, submitted_at, aborted_at)) from exam_attempts where user_id = u.id)) as saved_at,
        (select count(*)::int from exam_attempts a where a.user_id = u.id and a.aborted_at is null
          and (a.submitted_at is not null or a.started_at + make_interval(mins => a.minutes, secs => a.paused_seconds) <= now())) as written,
        u.progress_meta -> 'oralMocks' as oral
      from users u where u.email_verified_at is not null order by u.created_at desc, u.id`,
    // Only the parts resultsOf reads: the answers do not even leave the database.
    sql`
      select p.user_id, p.module_id, jsonb_build_object(
        'test', m -> 'test', 'testTasks', m -> 'testTasks', 'listening', m -> 'listening', 'reading', m -> 'reading',
        'exercises', m -> 'exercises', 'speaking', m -> 'speaking', 'essays', m -> 'essays', 'essay', m -> 'essay') as data
      from progress p join users u on u.id = p.user_id, lateral (select p.data -> 'module' as m) x
      where u.role = 'student' and u.email_verified_at is not null and jsonb_typeof(m) = 'object'`,
  ]);
  const modules = new Map<string, AdminPerson['modules']>();
  for (const row of work) {
    const own = modules.get(row.user_id as string) ?? {};
    own[row.module_id as string] = resultsOf(row.data as Record<string, unknown>);
    modules.set(row.user_id as string, own);
  }
  return users.map((u) => {
    const oral: { at?: unknown }[] = Array.isArray(u.oral) ? u.oral : [];
    return {
      id: u.id as string,
      name: u.name as string,
      email: u.email as string,
      role: u.role as AdminPerson['role'],
      signedUp: new Date(u.created_at as string).toISOString(),
      lastActive: latest(u.active_at ? [u.active_at] : [u.saved_at, ...oral.map((m) => m?.at).filter(past)]),
      exams: (u.written as number) + oral.length,
      ...(u.level ? { level: u.level as AdminPerson['level'] } : {}),
      modules: modules.get(u.id as string) ?? {},
    };
  });
};
