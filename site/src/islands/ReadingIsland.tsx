import React, { useEffect } from 'react';
import { GuestProviders } from '@app/guest/GuestProviders';
import { ReadingView } from '@app/components/reading/ReadingView';
import { allModules } from '@app/data/modulesData';
import { readingSetsByModule } from '@app/data/reading';
import { useProgress } from '@app/useProgress';

export interface ReadingIslandProps {
  moduleId: string;
  /** One set on its own page, /tematy/<id>/czytanie/<setId>. */
  setId?: string;
  allowedModules: string[];
}

/**
 * The cards link with app addresses (#<id>/czytanie/<setId>), and "Kopiuj link" adds one to the page address. On the
 * site such a hash opens the page of that set, or of the section, so the links and copied addresses lead somewhere.
 */
const useSiteAddresses = (moduleId: string) => {
  useEffect(() => {
    const go = () => {
      const [id, section, item, ...rest] = window.location.hash.replace(/^#\/?/, '').split('/');
      if (id !== moduleId || section !== 'czytanie' || rest.length) return;
      if (item && !(readingSetsByModule[moduleId] ?? []).some((s) => s.id === item)) return;
      const target = `/tematy/${moduleId}/czytanie${item ? `/${item}` : ''}`;
      if (target === window.location.pathname.replace(/\/$/, '')) history.replaceState(null, '', window.location.pathname);
      else window.location.assign(target);
    };
    go();
    window.addEventListener('hashchange', go);
    return () => window.removeEventListener('hashchange', go);
  }, [moduleId]);
};

const Inner: React.FC<{ moduleId: string; setId?: string; moduleTitle: string }> = ({ moduleId, setId, moduleTitle }) => {
  const { getModule } = useProgress();
  useSiteAddresses(moduleId);
  return <ReadingView moduleId={moduleId} sets={readingSetsByModule[moduleId] ?? []} setId={setId} moduleTitle={moduleTitle} results={getModule(moduleId).reading} />;
};

/** The Czytanie section of a topic, for a guest on the public site (Spec - Egzamin i luki §13.3). */
export default function ReadingIsland({ moduleId, setId, allowedModules }: ReadingIslandProps) {
  const module = allModules.find((m) => m.id === moduleId);
  if (!module) return null;
  return (
    <GuestProviders allowedModules={allowedModules}>
      <Inner moduleId={moduleId} setId={setId} moduleTitle={module.titlePl} />
    </GuestProviders>
  );
}
