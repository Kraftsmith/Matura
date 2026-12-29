import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Shuffle } from 'lucide-react';
import type { ElementMark } from '../../types';
import { useSettings } from '../../useSettings';
import { useProgress } from '../../useProgress';
import { useUser } from '../../useUser';
import { isGuest } from '../../guest/guestUser';
import { allModules } from '../../data/modulesData';
import { isFreeAccountModule } from '../../data/access';
import { rolePlayByModule, stimulusByModule, warmUpQuestions } from '../../data/speaking';
import { COMMUNICATION_MAX, ORAL_LANGUAGE_CRITERIA, communicationScore, drawOralSet, marksComplete, mockScore, pickWarmUp, type OralMockResult, type OralTask } from '../../speaking';
import { Button, Callout, SectionTitle } from '../ui';
import { RolePlayRunner } from './RolePlay';
import { StimulusRunner } from './Stimulus';
import { PictureRunner } from './PictureRunner';
import { ListenButton } from './parts';

/**
 * Accounts carry no plan yet (Spec - Subskrypcje i cennik), so every account opens all topics. Once they do, a free
 * account draws only from its open topics (Spec - Egzamin i luki §19, decision 10).
 */
const FULL_ACCESS = true;
const openModules = () => (FULL_ACCESS ? allModules : allModules.filter((m) => isFreeAccountModule(m.id)));

const TASK_LABEL = { rola: 'speak.task1', opis: 'speak.task2', material: 'speak.task3' } as const;

type Step = { kind: 'intro' } | { kind: 'warmup' } | { kind: 'task'; index: number } | { kind: 'summary' };
type Drawn = { task: OralTask; moduleId: string }[];

/** "Próbna matura ustna" (#matura/proba-ustna, Spec - Egzamin i luki §7.5). */
export const OralMockView: React.FC = () => {
  const { t } = useSettings();
  const { saveOralMock } = useProgress();
  const { user } = useUser();
  const [step, setStep] = useState<Step>({ kind: 'intro' });
  const [set, setSet] = useState<Drawn | null>(null);
  const [none, setNone] = useState(false);
  const [warmUp, setWarmUp] = useState<string[]>([]);
  const [marks, setMarks] = useState<ElementMark[][]>([]);
  const [ended, setEnded] = useState<boolean[]>([]);
  const [result, setResult] = useState<OralMockResult | null>(null);
  const saved = useRef(false);

  const draw = () => {
    const drawn = drawOralSet(openModules());
    setNone(!drawn);
    if (!drawn) return;
    setSet(drawn);
    setWarmUp(pickWarmUp(warmUpQuestions, 3));
    setMarks([]);
    setEnded([]);
    setResult(null);
    saved.current = false;
    setStep({ kind: 'warmup' });
  };

  const markEnd = useCallback((i: number) => setEnded((e) => (e[i] ? e : Object.assign([...e], { [i]: true }))), []);
  const onEnd0 = useCallback(() => markEnd(0), [markEnd]);
  const onEnd1 = useCallback(() => markEnd(1), [markEnd]);
  const onEnd2 = useCallback(() => markEnd(2), [markEnd]);
  const onEnds = [onEnd0, onEnd1, onEnd2];
  const setTaskMarks = (i: number) => (m: ElementMark[]) => setMarks((all) => Object.assign([...all], { [i]: m }));

  // The result is kept once, when the summary opens.
  useEffect(() => {
    if (step.kind !== 'summary' || !set || saved.current) return;
    saved.current = true;
    const r: OralMockResult = { at: new Date().toISOString(), tasks: set.map((s, i) => ({ ...s, marks: marks[i] ?? [] })) };
    setResult(r);
    saveOralMock(r);
  }, [step, set, marks, saveOralMock]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [step]);

  const topic = (id: string) => allModules.find((m) => m.id === id);
  const back = (
    <a href="#matura" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
      <ArrowLeft className="h-4 w-4" />
      {step.kind === 'task' || step.kind === 'warmup' ? t('mock.quit') : t('mock.back')}
    </a>
  );

  const setList = set && (
    <ol className="grid gap-1 text-base leading-6 text-ink">
      {set.map((s, i) => (
        <li key={s.task} className={step.kind === 'task' && step.index === i ? 'font-semibold' : step.kind === 'task' && step.index > i ? 'text-ink-3' : ''}>
          {t(TASK_LABEL[s.task])} · {topic(s.moduleId)?.titlePl}
        </li>
      ))}
    </ol>
  );

  return (
    <div className="grid max-w-[960px] gap-6 py-6">
      {back}
      <SectionTitle title={t('matura.oralMock')} description={step.kind === 'intro' ? t('mock.intro') : undefined} />

      {step.kind === 'intro' && (
        <div className="grid gap-4">
          <Button className="justify-self-start" onClick={draw}>
            <Shuffle className="h-4 w-4" />
            {t('mock.draw')}
          </Button>
          {none && <Callout tone="warning">{t('mock.none')}</Callout>}
        </div>
      )}

      {step.kind === 'warmup' && (
        <div className="grid gap-4">
          <section className="grid gap-2 rounded-lg border border-line bg-surface p-5">
            <h3 className="text-lg leading-7 font-semibold text-ink">{t('mock.set')}</h3>
            {setList}
          </section>
          <section className="grid gap-3 rounded-lg border border-line bg-surface p-5">
            <h3 className="text-lg leading-7 font-semibold text-ink">{t('mock.warmup')}</h3>
            <ol className="grid gap-2">
              {warmUp.map((q, i) => (
                <li key={q} className="flex items-start gap-2 rounded-lg bg-hero px-3 py-2 text-base leading-6 text-ink">
                  <span className="font-semibold">{i + 1}.</span>
                  <span className="flex-1">{q}</span>
                  <ListenButton text={q} />
                </li>
              ))}
            </ol>
            <p className="text-sm leading-5 text-ink-2">{t('mock.warmupNote')}</p>
          </section>
          <Button className="justify-self-start" onClick={() => setStep({ kind: 'task', index: 0 })}>
            {t('mock.begin')}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      )}

      {step.kind === 'task' && set && (
        <div className="grid gap-4">
          <h3 className="text-xl leading-7 font-semibold text-ink">
            {t(TASK_LABEL[set[step.index].task])} · {topic(set[step.index].moduleId)?.titlePl}
          </h3>
          <MockTask key={step.index} drawn={set[step.index]} marks={marks[step.index]} onMarks={setTaskMarks(step.index)} onEnd={onEnds[step.index]} />
          {ended[step.index] && (
            <div className="grid gap-2 border-t border-line pt-4">
              <Button
                className="justify-self-start"
                disabled={!marksComplete(marks[step.index])}
                onClick={() => setStep(step.index < set.length - 1 ? { kind: 'task', index: step.index + 1 } : { kind: 'summary' })}
              >
                {step.index < set.length - 1 ? t('mock.nextTask') : t('mock.toSummary')}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <p className="text-sm leading-5 text-ink-2">{marksComplete(marks[step.index]) ? t('mock.noReturn') : t('mock.markFirst')}</p>
            </div>
          )}
        </div>
      )}

      {step.kind === 'summary' && result && (
        <div className="grid gap-4">
          <section className="grid gap-3 rounded-lg border border-line bg-surface p-5">
            <h3 className="text-lg leading-7 font-semibold text-ink">{t('mock.summary')}</h3>
            <ul className="grid gap-1 text-base leading-6 text-ink">
              {result.tasks.map((r) => (
                <li key={r.task}>
                  {t(TASK_LABEL[r.task])} · {topic(r.moduleId)?.titlePl}: <b className="font-semibold">{communicationScore(r.marks)}/{COMMUNICATION_MAX}</b>
                </li>
              ))}
            </ul>
            <p className="text-lg leading-7 font-semibold text-ink">{t('mock.total', { n: mockScore(result), max: COMMUNICATION_MAX * result.tasks.length })}</p>
            <p className="text-base leading-6 text-ink-2">
              {t('mock.rest', {
                n: Object.values(ORAL_LANGUAGE_CRITERIA).reduce((a, b) => a + b, 0),
                a: ORAL_LANGUAGE_CRITERIA.range,
                b: ORAL_LANGUAGE_CRITERIA.accuracy,
                c: ORAL_LANGUAGE_CRITERIA.pronunciation,
                d: ORAL_LANGUAGE_CRITERIA.fluency,
              })}
            </p>
            <p className="text-sm leading-5 text-ink-2">{t('speak.self.note')}</p>
            {user.role === 'student' && <p className="text-sm leading-5 font-semibold text-success">{t(isGuest(user) ? 'mock.savedGuest' : 'mock.saved')}</p>}
          </section>
          <Button className="justify-self-start" variant="secondary" onClick={draw}>
            <Shuffle className="h-4 w-4" />
            {t('mock.again')}
          </Button>
        </div>
      )}
    </div>
  );
};

const MockTask: React.FC<{ drawn: Drawn[number]; marks: ElementMark[] | undefined; onMarks: (m: ElementMark[]) => void; onEnd: () => void }> = ({ drawn, marks, onMarks, onEnd }) => {
  if (drawn.task === 'rola') {
    const task = rolePlayByModule[drawn.moduleId];
    return task ? <RolePlayRunner task={task} marks={marks} onMarks={onMarks} inMock onEnd={onEnd} /> : null;
  }
  if (drawn.task === 'material') {
    const task = stimulusByModule[drawn.moduleId];
    return task ? <StimulusRunner task={task} marks={marks} onMarks={onMarks} inMock onEnd={onEnd} /> : null;
  }
  const module = allModules.find((m) => m.id === drawn.moduleId);
  return module ? <PictureRunner data={module.pictureDescriptions[0]} marks={marks} onMarks={onMarks} onEnd={onEnd} /> : null;
};
