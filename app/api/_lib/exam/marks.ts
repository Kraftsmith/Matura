import type { ExamMark } from '../../../src/exam/types.js';
import { db } from '../http.js';
import { effectiveCredits, stateOf, toAttempt, type Attempt } from './attempts.js';
import { paperById } from './papers.js';
import { scorePaper } from './score.js';
import { countWords } from './words.js';
import { pointsOfCheck } from './writing.js';
import type { ExamPaper } from './paper.js';

// The results of the mock exams that travel with the learner's progress: the homework counts them, the teacher's page lists them.

/** The teacher's word stands above the AI's, and the AI's above the learner's own. */
export const resultOf = (a: Attempt, paper: ExamPaper) => {
  const work = { answers: a.answers, text: a.text, topicIndex: a.topicIndex };
  const check = a.ai?.marks?.check ?? a.check;
  const writing = a.teacherPoints ?? (check && pointsOfCheck(check, countWords(a.text)));
  return scorePaper(paper, work, effectiveCredits(a), writing);
};

/** The result has been opened, or the learner handed the work in: nothing in it changes any more. */
export const isSettled = (a: Attempt): boolean => !!a.submittedAt && !a.closedByClock;

/** The first finished attempt is the result; the later ones are repeats. */
export const isRepeat = (a: Attempt, all: readonly Attempt[]): boolean => all.find((x) => x.paperId === a.paperId && stateOf(x) === 'done')?.id !== a.id;

export const marksOf = (all: readonly Attempt[]): ExamMark[] =>
  all.flatMap((a) => {
    const paper = paperById(a.paperId);
    if (!paper || stateOf(a) !== 'done') return [];
    const result = isSettled(a) ? resultOf(a, paper) : null;
    return [{ id: a.id, paperId: a.paperId, at: (a.submittedAt ?? a.endsAt).toISOString(), points: result?.points ?? null, max: result?.max ?? null, repeat: isRepeat(a, all) }];
  });

export interface OralMark {
  studentId: string;
  at: string;
  points: Record<string, unknown>;
}
const toOralMark = (r: Record<string, unknown>): OralMark => ({ studentId: r.student_id as string, at: r.at as string, points: r.points as Record<string, unknown> });

/** The teacher's points for the oral exams of one learner. */
export const oralMarksOf = async (studentId: string): Promise<OralMark[]> => (await db()`select student_id, at, points from oral_marks where student_id = ${studentId}`).map(toOralMark);

/** The same two lists for everybody in the teacher's class. */
export const classExams = async (teacherId: string): Promise<{ attempts: Attempt[]; oral: OralMark[] }> => {
  const [rows, oral] = await Promise.all([
    db()`
      select a.*, a.started_at + make_interval(mins => a.minutes, secs => a.paused_seconds) as ends_at, now() as now,
        (select to_jsonb(w) from writing_ai w where w.attempt_id = a.id) as ai
      from exam_attempts a join teacher_students l on l.student_id = a.user_id
      where l.teacher_id = ${teacherId} order by a.started_at, a.id`,
    db()`select m.student_id, m.at, m.points from oral_marks m join teacher_students l on l.student_id = m.student_id where l.teacher_id = ${teacherId}`,
  ]);
  return { attempts: rows.map(toAttempt), oral: oral.map(toOralMark) };
};
