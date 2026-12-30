// The same rules as src/text.ts and src/writing.ts; the functions do not load the app's sources. src/exam/parity.test.ts keeps them equal.

/** Lower case, single spaces, hyphens as spaces, one kind of apostrophe. */
export const normalise = (s: string): string => s.toLowerCase().replace(/[-‐-―]/g, ' ').replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();

/** For środki językowe, where spelling counts: hyphens stay, so “was-built” is not “was built”. */
export const normaliseStrict = (s: string): string => s.toLowerCase().replace(/[‐-―]/g, '-').replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();

/** Words as the CKE counts them: a contraction or a hyphenated word is one, a dash between spaces is none. */
export const countWords = (s: string): number => s.split(/\s+/).filter((w) => w && !/^[-‐‑‒–—―]+$/.test(w)).length;
