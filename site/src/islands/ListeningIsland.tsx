import React, { useEffect } from 'react';
import { GuestProviders } from '@app/guest/GuestProviders';
import { ListeningView } from '@app/components/listening/ListeningView';
import { allModules } from '@app/data/modulesData';
import { listeningSetsByModule } from '@app/data/listening';
import { useProgress } from '@app/useProgress';

export interface ListeningIslandProps {
  moduleId: string;
  /** One set on its own page, /tematy/<id>/sluchanie/<setId>. */
  setId?: string;
  allowedModules: string[];
}

/**
 * The cards link with app addresses (#<id>/sluchanie/<setId>), and "Kopiuj link" adds one to the page address. On the
 * site such a hash opens the page of that set, or of the section, so the links and copied addresses lead somewhere.
 */
const useSiteAddresses = (moduleId: string) => {
  useEffect(() => {
    const go = () => {
      const [id, section, item, ...rest] = window.location.hash.replace(/^#\/?/, '').split('/');
      if (id !== moduleId || section !== 'sluchanie' || rest.length) return;
      if (item && !(listeningSetsByModule[moduleId] ?? []).some((s) => s.id === item)) return;
      const target = `/tematy/${moduleId}/sluchanie${item ? `/${item}` : ''}`;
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
  return <ListeningView moduleId={moduleId} sets={listeningSetsByModule[moduleId] ?? []} setId={setId} moduleTitle={moduleTitle} results={getModule(moduleId).listening} />;
};

/** The Słuchanie section of a topic, for a guest on the public site (Spec - Egzamin i luki §13.3). */
export default function ListeningIsland({ moduleId, setId, allowedModules }: ListeningIslandProps) {
  const module = allModules.find((m) => m.id === moduleId);
  if (!module) return null;
  return (
    <GuestProviders allowedModules={allowedModules}>
      <Inner moduleId={moduleId} setId={setId} moduleTitle={module.titlePl} />
    </GuestProviders>
  );
}
