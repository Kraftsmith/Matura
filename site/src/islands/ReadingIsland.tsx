import React from 'react';
import { GuestProviders } from '@app/guest/GuestProviders';
import { ReadingView } from '@app/components/reading/ReadingView';
import { allModules } from '@app/data/modulesData';
import { readingSetsByModule } from '@app/data/reading';
import { useProgress } from '@app/useProgress';

export interface ReadingIslandProps {
  moduleId: string;
  allowedModules: string[];
}

const Inner: React.FC<{ moduleId: string; moduleTitle: string }> = ({ moduleId, moduleTitle }) => {
  const { getModule } = useProgress();
  return <ReadingView moduleId={moduleId} sets={readingSetsByModule[moduleId] ?? []} moduleTitle={moduleTitle} results={getModule(moduleId).reading} />;
};

/** The Czytanie section of a topic, for a guest on the public site (Spec - Egzamin i luki §13.3). */
export default function ReadingIsland({ moduleId, allowedModules }: ReadingIslandProps) {
  const module = allModules.find((m) => m.id === moduleId);
  if (!module) return null;
  return (
    <GuestProviders allowedModules={allowedModules}>
      <Inner moduleId={moduleId} moduleTitle={module.titlePl} />
    </GuestProviders>
  );
}
