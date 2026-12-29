import React, { useState } from 'react';
import type { ExamWriting, WritingCheck } from '../../exam/types';
import type { I18nKey } from '../../i18n';
import { useSettings } from '../../useSettings';
import { contentOnlyBelow, maxScore, scoreP, scoreR, type BulletMark } from '../../writing';
import { Button } from '../ui';
import { Scale } from './Scale';

type Mark = number | undefined;
interface Draft {
  /** The four bullets at P; introduction, two elements, conclusion, nothing off the topic at R. */
  content: Mark[];
  /** At R the features of the type, composition and paragraphs; the length is counted. */
  form: Mark[];
  spojnosc: Mark;
  zakres: Mark;
  poprawnosc: Mark;
}

const blank = (n: number): Mark[] => Array.from({ length: n }, () => undefined);
const draftOf = (level: 'P' | 'R', c: WritingCheck | null): Draft => {
  if (!c) return { content: blank(level === 'P' ? 4 : 5), form: blank(level === 'P' ? 0 : 3), spojnosc: undefined, zakres: undefined, poprawnosc: undefined };
  const { spojnosc, zakres, poprawnosc } = c;
  return c.level === 'P' ? { content: c.bullets, form: [], spojnosc, zakres, poprawnosc } : { content: c.content, form: c.form.slice(0, 3), spojnosc, zakres, poprawnosc };
};

const LANGUAGE = ['spojnosc', 'zakres', 'poprawnosc'] as const;
const TITLES: Record<(typeof LANGUAGE)[number], I18nKey> = { spojnosc: 'write.critSpojnosc', zakres: 'write.critZakres', poprawnosc: 'write.critPoprawnosc' };

/** The learner marks the text by the CKE criteria. Nothing is chosen beforehand, so a point is never lost by an oversight. */
export const WritingMarks: React.FC<{ writing: ExamWriting; topicIndex?: 0 | 1; words: number; check: WritingCheck | null; onSave: (check: WritingCheck) => Promise<boolean>; onCancel?: () => void }> = ({ writing, topicIndex = 0, words, check, onSave, onCancel }) => {
  const { t } = useSettings();
  const { level } = writing;
  const [draft, setDraft] = useState(() => draftOf(level, check));
  const [state, setState] = useState<'idle' | 'saving' | 'failed' | 'missing'>('idle');
  const contentOnly = words < contentOnlyBelow[level];
  const set = (patch: (d: Draft) => Partial<Draft>) => {
    setDraft((d) => ({ ...d, ...patch(d) }));
    setState('idle');
  };
  const at = (list: Mark[], i: number, v: number) => list.map((x, j) => (j === i ? v : x));

  const type = writing.level === 'R' ? writing.topics[topicIndex]?.type : undefined;
  const content = writing.level === 'P' ? writing.bullets : [t(`write.introR.${type}` as I18nKey), t('exam.element1'), t('exam.element2'), t('write.conclusion'), t('write.onTopic')];
  const names = level === 'P' ? [t('exam.bullet0'), t('exam.bullet1'), t('exam.bullet2')] : undefined;
  const form = level === 'P' ? [] : [t(`write.featuresR.${type}` as I18nKey), t('write.composition'), t('write.paragraphs')];

  const full = [...draft.content, ...draft.form, ...(contentOnly ? [] : LANGUAGE.map((k) => draft[k]))].every((v) => v !== undefined);
  const nums = (list: Mark[]) => list.map((v) => v ?? 0);
  const language = contentOnly ? { spojnosc: 0, zakres: 0, poprawnosc: 0 } : { spojnosc: draft.spojnosc ?? 0, zakres: draft.zakres ?? 0, poprawnosc: draft.poprawnosc ?? 0 };
  const next: WritingCheck = level === 'P' ? { level, bullets: nums(draft.content), ...language } : { level, content: nums(draft.content), form: [...nums(draft.form), 0], ...language };
  const points = next.level === 'P' ? scoreP({ ...next, bullets: next.bullets as BulletMark[] }, words) : scoreR(next, words);

  const save = async () => {
    if (!full) return setState('missing');
    setState('saving');
    if (!(await onSave(next))) setState('failed');
  };

  return (
    <div className="grid gap-4">
      <div className="divide-y divide-line-soft">
        {content.map((title, i) => (
          <Scale key={i} title={title} names={names} meanings={level === 'P' ? [t('exam.bulletMeans0'), t('exam.bulletMeans1'), t('exam.bulletMeans2')] : [t('exam.contentMeans0'), t('exam.contentMeans1'), t('exam.contentMeans2')]} value={draft.content[i]} onChange={(v) => set((d) => ({ content: at(d.content, i, v) }))} />
        ))}
        {form.map((title, i) => (
          <Scale key={title} title={title} meanings={[t('exam.formMeans0'), t('exam.formMeans1')]} value={draft.form[i]} onChange={(v) => set((d) => ({ form: at(d.form, i, v) }))} />
        ))}
        {!contentOnly &&
          LANGUAGE.map((k) => (
            <Scale key={k} title={t(TITLES[k])} meanings={(k === 'spojnosc' || (k === 'poprawnosc' && level === 'P') ? [0, 1, 2] : [0, 1, 2, 3]).map((n) => t(`exam.${k}.${level}${n}` as I18nKey))} value={draft[k]} onChange={(v) => set(() => ({ [k]: v }))} />
          ))}
      </div>
      {contentOnly && <p className="text-base leading-6">{t(level === 'P' ? 'write.hintContentOnlyP' : 'write.hintContentOnlyR')}</p>}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-line-soft pt-4">
        <p className="mr-auto text-base leading-6">
          {full && (
            <>
              {t('exam.yourMark')} <b className="font-semibold tabular-nums">{t('exam.xOfY', { x: points, y: maxScore[level] })}</b>
            </>
          )}
        </p>
        {onCancel && (
          <Button variant="ghost" onClick={onCancel}>
            {t('exam.cancel')}
          </Button>
        )}
        <Button onClick={() => void save()} disabled={state === 'saving'}>
          {t('exam.saveMark')}
        </Button>
      </div>
      <p role="status" className="text-base leading-6 text-warning empty:hidden">
        {state === 'missing' ? t('exam.markMissing') : state === 'failed' ? t('exam.markFailed') : ''}
      </p>
    </div>
  );
};
