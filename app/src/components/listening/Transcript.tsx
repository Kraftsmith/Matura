import React from 'react';
import type { Recording } from '../../types';
import { useSettings } from '../../useSettings';
import { marked } from '../exam/marked';

/**
 * The words of the recordings, speaker by speaker. After checking, the places of the answers are marked, so the
 * learner sees why the answer is what it is (§9.2). The line being played is underlined in practice mode.
 */
export const Transcript: React.FC<{ recordings: Recording[]; evidence: string[]; current?: { recordingId: string; line: number }; plain?: boolean }> = ({ recordings, evidence, current, plain }) => {
  const { t } = useSettings();
  return (
    <section className={plain ? 'grid gap-4' : 'grid gap-4 rounded-lg border border-line-soft p-4'} aria-label={t('listen.transcript')}>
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
