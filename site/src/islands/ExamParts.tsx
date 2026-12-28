import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Check, Clock, Mic, X } from 'lucide-react';

interface Props {
  /** Points of each part, from examFacts. */
  points: { listening: number; reading: number; language: number; writing: number; oral: number };
  /** The line under the list: what it takes to pass. */
  passLine: string;
}

const label = 'mb-2 text-[15px] leading-[22px] font-semibold text-ink-2';

/** The white sheet with the learner's task, and what the service says about it underneath. */
function Scene({ sheet, children }: { sheet: ReactNode; children: ReactNode }) {
  return (
    <>
      <div className="flex-1 rounded-2xl bg-surface p-5 shadow-card sm:px-10 sm:py-9">{sheet}</div>
      <div className="part-late px-1 pt-5 sm:px-10 sm:pt-6">{children}</div>
    </>
  );
}

function Answer({ right = true, note, className = '', children }: { right?: boolean; note?: string; className?: string; children: ReactNode }) {
  const Icon = right ? Check : X;
  return (
    <div className={`flex items-center gap-3 rounded-lg px-4 py-3 leading-6 font-medium ${className}`}>
      <span className={`grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full text-white ${right ? 'bg-primary' : 'bg-warning'}`}>
        <Icon className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        <span lang="en">{children}</span>
        {note && <span className="shrink-0 text-[15px] font-normal text-ink-2">{note}</span>}
      </span>
    </div>
  );
}

const levels = ['nie ma', 'odniosłem się', 'rozwinąłem'];
const bullets: [string, number][] = [['zmiana wyglądu', 2], ['powód zmiany', 2], ['reakcja bliskich', 1], ['prośba o radę', 2]];

/**
 * "Po każdym zadaniu wiesz, co poprawić": the five parts of the exam and what the learner sees after a task
 * in each (the texts come from the open module). The parts change by themselves while the section is on
 * screen, until the learner picks one or clicks the panel: from then on nothing moves on its own.
 */
export default function ExamParts({ points, passLine }: Props) {
  const [part, setPart] = useState(0);
  const [auto, setAuto] = useState(true);
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!root.current) return;
    const observer = new IntersectionObserver((entries) => setSeen(entries[entries.length - 1]!.isIntersecting), { rootMargin: '-25% 0px' });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  /* On a phone the list is a row that scrolls sideways: keep the open part in it (the page itself stays put). */
  useEffect(() => {
    const row = list.current;
    const item = row?.children[part] as HTMLElement | undefined;
    if (row && item && row.scrollWidth > row.clientWidth) row.scrollTo({ left: item.offsetLeft - 24 });
  }, [part]);

  const parts: { name: string; points: number; text: string; scene: ReactNode }[] = [
    {
      name: 'Słuchanie', points: points.listening, text: 'Czytasz transkrypcję i\u00a0widzisz zdanie, które dało odpowiedź.',
      scene: (
        <Scene
          sheet={<>
            <p className={label}>Transkrypcja, wypowiedź 1</p>
            <p lang="en" className="text-lg leading-[1.6] sm:text-2xl sm:leading-[1.6]">Then one day my computer broke just before an important deadline, and he stayed late to help me fix it. We talked for hours. It turned out he was just very shy. <mark>I was completely mistaken about him</mark>, and now he is one of my closest colleagues.</p>
          </>}
        >
          <Answer className="bg-surface">A. This person admits that their first opinion of someone was wrong.</Answer>
          <p className="mt-3.5 text-ink-2">Mówiąca uznała kolegę za niegrzecznego, a&nbsp;potem okazało się, że jest nieśmiały.</p>
        </Scene>
      ),
    },
    {
      name: 'Czytanie', points: points.reading, text: 'Widzisz w\u00a0tekście miejsce, z\u00a0którego wynika odpowiedź.',
      scene: (
        <Scene
          sheet={<>
            <p lang="en" className={label}>The Yellow Umbrella</p>
            <p lang="en" className="text-lg leading-[1.6] sm:text-2xl sm:leading-[1.6]">So I stood at the station entrance, <mark>looking for a small, elegant gentleman with grey hair and a neat suit. That was how I imagined an old dancer.</mark> Trains came and went. A businessman hurried past, then a family with three noisy children.</p>
          </>}
        >
          <p lang="en" className="mb-3 font-semibold">Why didn’t the narrator recognise Mr Pratt at first?</p>
          <Answer className="bg-surface">D. She had expected a man who looked completely different.</Answer>
          <p className="mt-3.5 text-ink-2">Narratorka sama wyobraziła sobie eleganckiego starszego pana w&nbsp;garniturze. Babcia nic o&nbsp;garniturze nie mówiła.</p>
        </Scene>
      ),
    },
    {
      name: 'Środki językowe', points: points.language, text: 'Widzisz błąd i\u00a0czytasz, dlaczego pasuje inna odpowiedź.',
      scene: (
        <Scene
          sheet={<>
            <p className={label}>Dobierz reakcję</p>
            <p lang="en" className="mb-7 text-[28px] leading-9 font-medium sm:text-4xl sm:leading-[44px]">Could you help me for a&nbsp;second?</p>
            <div className="grid gap-2.5">
              <Answer right={false} note="Twoja odpowiedź" className="bg-warning-tint sm:py-5 sm:text-xl">Don’t mention it.</Answer>
              <Answer note="Poprawna" className="bg-primary-tint sm:py-5 sm:text-xl">With pleasure.</Answer>
            </div>
          </>}
        >
          <p className="text-ink-2">„With pleasure” (z&nbsp;przyjemnością) to zgoda na prośbę. „Don’t mention it” to odpowiedź na podziękowanie: „Nie ma za co”.</p>
        </Scene>
      ),
    },
    {
      name: 'Pisanie', points: points.writing, text: 'Oceniasz swój tekst jak egzaminator i\u00a0porównujesz go z\u00a0wzorem.',
      scene: (
        <Scene
          sheet={<>
            <p className={label}>Sprawdź się jak egzaminator: treść</p>
            <ul>
              {bullets.map(([name, level]) => (
                <li key={name} className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 sm:mt-[26px]">
                  <span className="text-lg leading-6 sm:text-xl sm:leading-6">{name}</span>
                  <span className="inline-flex rounded-lg bg-page p-[3px]">
                    {levels.map((text, i) => (
                      <span key={text} className={`rounded-md px-2 py-[5px] text-sm leading-5 sm:px-3 sm:text-[15px] ${i === level ? 'bg-primary font-medium text-white' : 'text-ink-2'}`}>{text}</span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </>}
        >
          <p className={label}>Wzór odpowiedzi</p>
          <p lang="en">Guess what? I’ve completely changed my look! Last Saturday I went to the hairdresser’s and had my long hair cut really short.</p>
        </Scene>
      ),
    },
    {
      name: 'Mówienie', points: points.oral, text: 'Mówisz na czas, nagrywasz się i\u00a0porównujesz z\u00a0wzorem.',
      scene: (
        <>
          <div className="relative min-h-72 flex-1 overflow-hidden rounded-2xl">
            <img src="/images/matura_04_family.webp" alt="Dwie osoby gotują razem w kuchni" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_40%]" />
            <div className="absolute bottom-4 left-4 flex items-center gap-4 rounded-xl bg-surface py-3 pr-3 pl-4 sm:bottom-5 sm:left-5 sm:gap-7 sm:py-3.5 sm:pr-4 sm:pl-5">
              <span className="flex items-center gap-3 text-2xl leading-none font-medium tabular-nums sm:text-[32px]"><Clock className="h-6 w-6" aria-hidden="true" />3:00</span>
              <span className="inline-flex h-11 items-center gap-2.5 rounded-lg bg-primary px-4 text-base font-semibold text-white"><Mic className="h-[18px] w-[18px]" aria-hidden="true" />Nagraj się</span>
            </div>
          </div>
          <div className="part-late px-1 pt-5 sm:px-10 sm:pt-6">
            <p className={label}>Wzorcowa wypowiedź</p>
            <p lang="en">The man is wearing fashionable spectacles and a navy apron, and he is holding a spoon to taste the dish.</p>
          </div>
        </>
      ),
    },
  ];

  return (
    <div ref={root} className="mt-8 flex flex-col gap-5 lg:mt-12 lg:flex-row lg:gap-10 xl:gap-14">
      <div className="flex min-w-0 flex-col lg:w-[300px] lg:shrink-0 xl:w-[344px]">
        <ul ref={list} className="no-scrollbar relative flex gap-6 overflow-x-auto lg:-mt-3.5 lg:block lg:overflow-visible">
          {parts.map((p, i) => {
            const on = i === part;
            return (
              <li key={p.name} className="group relative shrink-0 py-3 lg:py-3.5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className={`text-lg leading-7 font-medium lg:text-2xl lg:leading-[34px] xl:text-[28px] ${on ? 'text-primary' : 'group-hover:text-primary'}`}>
                    {/* The button covers the whole row, so the points and the sentence are clickable too. */}
                    <button type="button" aria-pressed={on} onClick={() => { setPart(i); setAuto(false); }} className="cursor-pointer whitespace-nowrap after:absolute after:inset-0">{p.name}</button>
                  </h3>
                  <span className="hidden shrink-0 text-ink-2 lg:inline">{p.points} punktów</span>
                </div>
                <div className={`part-text hidden lg:grid ${on ? 'is-open' : ''}`} aria-hidden={!on}>
                  <p className="text-ink-2"><span className="block pt-1.5">{p.text}</span></p>
                </div>
                {on && (auto
                  ? <span aria-hidden="true" className="part-line" style={{ animationPlayState: seen ? 'running' : 'paused' }} onAnimationEnd={() => setPart((part + 1) % parts.length)} />
                  : <span aria-hidden="true" className="part-line lg:hidden" style={{ animation: 'none' }} />)}
              </li>
            );
          })}
        </ul>
        <p className="mt-3 min-h-14 text-ink-2 sm:min-h-0 lg:hidden"><strong className="font-semibold text-ink">{parts[part]!.points} punktów.</strong> {parts[part]!.text}</p>
        <p className="mt-auto hidden pt-6 text-ink-2 lg:block">{passLine}</p>
      </div>
      {/* The scenes lie on top of each other, so the panel has the height of the tallest and never jumps. */}
      <div onClick={() => setAuto(false)} className="grid min-w-0 flex-1 rounded-[28px] bg-primary-tint p-3 pb-6 sm:p-6 sm:pb-8 lg:min-h-[560px]">
        {parts.map((p, i) => (
          <div key={p.name} className={`part-scene col-start-1 row-start-1 flex min-w-0 flex-col ${i === part ? 'is-on' : 'invisible'}`}>{p.scene}</div>
        ))}
      </div>
      <p className="text-ink-2 lg:hidden">{passLine}</p>
    </div>
  );
}
