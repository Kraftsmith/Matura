/** The text cut at the places with a mistake, in the order they stand; a place that is not there is left out. */
export const markErrors = (text: string, places: readonly string[]): { text: string; wrong: boolean }[] => {
  const letter = /[\p{L}\d]/u;
  const spans: [number, number][] = [];
  let from = 0;
  for (const place of places) {
    const at = (start: number): number => {
      const i = place ? text.indexOf(place, start) : -1;
      // Not inside a longer word.
      return i >= 0 && ((letter.test(place[0]) && letter.test(text[i - 1] ?? '')) || (letter.test(place.at(-1) ?? '') && letter.test(text[i + place.length] ?? ''))) ? at(i + 1) : i;
    };
    const ahead = at(from);
    const i = ahead >= 0 ? ahead : at(0);
    if (i < 0 || spans.some(([a, b]) => i < b && i + place.length > a)) continue;
    spans.push([i, i + place.length]);
    from = i + place.length;
  }
  spans.sort((a, b) => a[0] - b[0]);
  const out: { text: string; wrong: boolean }[] = [];
  let end = 0;
  for (const [a, b] of spans) {
    if (a > end) out.push({ text: text.slice(end, a), wrong: false });
    out.push({ text: text.slice(a, b), wrong: true });
    end = b;
  }
  if (end < text.length) out.push({ text: text.slice(end), wrong: false });
  return out;
};
