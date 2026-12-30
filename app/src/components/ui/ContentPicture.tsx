import React, { useEffect, useRef, useState } from 'react';
import { ImageOff } from 'lucide-react';
import { useSettings } from '../../useSettings';

/** A picture of the content. A file that is not there yet shows a placeholder with its description, never a broken image. */
export const ContentPicture: React.FC<React.ComponentProps<'img'> & { alt: string }> = ({ alt, className = '', ...rest }) => {
  const { t } = useSettings();
  const ref = useRef<HTMLImageElement>(null);
  const [missing, setMissing] = useState(false);
  // On the site the picture may have failed before React took the page over.
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth === 0 && img.getAttribute('src')) setMissing(true);
  }, []);
  if (!missing) return <img ref={ref} {...rest} alt={alt} className={className} onError={() => setMissing(true)} />;
  return (
    <div className={`grid place-content-center gap-1 bg-hero p-3 text-center ${className}`}>
      <ImageOff className="mx-auto h-5 w-5 text-ink-3" aria-hidden />
      <span className="text-sm leading-5 font-semibold text-ink-2">{t('speak.imageSoon')}</span>
      <span className="text-sm leading-5 text-ink-2">{alt}</span>
    </div>
  );
};
