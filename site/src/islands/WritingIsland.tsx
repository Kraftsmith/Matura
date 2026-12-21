import { GuestProviders } from '@app/guest/GuestProviders';
import { WritingTrainerView } from '@app/components/WritingTrainerView';
import { allModules } from '@app/data/modulesData';
import { writingPromptsByModule } from '@app/data/writingPrompts';

export interface WritingIslandProps {
  moduleId: string;
  allowedModules: string[];
}

/** Wypowiedź pisemna of a topic, for a guest on the public site: the P task, then the R task where there is one. */
export default function WritingIsland({ moduleId, allowedModules }: WritingIslandProps) {
  const module = allModules.find((m) => m.id === moduleId);
  if (!module) return null;
  return (
    <GuestProviders allowedModules={allowedModules}>
      <div className="grid gap-12">
        {(writingPromptsByModule[moduleId] ?? []).map((p) => (
          <WritingTrainerView key={p.id} moduleId={moduleId} prompt={p} moduleTitle={module.titlePl} />
        ))}
      </div>
    </GuestProviders>
  );
}
