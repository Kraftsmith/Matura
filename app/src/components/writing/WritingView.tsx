import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import type { WritingPrompt } from '../../types';
import { useSettings } from '../../useSettings';
import { useLevelFilter } from '../../useLevelFilter';
import { splitByLevel } from '../../levelFilter';
import { SectionTitle } from '../ui';
import { FoldedLevel, LevelFilter } from '../LevelFilter';
import { WritingTrainerView } from '../WritingTrainerView';

interface WritingViewProps {
  moduleId: string;
  prompts: WritingPrompt[];
  /** When set, only this task is shown: its own page, the one to send as homework. */
  promptId?: string;
  moduleTitle: string;
}

/** The "Pisanie" tab: the P task and, where there is one, the R task, filtered by the learner's level (§6.2, §11). */
export const WritingView: React.FC<WritingViewProps> = ({ moduleId, prompts, promptId, moduleTitle }) => {
  const { t } = useSettings();
  const [level, setLevel] = useLevelFilter();
  const sectionRoute = `${moduleId}/pisanie`;
  const focused = prompts.find((p) => p.id === promptId);
  const bothLevels = prompts.some((p) => p.level === 'P') && prompts.some((p) => p.level === 'R');
  const { shown, folded } = splitByLevel(prompts, bothLevels ? level : 'all');

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [promptId]);

  const card = (p: WritingPrompt) => <WritingTrainerView key={p.id} moduleId={moduleId} prompt={p} moduleTitle={moduleTitle} />;

  return (
    <div className="grid gap-8 py-6">
      <SectionTitle title={`${t('write.title')}: ${moduleTitle}`} description={t('write.desc')} />
      {focused ? (
        <div className="grid gap-4">
          {prompts.length > 1 && (
            <a href={`#${sectionRoute}`} className="inline-flex items-center gap-1.5 justify-self-start text-sm font-semibold text-primary hover:underline">
              <ArrowLeft className="h-4 w-4" />
              {t('write.all')} ({prompts.length})
            </a>
          )}
          {card(focused)}
        </div>
      ) : (
        <>
          {bothLevels && <LevelFilter value={level} onChange={setLevel} />}
          <div className="grid gap-12">{shown.map(card)}</div>
          <FoldedLevel count={folded.length}>{folded.map(card)}</FoldedLevel>
        </>
      )}
    </div>
  );
};
