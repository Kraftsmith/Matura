import React, { lazy, Suspense, useContext } from 'react';
import { ScheduleContext } from '../../schedule-context';
import type { ButtonVariant } from '../ui';

// The marks need the whole course to read a learner's work; the sections they stand on are also pages of the public site.
const AssignMarks = lazy(() => import('./AssignMarks'));

/** A deck has one address as homework, whichever page it is given from: the tab of its topic or the Fiszki module. */
const pageOf = (route: string) => route.replace(/^([^/]+)\/fiszki$/, 'fiszki/$1');

/**
 * Next to every exercise and page that can be homework. The teacher gets "Zadaj", or the mark that it is given;
 * a learner gets the mark once it is their homework. `markOnly`: a single question, which only older homework asks for;
 * the teacher assigns the whole exercise. A guest of the public site has no schedule and gets nothing,
 * not even the code.
 */
export const AssignButton: React.FC<{ target: string; variant?: ButtonVariant; markOnly?: boolean }> = ({ target, variant = 'ghost', markOnly }) => {
  const schedule = useContext(ScheduleContext);
  if (!schedule) return null;
  return (
    <Suspense fallback={null}>
      <AssignMarks target={pageOf(target)} variant={variant} schedule={schedule} markOnly={markOnly} />
    </Suspense>
  );
};
