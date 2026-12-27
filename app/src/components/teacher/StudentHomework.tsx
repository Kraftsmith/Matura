import React, { useMemo, useState } from 'react';
import { WORK_GROUPS, boardWorks, worksOf, type BoardWork } from '../../homeworkBoard';
import { assignedAtOf, homeworkItemStatus, workForItem } from '../../homework';
import type { ProgressState } from '../../progress-context';
import type { Homework } from '../../schedule';
import { dayOf, formatDate, formatMoment } from '../../time';
import { useNow } from '../../useNow';
import { useSettings } from '../../useSettings';
import type { ClassStudent } from '../../users';
import { useNotesStrings } from '../notes/notesStrings';
import { useItemParts, useItemResult, useLocale } from '../schedule/scheduleFormat';
import { Button, Card, Chip, SectionTitle, buttonClass } from '../ui';
import { groupTitle } from './workGroups';

const CHECKED_FIRST = 5;

const WorkCard: React.FC<{ work: BoardWork; state: ProgressState | undefined }> = ({ work, state }) => {
  const { t } = useSettings();
  const nt = useNotesStrings();
  const locale = useLocale();
  const parts = useItemParts();
  const result = useItemResult();
  const { homework: hw, studentId } = work;
  const given = hw.students.find((s) => s.id === studentId)?.assignedAt ?? hw.createdAt;
  return (
    <Card as="article" padding="none">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <div>
          <h3 className="text-lg leading-6 font-semibold">{nt('stud.doneOf', { done: work.done, total: work.total })}</h3>
          <p className="text-sm leading-5 text-ink-2">
            {t('hwp.givenShort', { date: formatDate(dayOf(given), locale) })} · {t('hw.due', { date: formatMoment(hw.dueAt, locale) })}
          </p>
        </div>
        <a href={`#zadania/${hw.id}/${studentId}`} className={buttonClass('secondary', 'sm')}>
          {nt('stud.answers')}
        </a>
      </div>
      <ul className="divide-y divide-line-soft border-t border-line-soft px-5">
        {hw.items.map((item) => {
          const status = homeworkItemStatus(item, state, assignedAtOf(hw, item, studentId), hw.ticks[item.id]?.[studentId]);
          const chip = result(item, status, workForItem(item, state), true);
          const { section, title } = parts(item);
          return (
            <li key={item.id} className="flex items-center justify-between gap-3 py-3">
              <div className="min-w-0">
                <p className="text-sm leading-5 text-ink-2">{section}</p>
                <p className="text-base leading-6 whitespace-pre-wrap">{title}</p>
              </div>
              <Chip tone={chip.tone}>{chip.text}</Chip>
            </li>
          );
        })}
      </ul>
    </Card>
  );
};

/** Tab "Zadania domowe": one learner's works by what they wait for, as on the page of all homework. */
export const StudentHomework: React.FC<{ student: ClassStudent; homework: Homework[]; state: ProgressState | undefined }> = ({ student, homework, state }) => {
  const { t } = useSettings();
  const now = useNow();
  const [all, setAll] = useState(false);
  const works = useMemo(() => boardWorks(homework, [student.id], { [student.id]: state }, now), [homework, student.id, state, now]);
  if (works.length === 0) return <p className="text-base leading-6 text-ink-2">{t('hw.none')}</p>;
  return (
    <>
      {WORK_GROUPS.map((group) => {
        const list = worksOf(works, group);
        if (list.length === 0) return null;
        const cut = group === 'checked' && !all && list.length > CHECKED_FIRST;
        return (
          <section key={group} className="grid gap-4">
            <SectionTitle title={t(groupTitle[group])} />
            {(cut ? list.slice(0, CHECKED_FIRST) : list).map((w) => (
              <WorkCard key={w.homework.id} work={w} state={state} />
            ))}
            {cut && (
              <Button variant="secondary" size="sm" className="justify-self-start" onClick={() => setAll(true)}>
                {t('hwp.older')}
              </Button>
            )}
          </section>
        );
      })}
    </>
  );
};
