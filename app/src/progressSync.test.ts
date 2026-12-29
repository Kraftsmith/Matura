import { describe, expect, it } from 'vitest';
import { emptyModuleProgress, emptyProgressState, type ProgressState } from './progress-context';
import { opUpdateModule } from './progressOps';
import { META, cacheToWrite, changedIds, fingerprint, mergeServer, newerIds, parseCache, sentElsewhere, stamped, withModules, type Cache } from './progressSync';

const write = (s: ProgressState, moduleId: string, text: string) =>
  opUpdateModule(s, moduleId, (m) => ({ ...m, essays: { [`${moduleId}-p`]: { text, at: '2026-12-27T09:00:00.000Z' } } }));
const textOf = (s: ProgressState, moduleId: string) => s.modules[moduleId]?.essays?.[`${moduleId}-p`]?.text;
const withText = (moduleId: string, text: string) => write(emptyProgressState(), moduleId, text);

describe('stamps', () => {
  it('always grow, even when the clock goes back', () => {
    expect(stamped({ a: 100 }, ['a', 'b'], 50)).toEqual({ a: 101, b: 50 });
  });

  it('a version is newer only with a later time', () => {
    expect(newerIds({ a: 2, b: 1, c: 1 }, { a: 1, b: 1 })).toEqual(['a', 'c']);
  });
});

describe('two tabs', () => {
  it('a slow tab does not put its older text back into the shared copy', () => {
    const slow: Cache = { state: withText('edukacja', 'T'), dirty: ['edukacja'], stamps: { edukacja: 1 } };
    const shared: Cache = { state: withText('edukacja', 'The quick brown fox'), dirty: [], stamps: { edukacja: 9 } };
    const written = cacheToWrite(slow, shared);
    expect(textOf(written.state, 'edukacja')).toBe('The quick brown fox');
    expect(written.dirty).toEqual([]);
    expect(written.stamps).toEqual({ edukacja: 9 });
  });

  it('work in different topics from both tabs is kept', () => {
    const mine: Cache = { state: withText('edukacja', 'mine'), dirty: ['edukacja'], stamps: { edukacja: 5 } };
    const shared: Cache = { state: withText('praca', 'theirs'), dirty: ['praca'], stamps: { praca: 3 } };
    const written = cacheToWrite(mine, shared);
    expect(textOf(written.state, 'edukacja')).toBe('mine');
    expect(textOf(written.state, 'praca')).toBe('theirs');
    expect(written.dirty.sort()).toEqual(['edukacja', 'praca']);
  });

  it('the last transfer of a guest is remembered through reloads and other tabs: merged twice, it would double the attempts', () => {
    const mine: Cache = { state: withText('edukacja', 'mine'), dirty: [], stamps: { edukacja: 1 } };
    expect(parseCache(JSON.stringify({ ...mine, moved: 't1' }))?.moved).toBe('t1');
    expect(cacheToWrite({ ...mine, moved: 't1' }, undefined).moved).toBe('t1');
    expect(cacheToWrite(mine, { ...mine, moved: 't1' }).moved).toBe('t1');
    const newer: Cache = { state: withText('edukacja', 'later'), dirty: [], stamps: { edukacja: 9 } };
    expect(cacheToWrite({ ...mine, moved: 't1' }, newer).moved).toBe('t1');
    expect(cacheToWrite(mine, { ...newer, moved: 't1' }).moved).toBe('t1');
  });

  it('only the same version, already sent, counts as sent by the other tab', () => {
    const shared: Cache = { state: emptyProgressState(), dirty: ['b'], stamps: { a: 1, b: 1, c: 2 } };
    expect(sentElsewhere(shared, { a: 1, b: 1, c: 1 })).toEqual(['a']);
  });

  it('a topic cleared in the newer copy goes', () => {
    expect(withModules(withText('edukacja', 'x'), emptyProgressState(), ['edukacja']).modules.edukacja).toBeUndefined();
  });
});

describe('the server answer', () => {
  const old = withText('edukacja', 'Old text.');
  const fresh = write(old, 'edukacja', 'Old text. New sentence.');

  it('read before a save that finished meanwhile does not bring the old text back', () => {
    // Unsent as the GET started, accepted by the server while it ran.
    const merged = mergeServer(old, fresh, fingerprint(fresh), { edukacja: 2 }, { unsent: ['edukacja', META], stamps: { edukacja: 2 } });
    expect(textOf(merged.state, 'edukacja')).toBe('Old text. New sentence.');
    expect(changedIds(fingerprint(merged.state), merged.synced)).toEqual([]);
  });

  it('does not bring the old text back when it was both typed and saved during the GET', () => {
    const merged = mergeServer(old, fresh, fingerprint(fresh), { edukacja: 2, [META]: 2 }, { unsent: [], stamps: { edukacja: 1, [META]: 1 } });
    expect(textOf(merged.state, 'edukacja')).toBe('Old text. New sentence.');
  });

  it('keeps unsent work, and it is still to be sent', () => {
    const merged = mergeServer(old, fresh, fingerprint(old), { edukacja: 2 }, { unsent: ['edukacja'], stamps: { edukacja: 2 } });
    expect(textOf(merged.state, 'edukacja')).toBe('Old text. New sentence.');
    expect(changedIds(fingerprint(merged.state), merged.synced)).toContain('edukacja');
  });

  it('brings work saved on another device', () => {
    const merged = mergeServer(fresh, old, fingerprint(old), {}, { unsent: [], stamps: {} });
    expect(textOf(merged.state, 'edukacja')).toBe('Old text. New sentence.');
    expect(changedIds(fingerprint(merged.state), merged.synced)).toEqual([]);
  });

  it('fills an empty browser', () => {
    const empty = emptyProgressState();
    const merged = mergeServer(fresh, empty, {}, {}, { unsent: changedIds(fingerprint(empty), {}), stamps: {} });
    expect(textOf(merged.state, 'edukacja')).toBe('Old text. New sentence.');
  });
});

describe('the shared copy', () => {
  it('from before the stamps still opens', () => {
    const state = { ...emptyProgressState(), modules: { edukacja: emptyModuleProgress() } };
    expect(parseCache(JSON.stringify({ state, dirty: ['edukacja'] }))).toEqual({ state, dirty: ['edukacja'], stamps: {} });
    expect(parseCache('{broken')).toBeUndefined();
    expect(parseCache(null)).toBeUndefined();
  });
});
