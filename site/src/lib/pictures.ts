import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

/** Whether a picture of the course is already drawn: a text may be published before its picture. Only at build time. */
export const hasPicture = (src: string): boolean => existsSync(resolve(process.cwd(), '../app/public', `.${src}`));
