import { afterEach, describe, expect, it } from 'vitest';
import { escapeIsFree, openDialogs } from './openDialogs';

const press = (key: string, defaultPrevented = false) => ({ key, defaultPrevented }) as KeyboardEvent;

describe('escapeIsFree', () => {
  afterEach(() => {
    openDialogs.length = 0;
  });

  it('gives Escape to the panel when no dialog is open', () => {
    expect(escapeIsFree(press('Escape'))).toBe(true);
    expect(escapeIsFree(press('Enter'))).toBe(false);
  });

  it('keeps the panel open while a dialog is over it', () => {
    openDialogs.push('a');
    expect(escapeIsFree(press('Escape'))).toBe(false);
  });

  it('keeps the panel open for the press that has just closed the dialog', () => {
    expect(escapeIsFree(press('Escape', true))).toBe(false);
  });
});
