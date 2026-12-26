import type { MaturaModule, PictureDescriptionData } from './types';

/** A question of the examiner in the picture section: its address …/opis-foto/pytanie-2 and the id of its card on the page. */
export const questionItem = (questionNumber: number) => `pytanie-${questionNumber}`;

/** Where the learner's work on a picture is kept: the module's own picture keeps the keys it had before there were others. */
export type PictureWorkKey = 'opis' | `opis/${string}`;
export const pictureWorkKey = (picture: Pick<PictureDescriptionData, 'id'>): PictureWorkKey => (picture.id ? `opis/${picture.id}` : 'opis');
export const pictureNoteKey = (picture: Pick<PictureDescriptionData, 'id'>, questionNumber: number): string => (picture.id ? `${picture.id}/${questionNumber}` : String(questionNumber));

/** The address of a picture: `czlowiek/opis-foto` for the module's own, `czlowiek/opis-foto/czl-foto-2` for one of a lesson. */
export const pictureTarget = (moduleId: string, picture: Pick<PictureDescriptionData, 'id'>): string => `${moduleId}/opis-foto${picture.id ? `/${picture.id}` : ''}`;

/** "spotkanie na dworcu": the title after a colon, without its English half. */
export const pictureName = (picture: Pick<PictureDescriptionData, 'title'>): string => {
  const title = picture.title.replace(/\s*\([^)]*\)$/, '');
  return title.charAt(0).toLowerCase() + title.slice(1);
};

/** The picture an address points at: its own id, else the module's own picture (no item, or one of its questions). */
export const pictureOf = (module: Pick<MaturaModule, 'pictureDescriptions'>, item?: string): PictureDescriptionData => module.pictureDescriptions.find((p) => p.id && p.id === item) ?? module.pictureDescriptions[0];

/** Whether the picture section of the module has this item: a question of the first picture or another picture. */
export const isPictureItem = (module: Pick<MaturaModule, 'pictureDescriptions'>, item: string): boolean =>
  module.pictureDescriptions.some((p) => p.id === item) || module.pictureDescriptions[0].examQuestions.some((q) => questionItem(q.questionNumber) === item);
