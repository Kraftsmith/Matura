import { describe, expect, it } from 'vitest';
import { autoCounted, parseTarget } from '../api/_lib/targets';
import { autoCounted as clientCounted, moduleTargets, parseTarget as clientParse, targetString } from './courseTargets';
import { unitsByModule } from './data/courseUnits';
import { allModules } from './data/modulesData';

/** The server knows only the shape of a target: what the client offers must pass it, and count by itself in the same cases. */
describe('homework targets on the server', () => {
  const offered = [
    'egzamin/p1',
    'egzamin/r2',
    'egzamin/ustny',
    ...allModules.flatMap((m) => moduleTargets(m.id).map(targetString)),
    ...Object.entries(unitsByModule).flatMap(([id, units]) => units.flatMap((u, i) => [...Object.values(u.sections).flat(), `${id}/fiszki/lekcja-${i + 1}`])),
  ];

  it('accepts every page the client offers and every task of the lessons', () => {
    expect(offered.filter((t) => !clientParse(t) || !parseTarget(t))).toEqual([]);
  });

  it('agrees with the client on what counts by itself', () => {
    expect(offered.filter((t) => autoCounted(parseTarget(t)!) !== clientCounted(clientParse(t)!))).toEqual([]);
  });
});
