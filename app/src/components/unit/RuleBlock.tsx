import React from 'react';
import type { AdjectiveGroup, AdjectiveOrder, GrammarRule } from '../../types';
import { Check, X } from 'lucide-react';
import { useSettings } from '../../useSettings';
import { LevelChip } from '../LevelFilter';
import { GuideCard } from './GuideCard';
import { TaskBlock } from './parts';

const tone: Record<AdjectiveGroup | 'noun', string> = { opinion: 'bg-warning-tint', look: 'bg-primary-tint', origin: 'bg-band', noun: 'bg-chip' };
const GROUPS: AdjectiveGroup[] = ['opinion', 'look', 'origin'];
const NOUN = 'Rzeczownik';

/** One word of an example in the colour of its place, with the name of the place under it on a phone. */
const SlotWord: React.FC<{ group: AdjectiveGroup | 'noun'; word: string; label: string }> = ({ group, word, label }) => (
  <span className={`grid rounded-lg px-3 py-1.5 ${tone[group]}`}>
    <span lang="en" className="font-semibold">
      {word}
    </span>
    <span className="text-sm leading-5 text-ink-2 lowercase">{label}</span>
  </span>
);

/** The order of adjectives: a table by places on a desktop, rows by groups on a phone. */
const OrderTable: React.FC<{ order: AdjectiveOrder }> = ({ order }) => {
  const { t, tr } = useSettings();
  const { slots, groupsPl, nouns, examples, mistake } = order;
  const phrase = (words: { word: string; slot: number }[]) => (
    <span lang="en" className="flex flex-wrap gap-1.5">
      {words.map((w) => (
        <span key={w.word} className={`rounded-lg px-3 py-1.5 font-semibold ${tone[slots[w.slot].group]}`}>
          {w.word}
        </span>
      ))}
      <span className={`rounded-lg px-3 py-1.5 font-semibold ${tone.noun}`}>{mistake.noun}</span>
    </span>
  );
  return (
    <section className="card grid gap-6 p-4 sm:p-6">
      <p className="text-base leading-6 text-ink">{order.introPl}</p>

      {/* The outer spacing of the table is pulled back so that it lines up with the text. */}
      <div className="-mx-1.5 hidden xl:block">
        <table className="w-full table-fixed border-separate border-spacing-1.5 text-center text-base leading-6">
          <thead>
            <tr>
              {GROUPS.map((g) => (
                <th key={g} scope="colgroup" colSpan={slots.filter((s) => s.group === g).length} className="px-1 text-sm leading-5 font-normal text-ink-2">
                  {groupsPl[g]}
                </th>
              ))}
              <td />
            </tr>
            <tr>
              {slots.map((s, i) => (
                <th key={s.labelPl} scope="col" className={`rounded-lg px-0.5 py-2 font-semibold ${tone[s.group]}`}>
                  <span className="block text-sm leading-5 font-normal">{i + 1}</span>
                  {s.labelPl}
                </th>
              ))}
              <th scope="col" className={`rounded-lg px-0.5 py-2 font-semibold ${tone.noun}`}>
                {NOUN}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr lang="en">
              {slots.map((s) => (
                <td key={s.labelPl} className="rounded-lg bg-hero px-1 py-2">
                  {s.words.map((w) => (
                    <span key={w} className="block">
                      {w}
                    </span>
                  ))}
                </td>
              ))}
              <td className="rounded-lg bg-hero px-1 py-2">
                {nouns.map((n) => (
                  <span key={n} className="block">
                    {n}
                  </span>
                ))}
              </td>
            </tr>
          </tbody>
          <tbody>
            <tr>
              <th scope="rowgroup" colSpan={slots.length + 1} className="pt-5 pb-1 text-left text-xl leading-7 font-semibold">
                {t('unit.examples')}
              </th>
            </tr>
            {examples.map((e) => (
              <React.Fragment key={e.english}>
                <tr lang="en">
                  {e.words.map((w, i) => (
                    <td key={slots[i].labelPl} className={w ? `rounded-lg px-0.5 py-2 font-semibold ${tone[slots[i].group]}` : ''}>
                      {w}
                    </td>
                  ))}
                  <td className={`rounded-lg px-0.5 py-2 font-semibold ${tone.noun}`}>{e.noun}</td>
                </tr>
                <tr>
                  <td colSpan={slots.length + 1} className="pb-3 text-left">
                    <span lang="en">{e.english}</span> <span className="text-ink-2">– {tr(e.polish, e.russian)}</span>
                  </td>
                </tr>
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-6 xl:hidden">
        <div className="grid gap-4">
          {GROUPS.map((g) => (
            <div key={g} className="grid gap-1.5">
              <p className="text-sm leading-5 text-ink-2">{groupsPl[g]}</p>
              {slots.map(
                (s, i) =>
                  s.group === g && (
                    <p key={s.labelPl} className={`flex justify-between gap-3 rounded-lg px-3 py-2 text-base leading-6 ${tone[g]}`}>
                      <span className="font-semibold">
                        {i + 1}. {s.labelPl}
                      </span>
                      <span lang="en">{s.words.slice(0, 2).join(', ')}</span>
                    </p>
                  ),
              )}
            </div>
          ))}
          <p className={`flex justify-between gap-3 rounded-lg px-3 py-2 text-base leading-6 ${tone.noun}`}>
            <span className="font-semibold">{NOUN}</span>
            <span lang="en">{nouns.slice(0, 2).join(', ')}</span>
          </p>
        </div>
        <div className="grid gap-4">
          <h3 className="text-xl leading-7 font-semibold">{t('unit.examples')}</h3>
          {examples.map((e) => (
            <div key={e.english} className="grid gap-1.5">
              <div className="flex flex-wrap gap-1.5">
                {e.words.map((w, i) => w && <SlotWord key={slots[i].labelPl} group={slots[i].group} word={w} label={slots[i].labelPl} />)}
                <SlotWord group="noun" word={e.noun} label={NOUN} />
              </div>
              <p className="text-base leading-6">
                <span lang="en" className="block">
                  {e.english}
                </span>
                <span className="text-ink-2">{tr(e.polish, e.russian)}</span>
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-3">
        <h3 className="text-xl leading-7 font-semibold">{t('unit.mistake')}</h3>
        <p className="text-base leading-6 text-ink">{mistake.notePl}</p>
        {(['right', 'wrong'] as const).map((side) => (
          <div key={side} className="grid grid-cols-[84px_1fr] items-center gap-2.5">
            <p className={`flex items-center gap-1.5 text-base leading-6 font-semibold ${side === 'right' ? 'text-success' : 'text-error'}`}>
              {side === 'right' ? <Check className="h-5 w-5" aria-hidden /> : <X className="h-5 w-5" aria-hidden />}
              {t(side === 'right' ? 'unit.rightForm' : 'unit.wrongForm')}
            </p>
            {phrase(mistake[side])}
          </div>
        ))}
      </div>
    </section>
  );
};

/** A rule on the page of the lesson: the exercise on it follows on the same page. */
export const RuleBlock: React.FC<{ target: string; rule: GrammarRule }> = ({ target, rule }) => (
  <TaskBlock target={target} title={rule.lessonTitle ?? rule.title}>
    <RuleNotes rule={rule} />
  </TaskBlock>
);

/** The notes of a rule without its title: the lesson and the grammar handbook show the same. A tense has `TenseNotes`. */
export const RuleNotes: React.FC<{ rule: GrammarRule }> = ({ rule }) => {
  const { t, tr } = useSettings();
  if (rule.guide) return <GuideCard guide={rule.guide} />;
  if (rule.adjectiveOrder) return <OrderTable order={rule.adjectiveOrder} />;
  return (
    <section className="card grid gap-6 p-6">
      <p className="max-w-[80ch] text-base leading-6 text-ink">{rule.ruleSummary}</p>
      {rule.formula && (
        <ul className="flex flex-wrap gap-2">
          {rule.formula.split('|').map((part) => (
            <li key={part} className="rounded-lg bg-primary-tint px-4 py-2.5 text-base leading-6 font-semibold text-ink">
              {part.trim()}
            </li>
          ))}
        </ul>
      )}
      <div className="grid gap-3">
        <h3 className="text-xl leading-7 font-semibold">{t('unit.examples')}</h3>
        <ul className="grid gap-x-10 gap-y-4 lg:grid-cols-2">
          {rule.examples.map((e) => (
            <li key={e.english} className="text-base leading-6">
              <span className="flex items-start gap-2">
                <span lang="en">{e.english}</span>
                {e.level === 'R' && <LevelChip level="R" />}
              </span>
              <span className="block text-ink-2">{tr(e.polish, e.russian)}</span>
              {e.note && <span className="block text-sm leading-5 text-ink-2">{e.note}</span>}
            </li>
          ))}
        </ul>
      </div>
      {rule.maturaTrap && (
        <div className="grid gap-1 rounded-lg bg-warning-tint px-4 py-3">
          <h3 className="text-xl leading-7 font-semibold">{t('unit.mistake')}</h3>
          <p className="max-w-[80ch] text-base leading-6 text-ink">{rule.maturaTrap}</p>
        </div>
      )}
    </section>
  );
};
