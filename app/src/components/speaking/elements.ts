import type { PictureDescriptionData } from '../../types';

/** The four parts of task 2 the examiner counts: the description and the three answers (Informator 2024/2025, s. 11). */
export const pictureElements = (data: PictureDescriptionData, t: (k: 'speak.describe' | 'speak.question', v?: Record<string, number>) => string): string[] => [
  t('speak.describe'),
  ...data.examQuestions.slice(0, 3).map((q, i) => `${t('speak.question', { n: i + 1 })}: ${q.questionText}`),
];
