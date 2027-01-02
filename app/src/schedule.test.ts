import { describe, expect, it } from 'vitest';
import { nextLesson, type MyLesson } from './schedule';

const lesson = (id: string, startsAt: string, status: MyLesson['status'] = 'planned'): MyLesson => ({ id, startsAt, status, durationMin: 60, plan: '', summary: '', participantCount: 1 });
const now = new Date('2027-01-02T12:00:00Z').getTime();

describe('the next lesson of a learner', () => {
  it('is the nearest planned one ahead, whatever the order of the list', () => {
    const list = [lesson('far', '2027-01-09T16:00:00Z'), lesson('past', '2027-01-01T16:00:00Z'), lesson('near', '2027-01-02T16:00:00Z')];
    expect(nextLesson(list, now)?.id).toBe('near');
  });

  it('passes over cancelled, moved and held lessons and one already begun', () => {
    const list = [lesson('c', '2027-01-03T16:00:00Z', 'cancelled'), lesson('m', '2027-01-03T17:00:00Z', 'moved'), lesson('h', '2027-01-03T18:00:00Z', 'held'), lesson('now', '2027-01-02T12:00:00Z')];
    expect(nextLesson(list, now)).toBeUndefined();
    expect(nextLesson([...list, lesson('ok', '2027-01-04T16:00:00Z')], now)?.id).toBe('ok');
  });
});
