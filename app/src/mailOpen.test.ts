import { expect, it } from 'vitest';
import { takeMailMark } from './mailOpen';

it('takes the id of the mail out of the address and leaves the rest', () => {
  expect(takeMailMark('https://matura.test/app?m=abc#verify/t-_1')).toEqual({ id: 'abc', rest: '/app#verify/t-_1' });
  expect(takeMailMark('https://matura.test/app/?utm_source=x&m=abc#zajecia')).toEqual({ id: 'abc', rest: '/app/?utm_source=x#zajecia' });
  expect(takeMailMark('https://matura.test/app/?utm_source=x#zajecia')).toBeUndefined();
});
