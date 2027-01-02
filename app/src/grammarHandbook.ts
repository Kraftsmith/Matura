import { handbookCatalogue, type CatalogueGroup, type CatalogueRule } from './data/handbookCatalogue';
import { allModules } from './data/modulesData';
import { plain } from './text';
import type { I18nKey } from './i18n';
import { testExercises, type TestExercise } from './testOrder';
import type { GrammarRule, MaturaModule, TestQuestion } from './types';

/** One grammar point of the handbook with the tasks that check it, in the order of the test. */
export interface HandbookEntry {
  module: MaturaModule;
  rule: GrammarRule;
  /** The last part of its address. */
  slug: string;
  /** Its name and level in the list. */
  title: string;
  level: GrammarRule['level'];
  tasks: TestQuestion[];
  /** Everything the search looks through, one text after another. */
  texts: string[];
}

export interface HandbookGroup {
  title: string;
  parts: { title?: string; entries: HandbookEntry[] }[];
}

export type HandbookLevel = 'all' | 'P' | 'R';

const entryOf = ({ ref, slug, title, level, also }: CatalogueRule): HandbookEntry[] => {
  const [moduleId, ruleId] = ref.split('/');
  const module = allModules.find((m) => m.id === moduleId);
  const rule = module?.grammarRules.find((r) => r.id === ruleId);
  if (!module || !rule) return [];
  return [
    {
      module,
      rule,
      slug,
      title,
      level,
      tasks: module.testQuestions.filter((q) => q.grammarRef?.ruleId === ruleId),
      texts: [title, also, rule.title, rule.formula ?? '', rule.ruleSummary, ...rule.examples.map((e) => e.english)].map(plain),
    },
  ];
};

/** The whole handbook: the columns of the page, the groups of each. */
export const handbook: HandbookGroup[][] = handbookCatalogue.map((column) =>
  column.map(({ title, parts }) => ({ title, parts: parts.map((p) => ({ title: p.title, entries: p.rules.flatMap(entryOf) })) })),
);

/** Every rule of a list, in its order. */
export const entriesOf = (columns: HandbookGroup[][]): HandbookEntry[] => columns.flat().flatMap((g) => g.parts.flatMap((p) => p.entries));

export const handbookEntries: HandbookEntry[] = entriesOf(handbook);

/**
 * The handbook narrowed to a query and a level; a rule of both levels is on each. Groups and parts left without rules
 * are gone, the columns stay.
 */
export const filterHandbook = (query: string, level: HandbookLevel = 'all'): HandbookGroup[][] => {
  const q = plain(query);
  const fits = (e: HandbookEntry) => (level === 'all' || e.level.split('/').includes(level)) && (!q || e.texts.some((text) => text.includes(q)));
  return handbook.map((column) =>
    column
      .map((g) => ({ ...g, parts: g.parts.map((p) => ({ ...p, entries: p.entries.filter(fits) })).filter((p) => p.entries.length > 0) }))
      .filter((g) => g.parts.length > 0),
  );
};

/** The rule behind an address. */
export const entryBySlug = (slug: string | undefined): HandbookEntry | undefined => (slug ? handbookEntries.find((e) => e.slug === slug) : undefined);

/** The exercises on a rule in the order of its lesson, with the texts where at least one gap checks it. */
export const exercisesOf = ({ module, rule }: Pick<HandbookEntry, 'module' | 'rule'>): TestExercise[] =>
  testExercises(module).filter((e) => e.questions.some((q) => q.grammarRef?.ruleId === rule.id));

/** What one does in an exercise: its type, or only the kind of answer where the questions are of several types. */
export const exerciseKind = ({ questions, answer }: Pick<TestExercise, 'questions' | 'answer'>): I18nKey =>
  questions.every((q) => q.type === questions[0].type) ? `type.${questions[0].type}` : `answer.${answer}`;

/** The rules that contain the query; all of them for an empty one. */
export const searchHandbook = (query: string): HandbookEntry[] => entriesOf(filterHandbook(query));

/** What is wrong with the list: a rule of a module that is not in it, one that stands twice, a row that leads nowhere, a bad or doubled address. */
export const validateHandbook = (catalogue: CatalogueGroup[][] = handbookCatalogue, modules: Pick<MaturaModule, 'id' | 'grammarRules'>[] = allModules): string[] => {
  const rows = catalogue.flat().flatMap((g) => g.parts.flatMap((p) => p.rules));
  const listed = rows.map((r) => r.ref);
  const slugs = [...new Map(rows.map((r) => [r.ref, r.slug])).values()];
  const existing = modules.flatMap((m) => m.grammarRules.map((r) => `${m.id}/${r.id}`));
  return [
    ...existing.filter((ref) => !listed.includes(ref)).map((ref) => `${ref} is not in the list`),
    ...listed.filter((ref) => !existing.includes(ref)).map((ref) => `${ref} does not exist`),
    ...new Set(listed.filter((ref, i) => listed.indexOf(ref) !== i).map((ref) => `${ref} stands twice`)),
    ...slugs.filter((slug) => !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)).map((slug) => `"${slug}" is not an address`),
    ...new Set(slugs.filter((slug, i) => slugs.indexOf(slug) !== i).map((slug) => `the address "${slug}" stands twice`)),
  ];
};
