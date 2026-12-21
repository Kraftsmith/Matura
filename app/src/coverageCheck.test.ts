import { describe, expect, it } from 'vitest';
import { allModules } from './data/modulesData';
import { coverageReport, formatShortfalls, missingInTopic } from './coverageCheck';

describe('course coverage (Spec - Egzamin i luki §17, criteria 1 and 2)', () => {
  it('only warns while no topic is marked finished', () => {
    const report = coverageReport([]);
    expect(report.errors).toEqual([]);
    expect(report.warnings.length).toBeGreaterThan(0);
  });

  it('stops the build for a finished topic below the minimum', () => {
    const report = coverageReport(['czlowiek']);
    expect(report.errors.some((e) => e.startsWith('czlowiek:'))).toBe(true);
    expect(report.warnings.some((w) => w.startsWith('czlowiek:'))).toBe(false);
  });

  it('turns format shortfalls into errors only when all 14 topics are finished', () => {
    const all = allModules.map((m) => m.id);
    expect(coverageReport(all).errors.some((e) => e.startsWith('formaty'))).toBe(formatShortfalls().length > 0);
    expect(coverageReport(all.slice(1)).errors.some((e) => e.startsWith('formaty'))).toBe(false);
  });

  it('rejects an unknown topic id in coverageComplete', () => {
    expect(coverageReport(['nie-ma']).errors).toContain('coverageComplete: unknown topic nie-ma');
  });

  it('counts what Człowiek already has', () => {
    const missing = missingInTopic(allModules.find((m) => m.id === 'czlowiek')!).join(', ');
    expect(missing).not.toMatch(/test P|czytanie P|pisanie P|pisanie R|słuchanie P/);
  });
});
