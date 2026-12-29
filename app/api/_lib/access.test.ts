import { describe, expect, it } from 'vitest';
import { hasFullAccess } from './access.js';
import { toAccount } from './account.js';

describe('who has full access', () => {
  it('the addresses of the list, whatever the case and the separators', () => {
    const list = ' Owner@Example.test, second@example.test;\nthird@example.test ';
    expect(['owner@example.test', 'SECOND@example.test', 'third@example.test'].map((e) => hasFullAccess(e, list))).toEqual([true, true, true]);
  });

  it('nobody else, and nobody without a list', () => {
    expect(hasFullAccess('owner@example.test', 'xowner@example.test, owner@example.test.pl')).toBe(false);
    expect(hasFullAccess('owner@example.test', undefined)).toBe(false);
    expect(hasFullAccess('owner@example.test', '')).toBe(false);
    expect(hasFullAccess(undefined, ' , ')).toBe(false);
  });

  it('the account says only yes or no, never the list', () => {
    process.env.FULL_ACCESS_EMAILS = 'owner@example.test,other@example.test';
    try {
      const account = toAccount({ id: 'u1', name: 'Ola', email: 'owner@example.test' });
      expect(account.fullAccess).toBe(true);
      expect(JSON.stringify(account)).not.toContain('other@example.test');
      expect(toAccount({ id: 'u2', name: 'Jan', email: 'jan@example.test' }).fullAccess).toBe(false);
    } finally {
      delete process.env.FULL_ACCESS_EMAILS;
    }
  });
});
