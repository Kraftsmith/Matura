import { useEffect, useState } from 'react';

export interface PlanModule {
  id: string;
  name: string;
  image: string;
  alt: string;
  /** Horizontal focus of the picture in the narrow column, in percent. */
  focus: number;
  free: boolean;
}

interface Props {
  modules: PlanModule[];
  /** ISO date of the written exam. */
  examDate: string;
  /** "6 maja 2027, 9:00". */
  examLabel: string;
  /** Weeks left when the page was built; the browser recounts them. */
  builtWeeks: number;
}

export const weeksTo = (iso: string): number =>
  Math.max(0, Math.floor(Math.ceil((new Date(`${iso}T00:00:00`).getTime() - Date.now()) / 86_400_000) / 7));

/** "Czy zdążysz do maja?": one square per week, then the modules as a row of pictures, one of them open. */
export default function ModulePlan({ modules, examDate, examLabel, builtWeeks }: Props) {
  const [weeks, setWeeks] = useState(builtWeeks);
  const [open, setOpen] = useState(0);
  useEffect(() => setWeeks(weeksTo(examDate)), [examDate]);

  const spare = weeks - modules.length;
  return (
    <>
      <p className="lead mt-3 max-w-[680px]">
        Do egzaminu pisemnego zostało {weeks} tyg. Masz {modules.length} modułów, po jednym na każdy zakres tematyczny, który sprawdza CKE.{' '}
        {spare > 1 ? `Przy jednym module w tygodniu zostanie Ci jeszcze ${spare} tyg. na próbne matury i powtórkę.` : 'Zacznij od części, które wypadły najsłabiej w próbnym teście.'}
      </p>
      <div aria-hidden="true" className="mt-6 flex gap-1">
        {Array.from({ length: Math.max(weeks, 1) }, (_, i) => (
          <div key={i} className={`h-10 flex-1 rounded-lg ${i < modules.length ? 'bg-primary' : 'bg-primary-tint-2'}`} />
        ))}
      </div>
      <p className="mt-2 flex flex-wrap justify-between gap-x-6 text-base leading-6 text-ink-2">
        <span>Jeden kwadrat to tydzień. Ciemne: moduły, jasne: powtórka</span>
        <strong className="font-semibold text-ink">{examLabel}: egzamin pisemny</strong>
      </p>
      <div className="mt-8 flex flex-col gap-1 overflow-hidden rounded-2xl lg:h-[508px] lg:flex-row">
        {modules.map((m, i) =>
          i === open ? (
            <div key={m.id} className="flex flex-col lg:shrink-0 lg:basis-[400px]">
              <img src={m.image} alt={m.alt} className="block h-64 w-full object-cover object-[50%_40%]" />
              <div className="flex-1 bg-primary-tint px-6 py-5">
                <h3 className="text-2xl leading-8">{m.name}</h3>
                <p className="mt-1">W&nbsp;środku: słuchanie, czytanie, środki językowe, pisanie i&nbsp;trzy zadania ustne. Wszystko w&nbsp;tym zakresie tematycznym.</p>
                {m.free && <p className="mt-2 font-semibold">Ten moduł jest za darmo.</p>}
              </div>
            </div>
          ) : (
            <button key={m.id} type="button" onClick={() => setOpen(i)} className="flex min-w-0 cursor-pointer flex-col bg-hero text-left hover:bg-primary-tint lg:flex-1">
              <img src={m.image} alt="" loading="lazy" className="hidden h-64 w-full object-cover lg:block" style={{ objectPosition: `${m.focus}% 50%` }} />
              <span className="px-6 py-3 text-base leading-6 whitespace-nowrap lg:flex lg:w-full lg:flex-1 lg:items-center lg:px-0 lg:py-4 lg:[writing-mode:vertical-rl]">{m.name}</span>
            </button>
          ),
        )}
      </div>
    </>
  );
}
