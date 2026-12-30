import React, { useCallback, useState } from 'react';
import type { ElementMark, PictureDescriptionData, RolePlayTask, StimulusTask } from '../../types';
import { pictureName, pictureNoteKey, pictureTarget, pictureWorkKey, questionItem } from '../../pictureAnchors';
import { withSpeaking } from '../../progressOps';
import type { OralWorkKey } from '../../speaking';
import { useProgress } from '../../useProgress';
import { useSettings } from '../../useSettings';
import { ImageLightbox } from '../ImageLightbox';
import { SaveWork } from '../SaveWork';
import { AssignButton } from '../schedule/AssignButton';
import { Recorder } from '../speaking/Recorder';
import { SelfCheck } from '../speaking/SelfCheck';
import { Picture } from '../speaking/Stimulus';
import { pictureElements } from '../speaking/elements';
import { Dialogue, ListenButton } from '../speaking/parts';
import { ContentPicture, TextArea } from '../ui';
import { CardTitle, Column, Columns, Fold, FoldCard, TaskBlock } from './parts';

/** Recording and marking oneself: every speaking task has its own (§5.5). */
const Speech: React.FC<{ moduleId: string; task: OralWorkKey; elements: string[] }> = ({ moduleId, task, elements }) => {
  const { t } = useSettings();
  const { getModule, updateModule } = useProgress();
  const marks: ElementMark[] | undefined = getModule(moduleId).speaking?.[task]?.marks;
  return (
    <section className="card grid gap-4 p-6">
      <CardTitle>{t('unit.speech')}</CardTitle>
      <Recorder label={t('unit.record')} />
      <SelfCheck plain title={t('unit.selfCheck')} elements={elements} marks={marks} onChange={(m) => updateModule(moduleId, (p) => withSpeaking(p, task, m))} />
    </section>
  );
};

const PhraseList: React.FC<{ phrases: string[] }> = ({ phrases }) => (
  <ul lang="en" className="grid list-disc gap-1.5 pl-5">
    {phrases.map((p) => (
      <li key={p}>{p}</li>
    ))}
  </ul>
);

const Model: React.FC<{ text: string }> = ({ text }) => (
  <div className="flex items-start gap-2 rounded-lg bg-hero px-4 py-3">
    <p lang="en" className="flex-1">
      {text}
    </p>
    <ListenButton text={text} />
  </div>
);

/** A title after a colon goes on in lower case. */
const afterColon = (title: string) => title.charAt(0).toLowerCase() + title.slice(1);

export const PictureBlock: React.FC<{ moduleId: string; data: PictureDescriptionData; question?: string }> = ({ moduleId, data, question }) => {
  const { t, tr } = useSettings();
  const { getModule, updateModule } = useProgress();
  const notes = getModule(moduleId).pictureNotes ?? {};
  const [zoomed, setZoomed] = useState(false);
  const close = useCallback(() => setZoomed(false), []);
  // The titles of the pictures carry an English gloss in brackets: the interface is in Polish.
  return (
    <TaskBlock target={pictureTarget(moduleId, data)} title={t('unit.picture', { title: pictureName(data) })} instruction={t('unit.pictureDesc')}>
      <Columns>
        <Column>
          <button type="button" onClick={() => setZoomed(true)} title={t('vocab.enlargeHint')} aria-label={t('vocab.enlargeHint')} className="card cursor-zoom-in overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            <ContentPicture src={data.imageSrc} alt={data.imageAlt} className="aspect-[3/2] w-full object-cover" />
          </button>
          <ImageLightbox isOpen={zoomed} src={data.imageSrc} alt={data.imageAlt} caption={data.imageAlt} onClose={close} />
          <Speech moduleId={moduleId} task={pictureWorkKey(data)} elements={pictureElements(data, t)} />
          <FoldCard>
            <Fold title={t('unit.modelDescription')}>
              <Model text={data.fullModelAnswer} />
            </Fold>
          </FoldCard>
        </Column>
        <Column>
          <FoldCard title={t('unit.plan')}>
            {data.steps.map((step, i) => (
              <Fold key={step.stepName} title={`${i + 1}. ${tr(step.stepNamePl, step.stepNameRu)}`}>
                <p>{step.description}</p>
                <PhraseList phrases={step.recommendedPhrases} />
                <Model text={step.modelExample} />
              </Fold>
            ))}
          </FoldCard>
          <FoldCard title={t('unit.examinerQuestions')}>
            {data.examQuestions.map((q) => {
              const item = data.id ? undefined : questionItem(q.questionNumber);
              const note = pictureNoteKey(data, q.questionNumber);
              return (
                <Fold key={note} id={item} open={(!!item && question === item) || undefined} lang="en" title={`${q.questionNumber}. ${q.questionText}`}>
                  <div className="flex flex-wrap items-center gap-2">
                    <ListenButton text={q.questionText} />
                    {item && <AssignButton markOnly target={`${moduleId}/opis-foto/${item}`} />}
                  </div>
                  <PhraseList phrases={q.usefulPhrases} />
                  <TextArea
                    label={t('unit.notes')}
                    rows={2}
                    lang="en"
                    value={notes[note] ?? ''}
                    onChange={(e) => {
                      const text = e.target.value;
                      updateModule(moduleId, (m) => ({ ...m, pictureNotes: { ...m.pictureNotes, [note]: text } }));
                    }}
                  />
                  <SaveWork active={!!notes[note]?.trim()} />
                  <details className="group/model">
                    <summary className="cursor-pointer text-base leading-6 font-semibold text-primary">{t('unit.modelAnswer')}</summary>
                    <div className="pt-2">
                      <Model text={q.modelAnswer} />
                    </div>
                  </details>
                </Fold>
              );
            })}
          </FoldCard>
        </Column>
      </Columns>
    </TaskBlock>
  );
};

/** What the examiner says, each line to listen to. */
const Lines: React.FC<{ lines: string[] }> = ({ lines }) => (
  <ol className="grid divide-y divide-line-soft">
    {lines.map((line, i) => (
      <li key={line} className="flex items-start gap-3 py-3 text-base leading-6 text-ink first:pt-0 last:pb-0">
        <span className="font-semibold tabular-nums">{i + 1}.</span>
        <span lang="en" className="flex-1">
          {line}
        </span>
        <ListenButton text={line} />
      </li>
    ))}
  </ol>
);

export const RolePlayBlock: React.FC<{ moduleId: string; task: RolePlayTask }> = ({ moduleId, task }) => {
  const { t } = useSettings();
  return (
    <TaskBlock target={`${moduleId}/rola`} title={t('unit.role', { title: afterColon(task.title) })}>
      <Columns>
        <Column>
          <section className="card grid gap-3 p-6">
            <CardTitle>{t('unit.situation')}</CardTitle>
            <p className="text-base leading-6 text-ink">{task.situationPl}</p>
            <h4 className="pt-2 text-base leading-6 font-semibold text-ink">{t('unit.fourPoints')}</h4>
            <ol className="grid list-decimal gap-1.5 pl-5 text-base leading-6 text-ink">
              {task.elementsPl.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ol>
          </section>
          <Speech moduleId={moduleId} task="rola" elements={task.elementsPl} />
          <FoldCard>
            <Fold title={t('speak.phrases')}>
              <PhraseList phrases={task.usefulPhrases} />
            </Fold>
            <Fold title={t('unit.modelDialogue')}>
              <Dialogue lines={task.modelDialogue} />
            </Fold>
          </FoldCard>
        </Column>
        <section className="card grid gap-3 p-6">
          <CardTitle>{t('unit.examinerLines')}</CardTitle>
          <p className="text-base leading-6 text-ink-2">{t('unit.youStart')}</p>
          <Lines lines={task.examinerLines.map((l) => l.text)} />
        </section>
      </Columns>
    </TaskBlock>
  );
};

export const StimulusBlock: React.FC<{ moduleId: string; task: StimulusTask }> = ({ moduleId, task }) => {
  const { t } = useSettings();
  const elements = [t('speak.choice'), t('speak.rejection'), t('speak.question', { n: 1 }), t('speak.question', { n: 2 })];
  const model = [
    { title: t('speak.choice'), text: task.modelAnswer.choice },
    { title: t('speak.rejection'), text: task.modelAnswer.rejection },
    ...task.questions.map((q, i) => ({ title: q, text: task.modelAnswer.answers[i] })),
  ];
  return (
    <TaskBlock target={`${moduleId}/material`} title={t('unit.stimulus', { title: afterColon(task.title) })}>
      <section className="card grid gap-5 p-6">
        <div className="grid gap-2 text-base leading-6 text-ink">
          <p>{task.instructionPl}</p>
          <ul className="grid list-disc gap-1 pl-5">
            {task.bulletsPl.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {task.options.map((o, i) => (
            <Picture key={o.image} option={o} n={i + 1} />
          ))}
        </div>
      </section>
      <Columns>
        <Speech moduleId={moduleId} task="material" elements={elements} />
        <Column>
          <section className="card grid gap-3 p-6">
            <CardTitle>{t('unit.examinerQuestions')}</CardTitle>
            <p className="text-base leading-6 text-ink-2">{t('unit.twoQuestions')}</p>
            <Lines lines={task.questions} />
          </section>
          <FoldCard>
            <Fold title={t('speak.phrases')}>
              <PhraseList phrases={task.usefulPhrases} />
            </Fold>
            <Fold title={t('unit.modelAnswer')}>
              <p className="font-semibold">{t('speak.chosen', { n: task.modelAnswer.chosen + 1 })}</p>
              {model.map((m) => (
                <div key={m.title} className="grid gap-1">
                  <p className="text-sm leading-5 font-semibold text-ink-2">{m.title}</p>
                  <Model text={m.text} />
                </div>
              ))}
            </Fold>
          </FoldCard>
        </Column>
      </Columns>
    </TaskBlock>
  );
};
