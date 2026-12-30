import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, TriangleAlert, X } from 'lucide-react';
import { ApiError } from '../../accountApi';
import { CURRENCY, plans } from '../../data/access';
import { allModules } from '../../data/modulesData';
import type { I18nKey } from '../../i18n';
import { mailTrial, openTrial } from '../../trial/api';
import type { TrialAdvice, TrialItemReview, TrialPart, TrialView } from '../../trial/types';
import { emailProblem, lineKey, numberList, offerKeys, verdictKey } from '../../trial/words';
import { useSettings } from '../../useSettings';
import { Button, buttonClass } from '../ui';
import { EmailField } from './EmailField';
import { ToExams, TrialHeader, TrialPage } from './TrialShell';

const POLL_MS = 2000;
const TONE = { likely: ['text-primary', 'bg-primary'], close: ['text-ink', 'bg-ink'], low: ['text-warning', 'bg-warning'] } as const;
const PART: Record<TrialAdvice['part'], I18nKey> = { listening: 'trial.listening', reading: 'trial.reading', language: 'trial.language', grammar: 'trial.grammar' };
const H2 = 'mb-3 text-2xl leading-8 font-semibold heading-tight';

interface ResultProps {
  view: TrialView;
  /** The browser the trial was made in: it may change the address. Not given when the page was opened by a link. */
  secret?: string;
  /** Undefined while the server has not said yet. */
  signedIn: boolean | undefined;
  /** Has a subscription: nothing to offer, and every section opens. */
  fullAccess: boolean;
  onView: (view: TrialView) => void;
  /** Before a section of the service opens. */
  onLeave: (byEmail: boolean) => void;
  onAgain: () => void;
}

export const TrialResultPage: React.FC<ResultProps> = ({ view, secret, signedIn, fullAccess, onView, onLeave, onAgain }) => {
  const { t } = useSettings();
  const { result } = view;
  const [text, bar] = TONE[result.band];
  const offer = offerKeys(result);
  const price = `${plans.find((p) => p.id === 'student')!.monthly} ${CURRENCY}`;
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus({ preventScroll: true }), []);

  return (
    <TrialPage
      header={
        <TrialHeader>
          {signedIn && <ToExams />}
          {signedIn === false && (
            <a href="#login" className="inline-flex min-h-11 items-center font-semibold hover:text-primary">
              {t('trial.signIn')}
            </a>
          )}
        </TrialHeader>
      }
    >
      <main className="mx-auto grid max-w-[1184px] gap-8 px-4 pt-4 pb-16 sm:gap-10 sm:px-8 sm:pt-8">
        <div className="grid gap-3">
          <section className="card grid items-center gap-6 p-6 min-[901px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] min-[901px]:gap-16 sm:p-10">
            <div>
              <h1 ref={heading} tabIndex={-1} className={`text-[34px] leading-[42px] font-semibold tracking-[-0.02em] outline-none sm:text-5xl sm:leading-14 ${text}`}>
                {t(verdictKey(result.band))}
              </h1>
              <p className="mt-2 mb-6 text-2xl leading-8">{t('trial.percent', { n: result.percent })}</p>
              <div aria-hidden className="flex gap-1">
                {result.items.map((x, i) => (
                  <span key={x.id} className={`h-3 flex-1 rounded-[3px] ${i < result.points ? bar : 'bg-chip'}`} />
                ))}
              </div>
              <p className="mt-5 text-lg leading-7">{t(lineKey(result))}</p>
              <p className="mt-3 text-sm leading-5 text-ink-2">{t('trial.estimate')}</p>
            </div>
            <ul className="divide-y divide-line-soft">
              {result.parts.map(({ part, points, max }) => (
                <li key={part} className="flex items-center justify-between gap-3 py-3.5">
                  <span className="flex flex-wrap gap-x-3 gap-y-1">
                    {t(`trial.${part}`)}
                    {result.weakest === part && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-warning-tint px-2.5 py-0.5 text-sm leading-5 whitespace-nowrap text-warning">
                        <TriangleAlert aria-hidden className="h-4 w-4" />
                        {t('trial.weakest')}
                      </span>
                    )}
                  </span>
                  <b className="font-semibold whitespace-nowrap tabular-nums">{t('trial.points', { n: points, max })}</b>
                </li>
              ))}
              <li className="flex justify-between gap-3 py-3.5 text-ink-2">
                <span>{t('trial.writingOral')}</span>
                <span className="text-right">{t('trial.notChecked')}</span>
              </li>
            </ul>
          </section>
          {secret && view.email && <Mail email={view.email} mail={view.mail} secret={secret} onView={onView} />}
        </div>

        {result.advice.length > 0 && (
          <section aria-labelledby="trial-advice">
            <h2 id="trial-advice" className={H2}>
              {t('trial.advice')}
            </h2>
            <ul className="card divide-y divide-line-soft px-6 py-1.5">
              {result.advice.map((a) => (
                <li key={a.target} className="flex flex-col items-start gap-3 py-[18px] sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <span>
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <b className="text-lg font-semibold">
                        {allModules.find((m) => m.id === a.moduleId)?.titlePl} › {t(PART[a.part])}
                      </b>
                      {a.free && !fullAccess && <span className="rounded-full bg-primary-tint px-2.5 py-0.5 text-sm leading-5 text-primary">{t('trial.free')}</span>}
                    </span>
                    <span className="block text-ink-2">
                      {a.titlePl}. {questionsText(t, a.questions)}
                    </span>
                  </span>
                  {a.free || fullAccess ? (
                    <a href={`#${a.target}`} onClick={() => onLeave(view.email !== null)} className={`${buttonClass()} w-full shrink-0 sm:w-auto`}>
                      {t('trial.revise')}
                    </a>
                  ) : (
                    <span className="rounded-full bg-page px-2.5 py-0.5 text-sm leading-5 whitespace-nowrap">{t('trial.paid')}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="trial-review">
          <h2 id="trial-review" className={H2}>
            {t('trial.review')}
          </h2>
          <div className="card divide-y divide-line-soft px-6">
            {result.parts.map(({ part, points, max }) => (
              <PartReview key={part} part={part} score={t('trial.points', { n: points, max })} items={result.items.filter((x) => x.part === part)} open={result.weakest === part} />
            ))}
          </div>
        </section>

        {view.exam && (
          <section aria-labelledby="trial-full" className="card flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:p-8">
            <div>
              <h2 id="trial-full" className="text-2xl leading-8 font-semibold heading-tight">
                {t('trial.full.title')}
              </h2>
              <p className="mt-1 max-w-[60ch]">{t(signedIn ? 'trial.full.text' : 'trial.full.textGuest', { min: view.exam.minutes, n: view.exam.points })}</p>
            </div>
            <a href={`#egzamin/${view.exam.paperId}`} onClick={() => onLeave(view.email !== null)} className={`${buttonClass()} w-full shrink-0 sm:w-auto`}>
              {t('trial.full.button')}
            </a>
          </section>
        )}

        {!fullAccess && (
          <section className="flex flex-col gap-6 rounded-2xl bg-primary px-6 py-8 text-white min-[901px]:flex-row min-[901px]:items-center min-[901px]:justify-between min-[901px]:gap-12 sm:p-10">
            <div>
              <h2 className="text-[28px] leading-9 font-medium text-white sm:text-[32px] sm:leading-10">{t(offer.title)}</h2>
              <p className="mt-2 max-w-[56ch] text-lg leading-7">{offer.help ? t('trial.offer.text', { what: t(offer.help), n: allModules.length, price }) : t('trial.offer.textAll', { n: allModules.length, price })}</p>
            </div>
            <a href="/cennik" className="inline-flex min-h-14 shrink-0 items-center justify-center rounded-lg bg-surface px-7 py-[15px] font-semibold text-primary hover:bg-primary-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              {t('trial.offer.button')}
            </a>
          </section>
        )}

        <button type="button" onClick={onAgain} className="min-h-11 cursor-pointer justify-self-start font-semibold text-primary underline hover:text-primary-hover">
          {t('trial.retake')}
        </button>
      </main>
    </TrialPage>
  );
};

type T = ReturnType<typeof useSettings>['t'];
const questionsText = (t: T, list: number[]) =>
  list.length === 1 ? t('trial.oneQuestion', { n: list[0] }) : t('trial.manyQuestions', { list: numberList(list, t('trial.and')) });

/** The parts with mistakes are what the learner came for: the weakest one is open, the others one click away. */
const PartReview: React.FC<{ part: TrialPart; score: string; items: TrialItemReview[]; open: boolean }> = ({ part, score, items, open }) => {
  const { t } = useSettings();
  return (
    <details open={open} className="group">
      <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-3 focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
        <h3 className="text-lg font-semibold">{t(`trial.${part}`)}</h3>
        <span className="flex items-center gap-3 whitespace-nowrap">
          {score}
          <ChevronDown aria-hidden className="h-6 w-6 text-ink-2 transition-transform group-open:rotate-180" />
        </span>
      </summary>
      <ul className="divide-y divide-line-soft border-t border-line-soft">
        {items.map((x) => (
          <li key={x.id} className="grid gap-x-8 gap-y-2 py-4 min-[901px]:grid-cols-2">
            <span lang="en" className="flex gap-3">
              <b className="w-6 shrink-0 font-semibold">{x.n}</b>
              {x.prompt}
            </span>
            <div>
              {!x.correct && (
                <p className="mb-1 flex gap-2 text-warning">
                  <X aria-hidden className="h-5 w-5 shrink-0 translate-y-0.5" />
                  {x.own === null ? (
                    t('trial.noAnswer')
                  ) : (
                    <span>
                      {t('trial.yours')} <span lang="en">{x.own}</span>
                    </span>
                  )}
                </p>
              )}
              <p className="flex gap-2 font-semibold text-primary">
                <Check aria-hidden className="h-5 w-5 shrink-0 translate-y-0.5" />
                <span className="sr-only">{t('trial.rightAnswer')}</span>
                <span lang="en">{x.right}</span>
              </p>
              <p lang="pl" className="mt-1 ml-7 text-ink-2">
                {x.explanationPl}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </details>
  );
};

/** Where the link went, and what to do when it did not. The result stays open whatever happens here. */
const Mail: React.FC<{ email: string; mail: TrialView['mail']; secret: string; onView: (view: TrialView) => void }> = ({ email, mail, secret, onView }) => {
  const { t } = useSettings();
  const [editing, setEditing] = useState(false);
  const [typed, setTyped] = useState(email);
  const [problem, setProblem] = useState<I18nKey>();
  const [busy, setBusy] = useState(false);

  // The mail leaves after the result has opened; the server knows within a minute how it went.
  useEffect(() => {
    if (mail !== 'sending') return;
    let over = false;
    let timer: ReturnType<typeof setTimeout>;
    const ask = () => {
      timer = setTimeout(() => {
        openTrial({ secret }).then(
          (v) => {
            if (over) return;
            if (v.mail === 'sending') ask();
            else onView(v);
          },
          () => !over && ask(),
        );
      }, POLL_MS);
    };
    ask();
    return () => {
      over = true;
      clearTimeout(timer);
    };
  }, [mail, email, secret, onView]);

  const send = (to?: string) => {
    setBusy(true);
    setProblem(undefined);
    mailTrial(secret, to)
      .then(
        (v) => {
          onView(v);
          setEditing(false);
        },
        (e: unknown) => setProblem(e instanceof ApiError && e.code === 'bad_email' ? 'trial.email.bad' : e instanceof ApiError && e.status === 429 ? 'trial.mail.tooMany' : 'trial.mail.noSend'),
      )
      .finally(() => setBusy(false));
  };
  const edit = () => {
    setTyped(email);
    setProblem(undefined);
    setEditing(true);
  };

  if (editing) {
    return (
      <form
        noValidate
        className="card max-w-[624px] p-6"
        onSubmit={(e) => {
          e.preventDefault();
          const wrong = emailProblem(typed);
          setProblem(wrong);
          if (!wrong) send(typed.trim());
        }}
      >
        <EmailField
          value={typed}
          problem={problem}
          onChange={(v) => {
            setTyped(v);
            setProblem(undefined);
          }}
        />
        <div className="mt-5 flex flex-wrap gap-3">
          <Button type="submit" disabled={busy}>
            {t('trial.mail.send')}
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              setProblem(undefined);
              setEditing(false);
            }}
          >
            {t('trial.mail.cancel')}
          </Button>
        </div>
      </form>
    );
  }
  if (mail === 'failed') {
    return (
      <section role="status" className="card max-w-[624px] p-6">
        <div className="flex gap-3">
          <TriangleAlert aria-hidden className="h-6 w-6 shrink-0 text-warning" />
          <div>
            <h2 className="mb-2 text-xl leading-7 font-semibold">{t('trial.mail.failed')}</h2>
            <p>{t('trial.mail.failedText')}</p>
            {problem && <p className="mt-1">{t(problem)}</p>}
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button variant="secondary" disabled={busy} onClick={() => send()}>
            {t('trial.mail.again')}
          </Button>
          <Button variant="secondary" onClick={edit}>
            {t('trial.mail.change')}
          </Button>
        </div>
      </section>
    );
  }
  return (
    <p role="status" className="flex flex-wrap items-center gap-x-3">
      <span>
        {t(mail === 'sent' ? 'trial.mail.sent' : 'trial.mail.sending')} <b className="font-semibold break-all">{email}</b>
      </span>
      <button type="button" onClick={edit} className="min-h-11 cursor-pointer font-semibold text-primary underline hover:text-primary-hover">
        {t('trial.mail.change')}
      </button>
    </p>
  );
};
