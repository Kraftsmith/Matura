import { request } from '../accountApi';
import type { OralPoints } from '../speaking';
import type { AttemptPatch, ExamHome, ExamKeyView, ExamResult, ExamReview, ExamRun, WritingCheck, WritingPoints } from './types';

// The exam shares the function of the progress: the hosting plan has no room for one more.
const url = (resource: string, attempt?: string) => `/api/progress?resource=${resource}${attempt ? `&attempt=${attempt}` : ''}`;
const post = <T>(resource: string, body: unknown) => request<T>('POST', url(resource), body);

export const fetchExams = () => request<ExamHome>('GET', url('exams'));
export const fetchRun = (attempt: string) => request<ExamRun>('GET', url('exam', attempt));
export const fetchReview = (attempt: string) => request<ExamReview>('GET', url('exam-review', attempt));
export const startExam = (paper: string) => post<ExamRun>('exam-start', { paper });
export const saveExam = (attempt: string, patch: AttemptPatch) => post<{ ok: true }>('exam-save', { attempt, patch });
export const finishExam = (attempt: string, patch: AttemptPatch) => post<{ ok: true }>('exam-finish', { attempt, patch });
export const abortExam = (attempt: string) => post<{ ok: true }>('exam-abort', { attempt });
export const saveCheck = (attempt: string, check: WritingCheck) => post<{ result: ExamResult }>('exam-check', { attempt, check });
export const creditAnswer = (attempt: string, item: string, on: boolean) => post<Pick<ExamReview, 'result' | 'teacherCredits'>>('exam-credit', { attempt, item, on });
type AiStanding = Pick<ExamReview, 'ai' | 'aiOpen' | 'result'>;
export const askAi = (attempt: string) => post<AiStanding>('exam-ai', { attempt });
export const fetchAi = (attempt: string) => request<AiStanding>('GET', url('exam-ai', attempt));
// The teacher's part.
export const fetchKey = (paper: string) => request<ExamKeyView>('GET', `${url('exam-key')}&paper=${paper}`);
export const saveTeacherMark = (attempt: string, points: WritingPoints, comment: string) => post<{ result: ExamResult }>('exam-mark', { attempt, points, comment });
export const saveOralMark = (student: string, at: string, points: OralPoints) => post<{ ok: true }>('oral-mark', { student, at, points });
