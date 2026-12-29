import React from 'react';
import { ORAL_LANGUAGE, type OralDraft } from '../../exam/oralDraft';
import { COMMUNICATION_MAX, ORAL_LANGUAGE_CRITERIA, type OralTask } from '../../speaking';
import { useSettings } from '../../useSettings';
import { Scale } from './Scale';

const numbers = (max: number) => Array.from({ length: max + 1 }, (_, n) => n);

/** Three tasks and four criteria of the language, each with what the number means. */
export const OralScales: React.FC<{ tasks: OralTask[]; draft: OralDraft; onChange: (fn: (d: OralDraft) => OralDraft) => void }> = ({ tasks, draft, onChange }) => {
  const { t } = useSettings();
  return (
    <div className="divide-y divide-line-soft">
      {tasks.map((task, i) => (
        <Scale
          key={task}
          title={t('oral.taskN', { n: i + 1 })}
          note={t(`oral.name.${task}`)}
          meanings={numbers(COMMUNICATION_MAX).map((n) => t(`oral.task.${n as 0}`))}
          value={draft.tasks[i]}
          onChange={(v) => onChange((d) => ({ ...d, tasks: d.tasks.map((x, j) => (j === i ? v : x)) }))}
        />
      ))}
      {ORAL_LANGUAGE.map((k) => (
        <Scale key={k} title={t(`oral.${k}`)} meanings={numbers(ORAL_LANGUAGE_CRITERIA[k]).map((n) => t(`oral.${k}.${n as 0}`))} value={draft[k]} onChange={(v) => onChange((d) => ({ ...d, [k]: v }))} />
      ))}
    </div>
  );
};
