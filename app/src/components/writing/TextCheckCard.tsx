import React from 'react';
import type { TextCheck } from '../../exam/types';
import type { WritingPrompt } from '../../types';
import { isGuest } from '../../guest/guestUser';
import { useSettings } from '../../useSettings';
import { useTextChecks } from '../../useTextChecks';
import { useUser } from '../../useUser';
import { countWords } from '../../writing';
import { Button } from '../ui';
import { AiMarks, TextWithErrors } from './AiMarks';
import { AiFailed, AiWorking } from './AiState';
import { ReportMarks } from './ReportMarks';

const Fold: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <details className="border-t border-line-soft pt-3 text-base leading-6">
    <summary className="cursor-pointer font-semibold text-primary hover:underline">{title}</summary>
    <div className="mt-3 grid gap-4">{children}</div>
  </details>
);

/** The newest marks, with the points of the text before beside them. */
const Marks: React.FC<{ checks: TextCheck[]; bullets: readonly string[]; own: boolean }> = ({ checks, bullets, own }) => {
  const { t } = useSettings();
  const [now, before] = checks.filter((c) => c.marks && c.points);
  if (!now?.marks || !now.points) return null;
  return (
    <>
      <AiMarks marks={now.marks} points={now.points} before={before?.points} bullets={bullets} total />
      <Fold title={t('ai.checkedText')}>
        <TextWithErrors text={now.text} marks={now.marks} />
      </Fold>
      {before?.marks && before.points && (
        <Fold title={t('ai.before')}>
          <AiMarks marks={before.marks} points={before.points} bullets={bullets} total />
          <TextWithErrors text={before.text} marks={before.marks} />
        </Fold>
      )}
      {own && <ReportMarks key={now.id} id={now.id} reported={now.reported} />}
    </>
  );
};

/** The AI's marks for the learner's text of a module, basic level only. Nothing at all while the AI is not offered. */
export const TextCheckCard: React.FC<{ prompt: WritingPrompt; text: string }> = ({ prompt, text }) => {
  const { t } = useSettings();
  const { user } = useUser();
  const { data, busy, working, failed, check } = useTextChecks(prompt.id, { off: prompt.level !== 'P' || isGuest(user) });
  if (!data || prompt.level !== 'P' || (!data.on && !data.checks.length)) return null;
  const { on, left, checks } = data;
  const marked = checks.find((c) => c.marks);
  const same = marked?.text.trim() === text.trim();
  return (
    <section className="card grid gap-4 p-6">
      {!marked && (
        <div>
          <h3 className="text-xl leading-7 font-semibold">{t('ai.title')}</h3>
          <p className="mt-1 text-base leading-6 text-ink-2">{t('ai.notice')}</p>
        </div>
      )}
      <Marks checks={checks} bullets={prompt.bulletPoints} own />
      {working ? (
        <AiWorking />
      ) : (
        <>
          {(failed || checks[0]?.state === 'failed') && <AiFailed tooMany={failed === 'tooMany'} />}
          {on &&
            (left === 'ok' ? (
              <div className="grid justify-items-start gap-2 text-base leading-6">
                <Button disabled={busy || !countWords(text) || same} onClick={() => void check(text)}>
                  {t(marked ? 'ai.fixAndCheck' : 'ai.ask')}
                </Button>
                {same ? <p className="text-ink-2">{t('ai.changeFirst')}</p> : !countWords(text) && <p className="text-ink-2">{t('ai.writeFirst')}</p>}
              </div>
            ) : (
              <p className="text-base leading-6">
                {t(left === 'used' ? 'ai.leftUsed' : left === 'busy' ? 'ai.leftBusy' : 'ai.leftToday')}{' '}
                {left === 'used' && (
                  <a href="/cennik" className="font-semibold text-primary hover:underline">
                    {t('closed.pricing')}
                  </a>
                )}
              </p>
            ))}
        </>
      )}
    </section>
  );
};

/** What the teacher sees under a learner's text. */
export const StudentTextChecks: React.FC<{ task: string; student: string; bullets: readonly string[] }> = ({ task, student, bullets }) => {
  const { data } = useTextChecks(task, { student });
  return data?.checks.some((c) => c.marks) ? (
    <div className="grid gap-4 border-t border-line-soft pt-4">
      <Marks checks={data.checks} bullets={bullets} own={false} />
    </div>
  ) : null;
};
