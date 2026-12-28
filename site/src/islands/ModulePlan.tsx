import { useEffect, useState } from 'react';

interface Props {
  /** Names of the modules, in the order of the service. */
  modules: string[];
  /** ISO date and hour of the written exam. */
  examDate: string;
  examTime: string;
  /** ISO date the page was built on; the browser counts again from today. */
  builtOn: string;
}

interface Week { when: string; what: string[]; kind: 'module' | 'practice' | 'exam' }
interface Month { name: string; weeks: Week[] }

const monthNames = ['Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec', 'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień'];
const short = ['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paź', 'lis', 'gru'];
const pace = ['', 'jeden moduł', 'dwa moduły', 'trzy moduły'];
const MAX_PER_WEEK = 3;

const day = (iso: string) => new Date(`${iso}T00:00:00`);
const add = (d: Date, days: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + days);
const monday = (d: Date) => add(d, -((d.getDay() + 6) % 7));

/**
 * The weeks from this one to the exam. At least one week stays free for a mock exam, so later in the year
 * there are more modules in a week; when even three a week are too few, there is no plan (null).
 */
function planFrom(today: Date, modules: string[], exam: Date, examTime: string): { perWeek: number; months: Month[] } | null {
  const start = monday(today);
  const weeks = Math.round((monday(exam).getTime() - start.getTime()) / (7 * 86_400_000));
  const perWeek = weeks > 1 ? Math.ceil(modules.length / (weeks - 1)) : Infinity;
  if (perWeek > MAX_PER_WEEK) return null;

  const months: Month[] = [];
  const put = (d: Date, week: Week) => {
    const name = monthNames[d.getMonth()]!;
    if (months.at(-1)?.name !== name) months.push({ name, weeks: [] });
    months.at(-1)!.weeks.push(week);
  };
  for (let i = 0; i < weeks; i++) {
    const from = add(start, i * 7);
    const to = add(from, 6);
    const names = modules.slice(i * perWeek, (i + 1) * perWeek);
    put(to, {
      when: from.getMonth() === to.getMonth() ? `${from.getDate()}–${to.getDate()} ${short[to.getMonth()]}` : `${from.getDate()} ${short[from.getMonth()]} – ${to.getDate()} ${short[to.getMonth()]}`,
      what: names.length ? names : ['Próbna matura i\u00a0powtórka'],
      kind: names.length ? 'module' : 'practice',
    });
  }
  const examDay = exam.toLocaleDateString('pl-PL', { weekday: 'long', day: 'numeric', month: 'long' });
  put(exam, { when: `${examDay[0]!.toUpperCase()}${examDay.slice(1)}, ${examTime}`, what: ['Egzamin pisemny'], kind: 'exam' });
  return { perWeek, months };
}

const colours = { module: 'bg-hero', practice: 'bg-primary-tint-2', exam: 'bg-primary text-white' };

/** "Zdążysz, robiąc jeden moduł w tygodniu": a calendar of the modules from this week to the written exam. */
export default function ModulePlan({ modules, examDate, examTime, builtOn }: Props) {
  const [today, setToday] = useState(() => day(builtOn));
  useEffect(() => setToday(new Date()), []);

  const exam = day(examDate);
  const plan = planFrom(today, modules, exam, examTime);
  if (!plan) {
    const date = exam.toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });
    return (
      <>
        <h2 className="section-title">Do matury zostało niewiele czasu</h2>
        <p className="lead mt-3 max-w-[800px]">Egzamin pisemny jest {date} o&nbsp;{examTime}. Zacznij od części, które wypadły najsłabiej w&nbsp;próbnym teście.</p>
      </>
    );
  }
  return (
    <>
      <h2 className="section-title">Zdążysz, robiąc {pace[plan.perWeek]} w&nbsp;tygodniu</h2>
      <p className="lead mt-3 max-w-[800px]">Każdy moduł to jeden zakres tematyczny matury. Jeśli zaczniesz w&nbsp;tym tygodniu, tak to się ułoży do egzaminu pisemnego.</p>
      <div className="mt-8 flex flex-col gap-7 lg:mt-12 lg:flex-row lg:gap-4">
        {plan.months.map((m) => (
          <div key={m.name} className="min-w-0 lg:max-w-[268px] lg:flex-1">
            <h3 className="mb-3 text-xl leading-7 font-medium sm:text-2xl sm:leading-8">{m.name}</h3>
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1">
              {m.weeks.map((w) => (
                <li key={w.when} className={`min-w-0 rounded-lg px-3.5 py-3 ${colours[w.kind]}`} style={{ minHeight: 66 + plan.perWeek * 26 }}>
                  <p className={`text-[15px] leading-5 ${w.kind === 'exam' ? '' : 'text-ink-2'}`}>{w.when}</p>
                  {w.what.map((name) => <p key={name} className="mt-1 text-base leading-[22px] font-semibold sm:text-[17px]">{name}</p>)}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
