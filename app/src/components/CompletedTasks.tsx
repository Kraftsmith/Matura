import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { SectionTitle } from './ui';
import { useSettings } from '../useSettings';
import { pluralForm } from '../i18n';
import { EXERCISE_PASS_SCORE } from '../progress-context';
import { formatRelative, startedTally, type ModuleSummary, type ModuleWork, type WorkAnswer } from '../progressSummary';
import { COMMUNICATION_MAX, oralScore, oralTaskPoints, type OralMockResult } from '../speaking';

const ORAL_LABEL = { rola: 'speak.task1', opis: 'speak.task2', material: 'speak.task3' } as const;

/** Mock oral exams of a learner (Spec - Egzamin i luki §7.5): the date, the drawn tasks and the self-check points. */
export const OralMocks: React.FC<{ mocks: OralMockResult[]; titleOf: (moduleId: string) => string; onMark?: (mock: OralMockResult) => void }> = ({ mocks, titleOf, onMark }) => {
  const { t, uiLang } = useSettings();
  if (!mocks.length) return null;
  const locale = uiLang === 'pl' ? 'pl-PL' : 'en-GB';
  return (
    <section className="grid gap-3">
      <SectionTitle title={t('oral.history')} />
      <ul className="card grid gap-2 p-5">
        {mocks.map((r) => (
          <li key={r.at} className="grid gap-0.5 border-b border-line-soft pb-2 text-sm leading-5 last:border-b-0 last:pb-0">
            <span className="font-semibold text-ink">
              {t(r.points || r.teacher ? 'oral.row' : 'oral.rowOld', { date: new Date(r.at).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' }), n: oralScore(r).points, max: oralScore(r).max })}
              {r.teacher && <span className="font-normal text-ink-2">, {t(onMark ? 'oral.byYou' : 'oral.byTeacher')}</span>}
            </span>
            <span className="text-ink-2">{r.tasks.map((x, i) => `${t(ORAL_LABEL[x.task])} (${titleOf(x.moduleId)}): ${oralTaskPoints(r)[i]}/${COMMUNICATION_MAX}`).join(' · ')}</span>
            {onMark && r.points && (
              <button type="button" onClick={() => onMark(r)} className="min-h-11 cursor-pointer justify-self-start text-base leading-6 font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary">
                {t('oral.changeMark')}
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
};

/** One line for a table cell: which tasks of the module have saved work. */
export const WorkLine: React.FC<{ work: ModuleWork }> = ({ work }) => {
  const { t } = useSettings();
  if (work.count === 0) return null;
  const parts = [
    work.test && `${t('work.test')}: ${work.test.correct} / ${work.test.total}`,
    work.exercises.length > 0 && `${t('work.exercises')}: ${work.exercises.length}`,
    work.languageUse.length > 0 && `${t('work.srodki')}: ${work.languageUse.length}`,
    work.notes.length > 0 && `${t('work.notes')}: ${work.notes.length}`,
    ...work.essays.map((e) => `${t('work.essay')} ${e.level}: ${t(`work.words${pluralForm(e.words)}`, { n: e.words })}`),
    ...work.speaking.map((w) => `${t(ORAL_LABEL[w.task])}: ${w.score}/${COMMUNICATION_MAX}`),
  ].filter(Boolean);
  return <p className="text-xs leading-4 text-ink-2">{parts.join(' · ')}</p>;
};

/** The learner's answers one under another, each with a tick or a cross once checked. */
export const WorkAnswers: React.FC<{ answers: WorkAnswer[] }> = ({ answers }) => {
  const { t } = useSettings();
  return (
    <ol className="mt-2 grid gap-2">
      {answers.map((a, i) => (
        <li key={i} className="grid grid-cols-[auto_1fr] gap-x-2 text-sm leading-5">
          {a.correct === undefined ? (
            <span className="h-4 w-4" />
          ) : a.correct ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 text-success" aria-label={t('work.correct')} />
          ) : (
            <XCircle className="mt-0.5 h-4 w-4 text-error" aria-label={t('work.wrong')} />
          )}
          <div className="min-w-0">
            <p className="whitespace-pre-line text-ink-2">{a.label}</p>
            <p className="font-semibold text-ink">{a.answer || t('work.noAnswer')}</p>
            {a.expected && <p className="text-ink">{t('work.expected', { answer: a.expected })}</p>}
            {a.selfAccepted && <p className="text-xs leading-4 font-semibold text-success">{t('read.selfAccepted')}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
};

/** A task with its result on the summary line; the learner's own text opens underneath. */
const Task: React.FC<{ title: string; result: string; children?: React.ReactNode }> = ({ title, result, children }) => (
  <details className="border-t border-line-soft py-3">
    <summary className="cursor-pointer text-sm leading-5 text-ink hover:text-primary">
      <span className="font-semibold">{title}</span>
      {result && <span className="text-ink-2"> · {result}</span>}
    </summary>
    {children}
  </details>
);

/** What a learner actually did in each module: answers, notes and essays, not only the scores. */
export const CompletedTasks: React.FC<{ rows: ModuleSummary[] }> = ({ rows }) => {
  const { t, uiLang } = useSettings();
  const locale = uiLang === 'en' ? 'en-GB' : 'pl-PL';
  const started = (answers: WorkAnswer[]) => {
    const tally = startedTally(answers);
    return tally ? t('unit.tally', tally) : t('work.unchecked');
  };
  const withWork = rows.filter((r) => r.work.count > 0);

  return (
    <section className="grid gap-4">
      <SectionTitle title={t('work.title')} description={t('work.desc')} />

      {withWork.length === 0 ? (
        <p className="card px-5 py-4 text-sm leading-5 text-ink-2">{t('work.empty')}</p>
      ) : (
        <div className="grid gap-4">
          {withWork.map(({ module: m, work, exercisesPassed, exercisesTotal }) => (
            <article key={m.id} className="card px-5 pt-4 pb-1">
              <h3 className="pb-3 text-base leading-6 font-semibold text-ink">
                {m.number}. {m.titlePl}
              </h3>

              {work.test && (
                <Task
                  title={t('work.test')}
                  result={t('work.testLine', { a: work.test.answered, n: work.test.total, c: work.test.checked, k: work.test.correct })}
                >
                  <WorkAnswers answers={work.test.answers} />
                </Task>
              )}

              {work.exercises.map((e) => (
                <Task
                  key={e.id}
                  title={`${t('work.exercises')}: ${e.title}`}
                  result={[e.best !== undefined ? t('work.best', { k: e.best, n: e.total }) : started(e.answers), e.revealed ? t('work.revealed') : '']
                    .filter(Boolean)
                    .join(', ')}
                >
                  <WorkAnswers answers={e.answers} />
                </Task>
              ))}

              {work.languageUse.length > 0 && (
                <Task title={t('work.srodki')} result={t('work.srodkiLine', { k: exercisesPassed, n: exercisesTotal })}>
                  <ul className="mt-2 grid gap-2">
                    {work.languageUse.map((e) => (
                      <li key={e.id} className="grid grid-cols-[auto_1fr] gap-x-2 text-sm leading-5">
                        {e.best !== undefined && e.best >= EXERCISE_PASS_SCORE ? <CheckCircle2 className="mt-0.5 h-4 w-4 text-success" aria-label={t('srodki.passed')} /> : <span className="h-4 w-4" />}
                        <div className="min-w-0">
                          <p className="font-semibold text-ink">
                            {e.functionLabel} <span className="font-normal text-ink-2">· {t(`srodki.type.${e.type}`)}</span>
                          </p>
                          <p className="text-ink-2">
                            {[
                              e.best !== undefined ? t('work.srodkiBest', { p: e.best }) : started(e.answers),
                              e.attempts > 0 ? t(`dash.attempt${pluralForm(e.attempts)}`, { n: e.attempts }) : '',
                              e.revealed ? t('work.revealed') : '',
                              formatRelative(e.lastAt, t, locale),
                            ]
                              .filter(Boolean)
                              .join(' · ')}
                          </p>
                          {e.answers.length > 0 && <WorkAnswers answers={e.answers} />}
                        </div>
                      </li>
                    ))}
                  </ul>
                </Task>
              )}

              {work.notes.length > 0 && (
                <Task title={t('work.notes')} result={String(work.notes.length)}>
                  <div className="mt-2 grid gap-2">
                    {work.notes.map((n) => (
                      <div key={n.question} className="text-sm leading-5">
                        <p className="text-ink-2">{n.question}</p>
                        <p className="whitespace-pre-wrap text-ink">{n.text}</p>
                      </div>
                    ))}
                  </div>
                </Task>
              )}

              {work.speaking.map((w) => (
                <Task key={`${w.task}/${w.picture ?? ''}`} title={w.picture ? `${t(ORAL_LABEL[w.task])}: ${w.picture}` : t(ORAL_LABEL[w.task])} result={`${t('speak.hwSelf', { n: w.score, max: COMMUNICATION_MAX })} · ${formatRelative(w.at, t, locale)}`}>
                  <WorkAnswers answers={w.answers} />
                </Task>
              ))}

              {work.essays.map((e) => (
                <Task
                  key={e.title}
                  title={`${t('work.essay')} ${e.level}: ${e.title}`}
                  result={`${t(`work.words${pluralForm(e.words)}`, { n: e.words })} · ${formatRelative(e.at, t, locale)}`}
                >
                  <p className="mt-2 max-w-[72ch] text-sm leading-6 whitespace-pre-wrap text-ink">{e.text}</p>
                </Task>
              ))}
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
