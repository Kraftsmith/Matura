import { describe, expect, it } from 'vitest';
import { ACCOUNT_KEY, browserMode, goesOnSignOut, statusWithoutUser } from './browserAccount';

const storage = (items: Record<string, string>) => ({
  length: Object.keys(items).length,
  key: (i: number) => Object.keys(items)[i] ?? null,
  getItem: (k: string) => items[k] ?? null,
});

describe('whose browser this is', () => {
  it('a new browser, and one with only a guest\'s work, opens without signing in', () => {
    expect(browserMode(storage({}))).toBe('guest');
    expect(browserMode(storage({ 'matura.guest.v1': '{}', 'matura.uiLang': 'pl' }))).toBe('guest');
  });

  it('a browser where somebody signed in, before this key existed too, asks to sign in', () => {
    expect(browserMode(storage({ [ACCOUNT_KEY]: 'account' }))).toBe('account');
    expect(browserMode(storage({ 'matura.uiLang': 'pl', 'matura.progress.cache.u1': '{}' }))).toBe('account');
  });

  it('"Kontynuuj bez konta" wins over the copy of the account\'s work', () => {
    expect(browserMode(storage({ [ACCOUNT_KEY]: 'guest', 'matura.progress.cache.u1': '{}' }))).toBe('guest');
  });
});

describe('the server did not say who this is', () => {
  it('a guest\'s browser opens as a guest\'s, with a connection or without', () => {
    expect([statusWithoutUser('guest', true), statusWithoutUser('guest', false)]).toEqual(['guest', 'guest']);
  });

  it('an account\'s browser asks to sign in, or to try again', () => {
    expect([statusWithoutUser('account', true), statusWithoutUser('account', false)]).toEqual(['anon', 'offline']);
  });
});

describe('signing out', () => {
  it('clears the account\'s data and keeps the preferences and a guest\'s work', () => {
    const keys = ['matura.progress.cache.u1', 'matura.teacherCards.v1', ACCOUNT_KEY, 'matura.guest.v1', 'matura.guest.prompt.v1', 'matura.guest.level', 'matura.uiLang', 'other.app'];
    expect(keys.filter(goesOnSignOut)).toEqual(['matura.progress.cache.u1', 'matura.teacherCards.v1', ACCOUNT_KEY]);
  });
});
