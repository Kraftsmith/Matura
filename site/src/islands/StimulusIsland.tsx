import { GuestProviders } from '@app/guest/GuestProviders';
import { StimulusView } from '@app/components/speaking/Stimulus';
import { allModules } from '@app/data/modulesData';
import { stimulusByModule } from '@app/data/speaking';

export interface StimulusIslandProps {
  moduleId: string;
  allowedModules: string[];
}

/** Oral task 3 of a topic, for a guest on the public site (Spec - Egzamin i luki §13.3). */
export default function StimulusIsland({ moduleId, allowedModules }: StimulusIslandProps) {
  const module = allModules.find((m) => m.id === moduleId);
  if (!module) return null;
  return (
    <GuestProviders allowedModules={allowedModules}>
      <StimulusView moduleId={moduleId} moduleTitle={module.titlePl} task={stimulusByModule[moduleId]} />
    </GuestProviders>
  );
}
