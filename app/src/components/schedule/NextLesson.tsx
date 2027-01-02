import React from 'react';
import { nextLesson } from '../../schedule';
import { useNow } from '../../useNow';
import { useSchedule } from '../../useSchedule';
import { useSettings } from '../../useSettings';
import { useMoment } from './scheduleFormat';

/** "Następne zajęcia: dziś, 17:00" under the dashboard's title; nothing without a planned lesson ahead. */
export const NextLesson: React.FC = () => {
  const { t } = useSettings();
  const { myLessons } = useSchedule();
  const moment = useMoment();
  const next = nextLesson(myLessons, useNow());
  if (!next) return null;
  return (
    <p className="mt-1 text-base leading-6">
      {t('zaj.nextLabel')}{' '}
      <a href="#zajecia" className="font-semibold text-primary hover:underline">
        {moment(next.startsAt)}
      </a>
    </p>
  );
};
