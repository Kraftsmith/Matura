import { badRequest, db, guarded, json, notFound, requireTeacher, requireUser, unauthorized, type SessionUser } from './_lib/http.js';
import { sendMail } from './_lib/mail.js';
import { notify, roughStanding } from './_lib/notify.js';
import { addHit, hitCount } from './_lib/rateLimit.js';
import {
  MAX_RANGE_DAYS,
  TIME_ZONE,
  addDays,
  autoCounted,
  classStudentIds,
  daysBetween,
  deletable,
  ensureSeriesLessons,
  isUuid,
  lessonsInRange,
  loadHomework,
  loadLesson,
  loadLessons,
  ownHomework,
  ownLesson,
  parseItems,
  parseTarget,
  type ItemInput,
  planAssign,
  removeLesson,
  replaceParticipants,
  studentLessons,
  syncHomeworkStudents,
  todayInWarsaw,
  uuidArray,
  validAttendance,
  validCancelledBy,
  validClock,
  validDay,
  validDuration,
  validIds,
  validInstant,
  validPlan,
  validStatus,
  validSummary,
  writeItems,
} from './_lib/schedule.js';
import { toMyHomework, toMyLesson, type Row } from './_lib/scheduleShapes.js';

// The twelfth and last function of the Hobby plan: everything about lessons and homework, picked by ?resource=.
// Teacher: GET lessons|overview|lesson|student|homework, POST lessons|lesson-status|lesson-move|homework|check|assign, PATCH lesson|homework, DELETE lesson|homework|check.
// Learner: GET my-lessons|my-homework, POST/DELETE my-tick, POST my-done.

/** New lessons a teacher may create in a day; stops a loop in a client from filling the table. */
const MAX_LESSONS_PER_DAY = 200;
/** How far ahead the class page and the learner's page look, and how far back the class page looks. */
const AHEAD_DAYS = 31;
const BACK_DAYS = 10;
const STUDENT_BACK_DAYS = 90;
const STUDENT_AHEAD_DAYS = 60;
/** Homework in one page of the homework panel. */
const HOMEWORK_PAGE = 60;
const MAX_TEACHER_COMMENT = 1000;

type Handler = (req: Request, user: SessionUser, params: URLSearchParams) => Promise<Response>;

const readBody = async (req: Request) => ((await req.json().catch(() => null)) ?? {}) as Record<string, unknown>;
const conflict = () => json({ error: 'conflict' }, 409);

const inClass = (ids: unknown, klass: Set<string>): ids is string[] => validIds(ids) && ids.every((id) => klass.has(id));

// ---- Teacher: lessons

const getLessons: Handler = async (_req, teacher, params) => {
  const from = params.get('from');
  const to = params.get('to');
  if (!validDay(from) || !validDay(to) || daysBetween(from, to) < 0 || daysBetween(from, to) > MAX_RANGE_DAYS) return badRequest();
  await ensureSeriesLessons(teacher.id, from, to);
  return json({ lessons: await loadLessons(await lessonsInRange(teacher.id, from, to)) });
};

/**
 * Around today, for the class page and the lesson bar, plus the class's recent homework. What still waits for the
 * teacher comes whatever its age: past lessons nobody filled in and homework not checked yet.
 */
const getOverview: Handler = async (_req, teacher) => {
  const today = todayInWarsaw();
  const from = addDays(today, -BACK_DAYS);
  const to = addDays(today, AHEAD_DAYS);
  await ensureSeriesLessons(teacher.id, from, to);
  const readLessons = async () => {
    const [older, near] = await Promise.all([
      db()`
        select * from lessons where teacher_id = ${teacher.id} and status = 'planned' and starts_at < ${from}::date::timestamp at time zone ${TIME_ZONE}
        order by starts_at desc limit 50`,
      lessonsInRange(teacher.id, from, to),
    ]);
    return loadLessons([...older.reverse(), ...near]);
  };
  const readHomework = async () =>
    loadHomework(await db()`
      select * from homework h
      where h.teacher_id = ${teacher.id}
        and (h.due_at > now() - interval '30 days' or exists (
          select 1 from homework_students s
          join teacher_students ts on ts.teacher_id = h.teacher_id and ts.student_id = s.student_id
          where s.homework_id = h.id and s.checked_at is null))
      order by h.due_at desc limit 500`);
  const [lessons, homework] = await Promise.all([readLessons(), readHomework()]);
  return json({ lessons, homework });
};

const getLesson: Handler = async (_req, teacher, params) => {
  const row = await ownLesson(teacher.id, params.get('id'));
  if (!row) return notFound();
  return json({ lesson: await loadLesson(row.id as string) });
};

/** Everything about one learner: their lessons and every homework they were given. */
const getStudent: Handler = async (_req, teacher, params) => {
  const studentId = params.get('id');
  if (!studentId || !(await classStudentIds(teacher.id)).has(studentId)) return notFound();
  const [lessons, homework] = await Promise.all([
    studentLessons(teacher.id, studentId).then(loadLessons),
    db()`select h.* from homework h join homework_students s on s.homework_id = h.id where h.teacher_id = ${teacher.id} and s.student_id = ${studentId} order by h.due_at desc limit 300`.then(loadHomework),
  ]);
  return json({ lessons, homework });
};

const createLesson: Handler = async (req, teacher) => {
  const body = await readBody(req);
  const { studentIds, date, time, durationMin, plan = '', repeat, until } = body;
  const klass = await classStudentIds(teacher.id);
  if (!inClass(studentIds, klass) || !validDay(date) || !validClock(time) || !validDuration(durationMin) || !validPlan(plan)) return badRequest();
  if (repeat !== undefined && repeat !== 'weekly') return badRequest();
  if (repeat === 'weekly' && (!validDay(until) || until < date)) return badRequest();

  const key = `lessons:${teacher.id}`;
  if ((await hitCount(key, 24 * 60)) >= MAX_LESSONS_PER_DAY) return json({ error: 'too_many' }, 429);
  await addHit(key);
  const sql = db();

  if (repeat === 'weekly') {
    const [series] = await sql`
      insert into lesson_series (teacher_id, weekday, start_time, duration_min, starts_on, ends_on, plan)
      values (${teacher.id}, extract(isodow from ${date}::date), ${time}::time, ${durationMin}, ${date}, ${until as string}, ${plan})
      returning id`;
    for (const id of studentIds) await sql`insert into lesson_series_students (series_id, student_id) values (${series.id as string}, ${id})`;
    await ensureSeriesLessons(teacher.id, date, date);
    const [first] = await sql`select id, starts_at from lessons where series_id = ${series.id as string} and occurrence_date = ${date}`;
    await notify(studentIds, 'lesson_added', { lessonId: first.id as string, data: { startsAt: (first.starts_at as Date).toISOString(), durationMin, weekly: true } });
    return json({ lesson: await loadLesson(first.id as string) }, 201);
  }

  const [row] = await sql`
    insert into lessons (teacher_id, starts_at, duration_min, plan)
    values (${teacher.id}, (${date}::date + ${time}::time) at time zone ${TIME_ZONE}, ${durationMin}, ${plan})
    returning id, starts_at`;
  await replaceParticipants(row.id as string, studentIds);
  await notify(studentIds, 'lesson_added', { lessonId: row.id as string, data: { startsAt: (row.starts_at as Date).toISOString(), durationMin } });
  return json({ lesson: await loadLesson(row.id as string) }, 201);
};

const patchLesson: Handler = async (req, teacher, params) => {
  const row = await ownLesson(teacher.id, params.get('id'));
  if (!row) return notFound();
  const body = await readBody(req);
  const klass = await classStudentIds(teacher.id);
  if ('date' in body && !validDay(body.date)) return badRequest();
  if ('time' in body && !validClock(body.time)) return badRequest();
  if ('durationMin' in body && !validDuration(body.durationMin)) return badRequest();
  if ('studentIds' in body && !inClass(body.studentIds, klass)) return badRequest();
  if ('plan' in body && !validPlan(body.plan)) return badRequest();
  if ('summary' in body && !validSummary(body.summary)) return badRequest();
  if ('scope' in body && body.scope !== 'one' && body.scope !== 'following') return badRequest();

  const sql = db();
  const day = (body.date as string | undefined) ?? (row.day as string);
  const clock = (body.time as string | undefined) ?? (row.clock as string);
  const duration = (body.durationMin as number | undefined) ?? (row.duration_min as number);
  const plan = (body.plan as string | undefined) ?? (row.plan as string);
  const summary = (body.summary as string | undefined) ?? (row.summary as string);
  const students = body.studentIds as string[] | undefined;
  const id = row.id as string;
  let kept: Row[] = [];

  if (body.scope === 'following' && row.series_id && row.occurrence_date) {
    // The old series ends the day before; a new one starts here with the new rule. Its untouched future lessons are rebuilt.
    const oldId = row.series_id as string;
    const occurrence = String(row.occurrence_date).slice(0, 10);
    const [old] = await sql`select * from lesson_series where id = ${oldId}`;
    const oldEnd = String(old.ends_on).slice(0, 10);
    const endsOn = oldEnd < day ? day : oldEnd;
    const [series] = await sql`
      insert into lesson_series (teacher_id, weekday, start_time, duration_min, starts_on, ends_on, plan)
      values (${teacher.id}, extract(isodow from ${day}::date), ${clock}::time, ${duration}, ${day}, ${endsOn}, ${old.plan as string})
      returning id`;
    const newId = series.id as string;
    const seriesStudents = students ?? (await sql`select student_id from lesson_series_students where series_id = ${oldId}`).map((r) => r.student_id as string);
    for (const s of seriesStudents) await sql`insert into lesson_series_students (series_id, student_id) values (${newId}, ${s})`;
    await sql`update lesson_series set ends_on = ${occurrence}::date - 1 where id = ${oldId}`;
    await sql`
      delete from lessons l where l.series_id = ${oldId} and l.occurrence_date > ${occurrence}::date and l.status = 'planned'
        and l.plan = ${old.plan as string} and l.summary = ''
        and not exists (select 1 from homework h where h.lesson_id = l.id)
        and not exists (select 1 from teacher_notes n where n.lesson_id = l.id)`;
    kept = await sql`select * from lessons where series_id = ${oldId} and occurrence_date > ${occurrence}::date order by starts_at`;
    await sql`
      update lessons set series_id = ${newId}, occurrence_date = ${day}, starts_at = (${day}::date + ${clock}::time) at time zone ${TIME_ZONE},
        duration_min = ${duration}, plan = ${plan}, summary = ${summary}, updated_at = now()
      where id = ${id}`;
  } else {
    await sql`
      update lessons set starts_at = (${day}::date + ${clock}::time) at time zone ${TIME_ZONE}, duration_min = ${duration}, plan = ${plan}, summary = ${summary}, updated_at = now()
      where id = ${id}`;
  }
  const before = (await sql`select student_id from lesson_participants where lesson_id = ${id}`).map((r) => r.student_id as string);
  if (students) await replaceParticipants(id, students);
  const [after] = await sql`select starts_at from lessons where id = ${id}`;
  const startsAtNow = (after.starts_at as Date).toISOString();
  // Those already in the lesson hear about a new time; those just added hear about the lesson.
  if (row.status === 'planned' && startsAtNow !== (row.starts_at as Date).toISOString()) {
    await notify(before.filter((s) => !students || students.includes(s)), 'lesson_moved', { lessonId: id, data: { oldStartsAt: (row.starts_at as Date).toISOString(), startsAt: startsAtNow, durationMin: duration }, coalesce: true });
  }
  if (students) await notify(students.filter((s) => !before.includes(s)), 'lesson_added', { lessonId: id, data: { startsAt: startsAtNow, durationMin: duration, weekly: !!row.series_id } });
  return json({ lesson: await loadLesson(id), kept: await loadLessons(kept) });
};

const setStatus: Handler = async (req, teacher, params) => {
  const row = await ownLesson(teacher.id, params.get('id'));
  if (!row) return notFound();
  // A moved lesson is settled by the one it became; undo it by deleting that one.
  if (row.status === 'moved') return conflict();
  const { status, cancelledBy, attendance } = await readBody(req);
  if (!validStatus(status)) return badRequest();
  if (status === 'cancelled' && !validCancelledBy(cancelledBy)) return badRequest();
  if (attendance !== undefined && (typeof attendance !== 'object' || attendance === null || Object.values(attendance).some((a) => !validAttendance(a)))) return badRequest();

  const sql = db();
  const id = row.id as string;
  await sql`update lessons set status = ${status}, cancelled_by = ${status === 'cancelled' ? (cancelledBy as string) : null}, updated_at = now() where id = ${id}`;
  if (status === 'held') {
    const marks = (attendance ?? {}) as Record<string, string>;
    const participants = await sql`select student_id from lesson_participants where lesson_id = ${id}`;
    for (const p of participants) await sql`update lesson_participants set attendance = ${marks[p.student_id as string] ?? 'present'} where lesson_id = ${id} and student_id = ${p.student_id as string}`;
  } else {
    await sql`update lesson_participants set attendance = null where lesson_id = ${id}`;
  }
  const participants = (await sql`select student_id from lesson_participants where lesson_id = ${id}`).map((r) => r.student_id as string);
  // A lesson the teacher calls off is news to the learners; one they called off themselves is not.
  if (status === 'cancelled' && cancelledBy === 'teacher') {
    await notify(participants, 'lesson_cancelled', { lessonId: id, data: { startsAt: (row.starts_at as Date).toISOString(), durationMin: row.duration_min }, coalesce: true });
  }
  if (status === 'planned') await sql`delete from notifications where lesson_id = ${id} and kind = 'lesson_cancelled' and read_at is null`;
  return json({ lesson: await loadLesson(id) });
};

const moveLesson: Handler = async (req, teacher, params) => {
  const row = await ownLesson(teacher.id, params.get('id'));
  if (!row) return notFound();
  if (row.status !== 'planned') return conflict();
  const { date, time } = await readBody(req);
  if (!validDay(date) || !validClock(time)) return badRequest();

  const sql = db();
  const id = row.id as string;
  const [made] = await sql`
    insert into lessons (teacher_id, starts_at, duration_min, plan)
    values (${teacher.id}, (${date}::date + ${time}::time) at time zone ${TIME_ZONE}, ${row.duration_min as number}, ${row.plan as string})
    returning id, starts_at`;
  await sql`insert into lesson_participants (lesson_id, student_id) select ${made.id as string}, student_id from lesson_participants where lesson_id = ${id}`;
  await sql`update lessons set status = 'moved', moved_to = ${made.id as string}, updated_at = now() where id = ${id}`;
  const participants = (await sql`select student_id from lesson_participants where lesson_id = ${id}`).map((r) => r.student_id as string);
  // Tied to the new lesson: undoing the move deletes it and takes the notification along.
  await notify(participants, 'lesson_moved', {
    lessonId: made.id as string,
    data: { oldStartsAt: (row.starts_at as Date).toISOString(), startsAt: (made.starts_at as Date).toISOString(), durationMin: row.duration_min },
  });
  return json({ lesson: await loadLesson(id), moved: await loadLesson(made.id as string) });
};

const deleteLesson: Handler = async (_req, teacher, params) => {
  const row = await ownLesson(teacher.id, params.get('id'));
  if (!row) return notFound();
  if (!(await deletable(row))) return conflict();
  await removeLesson(row);
  return json({ ok: true });
};

// ---- Teacher: homework

/**
 * Everything the teacher has given, latest deadline first, a page at a time: the homework panel. Homework whose
 * learners have all left the class is not listed; the next page starts after the last row of this one. With `only`, that
 * one homework: the address of a learner's work may be older than everything loaded.
 */
const listHomework: Handler = async (_req, teacher, params) => {
  if (params.has('only')) {
    const row = await ownHomework(teacher.id, params.get('only'));
    return row ? json({ homework: await loadHomework([row]), more: false }) : notFound();
  }
  const before = params.get('before');
  const id = params.get('id');
  if (before !== null && (!validInstant(before) || !isUuid(id))) return badRequest();
  const rows = await db()`
    select h.*, l.starts_at as lesson_starts_at
    from homework h left join lessons l on l.id = h.lesson_id
    where h.teacher_id = ${teacher.id}
      and exists (
        select 1 from homework_students s
        join teacher_students ts on ts.teacher_id = h.teacher_id and ts.student_id = s.student_id
        where s.homework_id = h.id)
      and (${before}::timestamptz is null or (h.due_at, h.id) < (${before}::timestamptz, ${id}::uuid))
    order by h.due_at desc, h.id desc
    limit ${HOMEWORK_PAGE + 1}`;
  const page = rows.slice(0, HOMEWORK_PAGE);
  return json({ homework: await loadHomework(page), more: rows.length > HOMEWORK_PAGE });
};

const createHomework: Handler = async (req, teacher) => {
  const { lessonId, studentIds, dueAt, items } = await readBody(req);
  const klass = await classStudentIds(teacher.id);
  const parsed = parseItems(items);
  if (!inClass(studentIds, klass) || !validInstant(dueAt) || !parsed) return badRequest();
  if (lessonId !== undefined && lessonId !== null && !(await ownLesson(teacher.id, lessonId as string))) return badRequest();

  const sql = db();
  const [row] = await sql`insert into homework (teacher_id, lesson_id, due_at) values (${teacher.id}, ${(lessonId as string | null) ?? null}, ${dueAt}) returning id`;
  await writeItems(row.id as string, parsed);
  await syncHomeworkStudents(row.id as string, studentIds);
  if (parsed.length > 0) await notify(studentIds, 'homework_assigned', { homeworkId: row.id as string, data: { dueAt: new Date(dueAt).toISOString(), itemCount: parsed.length }, coalesce: true });
  const [homework] = await loadHomework(await sql`select * from homework where id = ${row.id as string}`);
  return json({ homework }, 201);
};

const patchHomework: Handler = async (req, teacher, params) => {
  const row = await ownHomework(teacher.id, params.get('id'));
  if (!row) return notFound();
  const body = await readBody(req);
  const klass = await classStudentIds(teacher.id);
  const had = (await db()`select target from homework_items where homework_id = ${row.id as string} and kind = 'link'`).map((r) => r.target);
  const parsed = 'items' in body ? parseItems(body.items, had) : undefined;
  if ('dueAt' in body && !validInstant(body.dueAt)) return badRequest();
  if ('studentIds' in body && !inClass(body.studentIds, klass)) return badRequest();
  if ('items' in body && !parsed) return badRequest();

  const sql = db();
  const id = row.id as string;
  const [{ n: itemsBefore }] = await sql`select count(*)::int as n from homework_items where homework_id = ${id}`;
  const studentsBefore = (await sql`select student_id from homework_students where homework_id = ${id}`).map((r) => r.student_id as string);
  if ('dueAt' in body) await sql`update homework set due_at = ${body.dueAt as string}, updated_at = now() where id = ${id}`;
  if (parsed) await writeItems(id, parsed);
  // Someone who left the class cannot be chosen any more, so leaving them out is not a choice: their record stays.
  if ('studentIds' in body) await syncHomeworkStudents(id, [...(body.studentIds as string[]), ...studentsBefore.filter((s) => !klass.has(s))]);
  await sql`update homework set updated_at = now() where id = ${id}`;
  const [homework] = await loadHomework(await sql`select * from homework where id = ${id}`);
  // More items: everyone hears. New learners: they hear even if nothing else changed. Fewer items or a new deadline: nobody.
  const grew = homework.items.length > (itemsBefore as number);
  const told = homework.students.map((s) => s.id).filter((s) => klass.has(s) && (grew || !studentsBefore.includes(s)));
  if (homework.items.length > 0) await notify(told, 'homework_assigned', { homeworkId: id, data: { dueAt: homework.dueAt, itemCount: homework.items.length }, coalesce: true });
  return json({ homework });
};

const deleteHomework: Handler = async (_req, teacher, params) => {
  const row = await ownHomework(teacher.id, params.get('id'));
  if (!row) return notFound();
  await db()`delete from homework where id = ${row.id as string}`;
  return json({ ok: true });
};

/**
 * "Oznacz jako sprawdzone" on the whole homework of one learner. The browser counts what is done, so it says which items
 * were done now; one done later is not among them and the homework waits for the teacher again.
 */
const check: Handler = async (req, teacher, params) => {
  const row = await ownHomework(teacher.id, params.get('homework'));
  const student = params.get('student');
  if (!row || !student) return notFound();
  const { comment, items } = await readBody(req);
  if (typeof comment !== 'string' || comment.trim().length > MAX_TEACHER_COMMENT) return badRequest();
  if (!Array.isArray(items) || !items.every(isUuid)) return badRequest();
  const sql = db();
  const own = new Set((await sql`select id from homework_items where homework_id = ${row.id as string}`).map((i) => i.id as string));
  const done = (items as string[]).filter((i) => own.has(i));
  const updated = await sql`
    update homework_students set checked_at = now(), checked_items = ${uuidArray(done)}::uuid[], teacher_comment = ${comment.trim()}
    where homework_id = ${row.id as string} and student_id = ${student} returning student_id`;
  return updated.length > 0 ? json({ ok: true }) : notFound();
};

/** "Cofnij": the homework waits to be checked again. */
const uncheck: Handler = async (_req, teacher, params) => {
  const row = await ownHomework(teacher.id, params.get('homework'));
  const student = params.get('student');
  if (!row || !student) return notFound();
  const updated = await db()`
    update homework_students set checked_at = null, checked_items = '{}' where homework_id = ${row.id as string} and student_id = ${student} returning student_id`;
  return updated.length > 0 ? json({ ok: true }) : notFound();
};

/** A lesson this fresh is the one the teacher is giving the homework on. */
const LESSON_FRESH = '1 day';

/**
 * "Zadaj" next to an exercise and "Zadaj lekcję": these pages, for these learners, for this date. They join the homework
 * the learners already have for that date, or start a new one (see planAssign). A learner who has a page for that date
 * already does not get it twice.
 */
const assign: Handler = async (req, teacher) => {
  const { studentIds, target, targets, text, dueAt } = await readBody(req);
  const klass = await classStudentIds(teacher.id);
  if (!inClass(studentIds, klass) || !validInstant(dueAt) || Date.parse(dueAt) <= Date.now()) return badRequest();
  const pages = Array.isArray(targets) ? [...new Set(targets)] : target ? [target] : [];
  const items = parseItems(pages.length > 0 ? pages.map((page) => ({ kind: 'link', target: page, text })) : targets === undefined ? [{ kind: 'text', text }] : []);
  if (!items?.length) return badRequest();

  const sql = db();
  const due = new Date(dueAt).toISOString();
  const have = await sql`
    select distinct s.student_id, i.target from homework h join homework_students s on s.homework_id = h.id join homework_items i on i.homework_id = h.id
    where h.teacher_id = ${teacher.id} and h.due_at = ${due} and i.kind = 'link' and i.target = any(${pages as string[]})`;
  const having = new Set(have.map((r) => `${r.student_id as string} ${r.target as string}`));
  // Learners who miss the same pages get them together.
  const groups = new Map<string, { students: string[]; items: ItemInput[] }>();
  for (const student of new Set(studentIds)) {
    const missing = items.filter((i) => !having.has(`${student} ${i.target}`));
    if (missing.length === 0) continue;
    const key = missing.map((i) => i.target).join(' ');
    const group = groups.get(key) ?? { students: [], items: missing };
    group.students.push(student);
    groups.set(key, group);
  }
  const rows = await sql`
    select h.id, array_agg(s.student_id) as students, (select count(*)::int from homework_items i where i.homework_id = h.id) as items
    from homework h join homework_students s on s.homework_id = h.id
    where h.teacher_id = ${teacher.id} and h.due_at = ${due}
    group by h.id order by h.created_at desc`;
  const sameDue = rows.map((r) => ({ id: r.id as string, students: (r.students as string[]).filter((s) => klass.has(s)), items: r.items as number }));
  const touched: { id: string; students: string[]; position: number; items: ItemInput[] }[] = [];
  for (const group of groups.values()) {
    const { reuse, rest } = planAssign(group.students, sameDue, group.items.length);
    touched.push(...reuse.map((h) => ({ ...h, position: sameDue.find((x) => x.id === h.id)!.items, items: group.items })));
    if (rest.length === 0) continue;
    const [lesson] = await sql`
      select l.id from lessons l
      where l.teacher_id = ${teacher.id} and l.status in ('planned', 'held') and l.starts_at <= now() and l.starts_at > now() - ${LESSON_FRESH}::interval
        and (select count(*)::int from lesson_participants p where p.lesson_id = l.id and p.student_id = any(${rest})) = ${rest.length}
      order by l.starts_at desc limit 1`;
    const [row] = await sql`insert into homework (teacher_id, lesson_id, due_at) values (${teacher.id}, ${(lesson?.id as string | undefined) ?? null}, ${due}) returning id`;
    await syncHomeworkStudents(row.id as string, rest);
    touched.push({ id: row.id as string, students: rest, position: 0, items: group.items });
  }

  for (const h of touched) {
    for (const [i, item] of h.items.entries())
      await sql`insert into homework_items (homework_id, position, kind, target, text) values (${h.id}, ${h.position + i}, ${item.kind}, ${item.target}, ${item.text})`;
    await notify(h.students, 'homework_assigned', { homeworkId: h.id, data: { dueAt: due, itemCount: h.position + h.items.length }, coalesce: true });
  }
  const homework = await loadHomework(await sql`select * from homework where id = any(${uuidArray(touched.map((h) => h.id))}::uuid[]) order by due_at`);
  return json({ homework });
};

// ---- Learner. Separate queries with their own field lists: nothing of the teacher's view is reused here.

const myLessons: Handler = async (_req, user, params) => {
  const today = todayInWarsaw();
  const from = params.get('from') ?? addDays(today, -STUDENT_BACK_DAYS);
  const to = params.get('to') ?? addDays(today, STUDENT_AHEAD_DAYS);
  if (!validDay(from) || !validDay(to) || daysBetween(from, to) < 0 || daysBetween(from, to) > STUDENT_BACK_DAYS + STUDENT_AHEAD_DAYS) return badRequest();
  const sql = db();
  // The weeks ahead may not have been looked at by the teacher yet.
  const teachers = await sql`select teacher_id from teacher_students where student_id = ${user.id}`;
  for (const t of teachers) await ensureSeriesLessons(t.teacher_id as string, today, addDays(today, MAX_RANGE_DAYS));
  const rows = await sql`
    select l.id, l.starts_at, l.duration_min, l.status, l.moved_to, l.plan, l.summary,
           (select count(*) from lesson_participants q where q.lesson_id = l.id) as participant_count
    from lessons l
    join lesson_participants p on p.lesson_id = l.id and p.student_id = ${user.id}
    join teacher_students ts on ts.teacher_id = l.teacher_id and ts.student_id = ${user.id}
    where l.starts_at >= ${from}::date::timestamp at time zone ${TIME_ZONE}
      and l.starts_at < (${to}::date + 1)::timestamp at time zone ${TIME_ZONE}
    order by l.starts_at`;
  return json({ lessons: rows.map(toMyLesson) });
};

const myHomework: Handler = async (_req, user) => {
  const sql = db();
  const rows = await sql`
    select h.id, h.lesson_id, h.due_at, s.assigned_at, s.checked_at, s.checked_items, s.teacher_comment from homework h
    join homework_students s on s.homework_id = h.id and s.student_id = ${user.id}
    join teacher_students ts on ts.teacher_id = h.teacher_id and ts.student_id = ${user.id}
    where h.due_at > now() - interval '180 days'
    order by h.due_at desc`;
  if (rows.length === 0) return json({ homework: [] });
  const ids = uuidArray(rows.map((r) => r.id as string));
  const items = await sql`select id, homework_id, position, kind, target, text, created_at from homework_items where homework_id = any(${ids}::uuid[]) order by position, created_at`;
  const ticks = await sql`
    select t.item_id, t.by, t.done_at from homework_ticks t join homework_items i on i.id = t.item_id
    where i.homework_id = any(${ids}::uuid[]) and t.student_id = ${user.id}`;
  const itemHomework = new Map(items.map((i) => [i.id as string, i.homework_id as string]));
  return json({
    homework: rows.map((r) =>
      toMyHomework(
        r,
        items.filter((i) => i.homework_id === r.id),
        ticks.filter((t) => itemHomework.get(t.item_id as string) === r.id),
      ),
    ),
  });
};

/** The item, if it was given to this learner and they are still in that teacher's class. */
const myItem = async (userId: string, itemId: string | null) => {
  if (!isUuid(itemId)) return null;
  const [row] = await db()`
    select i.id, i.kind, i.target from homework_items i
    join homework h on h.id = i.homework_id
    join homework_students s on s.homework_id = h.id and s.student_id = ${userId}
    join teacher_students ts on ts.teacher_id = h.teacher_id and ts.student_id = ${userId}
    where i.id = ${itemId}`;
  return row ?? null;
};

const addMyTick: Handler = async (_req, user, params) => {
  const item = await myItem(user.id, params.get('item'));
  if (!item) return notFound();
  // Pages the site checks off by itself cannot be ticked by hand: the work has to be there.
  const target = item.kind === 'link' ? parseTarget(item.target) : null;
  if (target && autoCounted(target)) return badRequest();
  await db()`insert into homework_ticks (item_id, student_id, by) values (${item.id as string}, ${user.id}, 'student') on conflict do nothing`;
  return json({ ok: true });
};

const removeMyTick: Handler = async (_req, user, params) => {
  const item = await myItem(user.id, params.get('item'));
  if (!item) return notFound();
  // An old tick of the teacher stays: it was never the learner's to take back.
  await db()`delete from homework_ticks where item_id = ${item.id as string} and student_id = ${user.id} and by = 'student'`;
  return json({ ok: true });
};

/**
 * The learner's browser saw the homework become complete and says so (Spec - Powiadomienia §7.1). The server checks
 * roughly that the work is there, then tells the teacher once per homework, again only after new items were added.
 */
const myDone: Handler = async (_req, user, params) => {
  const homeworkId = params.get('homework');
  if (!isUuid(homeworkId)) return notFound();
  const sql = db();
  const [hw] = await sql`
    select h.id, h.teacher_id, h.due_at from homework h
    join homework_students s on s.homework_id = h.id and s.student_id = ${user.id}
    join teacher_students ts on ts.teacher_id = h.teacher_id and ts.student_id = ${user.id}
    where h.id = ${homeworkId}`;
  if (!hw) return notFound();
  const standing = await roughStanding(hw.id as string, user.id);
  // An item done before it was given counts (Spec, "Zadania domowe"), but something has to be new.
  if (standing.total === 0 || standing.done === 0 || standing.seen < standing.total) return json({ error: 'not_done' }, 409);
  const [already] = await sql`
    select 1 from notifications n
    where n.kind = 'homework_done' and n.homework_id = ${hw.id as string} and n.actor_id = ${user.id}
      and n.created_at >= (select coalesce(max(created_at), 'epoch') from homework_items where homework_id = ${hw.id as string})`;
  if (already) return json({ created: false });
  const [id] = await notify([hw.teacher_id as string], 'homework_done', { actorId: user.id, homeworkId: hw.id as string, data: { dueAt: (hw.due_at as Date).toISOString() } });
  // The teacher may be away from the site: a mail at once, unless they turned it off. The digest then skips it.
  const [teacher] = await sql`select email, ui_lang, notify_mail_done from users where id = ${hw.teacher_id as string}`;
  const [student] = await sql`select name from users where id = ${user.id}`;
  if (teacher?.email && teacher.notify_mail_done !== false) {
    const lang = teacher.ui_lang === 'en' ? 'en' : 'pl';
    const date = new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'pl-PL', { timeZone: TIME_ZONE, day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }).format(hw.due_at as Date);
    sendMail('homeworkDone', teacher.email as string, lang, `zadania/${hw.id as string}/${user.id}`, { name: (student?.name as string) ?? '', date });
    await sql`update notifications set mailed_at = now() where id = ${id}`;
  }
  return json({ created: true });
};

// ---- Dispatch

const teacherHandlers: Record<string, Handler> = {
  'GET lessons': getLessons,
  'GET overview': getOverview,
  'GET lesson': getLesson,
  'GET student': getStudent,
  'GET homework': listHomework,
  'POST lessons': createLesson,
  'PATCH lesson': patchLesson,
  'POST lesson-status': setStatus,
  'POST lesson-move': moveLesson,
  'DELETE lesson': deleteLesson,
  'POST homework': createHomework,
  'PATCH homework': patchHomework,
  'DELETE homework': deleteHomework,
  'POST check': check,
  'DELETE check': uncheck,
  'POST assign': assign,
};

const learnerHandlers: Record<string, Handler> = {
  'GET my-lessons': myLessons,
  'GET my-homework': myHomework,
  'POST my-tick': addMyTick,
  'DELETE my-tick': removeMyTick,
  'POST my-done': myDone,
};

const handle = guarded(async (req) => {
  const params = new URL(req.url).searchParams;
  const key = `${req.method} ${params.get('resource') ?? ''}`;
  if (key in learnerHandlers) {
    const user = await requireUser(req);
    if (!user) return unauthorized();
    return learnerHandlers[key](req, user, params);
  }
  if (key in teacherHandlers) {
    // Like the notes: anyone who is not the teacher learns only that there is nothing here.
    const teacher = await requireTeacher(req);
    if (!teacher) return notFound();
    return teacherHandlers[key](req, teacher, params);
  }
  return notFound();
});

export const GET = handle;
export const POST = handle;
export const PATCH = handle;
export const DELETE = handle;
