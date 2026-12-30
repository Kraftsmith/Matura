import type React from 'react';

/**
 * Arrow keys move the choice within a `role="radiogroup"` of buttons, as in a group of native radios (WAI-ARIA APG,
 * radio group). Pair it with a roving tab stop: `tabIndex` 0 on the checked radio, or on the first when none is.
 */
export const onRadioGroupKeyDown = (e: React.KeyboardEvent<HTMLElement>) => moveInGroup(e, true);

/**
 * For questions checked the moment they are answered: the arrows only move the focus, so the options can be looked
 * through without answering; Enter or space answers.
 */
export const onAnswerGroupKeyDown = (e: React.KeyboardEvent<HTMLElement>) => moveInGroup(e, false);

const moveInGroup = (e: React.KeyboardEvent<HTMLElement>, choose: boolean) => {
  const step = ({ ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 } as Record<string, number>)[e.key];
  if (!step) return;
  const radios = [...e.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]:not(:disabled)')];
  const at = radios.findIndex((r) => r === document.activeElement);
  if (at < 0) return;
  e.preventDefault();
  const next = radios[(at + step + radios.length) % radios.length];
  next.focus();
  if (choose) next.click();
};

/** The tab stop of a radio in a group: the checked one, or the first when none is checked. */
export const radioTabIndex = (checked: boolean, index: number, anyChecked: boolean) => (checked || (!anyChecked && index === 0) ? 0 : -1);
