import { afterEach, describe, expect, it, vi } from 'vitest';
import type React from 'react';
import { onAnswerGroupKeyDown, onRadioGroupKeyDown } from './radioGroup';

/** Three radios without a DOM: focusing one makes it the active element. */
const press = (handler: (e: React.KeyboardEvent<HTMLElement>) => void, key: string, from = 0) => {
  const doc = { activeElement: undefined as unknown };
  vi.stubGlobal('document', doc);
  const radios = [0, 1, 2].map((id) => {
    const radio = { id, click: vi.fn(), focus: () => void (doc.activeElement = radio) };
    return radio;
  });
  doc.activeElement = radios[from];
  const preventDefault = vi.fn();
  handler({ key, preventDefault, currentTarget: { querySelectorAll: () => radios } } as unknown as React.KeyboardEvent<HTMLElement>);
  return { focused: (doc.activeElement as { id: number }).id, clicked: radios.filter((r) => r.click.mock.calls.length).map((r) => r.id), prevented: preventDefault.mock.calls.length > 0 };
};

afterEach(() => vi.unstubAllGlobals());

describe('arrow keys in a group of options', () => {
  it('only move the focus where a choice is an answer for good', () => {
    expect(press(onAnswerGroupKeyDown, 'ArrowRight')).toEqual({ focused: 1, clicked: [], prevented: true });
    expect(press(onAnswerGroupKeyDown, 'ArrowUp')).toEqual({ focused: 2, clicked: [], prevented: true });
  });

  it('leave Enter and space to the button, which answers', () => {
    for (const key of ['Enter', ' ']) expect(press(onAnswerGroupKeyDown, key)).toEqual({ focused: 0, clicked: [], prevented: false });
  });

  it('move the choice where it can still be changed', () => {
    expect(press(onRadioGroupKeyDown, 'ArrowDown', 1)).toEqual({ focused: 2, clicked: [2], prevented: true });
  });
});
