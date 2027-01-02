import { describe, expect, it } from 'vitest';
import { appUrl, opensPanel, pageTargets, parseHash, sectionFromSiteSlug, siteSectionSlug, siteUrl, toHash } from './routing';
import { allModules } from './data/modulesData';
import { listeningSetsByModule } from './data/listening';
import { readingSetsByModule } from './data/reading';

const LESSON = '3f2504e0-4f89-11d3-9a0c-0305e82c3301';

describe('routes for the calendar and the lessons page', () => {
  it('parses the teacher\'s calendar addresses', () => {
    expect(parseHash('#kalendarz')).toMatchObject({ section: 'kalendarz' });
    expect(parseHash('#kalendarz').item).toBeUndefined();
    expect(parseHash('#kalendarz').lessonId).toBeUndefined();
    expect(parseHash('#kalendarz/2026-11-16')).toMatchObject({ section: 'kalendarz', item: '2026-11-16' });
    expect(parseHash('#kalendarz/not-a-date').item).toBeUndefined();
    expect(parseHash(`#kalendarz/z/${LESSON}`)).toMatchObject({ section: 'kalendarz', lessonId: LESSON });
    expect(parseHash('#kalendarz/z/not-an-id').lessonId).toBeUndefined();
  });

  it('parses the learner\'s lessons page', () => {
    expect(parseHash('#zajecia')).toMatchObject({ section: 'zajecia' });
    expect(parseHash('#maria/zajecia')).toMatchObject({ section: 'zajecia' });
  });

  it('parses the teacher\'s homework page and one learner\'s work', () => {
    expect(parseHash('#zadania')).toMatchObject({ section: 'zadania' });
    expect(parseHash('#zadania').item).toBeUndefined();
    expect(parseHash(`#zadania/${LESSON}/maria`)).toMatchObject({ section: 'zadania', item: LESSON, viewUserId: 'maria' });
    // The old address of one learner's homework, and half an address: the list.
    for (const hash of ['#zadania/maria', `#zadania/${LESSON}`, '#zadania/not an id']) expect(toHash(parseHash(hash))).toBe('zadania');
    expect(siteUrl(parseHash('#zadania'))).toBe('/app/#zadania');
    expect(pageTargets(parseHash('#zadania/maria'))).toEqual([]);
  });

  it('parses the tab of the panel and a learner\'s progress on one module', () => {
    expect(parseHash('#dashboard/moduly')).toMatchObject({ section: 'dashboard', item: 'moduly' });
    expect(parseHash('#dashboard/moduly').viewUserId).toBeUndefined();
    expect(parseHash('#dashboard/maria/czlowiek')).toMatchObject({ section: 'dashboard', viewUserId: 'maria', item: 'czlowiek' });
    expect(parseHash('#dashboard/maria/nope').item).toBeUndefined();
  });

  it('parses the settings page', () => {
    expect(parseHash('#ustawienia')).toMatchObject({ section: 'ustawienia' });
    expect(toHash(parseHash('#ustawienia'))).toBe('ustawienia');
    expect(siteUrl(parseHash('#ustawienia'))).toBe('/app/#ustawienia');
  });

  it('parses the grammar handbook, which is a page of no module', () => {
    expect(parseHash('#repetytorium')).toMatchObject({ section: 'repetytorium' });
    expect(toHash(parseHash('#repetytorium'))).toBe('repetytorium');
    expect(parseHash('#repetytorium/present-continuous')).toMatchObject({ section: 'repetytorium', item: 'present-continuous' });
    expect(toHash(parseHash('#repetytorium/present-continuous'))).toBe('repetytorium/present-continuous');
    for (const gone of ['#repetytorium/nie-ma', '#repetytorium/gram-1', '#repetytorium/']) expect(toHash(parseHash(gone))).toBe('repetytorium');
    expect(parseHash('#czlowiek/repetytorium').section).not.toBe('repetytorium');
  });

  it('writes the same addresses back', () => {
    for (const hash of ['kalendarz', 'kalendarz/2026-11-16', `kalendarz/z/${LESSON}`, 'zadania', `zadania/${LESSON}/maria`, 'dashboard/moduly', 'dashboard/maria/czlowiek', 'zajecia', 'czlowiek/slownictwo/czl-txt-1', 'fiszki/czlowiek']) {
      expect(toHash(parseHash(`#${hash}`))).toBe(hash);
    }
  });

  it('gives every task of the grammar test its own address', () => {
    const task = parseHash('#czlowiek/gramatyka/test/test-4');
    expect(task).toMatchObject({ moduleId: 'czlowiek', section: 'gramatyka', item: 'test', task: 'test-4' });
    expect(toHash(task)).toBe('czlowiek/gramatyka/test/test-4');
    // The public site has a page for the test, not for one task; homework for the task or for the whole test shows here.
    expect(siteUrl(task)).toBe('/tematy/czlowiek/gramatyka/test');
    expect(pageTargets(task)).toEqual(['czlowiek/gramatyka/test/test-4', 'czlowiek/gramatyka/test', 'czlowiek/gramatyka']);

    expect(parseHash('#czlowiek/gramatyka/test').task).toBeUndefined();
    expect(parseHash('#czlowiek/gramatyka/test/no-such-task').task).toBeUndefined();
    // A task of another topic, and a task id after something that is not the test.
    expect(parseHash('#czlowiek/gramatyka/test/edu-t1').task).toBeUndefined();
    expect(parseHash('#czlowiek/gramatyka/gram-2/test-4').task).toBeUndefined();
    expect(parseHash('#czlowiek/slownictwo/czl-txt-1/test-4').task).toBeUndefined();
  });

  it('gives every question of the examiner its own address', () => {
    const question = parseHash('#czlowiek/opis-foto/pytanie-2');
    expect(question).toMatchObject({ moduleId: 'czlowiek', section: 'opis-foto', item: 'pytanie-2' });
    expect(toHash(question)).toBe('czlowiek/opis-foto/pytanie-2');
    expect(siteUrl(question)).toBe('/tematy/czlowiek');
    expect(pageTargets(question)).toEqual(['czlowiek/opis-foto/pytanie-2', 'czlowiek/opis-foto']);
    expect(parseHash('#czlowiek/opis-foto/pytanie-9').item).toBeUndefined();
  });

  it('still parses the old addresses', () => {
    expect(parseHash('')).toMatchObject({ section: 'dashboard' });
    expect(parseHash('#czlowiek/slownictwo/czl-txt-2')).toMatchObject({ moduleId: 'czlowiek', section: 'slownictwo', item: 'czl-txt-2' });
    expect(parseHash('#test')).toMatchObject({ section: 'gramatyka' });
    expect(parseHash('#dashboard/maria/fiszki')).toMatchObject({ section: 'dashboard', viewUserId: 'maria', item: 'fiszki' });
  });

  it('builds the public address of a page and the app address of the same page', () => {
    expect(siteUrl(parseHash('#czlowiek'))).toBe('/tematy/czlowiek');
    expect(siteUrl(parseHash('#czlowiek/opis-foto'))).toBe('/tematy/czlowiek');
    expect(siteUrl(parseHash('#czlowiek/slownictwo'))).toBe('/tematy/czlowiek/slownictwo');
    expect(siteUrl(parseHash('#czlowiek/slownictwo/czl-txt-2'))).toBe('/tematy/czlowiek/slownictwo/czl-txt-2');
    expect(siteUrl(parseHash('#czlowiek/srodki/czl-sj-2'))).toBe('/tematy/czlowiek/srodki/czl-sj-2');
    expect(siteUrl(parseHash('#czlowiek/gramatyka/test'))).toBe('/tematy/czlowiek/gramatyka/test');
    expect(siteUrl(parseHash('#czlowiek/fiszki'))).toBe('/tematy/czlowiek/fiszki');
    expect(siteUrl(parseHash('#czlowiek/fiszki/od-nauczyciela'))).toBe('/tematy/czlowiek/fiszki');
    expect(siteUrl(parseHash('#fiszki/czlowiek'))).toBe('/tematy/czlowiek/fiszki');
    expect(siteUrl(parseHash('#dashboard'))).toBe('/app/#dashboard');
    expect(siteUrl(parseHash('#kalendarz'))).toBe('/app/#kalendarz');
    expect(appUrl(parseHash('#czlowiek/srodki/czl-sj-2'))).toBe('/app/#czlowiek/srodki/czl-sj-2');
  });

  it('gives only public addresses the site builds', () => {
    expect(siteUrl(parseHash('#czlowiek/gramatyka/gram-2'))).toBe('/tematy/czlowiek/gramatyka/gram-2');
    // Writing tasks, sets and single cards have no page of their own on the site: their section stands for them.
    expect(siteUrl(parseHash('#czlowiek/pisanie/czlowiek-p'))).toBe('/tematy/czlowiek/pisanie');
    expect(siteUrl(parseHash('#czlowiek/czytanie/czl-czyt-1'))).toBe('/tematy/czlowiek/czytanie/czl-czyt-1');
    expect(siteUrl(parseHash('#czlowiek/sluchanie/czl-sl-1'))).toBe('/tematy/czlowiek/sluchanie/czl-sl-1');
    expect(siteUrl({ moduleId: 'czlowiek', section: 'fiszki', item: 'czl-1' })).toBe('/tematy/czlowiek/fiszki');
    expect(siteUrl({ moduleId: 'czlowiek', section: 'fiszki', item: 'czl-1', fromHub: true })).toBe('/tematy/czlowiek/fiszki');
    // A topic without sets has no Czytanie or Słuchanie page on the site: the topic overview instead.
    const noListening = allModules.find((m) => !listeningSetsByModule[m.id]?.length);
    if (noListening) expect(siteUrl(parseHash(`#${noListening.id}/sluchanie`))).toBe(`/tematy/${noListening.id}`);
    const noReading = allModules.find((m) => !readingSetsByModule[m.id]?.length);
    if (noReading) expect(siteUrl(parseHash(`#${noReading.id}/czytanie`))).toBe(`/tematy/${noReading.id}`);
  });

  it('spells the picture section the way people search for it', () => {
    expect(siteSectionSlug('opis-foto')).toBe('opis-ilustracji');
    expect(siteSectionSlug('srodki')).toBe('srodki');
    expect(sectionFromSiteSlug('opis-ilustracji')).toBe('opis-foto');
    expect(sectionFromSiteSlug('gramatyka')).toBe('gramatyka');
    expect(sectionFromSiteSlug('opis-foto')).toBeUndefined();
    expect(sectionFromSiteSlug('dashboard')).toBeUndefined();
  });

  it('names the homework targets a page can satisfy, most specific first', () => {
    expect(pageTargets(parseHash('#czlowiek/slownictwo/czl-txt-2'))).toEqual(['czlowiek/slownictwo/czl-txt-2', 'czlowiek/slownictwo']);
    expect(pageTargets(parseHash('#czlowiek/pisanie'))).toEqual(['czlowiek/pisanie']);
    expect(pageTargets(parseHash('#fiszki/czlowiek'))).toEqual(['fiszki/czlowiek']);
    expect(pageTargets(parseHash('#czlowiek/fiszki'))).toEqual(['fiszki/czlowiek', 'czlowiek/fiszki']);
    expect(pageTargets(parseHash('#czlowiek/fiszki/od-nauczyciela'))).toEqual(['fiszki/czlowiek', 'czlowiek/fiszki']);
    expect(pageTargets(parseHash('#dashboard'))).toEqual([]);
    expect(pageTargets(parseHash('#kalendarz'))).toEqual([]);
  });
});

describe('the admin panel', () => {
  it('opens for the administrator only', () => {
    expect(opensPanel('admin', { admin: true })).toBe(true);
    expect(opensPanel('admin', {})).toBe(false);
    expect(opensPanel('dashboard', { admin: true })).toBe(false);
  });
  it('has an address of its own and is no page of a module or of the site', () => {
    expect(toHash(parseHash('#admin'))).toBe('admin');
    expect(toHash(parseHash('#admin/anything'))).toBe('admin');
    expect(toHash(parseHash('#admin/payments'))).toBe('admin/payments');
    expect(toHash(parseHash('#admin/emails'))).toBe('admin/emails');
    expect(pageTargets(parseHash('#admin'))).toEqual([]);
    expect(siteUrl(parseHash('#admin'))).toBe('/app/#admin');
  });
});

describe('addresses of the exam', () => {
  const id = '3f2b8c1e-5a4d-4c3b-9e2f-1a2b3c4d5e6f';
  it('open the section, a paper, an attempt, its result and the oral exam', () => {
    for (const address of ['egzamin', 'egzamin/p1', 'egzamin/r2', 'egzamin/ustny', `egzamin/proba/${id}`, `egzamin/wynik/${id}`]) expect(toHash(parseHash(`#${address}`))).toBe(address);
    expect(parseHash(`#egzamin/wynik/${id}`)).toMatchObject({ examPage: 'wynik', item: id });
  });
  it('fall back to the section when the rest is not an address', () => {
    for (const address of ['egzamin/x9', 'egzamin/proba', 'egzamin/proba/nonsense']) expect(toHash(parseHash(`#${address}`))).toBe('egzamin');
  });
});
