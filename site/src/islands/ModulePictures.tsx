import { useState } from 'react';

export interface PictureModule {
  id: string;
  name: string;
  image: string;
  alt: string;
  /** Horizontal focus of the picture in the narrow column, in percent. */
  focus: number;
  free: boolean;
}

/** The modules as a row of pictures, one of them open; on a phone the closed ones are rows with a name. */
export default function ModulePictures({ modules }: { modules: PictureModule[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="mt-8 flex flex-col gap-1 overflow-hidden rounded-2xl lg:mt-12 lg:h-[508px] lg:flex-row">
      {modules.map((m, i) =>
        i === open ? (
          <div key={m.id} className="flex flex-col lg:shrink-0 lg:basis-[400px]">
            <img src={m.image} alt={m.alt} loading="lazy" className="block h-64 w-full object-cover object-[50%_40%]" />
            <div className="flex-1 bg-primary-tint px-6 py-5">
              <h3 className="text-2xl leading-8 font-semibold">{m.name}</h3>
              <p className="mt-1">W&nbsp;środku: słuchanie, czytanie, środki językowe, pisanie i&nbsp;trzy zadania ustne. Wszystko w&nbsp;tym zakresie tematycznym.</p>
              {m.free && <p className="mt-2 font-semibold">Ten moduł jest za darmo.</p>}
            </div>
          </div>
        ) : (
          <button key={m.id} type="button" onClick={() => setOpen(i)} className="flex min-w-0 cursor-pointer flex-col bg-hero text-left hover:bg-primary-tint lg:flex-1">
            <img src={m.image} alt="" loading="lazy" className="hidden h-64 w-full object-cover lg:block" style={{ objectPosition: `${m.focus}% 50%` }} />
            <span className="px-6 py-3 text-base leading-6 whitespace-nowrap lg:flex lg:w-full lg:flex-1 lg:items-center lg:p-0 lg:pt-4 lg:[writing-mode:vertical-rl]">{m.name}</span>
          </button>
        ),
      )}
    </div>
  );
}
