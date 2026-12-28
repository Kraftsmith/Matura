import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { nb } from '../lib/text';

export interface Task {
  question: string;
  /** Language of the question and of the options, for screen readers. */
  questionLang: 'pl' | 'en';
  optionsLang: 'pl' | 'en';
  options: readonly string[];
  /** Index of the right option. */
  right: number;
  why: string;
}

/** One closed question of the landing: the first answer counts, then the explanation shows. */
export default function OptionTask({ task }: { task: Task }) {
  const [picked, setPicked] = useState<number | null>(null);
  const done = picked !== null;
  const letter = (i: number) => 'ABCD'[i];

  return (
    <div className="flex flex-col gap-4">
      <p lang={task.questionLang} className="text-xl leading-7 font-semibold">{task.question}</p>
      <div className="flex flex-col gap-2">
        {task.options.map((option, i) => {
          const good = done && i === task.right;
          const bad = picked === i && !good;
          const look = good ? 'border-primary bg-primary-tint' : bad ? 'border-warning bg-warning-tint' : 'border-line bg-surface';
          return (
            <button
              key={option}
              type="button"
              lang={task.optionsLang}
              aria-disabled={done}
              onClick={() => { if (!done) setPicked(i); }}
              className={`flex min-h-[50px] items-center gap-3 rounded-lg border px-4 py-3 text-left text-base leading-6 transition-colors ${look} ${done ? 'cursor-default' : 'cursor-pointer hover:border-ink-2'}`}
            >
              {good || bad ? (
                <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-white ${good ? 'bg-primary' : 'bg-warning'}`}>
                  {good ? <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" /> : <X className="h-4 w-4" strokeWidth={3} aria-hidden="true" />}
                </span>
              ) : (
                <span className="h-6 w-6 shrink-0 rounded-full border-2 border-ink-2" aria-hidden="true" />
              )}
              <span><span className="font-semibold">{letter(i)}.</span> {option}</span>
            </button>
          );
        })}
      </div>
      <div role="status">
        {done && (
          <p className="text-base leading-relaxed text-ink-2">
            <strong className={`font-semibold ${picked === task.right ? 'text-primary' : 'text-warning'}`}>
              {picked === task.right ? 'Dobrze.' : `Poprawnie: ${letter(task.right)}.`}
            </strong>{' '}
            {nb(task.why)}
          </p>
        )}
      </div>
    </div>
  );
}
