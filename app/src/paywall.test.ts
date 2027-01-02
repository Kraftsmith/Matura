// The whole app is rendered at every address of every closed module: nowhere may a task of it show.
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { canOpenModule } from './access';
import { HandbookRulePage } from './components/HandbookRulePage';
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
import { learnersHaveUnits } from './data/courseUnits';
import { blockAnchor, unitOfTarget, unitsOf } from './units';
import { UserContext, type UserValue } from './user-context';
import type { AccountUser } from './users';
import { exercisesOf, handbookEntries } from './grammarHandbook';
import { taskAnchor } from './grammarAnchors';
import { exerciseTarget } from './testOrder';
import { emptyModuleProgress, emptyProgressState, type ProgressState } from './progress-context';
import { GuestProgressProvider } from './guest/guestProgress';
import { GUEST_KEY } from './guest/guestStorage';

const LOCK = dictionaries.pl['closed.title'];
const learner: AccountUser = { ...GUEST_USER, id: 'u1', name: 'Ania', fullAccess: false };

const renderPage = (hash: string, user: AccountUser = GUEST_USER, schedule: ScheduleValue = NO_SCHEDULE, work?: ProgressState): string => {
  vi.stubGlobal('window', { location: { hash: `#${hash}` }, localStorage: { getItem: (key: string) => (work && key === GUEST_KEY ? JSON.stringify(work) : null) }, sessionStorage: { getItem: () => null } });
  const value = { user, students: [], classLoaded: true } as unknown as UserValue;
  const html = renderToString(
    createElement(
      GuestProviders,
      { allowedModules: ['czlowiek'] },
      createElement(
        UserContext.Provider,
        { value },
        createElement(ScheduleContext.Provider, { value: schedule }, createElement(NotificationsContext.Provider, { value: NO_NOTIFICATIONS }, createElement(GuestProgressProvider, { allowedModules: ['czlowiek'], eager: true } as never, createElement(App)))),
      ),
    ),
  );
  return html;
};

/** What the page itself shows, without the menus. */
const render = (...args: Parameters<typeof renderPage>): string => {
  const html = renderPage(...args);
  return html.slice(html.indexOf('<main'), html.indexOf('</main>'));
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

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

  it('a learner with work in a closed module gets no way back into it, and its cards wait', () => {
    const deck = allModules.find((m) => m.id === 'praca')!.flashcards;
    const work: ProgressState = { ...emptyProgressState(), lastModuleId: 'praca', lastDeckId: 'praca', modules: { praca: { ...emptyModuleProgress(), review: deck.slice(0, 3).map((c) => c.id) } } };
    expect(render('dashboard', GUEST_USER, NO_SCHEDULE, work)).toContain('Praca');
    const review = render('fiszki/powtorka', GUEST_USER, NO_SCHEDULE, work);
    for (const c of deck.slice(0, 3)) expect(review).not.toContain(c.front);
    // The same state does reach the review once the module opens: the check above is not empty.
    const opened = render('fiszki/powtorka', { ...learner, fullAccess: true }, NO_SCHEDULE, work);
    expect(deck.slice(0, 3).some((c) => opened.includes(c.front) || opened.includes(c.backMeaningPl))).toBe(true);
    expect(render('fiszki', GUEST_USER, NO_SCHEDULE, work)).not.toContain('#fiszki/praca');
  });

  it('the grammar handbook names every rule, locks the closed ones and shows no formula of theirs', () => {
    const html = render('repetytorium');
    const text = (s: string) => renderToString(createElement('i', null, s)).slice(3, -4);
    const lock = `aria-label="${dictionaries.pl['hb.locked']}"`;
    for (const e of handbookEntries) {
      const row = html.split(`href="#repetytorium/${e.slug}"`)[1]?.split('</a>')[0] ?? '';
      expect(row).toContain(text(e.title));
      expect(row.includes(lock)).toBe(e.module.id !== 'czlowiek');
      for (const s of [e.rule.formula, e.rule.ruleSummary, ...e.rule.examples.map((x) => x.english)]) if (s) expect(html).not.toContain(text(s));
    }
    expect(render('repetytorium', { ...learner, fullAccess: true })).not.toContain(lock);
  });

  it('a closed rule of the handbook shows the page of its module at its own address, an open one its notes', () => {
    for (const e of handbookEntries) {
      const address = `repetytorium/${e.slug}`;
      if (e.module.id === 'czlowiek') expect(render(address)).not.toContain(LOCK);
      else for (const user of [GUEST_USER, learner]) expect(render(address, user)).toBe(render(`${e.module.id}/gramatyka/${e.rule.id}`, user));
      expect(renderPage(address).match(/aria-current="page"[^>]*>(?:<[^>]+>)*([^<]+)/)?.[1]).toBe(dictionaries.pl['nav.handbook']);
    }
  }, 30_000);

  it('a rule of the handbook has its name once, its level, the way to its lesson or module and the notes of the lesson', () => {
    const text = (s: string) => renderToString(createElement('i', null, s)).slice(3, -4);
    const full = { ...learner, fullAccess: true };
    // As on the live site: the dev server shows every lesson.
    vi.stubEnv('DEV', false);
    for (const e of handbookEntries) {
      const html = render(`repetytorium/${e.slug}`, full);
      expect(html.match(/<h1[^>]*>([^<]*)/)?.[1]).toBe(text(e.title));
      expect(html.match(/<h1/g)).toHaveLength(1);
      expect(html).toContain(dictionaries.pl[`hb.level.${e.level}`]);
      expect(html).toContain('href="#repetytorium"');
      const unit = learnersHaveUnits(e.module.id) ? unitOfTarget(e.module.id, `${e.module.id}/gramatyka/${e.rule.id}`)!.unit : undefined;
      expect(html).toContain(dictionaries.pl[unit ? 'hb.lesson' : 'hb.module']);
      const link = html.split(`href="#${e.module.id}/gramatyka/${e.rule.id}"`)[1];
      expect(link.slice(link.indexOf('>') + 1, link.indexOf('</a>'))).toBe(text(unit ? `${e.module.titlePl} › ${unit.titlePl}` : e.module.titlePl));
      const [beforeList, list] = html.split('<section id="cwiczenia"');
      const rows = list.split('<li').slice(1);
      expect(rows).toHaveLength(exercisesOf(e).length);
      exercisesOf(e).forEach((x, i) => {
        expect(rows[i]).toContain(`href="#${exerciseTarget(e.module.id, x)}"`);
        expect(rows[i]).toContain(`Ćwiczenie ${i + 1}<`);
        expect(rows[i].includes(dictionaries.pl['level.chipR'])).toBe(x.level === 'R');
      });
      const notes = beforeList.slice(beforeList.indexOf('</h2>') + 5).split(/(?=<section class="card)/).map((s) => s.slice(0, s.lastIndexOf('</section>')));
      // No title between the heading for screen readers and the first card: the name has been said.
      expect(notes[0]).toMatch(/^<section class="card/);
      expect(notes.join('').length).toBeGreaterThan(400);
      if (!unit) {
        for (const s of [e.rule.ruleSummary, e.rule.maturaTrap, ...e.rule.examples.flatMap((x) => [x.english, x.polish])]) if (s) expect(html).toContain(text(s));
        continue;
      }
      const lesson = render(`${e.module.id}/gramatyka/${e.rule.id}`, full);
      for (const part of notes) expect(lesson.includes(part.replace(/<\/section>$/, ''))).toBe(true);
    }
  }, 30_000);

  it('every exercise of the handbook has its place on the page its row opens', () => {
    const full = { ...learner, fullAccess: true };
    vi.stubEnv('DEV', false);
    for (const e of handbookEntries)
      for (const x of exercisesOf(e)) {
        const target = exerciseTarget(e.module.id, x);
        expect(render(target, full)).toContain(`id="${learnersHaveUnits(e.module.id) ? blockAnchor(target) : taskAnchor(x.id)}"`);
      }
  }, 30_000);

  it('a rule whose lessons are not open to this user links to the module, not to a lesson', () => {
    const entry = handbookEntries.find((e) => e.slug === 'present-continuous')!;
    const page = (withLessons: boolean) => renderToString(createElement(GuestProviders, { allowedModules: ['czlowiek'] }, createElement(UserContext.Provider, { value: { user: GUEST_USER, students: [], classLoaded: true } as unknown as UserValue }, createElement(HandbookRulePage, { entry, withLessons }))));
    vi.stubGlobal('window', { location: { hash: '' }, localStorage: { getItem: () => null }, sessionStorage: { getItem: () => null } });
    expect(page(true)).toMatch(/Lekcja:.*Człowiek › Charakter i wartości<\/a>/);
    expect(page(false)).toMatch(/Moduł:.*>Człowiek<\/a>/);
    expect(page(false)).not.toContain('Charakter i wartości');
  });

  it('the grammar handbook stands in the menu after the exam for a guest, a learner and a teacher, once', () => {
    const title = dictionaries.pl['nav.handbook'];
    for (const user of [GUEST_USER, learner, { ...learner, role: 'teacher' as const }]) {
      const page = renderPage('dashboard', user);
      const nav = page.slice(page.indexOf('<nav'), page.indexOf('</nav>'));
      const at = [dictionaries.pl['exam.title'], title, allModules[0].titlePl].map((s) => nav.indexOf(s));
      expect(at[0]).toBeGreaterThan(-1);
      expect(at).toEqual([...at].sort((a, b) => a - b));
      expect(page.split(title)).toHaveLength(2);
    }
  });

  it('the exam map practises only what opens', () => {
    const canOpen = (id: string) => canOpenModule(GUEST_USER, id);
    for (const level of ['P', 'R'] as const) for (const part of courseCoverage(level, undefined, canOpen)) expect(part.next?.split('/')[0] ?? 'czlowiek').toBe('czlowiek');
  });

  it('the exam map has nothing to lead to where the open modules are done, and never a closed module', () => {
    expect(courseCoverage('P', undefined, () => false).every((p) => p.next === undefined && p.total > 0)).toBe(true);
    for (const p of courseCoverage('P', undefined, (id) => id === 'sport')) expect(p.next?.split('/')[0] ?? 'sport').toBe('sport');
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

  it('homework that is ticked by hand cannot be ticked while its module is closed', () => {
    const item = { id: 'i1', kind: 'link', target: 'fiszki/praca', createdAt: '2026-12-01T10:00:00Z' };
    const homework = { id: 'h1', dueAt: '2999-01-01T10:00:00Z', assignedAt: '2026-12-01T10:00:00Z', items: [item] };
    const schedule = { ...NO_SCHEDULE, myHomework: [homework] } as unknown as ScheduleValue;
    const button = new RegExp(`<button[^>]*>(<[^>]*>)*${dictionaries.pl['hw.done']}`);
    expect(render('dashboard', { ...learner, fullAccess: true }, schedule)).toMatch(button);
    expect(render('dashboard', learner, schedule)).not.toMatch(button);
  });
});
