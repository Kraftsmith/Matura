import { GuestProviders } from '@app/guest/GuestProviders';
import { RolePlayView } from '@app/components/speaking/RolePlay';
import { allModules } from '@app/data/modulesData';
import { rolePlayByModule } from '@app/data/speaking';

export interface RolePlayIslandProps {
  moduleId: string;
  allowedModules: string[];
}

/** Oral task 1 of a topic, for a guest on the public site (Spec - Egzamin i luki §13.3). */
export default function RolePlayIsland({ moduleId, allowedModules }: RolePlayIslandProps) {
  const module = allModules.find((m) => m.id === moduleId);
  if (!module) return null;
  return (
    <GuestProviders allowedModules={allowedModules}>
      <RolePlayView moduleId={moduleId} moduleTitle={module.titlePl} task={rolePlayByModule[moduleId]} />
    </GuestProviders>
  );
}
