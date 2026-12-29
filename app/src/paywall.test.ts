// The whole app is rendered at every address of every closed module: nowhere may a task of it show.
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { canOpenModule } from './access';
import { moduleTargets, targetString } from './courseTargets';
import { allModules } from './data/modulesData';
import { GuestProviders } from './guest/GuestProviders';
import { GUEST_USER } from './guest/guestUser';
import { NO_NOTIFICATIONS, NO_SCHEDULE } from './guest/guestValues';
import { dictionaries } from './i18n';
import { courseCoverage } from './maturaCoverage';
import { NotificationsContext } from './notifications-context';
import { ScheduleContext } from './schedule-context';
import type { ScheduleValue } from './schedule-context';
import { drawOralSet } from './speaking';
import { unitsOf } from './units';
import { UserContext, type UserValue } from './user-context';
import type { AccountUser } from './users';

const LOCK = dictionaries.pl['closed.title'];
const learner: AccountUser = { ...GUEST_USER, id: 'u1', name: 'Ania', fullAccess: false };

const render = (hash: string, user: AccountUser = GUEST_USER, schedule: ScheduleValue = NO_SCHEDULE): string => {
  vi.stubGlobal('window', { location: { hash: `#${hash}` }, localStorage: { getItem: () => null }, sessionStorage: { getItem: () => null } });
  const value = { user, students: [], classLoaded: true } as unknown as UserValue;
  const html = renderToString(
    createElement(
      GuestProviders,
      { allowedModules: ['czlowiek'] },
      createElement(
        UserContext.Provider,
        { value },
        createElement(ScheduleContext.Provider, { value: schedule }, createElement(NotificationsContext.Provider, { value: NO_NOTIFICATIONS }, createElement(App))),
      ),
    ),
  );
  return html.slice(html.indexOf('<main'), html.indexOf('</main>'));
};

afterEach(() => vi.unstubAllGlobals());

const closed = allModules.filter((m) => m.id !== 'czlowiek');

describe('closed modules', () => {
  it.each(closed.map((m) => [m.id, m] as const))('%s: every address shows the lock and one and the same page', (id, module) => {
    const addresses = [
      id,
      ...moduleTargets(id).map(targetString),
      ...module.testQuestions.map((q) => `${id}/gramatyka/test/${q.id}`),
      ...module.flashcards.map((c) => `${id}/fiszki/${c.id}`),
      `${id}/lekcja`,
      ...unitsOf(id).flatMap((u) => [`${id}/lekcja/${u.id}`, `${id}/lekcja/${u.id}/gramatyka`]),
      `fiszki/${id}`,
    ];
    const pages = new Set(addresses.map((a) => render(a)));
    expect(pages.size).toBe(1);
    const [page] = pages;
    expect(page).toContain(LOCK);
    for (const card of module.flashcards) expect(page).not.toContain(card.exampleSentence || card.id);
    expect(render(`${id}/gramatyka/test`, learner)).toContain(LOCK);
  }, 30_000);

  it('open with full access, and Człowiek opens for a guest', () => {
    expect(render('praca/gramatyka/test', { ...learner, fullAccess: true })).not.toContain(LOCK);
    expect(render('czlowiek/gramatyka/test')).not.toContain(LOCK);
  });

  it('Fiszki, the review and the dashboard lead to no closed deck or task', () => {
    for (const page of [render('fiszki'), render('fiszki/powtorka'), render('matura'), render('dashboard')]) {
      for (const m of closed) expect(page).not.toContain(`href="#${m.id}/`);
      for (const m of closed) expect(page).not.toContain(`href="#fiszki/${m.id}`);
    }
    expect(render('fiszki')).toContain('href="#fiszki/czlowiek"');
  });

  it('the exam map practises only what opens', () => {
    const canOpen = (id: string) => canOpenModule(GUEST_USER, id);
    for (const level of ['P', 'R'] as const) for (const part of courseCoverage(level, undefined, canOpen)) expect(part.next?.split('/')[0] ?? 'czlowiek').toBe('czlowiek');
  });

  it('the oral mock can be drawn from Człowiek alone', () => {
    const set = drawOralSet(allModules.filter((m) => canOpenModule(GUEST_USER, m.id)));
    expect(set?.map((x) => x.moduleId)).toEqual(['czlowiek', 'czlowiek', 'czlowiek']);
  });

  it('homework from a closed module says why it does not open, on its page and in the list', () => {
    const item = { id: 'i1', kind: 'link', target: 'praca/gramatyka/test', createdAt: '2026-12-01T10:00:00Z' };
    const homework = { id: 'h1', dueAt: '2999-01-01T10:00:00Z', assignedAt: '2026-12-01T10:00:00Z', items: [item] };
    const schedule = { ...NO_SCHEDULE, myHomework: [homework] } as unknown as ScheduleValue;
    const why = dictionaries.pl['closed.homework'];
    const page = render('praca/gramatyka/test', learner, schedule);
    expect(page).toContain(why);
    expect(page).toContain(LOCK);
    expect(render('dashboard', learner, schedule)).toContain(why);
  });
});
