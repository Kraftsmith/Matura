import { ORAL_LANGUAGE_CRITERIA, type OralPoints } from '../speaking';

/** The 30 points while they are being chosen. */
export type OralDraft = { tasks: (number | undefined)[] } & { [K in keyof typeof ORAL_LANGUAGE_CRITERIA]?: number };
export const ORAL_LANGUAGE = Object.keys(ORAL_LANGUAGE_CRITERIA) as (keyof typeof ORAL_LANGUAGE_CRITERIA)[];
export const isOralComplete = (d: OralDraft): d is OralPoints => d.tasks.every((x) => x !== undefined) && ORAL_LANGUAGE.every((k) => d[k] !== undefined);
