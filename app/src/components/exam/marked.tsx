import React from 'react';

/** Splits the text around the evidence phrases, so the places of the answers can be marked (§8.2, §9.2). */
export const marked = (text: string, phrases: string[]): React.ReactNode[] => {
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
