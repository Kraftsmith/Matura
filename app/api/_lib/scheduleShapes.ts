/**
 * Rows → JSON. The learner's shapes are built from their own field lists on purpose: a column added to the
 * teacher's answer tomorrow must not reach a learner by accident (spec §9.3).
 */

export type Row = Record<string, unknown>;

const iso = (v: unknown): string => (v instanceof Date ? v.toISOString() : String(v));
const orUndefined = <T>(v: T | null | undefined): T | undefined => (v === null || v === undefined ? undefined : v);

/** The teacher's mark on one learner's homework. The comment stays in the row after "Cofnij", for the teacher to go on with. */
const toCheck = (s: Row) => ({
  checkedAt: s.checked_at ? iso(s.checked_at) : undefined,
  checkedItems: s.checked_at ? ((s.checked_items as string[] | null) ?? []) : undefined,
  comment: orUndefined((s.teacher_comment as string | null) || undefined),
});

export const toItem = (r: Row) => ({
  id: r.id as string,
  position: r.position as number,
  kind: r.kind as 'link' | 'text',
  target: orUndefined(r.target as string | null),
  text: r.text as string,
  createdAt: iso(r.created_at),
});

/** When the teacher last wrote to this learner about this homework. Messages about nothing in particular and other notices do not count. */
const remindedAt = (homeworkId: unknown, studentId: unknown, notices: Row[]): string | undefined =>
  notices
    .filter((n) => n.kind === 'message' && n.homework_id === homeworkId && n.user_id === studentId)
    .map((n) => iso(n.created_at))
    .sort()
    .at(-1);

/** The teacher's homework: every learner it went to, every tick and the last reminder. */
export const toHomework = (r: Row, items: Row[], students: Row[], ticks: Row[], notices: Row[]) => {
  const byItem: Record<string, Record<string, { by: string; doneAt: string }>> = {};
  for (const t of ticks) (byItem[t.item_id as string] ??= {})[t.student_id as string] = { by: t.by as string, doneAt: iso(t.done_at) };
  return {
    id: r.id as string,
    lessonId: orUndefined(r.lesson_id as string | null),
    // Only where the query joined the lesson: the homework panel.
    lessonStartsAt: r.lesson_starts_at ? iso(r.lesson_starts_at) : undefined,
    dueAt: iso(r.due_at),
    createdAt: iso(r.created_at),
    items: items.map(toItem),
    students: students.map((s) => ({ id: s.student_id as string, assignedAt: iso(s.assigned_at), remindedAt: remindedAt(r.id, s.student_id, notices), ...toCheck(s) })),
    ticks: byItem,
  };
};

export const toLesson = (r: Row, participants: Row[], homework: ReturnType<typeof toHomework>[]) => ({
  id: r.id as string,
  seriesId: orUndefined(r.series_id as string | null),
  startsAt: iso(r.starts_at),
  durationMin: r.duration_min as number,
  status: r.status as string,
  cancelledBy: orUndefined(r.cancelled_by as string | null),
  movedTo: orUndefined(r.moved_to as string | null),
  plan: r.plan as string,
  summary: r.summary as string,
  participants: participants.map((p) => ({ id: p.student_id as string, name: p.name as string, attendance: orUndefined(p.attendance as string | null) })),
  homework,
});

/** A lesson for one of its learners: how many came, never who, and nobody's attendance. */
export const toMyLesson = (r: Row) => ({
  id: r.id as string,
  startsAt: iso(r.starts_at),
  durationMin: r.duration_min as number,
  status: r.status as string,
  movedTo: orUndefined(r.moved_to as string | null),
  plan: r.plan as string,
  summary: r.summary as string,
  participantCount: Number(r.participant_count),
});

/** A homework for one learner: their items and their own ticks only. */
export const toMyHomework = (r: Row, items: Row[], ticks: Row[]) => {
  const mine = new Map(ticks.map((t) => [t.item_id as string, { by: t.by as string, doneAt: iso(t.done_at) }]));
  return {
    id: r.id as string,
    lessonId: orUndefined(r.lesson_id as string | null),
    dueAt: iso(r.due_at),
    assignedAt: iso(r.assigned_at),
    // The comment reaches the learner together with the mark, not before.
    checkedAt: r.checked_at ? iso(r.checked_at) : undefined,
    checkedItems: r.checked_at ? ((r.checked_items as string[] | null) ?? []) : undefined,
    comment: r.checked_at ? orUndefined((r.teacher_comment as string | null) || undefined) : undefined,
    items: items.map((i) => ({ ...toItem(i), tick: mine.get(i.id as string) })),
  };
};
