import React from 'react';
import { GuestProviders } from '@app/guest/GuestProviders';
import { ListeningView } from '@app/components/listening/ListeningView';
import { allModules } from '@app/data/modulesData';
import { listeningSetsByModule } from '@app/data/listening';
import { useProgress } from '@app/useProgress';

export interface ListeningIslandProps {
  moduleId: string;
  allowedModules: string[];
}

const Inner: React.FC<{ moduleId: string; moduleTitle: string }> = ({ moduleId, moduleTitle }) => {
  const { getModule } = useProgress();
  return <ListeningView moduleId={moduleId} sets={listeningSetsByModule[moduleId] ?? []} moduleTitle={moduleTitle} results={getModule(moduleId).listening} />;
};

/** The Słuchanie section of a topic, for a guest on the public site (Spec - Egzamin i luki §13.3). */
export default function ListeningIsland({ moduleId, allowedModules }: ListeningIslandProps) {
  const module = allModules.find((m) => m.id === moduleId);
  if (!module) return null;
  return (
    <GuestProviders allowedModules={allowedModules}>
      <Inner moduleId={moduleId} moduleTitle={module.titlePl} />
    </GuestProviders>
  );
}
