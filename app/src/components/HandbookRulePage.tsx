import React, { useEffect, useRef } from 'react';
import { ChevronRight } from 'lucide-react';
import { exerciseKind, exercisesOf, type HandbookEntry } from '../grammarHandbook';
import { markExercises, takeExercisesMark } from '../handbookReturn';
import { pluralForm } from '../i18n';
import { toHash } from '../routing';
import { exerciseTarget, type TestExercise } from '../testOrder';
import { unitOfTarget } from '../units';
import { useSettings } from '../useSettings';
import { LevelChip } from './LevelFilter';
import { AssignButton } from './schedule/AssignButton';
import { RuleNotes } from './unit/RuleBlock';
import { TenseNotes } from './unit/TenseBlock';

const LIST = 'cwiczenia';

/** Numbered from 1 for this rule: its lesson numbers the exercises of all its rules in a row. */
const ExerciseRow: React.FC<{ moduleId: string; exercise: TestExercise; number: number }> = ({ moduleId, exercise, number }) => {
  const { t } = useSettings();
  const kind = t(exerciseKind(exercise));
  const count = exercise.questions.length;
  return (
    <li className="border-t border-line-soft">
      <a
        href={`#${exerciseTarget(moduleId, exercise)}`}
        onClick={(e) => {
          // A new tab leaves this page where it is.
          if (!e.ctrlKey && !e.metaKey && !e.shiftKey) markExercises();
        }}
        className="flex min-h-[60px] items-center gap-3 px-4 py-2 text-base leading-6 text-ink transition-colors hover:bg-hero focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary sm:px-6"
      >
        <span className="min-w-0 flex-1">
          <span className="block font-semibold">{t('unit.exercise', { n: number })}</span>
          <span className="block text-sm leading-5 text-ink-2">{`${kind[0].toUpperCase()}${kind.slice(1)}, ${count} ${t(`plural.question${pluralForm(count)}`)}`}</span>
        </span>
        {exercise.level === 'R' && <LevelChip level="R" />}
        <ChevronRight aria-hidden className="h-5 w-5 shrink-0 text-primary" />
      </a>
    </li>
  );
};

/** One rule of the grammar handbook: the notes of its lesson on a page of their own, then the exercises on it. `withLessons`: this user sees the lessons of its module. */
export const HandbookRulePage: React.FC<{ entry: HandbookEntry; withLessons: boolean }> = ({ entry: { module, rule, title, level }, withLessons }) => {
  const { t } = useSettings();
  const target = toHash({ moduleId: module.id, section: 'gramatyka', item: rule.id });
  const unit = withLessons ? unitOfTarget(module.id, target)?.unit : undefined;

  // Opened from the middle of the list, the page would keep the scroll of the list.
  const toList = useRef<boolean>(undefined);
  useEffect(() => {
    toList.current ??= takeExercisesMark();
    const list = toList.current && document.getElementById(LIST);
    if (list) list.scrollIntoView({ block: 'start' });
    else window.scrollTo(0, 0);
  }, []);

  return (
    <div className="grid gap-6 sm:gap-8">
      <div className="-mx-4 -mt-4 bg-hero px-4 pt-6 pb-5 sm:-mx-6 sm:-mt-6 sm:px-6 lg:-mx-8 lg:-mt-8 lg:px-8">
        <nav aria-label={t('misc.path')} className="mb-1">
          <a href={`#${toHash({ moduleId: module.id, section: 'repetytorium' })}`} className="inline-flex min-h-8 items-center text-base leading-6 text-ink-2 hover:text-primary hover:underline">
            {t('nav.handbook')}
          </a>
        </nav>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="min-w-0 text-3xl leading-10 font-medium sm:text-4xl sm:leading-12">{title}</h1>
          <AssignButton target={target} />
        </div>
        <p className="mt-2 text-base leading-6 text-ink-2">
          {t(`hb.level.${level}`)}. {t(unit ? 'hb.lesson' : 'hb.module')}{' '}
          <a href={`#${target}`} className="text-primary hover:underline">
            {unit ? `${module.titlePl} › ${unit.titlePl}` : module.titlePl}
          </a>
        </p>
      </div>

      <div className="grid min-w-0 gap-6">
        <section className="grid min-w-0 gap-6">
          <h2 className="sr-only">{t('hb.notes')}</h2>
          {rule.tense ? <TenseNotes tense={rule.tense} /> : <RuleNotes rule={rule} />}
        </section>

        <section id={LIST} className="card scroll-mt-24 overflow-hidden pb-1">
          <h2 className="px-4 pt-4 pb-3 text-xl leading-7 font-semibold text-ink sm:px-6 sm:pt-5">{t('hb.exercises')}</h2>
          <ol>
            {exercisesOf({ module, rule }).map((e, i) => (
              <ExerciseRow key={e.id} moduleId={module.id} exercise={e} number={i + 1} />
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
};
