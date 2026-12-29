import React, { useState } from 'react';
import { ArrowRight, CalendarDays, ExternalLink, GraduationCap } from 'lucide-react';
import { examFacts, matura, passRule, type ExamFactId } from '../data/exam';
import { courseCoverage, daysTo, type CoveragePart } from '../maturaCoverage';
import { ORAL_MOCK_ITEM } from '../routing';
import { COMMUNICATION_MAX, mockScore } from '../speaking';
import { useCanOpen } from '../access';
import { useProgress } from '../useProgress';
import { useSettings } from '../useSettings';
import { useUser } from '../useUser';
import type { I18nKey } from '../i18n';
import { Callout, Chip, buttonClass } from './ui';
import { PickLevelCard } from './LevelFilter';

type Level = 'P' | 'R';

/** Pages of the public site; the app and the site share the host (Spec - Landing §13). */
const site = (slug: string) => `/matura-z-angielskiego/${slug}`;

const fact = (id: ExamFactId) => examFacts[id].value;

/** A percentage threshold in points (threshold × maximum): our arithmetic on two facts. */
const pointsAt = (pct: string, total: string) => Math.ceil((parseInt(total, 10) * parseInt(pct, 10)) / 100);

/** Formuła 2023 papers on the CKE site, one index page a year (arkusz, MP3, transcript, zasady). Links only (§19, decision 3). */
const PAPER_YEARS = [2026, 2025, 2024, 2023];

const longDate = (iso: string, withWeekday = true) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric', ...(withWeekday ? { weekday: 'long' } : {}) });

/** „Źródło: … · stan na …” under a block, from the facts it uses (§12.2). */
const SourceLine: React.FC<{ ids: ExamFactId[]; withTimetable?: boolean }> = ({ ids, withTimetable }) => {
  const { t } = useSettings();
  const seen = new Map<string, { url: string; checkedOn: string }>();
  if (withTimetable) seen.set(matura.source, { url: matura.sourceUrl, checkedOn: matura.checkedOn });
  for (const id of ids) {
    const f = examFacts[id];
    if (!seen.has(f.source)) seen.set(f.source, { url: f.sourceUrl, checkedOn: f.checkedOn });
  }
  const latest = [...seen.values()].map((s) => s.checkedOn).sort().at(-1) ?? matura.checkedOn;
  return (
    <p className="border-t border-line-soft pt-3 text-xs leading-5 text-ink-3">
      {t('matura.sourceLabel')}:{' '}
      {[...seen.entries()].map(([name, s], i) => (
        <React.Fragment key={name}>
          {i > 0 && '; '}
          <a href={s.url} target="_blank" rel="noreferrer" className="underline hover:text-primary">
            {name}
          </a>
        </React.Fragment>
      ))}
      {' · '}
      {t('matura.asOf', { date: longDate(latest, false) })}
    </p>
  );
};

const Block: React.FC<{ title: string; children: React.ReactNode; more?: { href: string; label: string } }> = ({ title, children, more }) => (
  <section className="grid gap-4 card p-6">
    <h2 className="text-xl leading-7 font-semibold">{title}</h2>
    {children}
    {more && (
      <a href={more.href} className="inline-flex items-center gap-1.5 justify-self-start text-sm font-semibold text-primary hover:underline">
        {more.label}
        <ArrowRight className="h-4 w-4" />
      </a>
    )}
  </section>
);

/** The site's page of each written part (§12.2, block 2; §17, criterion 11). */
const PART_PAGE: Record<Exclude<CoveragePart, 'speaking'>, string> = {
  listening: 'rozumienie-ze-sluchu',
  reading: 'rozumienie-tekstow',
  language: 'srodki-jezykowe',
  writing: 'wypowiedz-pisemna',
};

const PART_KEY: Record<CoveragePart, I18nKey> = {
  listening: 'tab.listening',
  reading: 'tab.reading',
  language: 'tab.srodki',
  writing: 'tab.writing',
  speaking: 'matura.speaking',
};

/** Rows of the exam map: points, time is per level, formats in short. */
const MAP: Record<Level, { part: Exclude<CoveragePart, 'speaking'>; points: ExamFactId; formats: string }[]> = {
  P: [
    { part: 'listening', points: 'ppListening', formats: `dobieranie, wybór wielokrotny, luki otwarte; ${fact('listeningTwice')}` },
    { part: 'reading', points: 'ppReading', formats: 'dobieranie, wybór wielokrotny, luki, odpowiedzi po polsku i po angielsku' },
    { part: 'language', points: 'ppLanguage', formats: 'wybór, luki, transformacje, słowotwórstwo, tłumaczenie' },
    { part: 'writing', points: 'ppWriting', formats: `e-mail, wpis na blogu lub forum; ${fact('ppWritingWords')}` },
  ],
  R: [
    { part: 'listening', points: 'prListening', formats: 'wybór wielokrotny, dobieranie, uzupełnianie zdań' },
    { part: 'reading', points: 'prReading', formats: 'dobieranie, luki w tekście, wybór wielokrotny, luki otwarte' },
    { part: 'language', points: 'prLanguage', formats: 'wybór, słowotwórstwo, transformacje, tłumaczenie' },
    { part: 'writing', points: 'prWriting', formats: `rozprawka, artykuł publicystyczny, list formalny; ${fact('prWritingWords')}` },
  ],
};

const DAY_FACTS: ExamFactId[] = ['blackPen', 'noDictionary', 'noDevices', 'smartwatch', 'waterAllowed', 'lateArrival', 'listeningTwice', 'answerSheet'];
const AFTER_FACTS: ExamFactId[] = ['reviewWindow', 'verificationDays', 'appealDays', 'oralNotRecorded', 'complaintDays', 'retakeWho'];
const ADAPT_FACTS: ExamFactId[] = ['dyslexiaCriteria', 'noCertificateExemption', 'olympiad100'];

/** Facts as „what: rule”, so each line reads on its own. */
const FactList: React.FC<{ ids: ExamFactId[] }> = ({ ids }) => (
  <ul className="grid list-disc gap-1 pl-5 text-base leading-6 text-ink">
    {ids.map((id) => (
      <li key={id}>
        <span className="font-semibold">{examFacts[id].label}:</span> {examFacts[id].value}
      </li>
    ))}
  </ul>
);

/** #matura: the exam in one place for every role (Spec - Egzamin i luki §12). */
export const MaturaView: React.FC = () => {
  const { t } = useSettings();
  const { user } = useUser();
  const { state } = useProgress();
  const isTeacher = user.role === 'teacher';
  const canOpen = useCanOpen();
  const own: Level = user.level === 'rozszerzona' ? 'R' : 'P';
  // The learner's own level until they switch, so a level set later (by the teacher, after a data load) shows without a reload.
  const [picked, setLevel] = useState<Level>();
  const level = picked ?? own;

  const writtenDate = level === 'R' ? matura.extendedDate : matura.writtenDate;
  const days = daysTo(writtenDate);
  const declarationOpen = daysTo(matura.declarationDeadline) !== undefined;
  const coverage = courseCoverage(level, isTeacher ? undefined : state, canOpen);
  const byPart = Object.fromEntries(coverage.map((c) => [c.part, c]));
  const speaking = byPart.speaking;

  return (
    <div className="mx-auto grid w-full max-w-4xl gap-6 py-6">
      <header className="grid gap-2">
        <h1 className="flex items-center gap-2 text-3xl leading-10 font-medium">
          <GraduationCap className="h-8 w-8 text-primary" aria-hidden />
          {t('matura.nav', { year: matura.year })}
        </h1>
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-chip p-1 sm:w-96" role="radiogroup" aria-label={t('level.mine')}>
          {(['P', 'R'] as const).map((l) => (
            <button
              key={l}
              type="button"
              role="radio"
              aria-checked={level === l}
              onClick={() => setLevel(l)}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-sm leading-5 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary ${
                level === l ? 'bg-surface text-ink' : 'text-ink-2 hover:text-ink'
              }`}
            >
              {t(l === 'P' ? 'hdr.levelBasic' : 'hdr.levelExtended')}
            </button>
          ))}
        </div>
      </header>

      {!isTeacher && !user.level && <PickLevelCard hasTeacher={!!user.teacher} />}

      <Block title={t('matura.yours')}>
        <dl className="grid gap-3 sm:grid-cols-2">
          <div className="grid gap-0.5">
            <dt className="text-sm leading-5 text-ink-2">{t('matura.written')}</dt>
            <dd className="text-base leading-6 font-semibold text-ink">
              {longDate(writtenDate)}, {matura.writtenTime}
              {!isTeacher && !!days && <Chip size="sm" tone="primary" className="ml-2">{t('matura.daysLeft', { n: days })}</Chip>}
            </dd>
          </div>
          <div className="grid gap-0.5">
            <dt className="text-sm leading-5 text-ink-2">{t('matura.oral')}</dt>
            <dd className="text-base leading-6 font-semibold text-ink">
              {t('matura.oralWindow', {
                from: longDate(matura.oralFrom, false).replace(` ${matura.year}`, ''),
                to: longDate(matura.oralTo, false),
                except: matura.oralExcluded.map((d) => new Date(`${d}T12:00:00`).getDate()).join(', '),
              })}
            </dd>
          </div>
          <div className="grid gap-0.5">
            <dt className="text-sm leading-5 text-ink-2">{t('matura.results')}</dt>
            <dd className="text-base leading-6 font-semibold text-ink">{longDate(matura.resultsDate, false)}</dd>
          </div>
          {!isTeacher && user.examDate && user.examDate !== writtenDate && (
            <div className="grid gap-0.5">
              <dt className="text-sm leading-5 text-ink-2">{t('matura.ownDate')}</dt>
              <dd className="flex items-center gap-1.5 text-base leading-6 text-ink">
                <CalendarDays className="h-4 w-4 text-ink-3" aria-hidden />
                {longDate(user.examDate, false)}
              </dd>
            </div>
          )}
        </dl>
        <div className="grid gap-1.5">
          <h3 className="text-base leading-6 font-semibold text-ink">{t('matura.toPass')}</h3>
          <ul className="grid list-disc gap-1 pl-5 text-base leading-6 text-ink">
            <li>{t('matura.passWritten', { p: fact('passThreshold'), k: pointsAt(fact('passThreshold'), fact('ppPoints')), n: fact('ppPoints') })}</li>
            <li>{t('matura.passOral', { p: fact('passThreshold'), k: pointsAt(fact('passThreshold'), fact('oralPoints')), n: fact('oralPoints') })}</li>
            <li>{passRule(matura.year).additionalSubjectMin ? t('matura.passExtra2028', { p: passRule(matura.year).additionalSubjectMin ?? '' }) : t('matura.passExtra', { year: matura.year })}</li>
          </ul>
        </div>
        {declarationOpen && <Callout>{t('matura.declaration', { date: longDate(matura.declarationDeadline, false) })}</Callout>}
        <SourceLine ids={['passThreshold', 'passRuleAdditional', 'passRule2028', 'declarationOnly', 'declarationWhere']} withTimetable />
      </Block>

      <Block title={t('matura.map')} more={{ href: site(''), label: t('matura.more') }}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm leading-5">
            <thead className="text-ink-2">
              <tr className="border-b border-line">
                <th className="py-2 pr-3 font-semibold">{t('matura.part')}</th>
                <th className="py-2 pr-3 font-semibold">{t('matura.points')}</th>
                <th className="py-2 pr-3 font-semibold">{t('matura.formats')}</th>
                <th className="py-2 font-semibold">{t('matura.inCourse')}</th>
              </tr>
            </thead>
            <tbody>
              {MAP[level].map((row) => {
                const c = byPart[row.part];
                return (
                  <tr key={row.part} className="border-b border-line-soft align-top">
                    <td className="py-2.5 pr-3 font-semibold text-ink">
                      <a href={site(PART_PAGE[row.part])} className="text-primary hover:underline">
                        {t(PART_KEY[row.part])}
                      </a>
                    </td>
                    <td className="py-2.5 pr-3 text-ink tabular-nums">{fact(row.points)}</td>
                    <td className="py-2.5 pr-3 text-ink-2">{row.formats}</td>
                    <td className="py-2.5 text-ink">
                      {c.total === 0 ? (
                        <span className="text-ink-3">{t('matura.soon')}</span>
                      ) : (
                        <span className="flex flex-wrap items-center gap-2">
                          {isTeacher ? t('matura.tasks', { n: c.total }) : t('matura.doneOf', { k: c.done, n: c.total })}
                          {!isTeacher && c.next && (
                            <a href={`#${c.next}`} className="font-semibold text-primary hover:underline">
                              {t('matura.practice')}
                            </a>
                          )}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-sm leading-5 text-ink-2">{t('matura.time', { min: fact(level === 'R' ? 'prMinutes' : 'ppMinutes'), pts: fact(level === 'R' ? 'prPoints' : 'ppPoints') })}</p>
        <SourceLine
          ids={level === 'R' ? ['prMinutes', 'prListening', 'prReading', 'prLanguage', 'prWriting', 'prWritingWords'] : ['ppMinutes', 'ppListening', 'ppReading', 'ppLanguage', 'ppWriting', 'ppWritingWords', 'listeningTwice']}
        />
      </Block>

      <Block title={t('matura.oralTitle')} more={{ href: site('czesc-ustna'), label: t('matura.more') }}>
        <ul className="grid gap-1.5 text-base leading-6 text-ink">
          <li>{t('matura.oralTask1', { t: fact('oralTask1') })}</li>
          <li>{t('matura.oralTask2', { t: fact('oralTask2') })}</li>
          <li>{t('matura.oralTask3', { t: fact('oralTask3') })}</li>
        </ul>
        <p className="text-base leading-6 text-ink">{t('matura.oralPoints', { pts: fact('oralPoints'), p: fact('passThreshold'), k: pointsAt(fact('passThreshold'), fact('oralPoints')) })}</p>
        <div className="flex flex-wrap items-center gap-3">
          <a href={`#egzamin/${ORAL_MOCK_ITEM}`} className={buttonClass('secondary', 'sm')}>
            {t('matura.oralMock')}
          </a>
          {!isTeacher && speaking.next && (
            <a href={`#${speaking.next}`} className="text-sm font-semibold text-primary hover:underline">
              {t('matura.practiceOral')} ({t('matura.doneOf', { k: speaking.done, n: speaking.total })})
            </a>
          )}
        </div>
        {!isTeacher && !!state.oralMocks?.length && (
          <div className="grid gap-1">
            <p className="text-sm leading-5 font-semibold text-ink">{t('mock.history')}</p>
            <ul className="grid gap-0.5 text-sm leading-5 text-ink-2">
              {state.oralMocks.slice(-3).reverse().map((r) => (
                <li key={r.at}>{t('mock.row', { date: longDate(r.at.slice(0, 10), false), n: mockScore(r), max: COMMUNICATION_MAX * r.tasks.length })}</li>
              ))}
            </ul>
          </div>
        )}
        <SourceLine ids={['oralTask1', 'oralTask2', 'oralTask3', 'oralPoints', 'passThreshold']} />
      </Block>

      <Block title={t('matura.examDay')} more={{ href: site('zasady'), label: t('matura.more') }}>
        <FactList ids={DAY_FACTS} />
        <SourceLine ids={DAY_FACTS} />
      </Block>

      <Block title={t('matura.after')} more={{ href: site('po-egzaminie'), label: t('matura.more') }}>
        <FactList ids={AFTER_FACTS} />
        <p className="text-base leading-6 text-ink">
          {t('matura.retakeDates', { written: longDate(matura.retakeWrittenDate, false), oral: longDate(matura.retakeOralDate, false) })}
        </p>
        <SourceLine ids={AFTER_FACTS} withTimetable />
      </Block>

      <Block title={t('matura.adapt')} more={{ href: site('dostosowania-i-zwolnienia'), label: t('matura.more') }}>
        <FactList ids={ADAPT_FACTS} />
        <SourceLine ids={ADAPT_FACTS} />
      </Block>

      <Block title={t('matura.papers')} more={{ href: site('arkusze-cke'), label: t('matura.more') }}>
        <p className="text-base leading-6 text-ink">{t('matura.papersText')}</p>
        <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
          {PAPER_YEARS.map((y) => (
            <li key={y}>
              <a href={`https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2023/arkusze/${y}-2/`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                {t('matura.papersYear', { year: y })}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </li>
          ))}
        </ul>
        <p className="text-sm leading-5 text-ink-2">{t('matura.papersNote')}</p>
        <ul className="grid list-disc gap-1 pl-5 text-sm leading-5 text-ink-2">
          <li>{fact('ppWritingWords2023')} {t('matura.papersThen')} {fact('ppWritingWords')} {t('matura.papersNow')}</li>
          <li>{fact('ppListening2023')} {t('matura.papersThen')} {fact('ppListening2025')} {t('matura.papersNow')}</li>
        </ul>
        <SourceLine ids={['ppWritingWords2023', 'ppListening2023', 'ppWritingWords', 'ppListening2025']} />
      </Block>
    </div>
  );
};
