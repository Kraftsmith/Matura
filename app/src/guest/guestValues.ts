import type { NotificationsValue } from '../notifications-context';
import type { ScheduleValue } from '../schedule-context';
import type { TeacherCardsValue } from '../teacher-cards-context';

const noop = async () => {};
const noTeacherCards = {};

/** No class, no server: the teacher's cards never reach a guest. */
export const NO_TEACHER_CARDS: TeacherCardsValue = {
  cardsOf: () => noTeacherCards,
  arrived: [],
  clearArrived: () => {},
  setLive: () => {},
  createCard: () => Promise.reject(new Error('guest')),
  updateCard: () => Promise.reject(new Error('guest')),
  removeCard: () => {},
  undoRemove: () => {},
};

/** Lessons and homework come from a teacher, and a teacher needs to know whose they are. */
export const NO_SCHEDULE: ScheduleValue = { lessons: [], homework: [], myLessons: [], myHomework: [], status: 'ready', refresh: noop, tickMine: noop };

export const NO_NOTIFICATIONS: NotificationsValue = {
  notifications: [],
  unread: 0,
  status: 'ready',
  hasMore: false,
  refresh: noop,
  loadMore: noop,
  markRead: () => {},
  markAllRead: () => {},
};
