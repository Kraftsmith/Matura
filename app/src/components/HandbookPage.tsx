import React, { useRef, useState } from 'react';
import { ChevronRight, LockKeyhole, Search } from 'lucide-react';
import { useCanOpen } from '../access';
import { filterHandbook, handbookEntries, type HandbookEntry, type HandbookLevel } from '../grammarHandbook';
import type { I18nKey } from '../i18n';
import { toHash } from '../routing';
import { useSettings } from '../useSettings';
import { Button, Card, fieldClass } from './ui';

const LEVELS: { value: HandbookLevel; label: I18nKey }[] = [
  { value: 'all', label: 'level.all' },
  { value: 'P', label: 'dash.levelBasic' },
  { value: 'R', label: 'dash.levelExtended' },
];

/**
 * A rule of a module under subscription keeps its row: the lock says so, and its page names the price. The arrow marks
 * the open rules among the locked ones; with everything open there is nothing to tell apart.
 */
const RuleRow: React.FC<{ entry: HandbookEntry }> = ({ entry: { module, rule, title, level } }) => {
  const { t } = useSettings();
  const canOpen = useCanOpen();
  const open = canOpen(module.id);
  return (
    <li className="border-t border-line-soft">
      <a
        href={`#${toHash({ moduleId: module.id, section: 'gramatyka', item: rule.id })}`}
        className="flex min-h-[52px] items-center gap-3 px-4 py-3 text-base leading-6 text-ink transition-colors hover:bg-hero focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary sm:px-6"
      >
        <span className="min-w-0 flex-1">{title}</span>
        <span className="w-7 shrink-0 text-right text-sm leading-5 text-ink-2">{level}</span>
        {!open && <LockKeyhole role="img" aria-label={t('hb.locked')} className="h-5 w-5 shrink-0 text-ink-2" />}
        {open && handbookEntries.some((e) => !canOpen(e.module.id)) && <ChevronRight aria-hidden className="h-5 w-5 shrink-0 text-primary" />}
      </a>
    </li>
  );
};

/** The grammar handbook: every rule of the course by grammar, not by module, with a search and a level filter. */
export const HandbookPage: React.FC = () => {
  const { t } = useSettings();
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState<HandbookLevel>('all');
  const searchRef = useRef<HTMLInputElement>(null);
  const columns = filterHandbook(query, level);
  const empty = columns.every((c) => c.length === 0);

  const showAll = () => {
    setQuery('');
    setLevel('all');
    // The button goes away with the message: the keyboard stays at the search.
    searchRef.current?.focus();
  };

  return (
    <div className="grid gap-6 sm:gap-8">
      <div className="-mx-4 -mt-4 bg-hero px-4 pt-6 pb-5 sm:-mx-6 sm:-mt-6 sm:px-6 lg:-mx-8 lg:-mt-8 lg:px-8">
        <h1 className="text-3xl leading-10 font-medium sm:text-4xl sm:leading-12">{t('nav.handbook')}</h1>
      </div>

      <div className="grid gap-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <div className="relative min-w-0 flex-1">
            <Search aria-hidden className="pointer-events-none absolute top-1/2 left-4 h-6 w-6 -translate-y-1/2 text-ink-2" />
            <input
              ref={searchRef}
              type="search"
              aria-label={t('hb.search')}
              placeholder={t('hb.searchPlaceholder')}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className={`${fieldClass} h-[52px] !rounded-lg !pl-[52px]`}
            />
          </div>
          <div role="group" aria-label={t('hb.level')} className="flex rounded-xl bg-surface p-1 shadow-card">
            {LEVELS.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                aria-pressed={level === value}
                onClick={() => setLevel(value)}
                className={`min-h-11 flex-auto cursor-pointer rounded-lg px-1 text-[15px] leading-6 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:px-4 ${
                  level === value ? 'bg-primary text-white' : 'text-ink hover:bg-hero'
                }`}
              >
                {t(label)}
              </button>
            ))}
          </div>
        </div>

        {/* Said aloud while the focus stays in the search. */}
        <p role="status" className="sr-only">
          {empty ? t('hb.empty') : ''}
        </p>

        {empty ? (
          <Card as="section" padding="lg">
            <h2 className="text-xl leading-7 font-semibold text-ink">{t('hb.empty')}</h2>
            <p className="mt-1 mb-4 text-base leading-6 text-ink-2">{t('hb.emptyHint')}</p>
            <Button variant="secondary" onClick={showAll}>
              {t('hb.showAll')}
            </Button>
          </Card>
        ) : (
          <div className="grid items-start gap-4 lg:grid-cols-2 lg:gap-6">
            {columns.map((groups, i) => (
              <div key={i} className="grid min-w-0 gap-4 empty:hidden lg:gap-6 lg:empty:block">
                {groups.map((group) => (
                  <Card as="section" padding="none" key={group.title} className="overflow-hidden pb-1">
                    <h2 className="px-4 pt-4 pb-3 text-xl leading-7 font-semibold text-ink sm:px-6 sm:pt-5">{group.title}</h2>
                    {group.parts.map((part) => (
                      <React.Fragment key={part.title ?? ''}>
                        {part.title && <h3 className="border-t border-line-soft px-4 pt-4 pb-2 text-base leading-6 font-semibold text-primary sm:px-6">{part.title}</h3>}
                        <ul>
                          {part.entries.map((entry) => (
                            <RuleRow key={`${entry.module.id}/${entry.rule.id}`} entry={entry} />
                          ))}
                        </ul>
                      </React.Fragment>
                    ))}
                  </Card>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
