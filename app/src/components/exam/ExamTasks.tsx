import React from 'react';
import { LETTERS, itemAnchor } from '../../exam/facts';
import type { ExamItem, ExamTask, ExamText } from '../../exam/types';
import { useSettings } from '../../useSettings';
import { onRadioGroupKeyDown, radioTabIndex } from '../ui/radioGroup';

/** `{{…}}` is the underlined fragment, `[[7.1]]` the place of a removed sentence or the number of a paragraph, `___` a gap. */
export const Marked: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\{\{.*?\}\}|\[\[.*?\]\]|___)/).map((part, i) =>
      part.startsWith('{{') ? (
        <u key={i} className="underline-offset-2">
          {part.slice(2, -2)}
        </u>
      ) : part.startsWith('[[') ? (
        <b key={i} className="font-semibold">
          {part.slice(2, -2)} ____
        </b>
      ) : part === '___' ? (
        <span key={i}>____</span>
      ) : (
        part
      ),
    )}
  </>
);

/** A text of the reading part: paragraphs; one that begins with its number is numbered, not a gap. */
export const TextBlock: React.FC<{ text: ExamText; title?: string }> = ({ text, title = text.title }) => (
  <article lang="en" className="grid gap-3 text-base leading-6">
    {(title || text.label) && (
      <h3 className={text.label ? 'font-semibold' : 'text-xl leading-7 font-semibold'}>
        {text.label && <span className="mr-2">{text.label}</span>}
        {title}
      </h3>
    )}
    {text.body.split(/\n\n+/).map((p, i) => {
      const number = p.match(/^\[\[(.+?)\]\]\s*\n/);
      return (
        <p key={i} className="whitespace-pre-line">
          {number && <b className="mr-2 font-semibold">{number[1]}</b>}
          <Marked text={number ? p.slice(number[0].length) : p} />
        </p>
      );
    })}
  </article>
);

export const Prompt: React.FC<{ item: ExamItem }> = ({ item }) => (
  <span lang="en" className="whitespace-pre-line">
    <b className="mr-2 font-semibold tabular-nums">{item.id}</b>
    {item.prompt && <Marked text={item.prompt} />}
  </span>
);

/** The words to choose from, in a frame as on paper. */
export const WordBox: React.FC<{ words: string[] }> = ({ words }) => (
  <ul lang="en" className="mb-2 inline-flex flex-wrap gap-x-5 gap-y-1 rounded border border-ink-2 px-4 py-2 text-base leading-6 font-semibold">
    {words.map((w) => (
      <li key={w}>{w}</li>
    ))}
  </ul>
);

/** The shared options of a task, A to F. */
export const OptionList: React.FC<{ options: string[] }> = ({ options }) => (
  <ul lang="en" className="divide-y divide-line-soft text-base leading-6">
    {options.map((o, i) => (
      <li key={i} className="flex gap-3 py-2.5">
        <b className="w-3.5 shrink-0 font-semibold">{LETTERS[i]}</b>
        <span>{o}</span>
      </li>
    ))}
  </ul>
);

interface AnswerProps {
  item: ExamItem;
  value: string;
  onChange: (value: string) => void;
}

const picked = (on: boolean) =>
  `cursor-pointer rounded-lg border text-base leading-6 text-ink transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${on ? 'border-primary bg-primary-tint' : 'border-ink-2 bg-surface hover:bg-hero'}`;

const LetterChoice: React.FC<AnswerProps & { count: number }> = ({ item, value, onChange, count }) => {
  const { t } = useSettings();
  return (
    <div role="radiogroup" aria-label={t('exam.item', { id: item.id })} onKeyDown={onRadioGroupKeyDown} className="flex shrink-0 flex-wrap gap-2">
      {[...LETTERS.slice(0, count)].map((l, i) => (
        <button key={l} type="button" role="radio" aria-checked={value === l} tabIndex={radioTabIndex(value === l, i, !!value)} onClick={() => onChange(l)} className={`grid h-11 w-11 place-items-center font-semibold ${picked(value === l)}`}>
          {l}
        </button>
      ))}
    </div>
  );
};

const OptionChoice: React.FC<AnswerProps & { wide: boolean }> = ({ item, value, onChange, wide }) => {
  const { t } = useSettings();
  const options = item.options ?? [];
  return (
    <div role="radiogroup" aria-label={t('exam.item', { id: item.id })} onKeyDown={onRadioGroupKeyDown} className={`grid gap-2 ${wide ? 'lg:grid-cols-3' : ''}`}>
      {options.map((o, i) => {
        const l = LETTERS[i];
        return (
          <button key={l} type="button" role="radio" aria-checked={value === l} tabIndex={radioTabIndex(value === l, i, !!value)} onClick={() => onChange(l)} className={`flex min-h-11 items-center gap-3 px-3 py-2 text-left ${picked(value === l)}`}>
            <b className="font-semibold">{l}</b>
            <span lang="en">{o}</span>
          </button>
        );
      })}
    </div>
  );
};

/** The sentence with a field in its gap. The browser's own help with spelling is off, as on paper. */
const GapSentence: React.FC<AnswerProps> = ({ item, value, onChange }) => {
  const { t } = useSettings();
  const [before, after = ''] = (item.prompt ?? '___').split('___');
  return (
    <p lang="en" className="text-base leading-[3.25rem]">
      {before}
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        maxLength={200}
        aria-label={t('exam.item', { id: item.id })}
        spellCheck={false}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        data-gramm="false"
        className={`inline-block h-11 max-w-full rounded border border-ink-2 bg-surface px-3 align-middle text-base leading-6 text-ink hover:border-ink focus:border-primary focus:outline-2 focus:outline-offset-2 focus:outline-primary ${(item.open?.maxWords ?? 9) <= 2 ? 'w-40' : 'w-70'}`}
      />
      {after}
    </p>
  );
};

const GapItem: React.FC<AnswerProps> = (props) => {
  const { item } = props;
  return (
    <div className="flex gap-4">
      <b className={`w-9 shrink-0 font-semibold tabular-nums ${item.source ? '' : 'leading-[3.25rem]'}`}>{item.id}</b>
      <div className="min-w-0 flex-1">
        {item.source && (
          <p lang="en" className="text-base leading-6">
            {item.source} <b className="ml-2 font-semibold">{item.keyword}</b>
          </p>
        )}
        <GapSentence {...props} />
      </div>
    </div>
  );
};

/** One task of the paper with its fields. */
export const TaskCard: React.FC<{ task: ExamTask; answers: Record<string, string>; onAnswer: (id: string, value: string) => void }> = ({ task, answers, onAnswer }) => {
  const { t } = useSettings();
  const texts = task.texts ?? [];
  const labelled = texts.some((x) => x.label);
  const choices = task.items.filter((i) => !i.open);
  const gaps = task.items.filter((i) => i.open);
  const two = texts.length > 0 || (!!task.options && choices.length > 0);
  const props = (item: ExamItem) => ({ item, value: answers[item.id] ?? '', onChange: (v: string) => onAnswer(item.id, v) });

  const questions = choices.length > 0 && (
    <ul className="divide-y divide-line-soft">
      {choices.map((item) => (
        <li key={item.id} id={itemAnchor(item.id)} className="scroll-mt-36 py-4 text-base leading-6 first:pt-0">
          {item.options ? (
            <div className="grid gap-3">
              <Prompt item={item} />
              <OptionChoice {...props(item)} wide={!two} />
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
              <span className="min-w-0 flex-1 basis-40">
                <Prompt item={item} />
              </span>
              <LetterChoice {...props(item)} count={task.options?.length ?? 0} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <section className="card p-5 sm:p-8" aria-labelledby={`task-${task.n}`}>
      <div className="mb-4">
        <div className="flex items-baseline justify-between gap-3">
          <h2 id={`task-${task.n}`} className="heading-tight text-2xl leading-8 font-semibold">
            {t('exam.task', { n: task.n })}
          </h2>
          <span className="text-sm leading-5 whitespace-nowrap text-ink-2">{t('exam.upTo', { n: task.items.length })}</span>
        </div>
        <p lang="pl" className="mt-1 max-w-[80ch] text-base leading-6 text-ink-2">
          {task.instructionPl}
        </p>
      </div>
      {two ? (
        <div className="grid items-start gap-x-10 gap-y-6 lg:grid-cols-2">
          {texts.length > 0 ? (
            <div className="grid gap-5">
              {texts.map((text, i) => (
                <TextBlock key={i} text={text} title={text.title ?? (texts.length === 1 ? task.title : undefined)} />
              ))}
            </div>
          ) : (
            <OptionList options={task.options ?? []} />
          )}
          <div className="grid gap-4">
            {texts.length > 0 && !labelled && task.options && <OptionList options={task.options} />}
            {questions}
          </div>
        </div>
      ) : (
        questions
      )}
      {task.box && <WordBox words={task.box} />}
      {gaps.length > 0 &&
        (task.part === 'language' ? (
          <ul className="divide-y divide-line-soft">
            {gaps.map((item) => (
              <li key={item.id} id={itemAnchor(item.id)} className="scroll-mt-36 py-3">
                <GapItem {...props(item)} />
              </li>
            ))}
          </ul>
        ) : (
          <div className={`tile p-5 ${two ? 'mt-6' : ''}`}>
            {!two && (
              <h3 lang="en" className="mb-2 text-xl leading-7 font-semibold">
                {task.title}
              </h3>
            )}
            <ul className="grid grid-cols-[minmax(0,1fr)] gap-2">
              {gaps.map((item) => (
                <li key={item.id} id={itemAnchor(item.id)} className="scroll-mt-36">
                  <GapItem {...props(item)} />
                </li>
              ))}
            </ul>
          </div>
        ))}
    </section>
  );
};
