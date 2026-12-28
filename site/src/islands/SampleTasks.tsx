import { useState, type ReactNode } from 'react';
import OptionTask, { type Task } from './OptionTask';

interface Sample extends Task {
  tab: string;
  part: string;
  points: string;
  material: ReactNode;
}

interface Props {
  audio: string;
  /** Points of each part, from examFacts. */
  points: { listening: number; reading: number; language: number; writing: number; oral: number };
}

/** "Jak wyglądają zadania na maturze?": one task from every part of the exam (the texts come from the open topic). */
export default function SampleTasks({ audio, points }: Props) {
  const [tab, setTab] = useState(0);
  const samples: Sample[] = [
    {
      tab: 'Słuchanie', part: 'Rozumienie ze słuchu', points: `${points.listening} punktów za całą część`,
      material: (
        <>
          <p className="mb-4 text-ink-2">Posłuchaj wiadomości. Na maturze każde nagranie usłyszysz dwa razy.</p>
          <audio controls preload="none" src={audio} className="w-full" />
        </>
      ),
      question: 'How will Ola recognise Jack?', questionLang: 'en', optionsLang: 'en',
      options: ['He has long curly hair.', 'He wears glasses.', 'He will be carrying a red bag.'], right: 2,
      why: 'Długie włosy i okulary to przeszłość: „He used to have long hair”, „He doesn’t wear glasses any more”.',
    },
    {
      tab: 'Czytanie', part: 'Rozumienie tekstów pisanych', points: `${points.reading} punktów za całą część`,
      material: (
        <div lang="en" className="space-y-3.5">
          <p className="font-semibold">The Yellow Umbrella</p>
          <p>Gran hadn’t told me much about her old friend. His name was Mr Pratt, he used to be a dancer, and he would be carrying a yellow umbrella.</p>
          <p>So I stood at the station entrance, looking for a small, elegant gentleman with grey hair and a neat suit. That was how I imagined an old dancer.</p>
        </div>
      ),
      question: 'Why didn’t the narrator recognise Mr Pratt at first?', questionLang: 'en', optionsLang: 'en',
      options: ['Gran had given her the wrong description.', 'He was waiting in a different part of the station.', 'He arrived on a later train than she expected.', 'She had expected a man who looked completely different.'], right: 3,
      why: 'Narratorka sama wyobraziła sobie eleganckiego pana w garniturze: „That was how I imagined an old dancer”. Babcia nic o garniturze nie mówiła.',
    },
    {
      tab: 'Środki językowe', part: 'Znajomość środków językowych', points: `${points.language} punktów za całą część`,
      material: (
        <p lang="en" className="text-2xl leading-9">
          <span className="text-ink-2">X:</span> Could you help me for a second?<br />
          <span className="text-ink-2">Y:</span> ________
        </p>
      ),
      question: 'Wybierz brakującą wypowiedź.', questionLang: 'pl', optionsLang: 'en',
      options: ['Thank you, I can manage.', 'With pleasure.', 'Don’t mention it.'], right: 1,
      why: '„With pleasure” to zgoda na prośbę. „I can manage” odrzuca pomoc, a „Don’t mention it” odpowiada na podziękowanie.',
    },
    {
      tab: 'Pisanie', part: 'Wypowiedź pisemna', points: `${points.writing} punktów`,
      material: (
        <>
          <p className="mb-4 text-ink-2">Piszesz e-mail do kolegi z&nbsp;Anglii o&nbsp;tym, że całkowicie zmieniłeś lub zmieniłaś swój wygląd. Fragment wzorcowej odpowiedzi:</p>
          <p lang="en" className="text-xl leading-8">I was bored with seeing the same person in the mirror. Also, I’m going to university next year, so it’s time for a change.</p>
        </>
      ),
      question: 'Który punkt polecenia rozwija ten fragment?', questionLang: 'pl', optionsLang: 'pl',
      options: ['Opisz, jak zmienił się twój wygląd.', 'Wyjaśnij, dlaczego zdecydowałeś lub zdecydowałaś się na zmianę.', 'Przedstaw reakcję bliskich.', 'Poproś o radę w sprawie stroju na studniówkę.'], right: 1,
      why: 'Autor podaje dwa powody: nudę i zbliżające się studia. W swoim tekście musisz odnieść się do wszystkich czterech punktów polecenia i je rozwinąć.',
    },
    {
      tab: 'Mówienie', part: 'Część ustna, opis ilustracji', points: `${points.oral} punktów za cały egzamin ustny`,
      material: <img src="/images/vocab/zywienie-1-cooking.webp" alt="Kobieta w fartuchu miesza zupę w kuchni, obok leżą pokrojone warzywa" className="block h-[270px] w-full rounded-lg object-cover" />,
      question: 'Które zdanie mówi, co teraz dzieje się na ilustracji?', questionLang: 'pl', optionsLang: 'en',
      options: ['A woman cooks soup every day.', 'A woman is cooking soup.', 'A woman has cooked soup.'], right: 1,
      why: 'To, co dzieje się na ilustracji, opisujesz w Present Continuous: „is cooking”. „Cooks every day” mówi o zwyczaju, a „has cooked” o skończonej czynności.',
    },
  ];

  return (
    <>
      <div role="group" aria-label="Część egzaminu" className="no-scrollbar mt-6 flex overflow-x-auto border-b border-line">
        {samples.map((s, i) => (
          <button
            key={s.tab}
            type="button"
            aria-pressed={i === tab}
            onClick={() => setTab(i)}
            className={`cursor-pointer whitespace-nowrap border-b-[3px] px-4 py-3 text-base leading-6 hover:text-primary ${i === tab ? 'border-primary font-semibold' : 'border-transparent'}`}
          >
            {s.tab}
          </button>
        ))}
      </div>
      {/* Every task stays mounted, so an answer is not lost when the tab changes. */}
      {samples.map((s, i) => (
        <div key={s.tab} hidden={i !== tab} className={i === tab ? 'grid gap-8 pt-7 lg:min-h-[392px] lg:grid-cols-2 lg:gap-14' : undefined}>
          <div className="min-w-0">
            <p className="mb-4 text-ink-2"><strong className="font-semibold text-ink">{s.part}</strong> · {s.points}</p>
            {s.material}
          </div>
          <OptionTask task={s} />
        </div>
      ))}
    </>
  );
}
