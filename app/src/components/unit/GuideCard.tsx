import React from 'react';
import { Check, X } from 'lucide-react';
import type { GuideTone, PlaceKind, RuleGuide } from '../../types';
import { useSettings } from '../../useSettings';
import { CardTitle, Part, Sentence, Tile, Tiles } from './parts';

/** The colours of the blocks; every scheme also names them. */
const tone: Record<GuideTone, string> = { noun: 'bg-warning-tint', link: 'bg-primary-tint', clause: 'bg-success-tint', place: 'bg-band', rest: 'bg-chip' };

const Blocks: React.FC<{ blocks: [GuideTone, string][] }> = ({ blocks }) => (
  <Tiles>
    {blocks.map(([t, text], i) => (
      <Tile key={i} className={tone[t]}>
        {text}
      </Tile>
    ))}
  </Tiles>
);

const BOX = 'fill-chip stroke-ink-2';
const BALL = 'fill-primary';
const Box: React.FC<{ x: number; y: number; w?: number; h?: number }> = ({ x, y, w = 40, h = 32 }) => <rect x={x} y={y} width={w} height={h} rx="3" className={BOX} strokeWidth="2" />;
const Ball: React.FC<{ x: number; y: number }> = ({ x, y }) => <circle cx={x} cy={y} r="8" className={BALL} />;

/** Where the ball is against the box. The caption under the drawing says the same in words. */
const PLACES: Record<PlaceKind, React.ReactNode> = {
  in: (
    <>
      <path d="M40 28v36h40V28" className={BOX} strokeWidth="2" strokeLinejoin="round" />
      <Ball x={60} y={54} />
    </>
  ),
  on: (
    <>
      <Box x={40} y={36} />
      <Ball x={60} y={27} />
    </>
  ),
  under: (
    <>
      <path d="M34 28h52M40 28v40M80 28v40" fill="none" className="stroke-ink-2" strokeWidth="3" strokeLinecap="round" />
      <Ball x={60} y={60} />
    </>
  ),
  above: (
    <>
      <Box x={40} y={42} h={26} />
      <Ball x={60} y={14} />
    </>
  ),
  'next-to': (
    <>
      <Box x={32} y={36} />
      <Ball x={83} y={60} />
    </>
  ),
  between: (
    <>
      <Box x={14} y={36} w={32} />
      <Box x={74} y={36} w={32} />
      <Ball x={60} y={60} />
    </>
  ),
  behind: (
    <>
      <Ball x={78} y={33} />
      <Box x={40} y={36} />
    </>
  ),
  'in-front-of': (
    <>
      <Box x={40} y={26} />
      <Ball x={60} y={58} />
    </>
  ),
  opposite: (
    <>
      <path d="M52 16v52M68 16v52" className="stroke-ink-3" strokeWidth="2" strokeDasharray="5 4" />
      <Box x={8} y={28} w={32} />
      <Ball x={94} y={44} />
    </>
  ),
  corner: (
    <>
      <path d="M36 12v56h52" fill="none" className="stroke-ink-2" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <Ball x={47} y={57} />
    </>
  ),
};

/** A rule worked out on the page of the lesson: what it is for, its scheme, the words to choose from, the usual mistakes. */
export const GuideCard: React.FC<{ guide: RuleGuide }> = ({ guide }) => {
  const { t } = useSettings();
  return (
    <section className="card grid gap-8 p-4 text-base leading-6 text-ink sm:p-6">
      <p className="max-w-[80ch]">{guide.introPl}</p>
      {guide.sections.map((s) => (
        <div key={s.titlePl} className="grid gap-4">
          <div className="grid gap-1">
            <CardTitle>{s.titlePl}</CardTitle>
            {s.notePl && <p className="max-w-[80ch]">{s.notePl}</p>}
          </div>
          {s.scheme && (
            <>
              <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm leading-5 text-ink-2">
                {s.scheme.legend.map(([g, label]) => (
                  <li key={g} className="flex items-center gap-2">
                    <span aria-hidden className={`h-4 w-4 rounded ${tone[g]}`} />
                    {label}
                  </li>
                ))}
              </ul>
              <ul className="grid gap-x-10 gap-y-4 lg:grid-cols-2">
                {s.scheme.rows.map((r) => (
                  <li key={r.pl} className="grid content-start gap-1">
                    <Blocks blocks={r.blocks} />
                    <span className="text-sm leading-5 text-ink-2">{r.pl}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
          {s.cards && (
            <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {s.cards.map((c) => (
                <li key={c.word} className="grid content-start gap-2 rounded-lg bg-hero p-4">
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <Tile className={tone.link}>{c.word}</Tile>
                    <span>{c.notePl}</span>
                  </span>
                  <span>
                    <Sentence text={c.en} />
                    <span className="block text-sm leading-5 text-ink-2">{c.pl}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
          {s.places && (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {s.places.map((p) => (
                <li key={p.kind} className="grid content-start justify-items-center gap-1 rounded-lg bg-hero px-2 py-3 text-center">
                  <svg aria-hidden viewBox="0 0 120 76" className="h-auto w-full max-w-30">
                    {PLACES[p.kind]}
                  </svg>
                  <span lang="en" className="font-semibold">
                    {p.word}
                  </span>
                  <span className="text-sm leading-5 text-ink-2">{p.pl}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
      <Part title={t('unit.mistakes')}>
        <ul className="grid gap-6">
          {guide.mistakes.map((m) => (
            <li key={m.notePl} className="grid gap-2.5">
              <p>{m.notePl}</p>
              {(['good', 'bad'] as const).map((side) => (
                <div key={side} className="grid grid-cols-[84px_1fr] items-center gap-2.5">
                  <span className={`flex items-center gap-1.5 font-semibold ${side === 'good' ? 'text-success' : 'text-error'}`}>
                    {side === 'good' ? <Check className="h-5 w-5" aria-hidden /> : <X className="h-5 w-5" aria-hidden />}
                    {t(side === 'good' ? 'unit.rightForm' : 'unit.wrongForm')}
                  </span>
                  <Blocks blocks={m[side]} />
                </div>
              ))}
            </li>
          ))}
        </ul>
      </Part>
    </section>
  );
};
