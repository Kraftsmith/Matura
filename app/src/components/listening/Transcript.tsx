import React from 'react';
import type { Recording } from '../../types';
import { useSettings } from '../../useSettings';

/** Splits the text around the evidence phrases, so the answers can be marked. */
const marked = (text: string, phrases: string[]): React.ReactNode[] => {
  const hits = phrases
    .map((p) => ({ p, i: text.indexOf(p) }))
    .filter((h) => h.p && h.i >= 0)
    .sort((a, b) => a.i - b.i);
  const out: React.ReactNode[] = [];
  let at = 0;
  for (const { p, i } of hits) {
    if (i < at) continue;
    if (i > at) out.push(text.slice(at, i));
    out.push(
      <mark key={i} className="rounded bg-success-tint px-0.5 text-ink">
        {p}
      </mark>,
    );
    at = i + p.length;
  }
  if (at < text.length) out.push(text.slice(at));
  return out;
};

/**
 * The words of the recordings, speaker by speaker. After checking, the places of the answers are marked, so the
 * learner sees why the answer is what it is (§9.2). The line being played is underlined in practice mode.
 */
export const Transcript: React.FC<{ recordings: Recording[]; evidence: string[]; current?: { recordingId: string; line: number } }> = ({ recordings, evidence, current }) => {
  const { t } = useSettings();
  return (
    <section className="grid gap-4 rounded-lg border border-line-soft p-4" aria-label={t('listen.transcript')}>
      {recordings.map((r) => (
        <div key={r.id} className="grid gap-2">
          {r.label && <h4 className="text-sm leading-5 font-semibold text-ink-2">{r.label}</h4>}
          {r.lines.map((line, i) => {
            const playing = current?.recordingId === r.id && current.line === i;
            return (
              <p key={i} className={`text-base leading-6 text-ink ${playing ? 'underline decoration-primary decoration-2 underline-offset-4' : ''}`}>
                {line.speaker && <span className="mr-1.5 font-semibold">{line.speaker}:</span>}
                <span>{marked(line.text, evidence)}</span>
              </p>
            );
          })}
        </div>
      ))}
    </section>
  );
};
