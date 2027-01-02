import { useCallback } from 'react';
import { describeTarget, parseTarget, type TargetLabel } from '../../courseTargets';
import { homeworkProgress, type ItemStatus, type ItemWork } from '../../homework';
import { EXERCISE_PASS_SCORE } from '../../progress-context';
import { countWords } from '../../progressSummary';
import { isSpeakingSection } from '../../routing';
import type { ChipTone } from '../ui';
import { pluralForm, type I18nKey } from '../../i18n';
import type { HomeworkItem, Lesson, LessonStatus, Participant } from '../../schedule';
import { clockOf, dayOf, formatDate, formatMoment, today } from '../../time';
import { useProgress } from '../../useProgress';
import { useSettings } from '../../useSettings';

export const useLocale = () => {
  const { uiLang } = useSettings();
  return uiLang === 'en' ? 'en-GB' : 'pl-PL';
};

/** "dziś, 19:00", or the day with its date. */
export const useMoment = () => {
  const { t } = useSettings();
  const locale = useLocale();
  return (iso: string) => (dayOf(iso) === today() ? `${t('dash.today')}, ${clockOf(iso)}` : formatMoment(iso, locale));
};

export type TFunction = ReturnType<typeof useSettings>['t'];
type LabelItem = NonNullable<TargetLabel['item']>;

/** "Present Continuous (Kiedy używamy, rozszerzony)": the name without its number or kind. */
export const itemText = (t: TFunction, { text, textKey, notes = [] }: LabelItem): string => {
  const name = textKey ? t(textKey) : text;
  return notes.length > 0 ? `${name} (${notes.map((n) => (typeof n === 'string' ? n : t(n.key))).join(', ')})` : name;
};

/** "Ćwiczenie 2 · Reakcje i opinie o ludziach" */
export const itemName = (t: TFunction, item: LabelItem): string => [item.key && t(item.key, { n: item.n ?? '' }), itemText(t, item)].filter(Boolean).join(' · ');

/** "Arkusz 1 (poziom podstawowy)": both levels have a paper 1. */
export const freePaperNames = (t: TFunction, papers: { id: string; free: boolean }[]): string =>
  papers
    .filter((p) => p.free)
    .map((p) => `${t('exam.paper', { n: Number(p.id.slice(1)) })} (${t(p.id[0] === 'r' ? 'exam.level.R' : 'exam.level.P')})`)
    .join(', ');

/** "Człowiek · Słownictwo · A rollercoaster of emotions", or the item's own text. */
export const useItemLabel = () => {
  const { t } = useSettings();
  return useCallback(
    (item: Pick<HomeworkItem, 'kind' | 'target' | 'text'>): string => {
      if (item.kind === 'text' || !item.target) return item.text;
      const target = parseTarget(item.target);
      const label = target && describeTarget(target);
      if (!label) return t('hw.unknownPage');
      const parts = [label.topic, t(label.section)];
      if (label.item) parts.push(itemName(t, label.item));
      return parts.filter(Boolean).join(' · ');
    },
    [t],
  );
};

/** Names that need what stands before them: "Test, zadanie 4", "Pytanie 2", an exercise that is named like its rule. */
const NUMBERED: I18nKey[] = ['hw.testTaskN', 'hw.questionN', 'unit.exerciseOne'];

/** The same in two pieces: "Środki językowe" and "Reakcje i opinie o ludziach"; a whole page is named by its module. */
export const useItemParts = () => {
  const { t } = useSettings();
  return useCallback(
    (item: Pick<HomeworkItem, 'kind' | 'target' | 'text'>): { section: string; title: string } => {
      if (item.kind === 'text' || !item.target) return { section: t('hw.ownTask'), title: item.text };
      const target = parseTarget(item.target);
      const label = target && describeTarget(target);
      if (!label) return { section: t('hw.titlePlural'), title: t('hw.unknownPage') };
      const section = t(label.section);
      if (!label.item) return { section: isSpeakingSection(target.section) ? t('unit.section.speaking') : label.topic, title: section };
      const { key, n } = label.item;
      const text = itemText(t, label.item);
      const name = key && (NUMBERED.includes(key) || !text) ? [t(key, { n: n ?? '' }), text].filter(Boolean).join(': ') : text;
      return { section, title: name };
    },
    [t],
  );
};

/** What came of an item in one chip: "4 z 5", "103 słowa", "zaznaczył uczeń", "zaczęte". */
export const useItemResult = () => {
  const { t } = useSettings();
  return useCallback(
    (item: Pick<HomeworkItem, 'kind'>, s: ItemStatus, work: ItemWork | undefined, teacher: boolean): { text: string; tone: ChipTone } => {
      const { evidence } = s;
      const passTone = (percent: number): ChipTone => (percent >= EXERCISE_PASS_SCORE ? 'success' : 'warning');
      if (item.kind === 'link') {
        if (evidence.revealed) return { text: t(teacher ? 'hwp.keySeen' : 'work.revealed'), tone: 'warning' };
        if (evidence.kind === 'essay' && work?.text) {
          const n = countWords(work.text);
          const form = pluralForm(n);
          return { text: t(form === 'One' ? 'work.wordsOne' : form === 'Few' ? 'work.wordsFew' : 'work.words', { n }), tone: 'neutral' };
        }
        if (evidence.kind === 'deck' && evidence.score) return { text: t('hw.mastered', { k: evidence.score.value, n: evidence.score.of ?? 0 }), tone: 'neutral' };
        // Of an exercise not answered to the end there is no result yet: the saved one from an earlier try, or none.
        if (work?.score && !work.score.partial) return { text: t('hwp.countOf', { done: work.score.correct, total: work.score.total }), tone: passTone((100 * work.score.correct) / work.score.total) };
        if (evidence.at && evidence.score?.unit === 'percent') return { text: `${evidence.score.value}%`, tone: passTone(evidence.score.value) };
        if (evidence.at && evidence.score) return { text: t('hwp.countOf', { done: evidence.score.value, total: evidence.score.of ?? 0 }), tone: 'neutral' };
      }
      if (s.state === 'done') return { text: s.tick && teacher ? t(s.tick.by === 'teacher' ? 'hw.byTeacher' : 'hw.byStudent') : t('hw.done'), tone: 'neutral' };
      return { text: t(work ? 'hw.started' : 'hwp.notDone'), tone: 'neutral' };
    },
    [t],
  );
};

export const statusKey: Record<LessonStatus, I18nKey> = { planned: 'lesson.planned', held: 'lesson.held', cancelled: 'lesson.cancelled', moved: 'lesson.moved' };

/** "Maria", "Maria, Evgeny", "Maria, Evgeny +2". */
export const namesOf = (participants: Participant[], max = 2): string => {
  const names = participants.map((p) => p.name);
  return names.length <= max ? names.join(', ') : `${names.slice(0, max).join(', ')} +${names.length - max}`;
};

/** "Zajęcia grupowe · 3 osoby" for a learner, who does not see who else comes. */
export const useGroupLabel = () => {
  const { t } = useSettings();
  return useCallback((n: number) => t('lesson.group', { people: t(pluralForm(n) === 'Few' ? 'lesson.peopleFew' : 'lesson.peopleMany', { n }) }), [t]);
};

/** The score part of an item line: "8/10", "72%", "140 słów", "Opanowane: 12 / 40". */
export const useEvidenceText = () => {
  const { t } = useSettings();
  const locale = useLocale();
  return useCallback(
    (s: ItemStatus): string[] => {
      const bits: string[] = [];
      const { evidence } = s;
      if (evidence.score) {
        if (evidence.kind === 'deck') bits.push(t('hw.mastered', { k: evidence.score.value, n: evidence.score.of ?? 0 }));
        else if (evidence.kind === 'task') bits.push(t(evidence.score.value > 0 ? 'work.correct' : 'work.wrong'));
        else if (evidence.score.unit === 'percent') bits.push(`${evidence.score.value}%`);
        else if (evidence.score.unit === 'words') bits.push(evidence.score.of ? t('hw.wordsOf', { n: evidence.score.value, min: evidence.score.of }) : t('work.words', { n: evidence.score.value }));
        else bits.push(`${evidence.score.value}/${evidence.score.of ?? 0}`);
      }
      if (evidence.revealed) bits.push(t('hw.withHint'));
      if (s.earlier && evidence.at) bits.push(t('hw.earlier', { date: formatDate(dayOf(evidence.at), locale) }));
      if (s.tick) bits.push(t(s.tick.by === 'teacher' ? 'hw.byTeacher' : 'hw.byStudent'));
      return bits;
    },
    [t, locale],
  );
};

/** The homework line of a lesson card: learners done of all for a group, items done of all for one learner. */
export const useHomeworkLine = () => {
  const { t } = useSettings();
  const locale = useLocale();
  const { allStates } = useProgress();
  return useCallback(
    (lesson: Lesson): string | undefined => {
      const hw = lesson.homework[0];
      if (!hw) return undefined;
      const date = formatDate(dayOf(hw.dueAt), locale);
      if (hw.students.length === 1) {
        const p = homeworkProgress(hw, hw.students[0].id, allStates[hw.students[0].id]);
        return t('cal.hwLine', { done: p.done, total: p.total, date });
      }
      const done = hw.students.filter((s) => homeworkProgress(hw, s.id, allStates[s.id]).complete).length;
      return t('cal.hwLine', { done, total: hw.students.length, date });
    },
    [t, locale, allStates],
  );
};
