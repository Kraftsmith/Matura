import { useEffect, useRef, useState, type CSSProperties } from 'react';

export interface PictureModule {
  id: string;
  name: string;
  image: string;
  alt: string;
  /** Horizontal focus of the picture in the narrow column, in percent. */
  focus: number;
  free: boolean;
}

/**
 * The modules as a row of pictures, one of them open; on a phone the closed ones are rows with a name.
 * On a computer the row waits closed until half of it is on the screen, then a wave runs through the
 * pictures once and the first module opens. The look of every phase is in global.css (`.modules`).
 */
export default function ModulePictures({ modules }: { modules: PictureModule[] }) {
  const [open, setOpen] = useState(0);
  const [phase, setPhase] = useState<'wait' | 'run' | 'done'>('wait');
  const row = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!row.current || !('IntersectionObserver' in window)) { setPhase('done'); return; }
    const seen = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      seen.disconnect();
      setPhase((p) => (p === 'wait' ? 'run' : p));
    }, { threshold: 0.5 });
    seen.observe(row.current);
    return () => seen.disconnect();
  }, []);

  return (
    <div ref={row} data-phase={phase} className="modules mt-8 lg:mt-12">
      {modules.map((m, i) => (
        <div key={m.id} className={i === open ? 'module is-open' : 'module'} style={{ '--focus': m.focus / 100, '--from-end': modules.length - 1 - i } as CSSProperties}>
          <div className="module-picture"><img src={m.image} alt={i === open ? m.alt : ''} loading="lazy" /></div>
          <div className="module-body">
            <div className="module-text">
              <h3 className="text-2xl leading-8 font-semibold">{m.name}</h3>
              <p className="mt-1">W&nbsp;środku: słuchanie, czytanie, środki językowe, pisanie i&nbsp;trzy zadania ustne. Wszystko w&nbsp;tym zakresie tematycznym.</p>
              {m.free && <p className="mt-2 font-semibold">Ten moduł jest za darmo.</p>}
            </div>
          </div>
          <button type="button" aria-expanded={i === open} onClick={() => { setOpen(i); setPhase('done'); }}><span>{m.name}</span></button>
        </div>
      ))}
    </div>
  );
}
