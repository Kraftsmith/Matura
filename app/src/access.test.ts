import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { canOpenModule } from './access';
import { ClosedModule } from './components/ClosedModule';
import { formatPrice, planById } from './data/access';
import { allModules } from './data/modulesData';
import { GuestProviders } from './guest/GuestProviders';
import { GUEST_USER } from './guest/guestUser';
import { UserContext, type UserValue } from './user-context';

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
    expect(html).not.toMatch(/#register|kont[oa]|rejestr/i);
    expect(html).not.toContain(`#${module.id}/`);
    for (const q of module.testQuestions) if (q.sentencePrefix && q.sentencePrefix.length > 12) expect(html).not.toContain(q.sentencePrefix);
  });
});
