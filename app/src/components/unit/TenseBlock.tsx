import React from 'react';
import { Check, X } from 'lucide-react';
import type { SentencePart, TenseExample, TenseGuide, TenseMistake, TensePart, TimelineKind } from '../../types';
import { useSettings } from '../../useSettings';
import { LevelChip } from '../LevelFilter';
import { ContentPicture } from '../ui';
import { CardTitle, Part, Sentence, TaskBlock, Tile, Tiles } from './parts';

/** One colour for a part of the sentence on the whole page; the part is always named too (§5.9). */
const tone: Record<SentencePart, string> = {
  'question-word': 'bg-band',
  subject: 'bg-warning-tint',
  auxiliary: 'bg-primary-tint',
  not: 'bg-error-tint',
  verb: 'bg-success-tint',
  rest: 'bg-chip',
};

const WAVE = 'q3-9 6 0t6 0';
/** The word under the line, if this kind of line has one. */
const LINE_LABEL: Partial<Record<TimelineKind, { x: number; text: string }>> = { 'after-signal': { x: 118, text: 'Look!' }, temporary: { x: 100, text: 'this week' }, plan: { x: 146, text: 'next week' }, 'until-now': { x: 44, text: 'since 2015' }, just: { x: 128, text: 'just' } };

/** The action began or happened before now, so most of the line lies in the past. */
const PAST: TimelineKind[] = ['until-now', 'experience', 'result', 'just'];

/** The time line of a use: where "now" is and what the action looks like on it. The note beside it says the same in words. */
const Timeline: React.FC<{ kind: TimelineKind }> = ({ kind }) => {
  const { t } = useSettings();
  const now = kind === 'plan' ? 56 : PAST.includes(kind) ? 150 : 100;
  const label = LINE_LABEL[kind];
  return (
    <svg aria-hidden viewBox="0 0 200 74" className="mx-auto block h-auto w-full max-w-60">
      <path d="M8 48h180" className="stroke-ink-2" strokeWidth="2" />
      <path d="m186 43 7 5-7 5z" className="fill-ink-2" />
      {kind === 'temporary' && <rect x="42" y="28" width="116" height="26" rx="4" className="fill-warning-tint stroke-warning" />}
      {kind === 'plan' ? (
        <>
          <circle cx="146" cy="48" r="7" className="fill-warning" />
          <path d="M62 38q42-26 78 2" fill="none" className="stroke-warning" strokeWidth="2" strokeDasharray="4 4" />
        </>
      ) : kind === 'until-now' ? (
        <>
          <path d={`M44 40${WAVE.repeat(8)}q3-9 6 0t4 0`} fill="none" className="stroke-warning" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="44" cy="48" r="5" className="fill-warning" />
        </>
      ) : kind === 'experience' ? (
        [36, 72, 108].map((x) => <circle key={x} cx={x} cy="48" r="7" className="fill-warning-tint stroke-warning" strokeWidth="2" strokeDasharray="3 2.5" />)
      ) : kind === 'result' ? (
        <>
          <circle cx="66" cy="48" r="7" className="fill-warning" />
          <path d="M72 37q34-24 68-3" fill="none" className="stroke-warning" strokeWidth="2" strokeDasharray="4 4" />
          <path d="m134 27 9 9-12 1z" className="fill-warning" />
        </>
      ) : kind === 'just' ? (
        <circle cx="128" cy="48" r="7" className="fill-warning" />
      ) : (
        <path
          d={kind === 'now' ? `M76 40${WAVE.repeat(4)}` : kind === 'after-signal' ? `M100 40${WAVE.repeat(3)}` : kind === 'temporary' ? `M52 40${WAVE.repeat(8)}` : 'M40 44h20v-5h24v-5h30v-6h26v-6h20'}
          fill="none"
          className="stroke-warning"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {label && (
        <text x={label.x} y="70" textAnchor="middle" fontSize="12" className="fill-ink-2">
          {label.text}
        </text>
      )}
      <path d={`M${now} 22v34`} className="stroke-primary" strokeWidth="2.5" />
      <circle cx={now} cy="48" r="4.5" className="fill-primary" />
      <text x={now} y="15" textAnchor="middle" fontSize="13" fontWeight="600" className="fill-primary-hover">
        {t('tense.now')}
      </text>
    </svg>
  );
};

const Mistake: React.FC<{ mistake: TenseMistake }> = ({ mistake }) => {
  const { t } = useSettings();
  return (
    <Part title={t('tense.mistake')}>
      <p>
        {mistake.before}
        <span lang="en">{mistake.word}</span>
        {mistake.after}
      </p>
      {(['good', 'bad'] as const).map((side) => (
        <div key={side} className="flex flex-wrap items-center gap-1.5">
          <span className={`flex w-22 items-center gap-1.5 font-semibold ${side === 'good' ? 'text-success' : 'text-error'}`}>
            {side === 'good' ? <Check className="h-5 w-5" aria-hidden /> : <X className="h-5 w-5" aria-hidden />}
            {t(side === 'good' ? 'unit.rightForm' : 'unit.wrongForm')}
          </span>
          {mistake[side].map(([part, word]) => (
            <Tile key={part} className={tone[part]}>
              {word}
            </Tile>
          ))}
        </div>
      ))}
    </Part>
  );
};

/** The three kinds of sentence taken apart: one table on a desktop, wrapping blocks under a line of names on a phone. */
const Forms: React.FC<{ tense: TenseGuide }> = ({ tense }) => {
  const { t } = useSettings();
  const nameOf = (part: SentencePart) => (part === 'auxiliary' ? tense.auxiliaryLabel : part === 'verb' ? tense.verbLabelPl : part === 'not' ? 'not' : t(`tense.${part}`));
  const word = (part: SentencePart, text: string) => {
    const at = part === 'verb' ? text.lastIndexOf(tense.verbEnding) : -1;
    if (at < 0) return text;
    return (
      <>
        {text.slice(0, at)}
        <span className="text-success">{tense.verbEnding}</span>
        {text.slice(at + tense.verbEnding.length)}
      </>
    );
  };
  const columns = Math.max(...tense.forms.map((f) => f.parts.length));
  return (
    <>
      <div className="-mx-1.5 hidden lg:block">
        <table className="w-full table-fixed border-separate border-spacing-1.5 text-center">
          <colgroup>
            <col className="w-35" />
            {Array.from({ length: columns }, (_, i) => (
              <col key={i} />
            ))}
          </colgroup>
          {tense.forms.map((f, i) => (
            <tbody key={f.kind}>
              <tr>
                <th scope="rowgroup" rowSpan={f.examples.length + 1} className={`text-left align-top font-semibold ${i ? 'pt-6' : 'pt-1'}`}>
                  {t(`tense.${f.kind}`)}
                </th>
                {f.parts.map((p) => (
                  <th key={p} scope="col" className={`pb-0.5 text-sm leading-5 font-normal text-ink-2 ${i ? 'pt-6' : 'pt-1'}`}>
                    {nameOf(p)}
                  </th>
                ))}
              </tr>
              {f.examples.map((row) => (
                <tr key={row.join(' ')} lang="en">
                  {row.map((w, j) => (
                    <td key={f.parts[j]} className={w ? `rounded-lg px-2 py-2.5 font-semibold ${tone[f.parts[j]]}` : ''}>
                      {word(f.parts[j], w)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <div className="grid gap-6 lg:hidden">
        {tense.forms.map((f) => (
          <Part key={f.kind} title={t(`tense.${f.kind}`)}>
            <p className="text-sm leading-5 text-ink-2">{f.parts.map(nameOf).join(' + ')}</p>
            {f.examples.map((row) => (
              <Tiles key={row.join(' ')}>
                {row.map(
                  (w, j) =>
                    w && (
                      <Tile key={f.parts[j]} className={tone[f.parts[j]]}>
                        {word(f.parts[j], w)}
                      </Tile>
                    ),
                )}
              </Tiles>
            ))}
          </Part>
        ))}
      </div>
    </>
  );
};

const Meaning: React.FC<{ label: string; example: TenseExample; className: string }> = ({ label, example, className }) => (
  <div className="grid content-start gap-1.5">
    <p className="text-sm leading-5 text-ink-2 md:sr-only">{label}</p>
    <div className={`rounded-lg px-3 py-2.5 ${className}`}>
      <Sentence text={example.en} />
      <p className="text-sm leading-5 text-ink-2">{example.pl}</p>
    </div>
  </div>
);

const Exceptions: React.FC<{ data: NonNullable<TenseGuide['exceptions']> }> = ({ data }) => {
  const { titlePl, statePl, actionPl, rows } = data.twoMeanings;
  return (
    <section className="card grid gap-7 p-4 text-base leading-6 text-ink sm:p-6">
      <div className="grid gap-3">
        <CardTitle>{data.titlePl}</CardTitle>
        <p>{data.notePl}</p>
        <Tiles>
          {data.verbs.map((v) => (
            <Tile key={v} className="bg-error-tint">
              {v}
            </Tile>
          ))}
        </Tiles>
      </div>
      <Part title={titlePl}>
        <div className="grid gap-4 md:gap-1.5">
          <div aria-hidden className="hidden grid-cols-[100px_1fr_1fr] gap-1.5 text-sm leading-5 text-ink-2 md:grid">
            <span />
            <span>{statePl}</span>
            <span>{actionPl}</span>
          </div>
          {rows.map((r) => (
            <div key={r.verb} className="grid gap-1.5 md:grid-cols-[100px_1fr_1fr] md:items-center">
              <b lang="en" className="font-semibold">
                {r.verb}
              </b>
              <Meaning label={statePl} example={r.state} className="bg-chip" />
              <Meaning label={actionPl} example={r.action} className="bg-success-tint" />
            </div>
          ))}
        </div>
      </Part>
      <Mistake mistake={data.mistake} />
    </section>
  );
};

/** The page of a tense: when we use it, how we build it, its exceptions, an exercise after each (Spec - Lekcje w tematach §5.9). */
export const TenseBlock: React.FC<{ target: string; title: string; tense: TenseGuide; exercise: (part: TensePart) => React.ReactNode }> = ({ target, title, tense, exercise }) => (
  <TaskBlock target={target} title={title}>
    <TenseNotes tense={tense} exercise={exercise} />
  </TaskBlock>
);

/** The same page without its title, for the grammar handbook; `exercise`: what stands after each part. */
export const TenseNotes: React.FC<{ tense: TenseGuide; exercise?: (part: TensePart) => React.ReactNode }> = ({ tense, exercise }) => {
  const { t } = useSettings();
  const { extendedNote } = tense;
  return (
    <>
      <section className="card grid gap-7 p-4 text-base leading-6 text-ink sm:p-6">
        <CardTitle>{t('tense.use')}</CardTitle>
        <div className={`grid gap-7 sm:grid-cols-2 xl:gap-4 ${tense.uses.length === 4 ? 'xl:grid-cols-4' : 'xl:grid-cols-5'}`}>
          {tense.uses.map((u) => (
            <div key={u.titlePl} className="grid content-start gap-3">
              <div className="rounded-lg bg-primary-tint px-3 py-2.5 xl:min-h-21">
                <h4 className="font-semibold">{u.titlePl}</h4>
                <p className="text-sm leading-5">{u.notePl}</p>
              </div>
              <Timeline kind={u.timeline} />
              <div className="grid grid-cols-2 gap-3 xl:grid-cols-1">
                {u.examples.map((e) => (
                  <figure key={e.en} className="grid content-start gap-2 xl:min-h-53">
                    <ContentPicture src={e.image} alt={e.altPl} width={1200} height={800} loading="lazy" className="aspect-video w-full rounded-lg bg-hero object-cover" />
                    <figcaption>
                      <Sentence text={e.en} />
                      <span className="block text-sm leading-5 text-ink-2">{e.pl}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </div>
        <Part title={t('tense.signals')}>
          <Tiles>
            {tense.signalWords.map((w) => (
              <Tile key={w} className="bg-warning-tint">
                {w}
              </Tile>
            ))}
          </Tiles>
        </Part>
        {extendedNote && (
          <div className="flex items-start gap-3">
            <LevelChip level="R" />
            <p>
              Z{' '}
              <b lang="en" className="font-semibold">
                {extendedNote.word}
              </b>{' '}
              {extendedNote.pl} <Sentence text={extendedNote.en} /> <span className="text-ink-2">{extendedNote.translationPl}</span>
            </p>
          </div>
        )}
      </section>
      {exercise?.('use')}

      <section className="card grid gap-7 p-4 text-base leading-6 text-ink sm:p-6">
        <div className="grid gap-4">
          <CardTitle>{t('tense.form')}</CardTitle>
          <Forms tense={tense} />
        </div>
        <Part title={t('tense.shortAnswers')}>
          <Tiles>
            {tense.shortAnswers.map((a) => (
              <Tile key={a} className="bg-primary-tint">
                {a}
              </Tile>
            ))}
          </Tiles>
        </Part>
        <Part title={t('tense.contractions')}>
          <Tiles>
            {tense.contractions.map((c) => (
              <Tile key={c} className="bg-chip">
                {c}
              </Tile>
            ))}
          </Tiles>
        </Part>
        <Part title={tense.spelling.titlePl}>
          <Tiles>
            {tense.spelling.rows.map((r) => (
              <Tile key={r.from} className="bg-success-tint" note={r.notePl}>
                {r.from} → {r.to}
              </Tile>
            ))}
          </Tiles>
        </Part>
        <Mistake mistake={tense.mistake} />
      </section>
      {exercise?.('form')}

      {tense.exceptions && (
        <>
          <Exceptions data={tense.exceptions} />
          {exercise?.('exceptions')}
        </>
      )}
    </>
  );
};
