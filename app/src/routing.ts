import type { SectionType } from './types';
import { allModules } from './data/modulesData';
import { entryBySlug } from './grammarHandbook';
import { vocabularyTextsByModule } from './data/vocabularyTexts';
import { languageUseExercisesByModule } from './data/languageUseExercises';
import { listeningSetsByModule } from './data/listening';
import { writingPromptsByModule } from './data/writingPrompts';
import { readingSetsByModule } from './data/reading';
import { rolePlayByModule, stimulusByModule } from './data/speaking';
import { learnersHaveUnits, unitsByModule, type UnitSection } from './data/courseUnits';
import { isPictureItem } from './pictureAnchors';
import { exerciseTarget, questionsAt, testExercises } from './testOrder';
import { routeOf } from './userRoute';

/**
 * URL scheme: #<moduleId>/<section>[/<item>], e.g. #praca/opis-foto,
 * #czlowiek/slownictwo/czl-txt-2 (one text), #czlowiek/srodki/czl-sj-2 (one exercise), #czlowiek/gramatyka/test,
 * #czlowiek/gramatyka/gram-2 (one rule), #czlowiek/gramatyka/test/cw-gram-2-p (one exercise of the test), .../test-4 (one question),
 * #czlowiek/opis-foto/pytanie-2 (one question of the examiner), #czlowiek/sluchanie/czl-sl-1 (one listening set),
 * #czlowiek/czytanie/czl-czyt-1 (one reading set), #czlowiek/pisanie/czlowiek-p (one writing task),
 * #czlowiek/rola (oral task 1), #czlowiek/material (oral task 3),
 * #czlowiek/lekcja (the module's lessons), #czlowiek/lekcja/czl-l1[/gramatyka] (a lesson, one section of it),
 * #czlowiek/fiszki/lekcja-1 (the words of one lesson).
 * Also accepted: #<section> (default module), #<moduleId> (first tab), #design-system, #profile, #ustawienia (languages),
 * #dashboard/moduly (the teacher's panel, tab "Moduły"),
 * #dashboard/<studentId> (teacher looking at one learner, /fiszki opens their cards, /zadania their homework, /<moduleId> their progress on that module),
 * #powiadomienia (the notifications), #matura (dates, passing, the exam map, rules), #egzamin (the mock exams), #egzamin/p1 (before a paper starts),
 * #egzamin/proba/<attempt> (the exam itself), #egzamin/wynik/<attempt> (its result), #egzamin/odpowiedzi/p1 (a paper with its answers, for the teacher), #egzamin/ustny (the mock oral exam),
 * #fiszki (all decks), #fiszki/powtorka (review of all decks), #fiszki/<moduleId>[/<cardId>] (one deck),
 * #kalendarz[/<date>] (the teacher's week), #kalendarz/z/<lessonId> (one lesson), #zajecia (a learner's lessons and homework),
 * #repetytorium (the grammar handbook), #repetytorium/present-continuous (one rule of it),
 * #zadania (the homework of the class), #zadania/<homeworkId>/<studentId> (one learner's work on it).
 * An empty hash opens the dashboard.
 */

export const moduleSections: SectionType[] = ['opis-foto', 'rola', 'material', 'gramatyka', 'slownictwo', 'srodki', 'czytanie', 'sluchanie', 'pisanie', 'fiszki'];
/** Section shown when a module is opened without an explicit section (the first tab). */
export const DEFAULT_SECTION: SectionType = moduleSections[0];
export const standaloneSections: SectionType[] = ['dashboard', 'fiszki-hub', 'design-system', 'profile', 'ustawienia', 'kalendarz', 'zadania', 'zajecia', 'powiadomienia', 'matura', 'egzamin', 'repetytorium', 'admin'];
/** 'lekcja' is a page of a module but not a task of the course: it has no homework address and no page on the site. */
const validSections: SectionType[] = [...moduleSections, 'lekcja', ...standaloneSections];
export const DEFAULT_MODULE = allModules[0].id;

/** Old links: the test used to be its own tab, now it lives at the bottom of the grammar section. */
const legacySections: Record<string, SectionType> = { test: 'gramatyka' };

/** Second segment of #fiszki: the review across all decks. No module has this id. */
export const REVIEW_ITEM = 'powtorka';
/** Item of a deck address: the deck opened on the cards from the teacher. */
export const TEACHER_FILTER_ITEM = 'od-nauczyciela';
/** Item of a deck address: the words of one lesson, `lekcja-1`. */
export const UNIT_DECK_PREFIX = 'lekcja-';
/** Last segment of a lesson's address: the tab of the lesson. */
export const UNIT_SECTION_SLUGS: Record<UnitSection, string> = {
  speaking: 'mowienie',
  grammar: 'gramatyka',
  vocabulary: 'slownictwo',
  'use-of-english': 'srodki',
  reading: 'czytanie',
  listening: 'sluchanie',
  writing: 'pisanie',
};
const unitSectionOf = (slug: string | undefined) => (Object.keys(UNIT_SECTION_SLUGS) as UnitSection[]).find((s) => UNIT_SECTION_SLUGS[s] === slug);

/** The first tab of a module: its lessons where it has them and they are shown, else the first of the old tabs. */
export const defaultSectionOf = (moduleId: string, unitsOn = learnersHaveUnits(moduleId)): SectionType => (unitsOn && unitsByModule[moduleId] ? 'lekcja' : DEFAULT_SECTION);

/** The old tab with the tasks of a lesson's section, for a learner who does not see the lessons yet. */
const OLD_SECTION: Record<UnitSection, SectionType> = {
  speaking: 'opis-foto',
  grammar: 'gramatyka',
  vocabulary: 'fiszki',
  'use-of-english': 'srodki',
  reading: 'slownictwo',
  listening: 'sluchanie',
  writing: 'pisanie',
};
/** Second segment of #egzamin: the mock oral exam. It used to be #matura/proba-ustna; the old address still opens. */
export const ORAL_MOCK_ITEM = 'ustny';
const OLD_ORAL_MOCK = 'proba-ustna';
/** Second segment of #egzamin before an attempt's id: the exam itself, and its result. */
const ATTEMPT_PAGES = ['proba', 'wynik'] as const;
/** 'odpowiedzi', before the paper's id: the paper with its answers, for the teacher. */
export type ExamPage = (typeof ATTEMPT_PAGES)[number] | 'odpowiedzi';
const PAPER_ID = /^[pr][1-9]$/;
export const isExamItem = (item: string): boolean => item === ORAL_MOCK_ITEM || PAPER_ID.test(item);
/** The three sections of the Mówienie tab, in the order of the exam. */
export const SPEAKING_SECTIONS: SectionType[] = ['rola', 'opis-foto', 'material'];
export const isSpeakingSection = (s: SectionType) => SPEAKING_SECTIONS.includes(s);
/** Second segment of #dashboard: the teacher's panel open on "Moduły". No learner has this id. */
export const PANEL_MODULES_ITEM = 'moduly';
/** Second segment of #kalendarz before a lesson id. */
const LESSON_SEGMENT = 'z';

const DATE = /^\d{4}-\d{2}-\d{2}$/;
/** A learner's id in an address: a uuid, or a short word for the accounts made by hand. */
const USER_ID = /^[\w-]{1,64}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export interface Route {
  moduleId: string;
  section: SectionType;
  /** Dashboard and homework: a learner's id when the teacher opens that learner's page or their work. */
  viewUserId?: string;
  /** One item inside the section: a vocabulary text id, a grammar rule id, "test", an exercise id, a flashcard id, a question of the examiner, a calendar date, a rule of the handbook, or the homework a learner's work belongs to. */
  item?: string;
  /** The deck was opened inside the Fiszki module, not from its topic. */
  fromHub?: boolean;
  /** Calendar only: the lesson open in the side panel. */
  lessonId?: string;
  /** Grammar only, with the item "test": the id of the exercise or the one question of the test the address points at. */
  task?: string;
  /** Exam only: what the item is the id of; without it the item is a paper or the oral exam. */
  examPage?: ExamPage;
  /** Lessons only: the open tab of the lesson. */
  unitSection?: UnitSection;
}

/** Pages of the admin panel besides the first one, Users. */
const ADMIN_PAGES = ['payments', 'emails'];

/** The admin panel opens for the administrator only; the server decides who that is. */
export const opensPanel = (section: SectionType, user: { admin?: boolean }) => section === 'admin' && user.admin === true;

export const isStandalone = (s: SectionType) => standaloneSections.includes(s);
export const isModuleId = (id: string) => allModules.some((m) => m.id === id);

/** Keeps the item only if it exists in that module's section; unknown items fall back to the whole section. */
export const validItem = (moduleId: string, section: SectionType, item?: string): string | undefined => {
  if (!item) return undefined;
  if (section === 'lekcja') return unitsByModule[moduleId]?.some((u) => u.id === item) ? item : undefined;
  if (section === 'slownictwo') return (vocabularyTextsByModule[moduleId] ?? []).some((t) => t.id === item) ? item : undefined;
  if (section === 'srodki') return (languageUseExercisesByModule[moduleId] ?? []).some((e) => e.id === item) ? item : undefined;
  if (section === 'pisanie') return (writingPromptsByModule[moduleId] ?? []).some((p) => p.id === item) ? item : undefined;
  if (section === 'czytanie') return (readingSetsByModule[moduleId] ?? []).some((s) => s.id === item) ? item : undefined;
  if (section === 'sluchanie') return (listeningSetsByModule[moduleId] ?? []).some((s) => s.id === item) ? item : undefined;
  if (section === 'opis-foto') {
    const module = allModules.find((m) => m.id === moduleId);
    return module && isPictureItem(module, item) ? item : undefined;
  }
  if (section === 'gramatyka') {
    const module = allModules.find((m) => m.id === moduleId);
    return item === 'test' || module?.grammarRules.some((r) => r.id === item) ? item : undefined;
  }
  if (section === 'fiszki') {
    // Own and teacher's cards are not known here; FlashcardsView opens on the first card if the id is gone.
    const module = allModules.find((m) => m.id === moduleId);
    if (item.startsWith(UNIT_DECK_PREFIX)) return unitsByModule[moduleId]?.[Number(item.slice(UNIT_DECK_PREFIX.length)) - 1] ? item : undefined;
    return item === TEACHER_FILTER_ITEM || /^[ut]-/.test(item) || module?.flashcards.some((c) => c.id === item) ? item : undefined;
  }
  return undefined;
};

/** `sees`: whether this user sees the lessons, by default as a learner does, module by module; without them a lesson's address opens the old tab with its tasks. */
export const parseHash = (hash: string, sees?: boolean): Route => {
  const raw = routeOf(hash);
  const [a, rawB, c, d] = raw.split('/');
  const b = rawB && legacySections[rawB] ? legacySections[rawB] : rawB;
  const isSection = (s: string): s is SectionType => validSections.includes(s as SectionType);

  if (!raw || a === 'dashboard') {
    if (b === PANEL_MODULES_ITEM) return { moduleId: DEFAULT_MODULE, section: 'dashboard', item: b };
    // Whether this learner is in the class is known only after the server answers.
    return { moduleId: DEFAULT_MODULE, section: 'dashboard', viewUserId: b, item: b && c && (c === 'fiszki' || c === 'zadania' || isModuleId(c)) ? c : undefined };
  }
  if (a === 'fiszki') {
    if (b === REVIEW_ITEM) return { moduleId: DEFAULT_MODULE, section: 'fiszki-hub', item: REVIEW_ITEM };
    if (b && isModuleId(b)) return { moduleId: b, section: 'fiszki', fromHub: true, item: validItem(b, 'fiszki', c) };
    return { moduleId: DEFAULT_MODULE, section: 'fiszki-hub' };
  }
  if (a === 'kalendarz') {
    if (b === LESSON_SEGMENT && c && UUID.test(c)) return { moduleId: DEFAULT_MODULE, section: 'kalendarz', lessonId: c.toLowerCase() };
    return { moduleId: DEFAULT_MODULE, section: 'kalendarz', item: b && DATE.test(b) ? b : undefined };
  }
  if (a === 'zadania') {
    if (b && UUID.test(b) && c && USER_ID.test(c)) return { moduleId: DEFAULT_MODULE, section: 'zadania', item: b.toLowerCase(), viewUserId: c };
    return { moduleId: DEFAULT_MODULE, section: 'zadania' };
  }
  if (a === 'zajecia') return { moduleId: DEFAULT_MODULE, section: 'zajecia' };
  if (a === 'egzamin') {
    if (b === 'odpowiedzi') return c && PAPER_ID.test(c) ? { moduleId: DEFAULT_MODULE, section: 'egzamin', examPage: b, item: c } : { moduleId: DEFAULT_MODULE, section: 'egzamin' };
    const examPage = ATTEMPT_PAGES.find((p) => p === b);
    if (examPage) return c && UUID.test(c) ? { moduleId: DEFAULT_MODULE, section: 'egzamin', examPage, item: c.toLowerCase() } : { moduleId: DEFAULT_MODULE, section: 'egzamin' };
    return { moduleId: DEFAULT_MODULE, section: 'egzamin', item: b && isExamItem(b) ? b : undefined };
  }
  if (a === 'matura') return b === OLD_ORAL_MOCK ? { moduleId: DEFAULT_MODULE, section: 'egzamin', item: ORAL_MOCK_ITEM } : { moduleId: DEFAULT_MODULE, section: 'matura' };
  if (a === 'admin') return { moduleId: DEFAULT_MODULE, section: 'admin', item: b && ADMIN_PAGES.includes(b) ? b : undefined };
  if (a === 'repetytorium') return { moduleId: DEFAULT_MODULE, section: 'repetytorium', item: entryBySlug(b)?.slug };
  if (a === 'design-system') return { moduleId: DEFAULT_MODULE, section: 'design-system' };
  if (a === 'profile') return { moduleId: DEFAULT_MODULE, section: 'profile' };
  if (isModuleId(a)) {
    const unitsOn = sees ?? learnersHaveUnits(a);
    const section = b && isSection(b) && !isStandalone(b) ? b : defaultSectionOf(a, unitsOn);
    if (section === 'lekcja') {
      const unitSection = unitSectionOf(d);
      if (!unitsOn || !unitsByModule[a]) return { moduleId: a, section: unitSection ? OLD_SECTION[unitSection] : DEFAULT_SECTION };
      const unit = validItem(a, section, c);
      return unit && unitSection ? { moduleId: a, section, item: unit, unitSection } : { moduleId: a, section, item: unit };
    }
    const found = validItem(a, section, c);
    const item = !unitsOn && section === 'fiszki' && found?.startsWith(UNIT_DECK_PREFIX) ? undefined : found;
    const isTask = section === 'gramatyka' && item === 'test' && !!d && allModules.some((m) => m.id === a && questionsAt(m, d).length > 0);
    return isTask ? { moduleId: a, section, item, task: d } : { moduleId: a, section, item };
  }
  const a2 = legacySections[a] ?? a;
  if (isSection(a2) && a2 !== 'lekcja') return { moduleId: DEFAULT_MODULE, section: a2 };
  return { moduleId: DEFAULT_MODULE, section: 'dashboard' };
};

export const toHash = (r: Route): string => {
  if (r.section === 'dashboard') return ['dashboard', r.viewUserId, r.item].filter(Boolean).join('/');
  if (r.section === 'fiszki-hub') return r.item ? `fiszki/${r.item}` : 'fiszki';
  if (r.section === 'kalendarz') return r.lessonId ? `kalendarz/${LESSON_SEGMENT}/${r.lessonId}` : r.item ? `kalendarz/${r.item}` : 'kalendarz';
  if (r.section === 'zadania') return r.item && r.viewUserId ? `zadania/${r.item}/${r.viewUserId}` : 'zadania';
  if (r.section === 'egzamin') return ['egzamin', r.examPage, r.item].filter(Boolean).join('/');
  if (r.section === 'admin') return r.item ? `admin/${r.item}` : 'admin';
  if (r.section === 'repetytorium') return r.item ? `repetytorium/${r.item}` : 'repetytorium';
  if (r.fromHub) return r.item ? `fiszki/${r.moduleId}/${r.item}` : `fiszki/${r.moduleId}`;
  if (isStandalone(r.section)) return r.section;
  if (r.unitSection) return `${r.moduleId}/${r.section}/${r.item}/${UNIT_SECTION_SLUGS[r.unitSection]}`;
  if (!r.item) return `${r.moduleId}/${r.section}`;
  return `${r.moduleId}/${r.section}/${r.item}${r.task ? `/${r.task}` : ''}`;
};

/* ---------- Addresses on the public site (Spec - Landing §3.1, rule 4) ---------- */

/** Where the app is served from on the shared host. */
export const APP_BASE = '/app/';

/** Sections whose public name differs from the app's: people search for "opis ilustracji", not "opis foto". */
const SITE_SECTION_SLUGS: Partial<Record<SectionType, string>> = { 'opis-foto': 'opis-ilustracji', rola: 'odgrywanie-roli', material: 'material-stymulujacy' };

export const siteSectionSlug = (section: SectionType): string => SITE_SECTION_SLUGS[section] ?? section;

/** The module section behind a public slug; undefined for anything that is not a module section. */
export const sectionFromSiteSlug = (slug: string): SectionType | undefined => moduleSections.find((s) => siteSectionSlug(s) === slug);

/** The same page inside the app: `/app/#czlowiek/srodki/czl-sj-2`. */
export const appUrl = (r: Route): string => `${APP_BASE}#${toHash(r)}`;

/** Sections whose items have pages of their own on the site (site/src/pages/tematy/[id]/[section]/[item].astro). */
const SITE_ITEM_SECTIONS: SectionType[] = ['slownictwo', 'srodki', 'gramatyka', 'czytanie', 'sluchanie'];

/**
 * The same page on the public site: `/tematy/czlowiek/srodki/czl-sj-2`. A module opened without a section
 * is the topic overview. Pages that exist only in the app (dashboard, calendar, profile) point into the app.
 * Only addresses the site builds: an item without a page of its own gives its section, and Czytanie, Słuchanie or an
 * oral task of a topic that has none yet (the site leaves that section out) gives the topic overview.
 */
export const siteUrl = (r: Route): string => {
  if (r.section === 'fiszki' && r.fromHub) return `/tematy/${r.moduleId}/fiszki`;
  if (isStandalone(r.section)) return appUrl(r);
  const base = `/tematy/${r.moduleId}`;
  // The site has one page for the picture section, its questions included.
  // The lessons are pages of the app only (Spec - Lekcje w tematach §5.7).
  if (r.section === DEFAULT_SECTION || r.section === 'lekcja') return base;
  const sets = r.section === 'czytanie' ? readingSetsByModule : r.section === 'sluchanie' ? listeningSetsByModule : undefined;
  if (sets && !sets[r.moduleId]?.length) return base;
  if ((r.section === 'rola' && !rolePlayByModule[r.moduleId]) || (r.section === 'material' && !stimulusByModule[r.moduleId])) return base;
  const item = r.item && SITE_ITEM_SECTIONS.includes(r.section) ? `/${r.item}` : '';
  return `${base}/${siteSectionSlug(r.section)}${item}`;
};

/**
 * The homework targets this page could satisfy, most specific first: a text page is also the whole Słownictwo
 * section, so homework for either shows its banner here. Undefined on pages that cannot be homework.
 */
export const pageTargets = (r: Route): string[] => {
  if (r.section === 'fiszki' && r.fromHub) return [`fiszki/${r.moduleId}`];
  if (isStandalone(r.section)) return [];
  // A lesson's page is homework through the tasks on it.
  if (r.section === 'lekcja') {
    const index = unitsByModule[r.moduleId]?.findIndex((u) => u.id === r.item) ?? -1;
    if (index < 0) return [];
    if (r.unitSection === 'vocabulary') return [`${r.moduleId}/fiszki/${UNIT_DECK_PREFIX}${index + 1}`];
    const tasks = unitsByModule[r.moduleId][index].sections[r.unitSection ?? 'speaking'];
    const module = allModules.find((m) => m.id === r.moduleId);
    const exercises = module ? testExercises(module).filter((e) => e.questions.some((q) => tasks.includes(exerciseTarget(module.id, q)))) : [];
    return [...tasks, ...exercises.map((e) => exerciseTarget(r.moduleId, e))];
  }
  const section = `${r.moduleId}/${r.section}`;
  if (r.section === 'fiszki' && r.item?.startsWith(UNIT_DECK_PREFIX)) return [`${section}/${r.item}`];
  if (r.section === 'fiszki') return [`fiszki/${r.moduleId}`, section];
  if (!r.item || r.item === TEACHER_FILTER_ITEM) return [section];
  const item = `${section}/${r.item}`;
  return r.task ? [`${item}/${r.task}`, item, section] : [item, section];
};
