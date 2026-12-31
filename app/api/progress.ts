import { recordActivity } from './_lib/activity.js';
import { examGet, examPost } from './_lib/exam/routes.js';
import { badRequest, db, guarded, json, requireUser, unauthorized } from './_lib/http.js';
import { attemptsOf } from './_lib/exam/attempts.js';
import { marksOf, oralMarksOf } from './_lib/exam/marks.js';
import { ownOralMocks, toProgressState, validModuleData, validModuleKey, validOralMocks } from './_lib/progress.js';

// The learner's own work only: no route here takes a user id, so there is no one else's id to put in.
// GET /api/progress, PUT /api/progress?moduleId=<id> (or no moduleId: lastModuleId, lastDeckId and the mock oral exams)
// ?resource=exam… is the mock written exam (./_lib/exam/routes.ts): it shares this function because the Hobby plan has twelve.

export const GET = guarded(async (req) => {
  const params = new URL(req.url).searchParams;
  if (params.has('resource')) return examGet(req, params);
  const user = await requireUser(req);
  if (!user) return unauthorized();
  const sql = db();
  const rows = await sql`select module_id, data from progress where user_id = ${user.id}`;
  const [row] = await sql`select progress_meta from users where id = ${user.id}`;
  const [attempts, oral] = await Promise.all([attemptsOf(user.id), oralMarksOf(user.id)]);
  return json({ state: toProgressState(rows, row?.progress_meta ?? {}, marksOf(attempts), oral) });
});

export const PUT = guarded(async (req) => {
  const user = await requireUser(req);
  if (!user) return unauthorized();
  // A tab left open overnight saves without opening the service again.
  await recordActivity(user.id);
  if (user.role !== 'student') return json({ ok: true });

  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const moduleId = new URL(req.url).searchParams.get('moduleId');
  const sql = db();

  if (moduleId === null) {
    const { lastModuleId, lastDeckId, updatedAt, oralMocks } = body ?? {};
    const pointers = { lastModuleId, lastDeckId, updatedAt };
    if (Object.values(pointers).some((v) => v !== undefined && (typeof v !== 'string' || v.length > 80))) return badRequest();
    if (!validOralMocks(oralMocks)) return badRequest();
    const meta = { ...pointers, oralMocks: ownOralMocks(oralMocks) };
    await sql`update users set progress_meta = ${JSON.stringify(meta)}::jsonb where id = ${user.id}`;
    return json({ ok: true });
  }

  if (!validModuleKey(moduleId) || !validModuleData(body)) return badRequest();
  await sql`
    insert into progress (user_id, module_id, data) values (${user.id}, ${moduleId}, ${JSON.stringify(body)}::jsonb)
    on conflict (user_id, module_id) do update set data = excluded.data, updated_at = now()`;
  return json({ ok: true });
});

export const POST = guarded(async (req) => examPost(req, new URL(req.url).searchParams));
