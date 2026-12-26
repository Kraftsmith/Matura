import React, { useEffect } from 'react';
import type { Flashcard, MaturaModule, TensePart, TestPassage, TestQuestion } from '../../types';
import type { UnitPlace } from '../../units';
import { blockAnchor, unitDeck } from '../../units';
import { pictureOf } from '../../pictureAnchors';
import { languageUseExercisesByModule } from '../../data/languageUseExercises';
import { listeningSetsByModule } from '../../data/listening';
import { readingSetsByModule } from '../../data/reading';
import { rolePlayByModule, stimulusByModule } from '../../data/speaking';
import { vocabularyTextsByModule } from '../../data/vocabularyTexts';
import { writingPromptsByModule } from '../../data/writingPrompts';
import { defaultLevelFilter, splitByLevel } from '../../levelFilter';
import { useFlashcardDialog } from '../../useAddFlashcard';
import { useSettings } from '../../useSettings';
import { useUser } from '../../useUser';
import { LessonBar } from '../LessonBar';
import { FoldedLevel } from '../LevelFilter';
import { SelectionCardBar } from '../SelectionCardBar';
import { Callout } from '../ui';
import { LanguageUseBlock } from './LanguageUseBlock';
import { QuestionSet, type TestRun } from './QuestionSet';
import { RuleBlock } from './RuleBlock';
import { PictureBlock, RolePlayBlock, StimulusBlock } from './SpeakingBlocks';
import { TenseBlock } from './TenseBlock';
import { tenseParts } from '../../units';
import { ListeningBlock, ReadingBlock, TextBlock } from './TextBlocks';
import { VocabularySection } from './VocabularySection';
import { WritingBlock } from './WritingBlock';

/** One thing on the page: a task, a rule with the questions on it, or the questions of the lesson. */
interface Block {
  key: string;
  level: 'P' | 'R';
  /** Exercises in it: they are numbered through the page. */
  exercises: number;
  render: (firstNumber: number) => React.ReactNode;
}

interface QuestionGroup {
  passage?: TestPassage;
  questions: TestQuestion[];
}

/** Questions on one text stand together; the ones without a text make one exercise after them. */
const groupQuestions = (questions: TestQuestion[], passages: TestPassage[] = []): QuestionGroup[] =>
  [
    ...passages.map((passage) => ({ passage, questions: questions.filter((q) => q.passageId === passage.id) })),
    { questions: questions.filter((q) => !passages.some((p) => p.id === q.passageId)) },
  ].filter((g) => g.questions.length > 0);

interface UnitSectionPageProps {
  module: MaturaModule;
  place: UnitPlace;
  /** The module's deck of this user. */
  deck: Flashcard[];
  onScoreSave: (score: number) => void;
}

/** A section of a lesson: all its tasks one after another (§5.5). */
export const UnitSectionPage: React.FC<UnitSectionPageProps> = ({ module, place, deck, onScoreSave }) => {
  const { t } = useSettings();
  const { user } = useUser();
  const { lessonStudent, chooseStudent } = useFlashcardDialog();
  const { unit, section, focus } = place;
  const moduleId = module.id;
  const isTeacher = user.role === 'teacher';
  const filter = defaultLevelFilter(user.role, user.level);

  // The address of a task opens the page at that task; a folded one is opened first.
  const target = focus?.target;
  const question = focus?.question;
  const cardId = focus?.cardId;
  useEffect(() => {
    const el = (question && document.getElementById(question)) || (target && document.getElementById(blockAnchor(target)));
    if (!el) {
      window.scrollTo({ top: 0 });
      return;
    }
    for (let fold = el.closest('details'); fold; fold = fold.parentElement?.closest('details') ?? null) fold.open = true;
    el.scrollIntoView({ block: 'start' });
  }, [unit.id, section, target, question, cardId]);

  // The run whose score is the score of the module test: the same tasks as on the test's own page.
  const { shown, folded: foldedTasks } = splitByLevel(module.testQuestions, filter);
  const run: TestRun = { moduleId, runTasks: foldedTasks.length ? shown : module.testQuestions, onScoreSave };

  const targets = unit.sections[section].map((address) => address.split('/'));
  const questionsOf = (match: (q: TestQuestion) => boolean) =>
    targets.flatMap(([, kind, item, id]) => {
      const q = kind === 'gramatyka' && item === 'test' ? module.testQuestions.find((x) => x.id === id) : undefined;
      return q && match(q) ? [q] : [];
    });
  const sets = (questions: TestQuestion[], first: number) => groupQuestions(questions, module.testPassages).map((g, i) => <QuestionSet key={g.questions[0].id} {...run} number={first + i} passage={g.passage} questions={g.questions} />);

  /** For a basic-level learner the R questions go into a set of their own, folded with the other R tasks. */
  const byLevel = (questions: TestQuestion[]) => (filter === 'P' ? splitByLevel(questions, 'P') : { shown: questions, folded: [] });

  const blocks: Block[] = targets.flatMap(([, kind, item]): Block[] => {
    const single = (level: 'P' | 'R', exercises: number, render: Block['render']): Block[] => [{ key: `${kind}/${item ?? ''}`, level, exercises, render }];
    if (kind === 'opis-foto') return single('P', 0, () => <PictureBlock moduleId={moduleId} data={pictureOf(module, item)} question={question} />);
    if (kind === 'rola') {
      const task = rolePlayByModule[moduleId];
      return task ? single('P', 0, () => <RolePlayBlock moduleId={moduleId} task={task} />) : [];
    }
    if (kind === 'material') {
      const task = stimulusByModule[moduleId];
      return task ? single('P', 0, () => <StimulusBlock moduleId={moduleId} task={task} />) : [];
    }
    if (kind === 'srodki') {
      const exercise = languageUseExercisesByModule[moduleId]?.find((e) => e.id === item);
      return exercise ? single(exercise.level, 1, (n) => <LanguageUseBlock moduleId={moduleId} exercise={exercise} number={n} />) : [];
    }
    if (kind === 'slownictwo') {
      const text = vocabularyTextsByModule[moduleId]?.find((x) => x.id === item);
      return text ? single(text.level, 1, (n) => <TextBlock moduleId={moduleId} text={text} number={n} />) : [];
    }
    if (kind === 'czytanie') {
      const set = readingSetsByModule[moduleId]?.find((s) => s.id === item);
      return set ? single(set.level, 1, (n) => <ReadingBlock moduleId={moduleId} set={set} number={n} />) : [];
    }
    if (kind === 'sluchanie') {
      const set = listeningSetsByModule[moduleId]?.find((s) => s.id === item);
      return set ? single(set.level, 0, () => <ListeningBlock moduleId={moduleId} set={set} />) : [];
    }
    if (kind === 'pisanie') {
      const prompt = writingPromptsByModule[moduleId]?.find((p) => p.id === item);
      return prompt ? single(prompt.level, 0, () => <WritingBlock moduleId={moduleId} prompt={prompt} />) : [];
    }
    const rule = kind === 'gramatyka' ? module.grammarRules.find((r) => r.id === item) : undefined;
    if (!rule) return [];
    const checks = questionsOf((q) => q.grammarRef?.ruleId === rule.id);
    const { shown: main, folded } = rule.level === 'R' ? { shown: checks, folded: [] } : byLevel(checks);
    const extra: Block[] = folded.length
      ? [{ key: `${rule.id}-r`, level: 'R', exercises: groupQuestions(folded, module.testPassages).length, render: (n) => <div className="grid gap-4"><h2 className="text-2xl leading-8 font-semibold text-ink">{rule.lessonTitle ?? rule.title}</h2>{sets(folded, n)}</div> }]
      : [];
    const target = `${moduleId}/gramatyka/${rule.id}`;
    const level = rule.level === 'R' ? 'R' : 'P';
    const { tense } = rule;
    if (tense) {
      // The exercises on a tense stand after the parts of its page they check (§5.9).
      const parts = tenseParts(tense).filter((part) => main.some((q) => q.grammarRef?.part === part));
      const exercise = (part: TensePart, first: number) =>
        parts.includes(part) && <QuestionSet {...run} number={first + parts.indexOf(part)} questions={main.filter((q) => q.grammarRef?.part === part)} />;
      return [{ key: rule.id, level, exercises: parts.length, render: (n) => <TenseBlock target={target} title={rule.title} tense={tense} exercise={(part) => exercise(part, n)} /> }, ...extra];
    }
    return [
      {
        key: rule.id,
        level,
        exercises: groupQuestions(main, module.testPassages).length,
        render: (n) => (
          <div className="grid gap-5">
            <RuleBlock target={target} rule={rule} />
            {sets(main, n)}
          </div>
        ),
      },
      ...extra,
    ];
  });

  if (section === 'use-of-english') {
    const { shown: main, folded } = byLevel(questionsOf(() => true));
    for (const [level, questions] of [['P', main], ['R', folded]] as const)
      if (questions.length)
        blocks.push({
          key: `questions-${level}`,
          level,
          exercises: groupQuestions(questions, module.testPassages).length,
          render: (n) => (
            <section className="grid gap-6">
              <h2 className="text-2xl leading-8 font-semibold text-ink">{t('unit.testTasks')}</h2>
              {sets(questions, n)}
            </section>
          ),
        });
  }

  const main = filter === 'P' ? blocks.filter((b) => b.level !== 'R') : blocks;
  const extended = filter === 'P' ? blocks.filter((b) => b.level === 'R') : [];
  const numbers = new Map<string, number>();
  let next = 1;
  for (const b of [...main, ...extended]) {
    numbers.set(b.key, next);
    next += b.exercises;
  }
  const show = (b: Block) => <React.Fragment key={b.key}>{b.render(numbers.get(b.key)!)}</React.Fragment>;

  const texts = vocabularyTextsByModule[moduleId] ?? [];
  const selectable = section === 'reading' ? 'slownictwo-text' : section === 'use-of-english' ? 'srodki' : undefined;

  return (
    <div className="grid gap-14">
      {selectable && (
        <>
          {isTeacher && <LessonBar student={lessonStudent} onChoose={chooseStudent} />}
          <SelectionCardBar
            moduleId={moduleId}
            source={selectable}
            categoryOf={(id) => texts.find((x) => x.id === id)?.subtopic ?? languageUseExercisesByModule[moduleId]?.find((e) => e.id === id)?.functionLabel}
            targetUserId={lessonStudent}
          />
        </>
      )}
      {section === 'vocabulary' ? <VocabularySection moduleId={moduleId} cards={unitDeck(moduleId, unit, deck)} focusCardId={cardId} /> : main.map(show)}
      {section !== 'vocabulary' && main.length === 0 && <Callout>{t('unit.empty')}</Callout>}
      {extended.length > 0 && (
        <FoldedLevel count={extended.length}>
          <div className="grid gap-14 pt-6">{extended.map(show)}</div>
        </FoldedLevel>
      )}
    </div>
  );
};
