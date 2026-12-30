import { describe, expect, it } from 'vitest';
import { markErrors } from './errorMarks';

const wrong = (text: string, places: string[]) => markErrors(text, places).filter((x) => x.wrong).map((x) => x.text);

describe('mistakes in the text', () => {
  const text = 'He go with it. She go too, and it rain.';
  it('are cut out in their order, the text itself unchanged', () => {
    const parts = markErrors(text, ['He go', 'it rain']);
    expect(parts.map((p) => p.text).join('')).toBe(text);
    expect(parts.filter((p) => p.wrong).map((p) => p.text)).toEqual(['He go', 'it rain']);
  });
  it('are whole words: "it" is not the end of "with"… and a second one is the next one', () => {
    expect(markErrors(text, ['it', 'it'])).toEqual([
      { text: 'He go with ', wrong: false },
      { text: 'it', wrong: true },
      { text: '. She go too, and ', wrong: false },
      { text: 'it', wrong: true },
      { text: ' rain.', wrong: false },
    ]);
  });
  it('are found out of order, never twice in one place, and an unknown one is left out', () => {
    expect(wrong(text, ['it rain', 'He go', 'go with', 'nowhere', ''])).toEqual(['He go', 'it rain']);
    expect(markErrors('', ['x'])).toEqual([]);
  });
});
