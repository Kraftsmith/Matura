import type { ExamSetItem, ListeningSet } from '../../types';

/** Items under the heading of their recording ("Tekst 2"), when the set has several texts. */
export const groupItems = (set: ListeningSet): { label?: string; items: ExamSetItem[] }[] => {
  if (set.recordings.length < 2) return [{ items: set.items }];
  return set.recordings
    .map((r) => ({ label: r.label, items: set.items.filter((i) => i.recordingId === r.id) }))
    .filter((g) => g.items.length)
    .concat([{ label: undefined, items: set.items.filter((i) => !i.recordingId) }].filter((g) => g.items.length));
};
