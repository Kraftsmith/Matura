/** Polish typography: a one-letter word stays on the line of the word after it ("w serwisie", "i pisanie"). */
export const nb = (text: string): string => text.replace(/(^|[\s(„])([aiouwz]) /gi, '$1$2\u00a0');
