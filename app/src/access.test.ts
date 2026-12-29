import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { canOpenModule } from './access';
import { ClosedModule } from './components/ClosedModule';
import { moduleContents } from './moduleContents';
import { START_HASH, learnersHaveUnits } from './data/courseUnits';
import { languageUseExercisesByModule } from './data/languageUseExercises';
import { parseHash, toHash } from './routing';
import { formatPrice, planById } from './data/access';
import { allModules } from './data/modulesData';
import { GuestProviders } from './guest/GuestProviders';
import { GUEST_USER } from './guest/guestUser';
import { ProgressContext, emptyModuleProgress, emptyProgressState, type ProgressState, type ProgressValue } from './progress-context';
import { UserContext, type UserValue } from './user-context';
import type { AccountUser } from './users';

const page = (user: AccountUser, state: ProgressState) =>
  renderToString(
    createElement(
      GuestProviders,
      { allowedModules: ['czlowiek'] },
      createElement(
        UserContext.Provider,
        { value: { user } as unknown as UserValue },
        createElement(ProgressContext.Provider, { value: { state } as unknown as ProgressValue }, createElement(ClosedModule, { module: allModules.find((m) => m.id === 'praca')! })),
      ),
    ),
  );

const closed = allModules.filter((m) => m.id !== 'czlowiek');

describe('the paywall', () => {
  it('opens Człowiek for everybody and the other 13 modules only with full access', () => {
    expect(closed).toHaveLength(13);
    for (const user of [GUEST_USER, { fullAccess: false }, {}]) {
      expect(allModules.filter((m) => canOpenModule(user, m.id)).map((m) => m.id)).toEqual(['czlowiek']);
    }
    expect(allModules.every((m) => canOpenModule({ fullAccess: true }, m.id))).toBe(true);
  });

  it.each(closed.map((m) => [m.id, m] as const))('%s: shows the contents and the price, no task and no word of registering', (_, module) => {
    const value = { user: GUEST_USER } as unknown as UserValue;
    const html = renderToString(createElement(GuestProviders, { allowedModules: ['czlowiek'] }, createElement(UserContext.Provider, { value }, createElement(ClosedModule, { module }))));
    expect(html).toContain(module.titlePl);
    expect(html).toContain(formatPrice(planById('student')!.monthly));
    expect(html).toContain('href="/cennik"');
    const { rows } = moduleContents(module);
    expect(rows.length).toBeGreaterThan(3);
    expect(html.match(/<li/g)?.length ?? 0).toBeGreaterThanOrEqual(rows.length);
    expect(html).not.toMatch(/#register|kont[oa]|rejestr/i);
    expect(html).not.toContain(`#${module.id}/`);
    for (const q of module.testQuestions) if (q.sentencePrefix && q.sentencePrefix.length > 12) expect(html).not.toContain(q.sentencePrefix);
  });

  it('the button of the public site leads a guest straight to a task', () => {
    const route = parseHash(`#${START_HASH}`);
    expect(toHash(route)).toBe(START_HASH);
    expect(canOpenModule(GUEST_USER, route.moduleId)).toBe(true);
    expect(learnersHaveUnits(route.moduleId)).toBe(true);
    expect(languageUseExercisesByModule[route.moduleId]?.length).toBeGreaterThan(0);
  });

  it('says that the work done before is kept, only when there is some', () => {
    const kept = 'Twoja praca w tym module jest zapisana';
    const done = { ...emptyProgressState(), modules: { praca: { ...emptyModuleProgress(), mastered: ['x'] } } };
    expect(page(GUEST_USER, done)).toContain(kept);
    expect(page(GUEST_USER, { ...emptyProgressState(), modules: { czlowiek: { ...emptyModuleProgress(), mastered: ['x'] } } })).not.toContain(kept);
  });

  it('a teacher sees the price of their plan and no one-time payment', () => {
    const html = page({ ...GUEST_USER, id: 't1', role: 'teacher' }, emptyProgressState());
    expect(html).toContain(formatPrice(planById('teacher')!.monthly));
    expect(html).not.toContain('30 czerwca');
  });
});
