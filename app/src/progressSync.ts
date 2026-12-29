import { isProgressState } from './progressOps';
import type { ProgressState } from './progress-context';

/**
 * How one learner's work stays the same in several tabs and on the server. Pure functions; the provider keeps the refs.
 * Every module carries the time it was last changed, and an older version never replaces a newer one.
 */

/** Key of the last module / last deck pointers and the mock exams among the per-module fingerprints. */
export const META = '';
export const EMPTY = '{}';

/** When each module (and META) was last changed, by the learner or by newer work from the server. */
export type Stamps = Record<string, number>;
export type Prints = Record<string, string>;

/** The copy in localStorage, shared by the tabs of one browser. */
export interface Cache {
  state: ProgressState;
  /** Modules changed here and not yet accepted by the server. */
  dirty: string[];
  stamps: Stamps;
  /** The last transfer of a guest's work that is in `state` (guest/transfer.ts). */
  moved?: string;
}

export const parseCache = (raw: string | null): Cache | undefined => {
  try {
    const parsed = JSON.parse(raw ?? 'null') as Partial<Cache> | null;
    return parsed && isProgressState(parsed.state) ? { state: parsed.state, dirty: parsed.dirty ?? [], stamps: parsed.stamps ?? {}, ...(parsed.moved ? { moved: parsed.moved } : {}) } : undefined;
  } catch {
    return undefined;
  }
};

export const moduleData = (s: ProgressState, id: string) => ({ module: s.modules[id], cards: s.cards?.[id] });
export const metaOf = (s: ProgressState) => ({ lastModuleId: s.lastModuleId, lastDeckId: s.lastDeckId, updatedAt: s.updatedAt, oralMocks: s.oralMocks });

/** One string per module, to see what changed without tracking every write. */
export const fingerprint = (s: ProgressState): Prints => {
  const prints: Prints = { [META]: JSON.stringify(metaOf(s)) };
  for (const id of new Set([...Object.keys(s.modules), ...Object.keys(s.cards ?? {})])) prints[id] = JSON.stringify(moduleData(s, id));
  return prints;
};

export const changedIds = (current: Prints, other: Prints): string[] =>
  [...new Set([...Object.keys(current), ...Object.keys(other)])].filter((id) => (current[id] ?? EMPTY) !== (other[id] ?? EMPTY));

/** `base` with these modules taken from `over`; a module `over` does not have goes. */
export const withModules = (base: ProgressState, over: ProgressState, ids: string[]): ProgressState => {
  const merged: ProgressState = { ...base, modules: { ...base.modules }, cards: { ...base.cards } };
  for (const id of ids) {
    if (id === META) {
      Object.assign(merged, metaOf(over));
      continue;
    }
    const data = moduleData(over, id);
    if (data.module) merged.modules[id] = data.module;
    else delete merged.modules[id];
    if (data.cards) merged.cards![id] = data.cards;
    else delete merged.cards![id];
  }
  return merged;
};

/** New stamps for these modules, later than the ones they had even if the clock stands still or goes back. */
export const stamped = (stamps: Stamps, ids: string[], now = Date.now()): Stamps => ({
  ...stamps,
  ...Object.fromEntries(ids.map((id) => [id, Math.max(now, (stamps[id] ?? 0) + 1)])),
});

export const newerIds = (theirs: Stamps, mine: Stamps): string[] => Object.keys(theirs).filter((id) => theirs[id] > (mine[id] ?? 0));

/** What to write to the shared copy: this tab's work, except the modules another tab changed later. */
export const cacheToWrite = (mine: Cache, shared: Cache | undefined): Cache => {
  const newer = shared ? newerIds(shared.stamps, mine.stamps) : [];
  const moved = mine.moved ?? shared?.moved;
  if (!shared || newer.length === 0) return { ...mine, ...(moved ? { moved } : {}) };
  return {
    ...(moved ? { moved } : {}),
    state: withModules(mine.state, shared.state, newer),
    dirty: [...mine.dirty.filter((id) => !newer.includes(id)), ...shared.dirty.filter((id) => newer.includes(id))],
    stamps: { ...mine.stamps, ...Object.fromEntries(newer.map((id) => [id, shared.stamps[id]])) },
  };
};

/** Modules this tab shows in the same version as the shared copy, which another tab has already sent. */
export const sentElsewhere = (shared: Cache, mine: Stamps): string[] => Object.keys(shared.stamps).filter((id) => shared.stamps[id] === mine[id] && !shared.dirty.includes(id));

/** What was true when a GET started: its answer may be older than anything saved since. */
export interface PullStart {
  unsent: string[];
  stamps: Stamps;
}

/**
 * The server's answer under this browser's work. A module stays as it is here when it was unsent as the GET started, is
 * unsent now or was changed in between: the answer may have been read before that work was saved.
 */
export const mergeServer = (server: ProgressState, local: ProgressState, synced: Prints, stamps: Stamps, start: PullStart): { state: ProgressState; synced: Prints } => {
  const kept = [...new Set([...start.unsent, ...changedIds(fingerprint(local), synced), ...newerIds(stamps, start.stamps)])];
  const nextSynced = fingerprint(server);
  for (const id of kept) {
    if (synced[id] === undefined) delete nextSynced[id];
    else nextSynced[id] = synced[id];
  }
  return { state: withModules(server, local, kept), synced: nextSynced };
};
