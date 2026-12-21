// The extension is spelled out because vite.config.ts imports this file to check the data at build time.
import type { ListeningFormat, ListeningSet } from '../types/index.ts';
import { normalise } from '../text.ts';

/**
 * Listening sets by module (Spec - Egzamin i luki §9). Texts are written for this course, not taken from CKE papers.
 * Formats as in the exam: P has five speakers to statements A–F (one extra), three texts with options A–C, and
 * a note with gaps in English (Informator 2024/2025, s. 15–16). R sets come after the 2027 exam (§19, decision 5).
 *
 * Until the recordings are made (app/scripts/build-audio.mjs), the browser's voice reads the lines.
 */

/** The requirements of the podstawa for listening, III.1.P II (Dz.U. 2024 poz. 1019). */
export const listeningRequirements: Record<string, string> = {
  'II.1': 'reagowanie na polecenia',
  'II.2': 'określanie głównej myśli wypowiedzi lub jej fragmentu',
  'II.3': 'określanie intencji nadawcy',
  'II.4': 'określanie kontekstu wypowiedzi (formy, czasu, miejsca, sytuacji, uczestników)',
  'II.5': 'znajdowanie w wypowiedzi określonych informacji',
  'II.6': 'układanie informacji w określonym porządku',
  'II.7': 'wyciąganie wniosków z informacji zawartych w wypowiedzi',
  'II.8': 'rozróżnianie formalnego i nieformalnego stylu wypowiedzi',
};

const czlowiek: ListeningSet[] = [
  {
    id: 'czl-sl-1',
    level: 'P',
    format: 'speakers',
    title: 'Pierwsze wrażenie',
    instructionPl:
      'Usłyszysz dwukrotnie pięć wypowiedzi na temat pierwszego wrażenia. Do każdej wypowiedzi (1–5) dobierz właściwe zdanie (A–F). Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.',
    requirements: ['II.2'],
    readingSeconds: 45,
    options: [
      { id: 'A', text: 'This person admits that their first opinion of someone was wrong.' },
      { id: 'B', text: 'This person explains why they always try to look smart at a first meeting.' },
      { id: 'C', text: 'This person says that it is hard for them to talk to people they don’t know.' },
      { id: 'D', text: 'This person describes how a friend changed their appearance.' },
      { id: 'E', text: 'This person thinks that people should not judge others by their clothes.' },
      { id: 'F', text: 'This person was surprised by how similar they were to someone.' },
    ],
    recordings: [
      {
        id: 'czl-sl-1-r1',
        label: 'Wypowiedzi 1–5',
        lines: [
          {
            speaker: 'Speaker 1',
            voice: 'gb-f-1',
            text: 'When I started my new job, there was a man in the office who never smiled. He sat in the corner and hardly said hello to anyone. I decided he was rude and unfriendly, and for weeks I avoided him. Then one day my computer broke just before an important deadline, and he stayed late to help me fix it. We talked for hours. It turned out he was just very shy. I was completely mistaken about him, and now he is one of my closest colleagues.',
          },
          {
            speaker: 'Speaker 2',
            voice: 'us-m-1',
            text: 'My parents are both very sociable. They can start a conversation with anybody, at a bus stop or in a shop. I’m not like that at all. At parties I usually stand near the wall and hope that someone I know will come over. When a stranger asks me a question, my face goes red and I forget what I wanted to say. I’m working on it, but meeting new people still makes me really nervous.',
          },
          {
            speaker: 'Speaker 3',
            voice: 'gb-m-1',
            text: 'Last year a boy joined our class who wore really old, scruffy clothes. Some of my classmates laughed at him and said he must be lazy. But he turned out to be the cleverest and kindest person in the school. What you wear says nothing about who you are. I think we should look at how people behave, not at their trainers or their jacket.',
          },
          {
            speaker: 'Speaker 4',
            voice: 'us-f-1',
            text: 'I found my flatmate, Kasia, on a website for students looking for rooms. Before we met, I imagined someone completely different from me, because she studies engineering and I study art. But when she arrived with her suitcase, we couldn’t stop laughing. We had the same coat, the same haircut and even the same favourite band on our T-shirts. Later we found out we were born in the same month, too. I couldn’t believe how alike we were.',
          },
          {
            speaker: 'Speaker 5',
            voice: 'gb-f-2',
            text: 'I’ve had a lot of job interviews in the last two years, and I’ve learnt one thing: the first few seconds matter. The interviewer notices your clothes, your shoes and your hair before you say a word. So I always iron my shirt the night before and wear my best jacket, even if the company is very informal. Looking neat shows that you take the meeting seriously, and it gives me confidence, too.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Speaker 1',
        answer: 'A',
        evidence: 'I was completely mistaken about him',
        explanation: { pl: 'Mówiąca uznała kolegę za niegrzecznego, a potem okazało się, że jest nieśmiały: „I was completely mistaken about him”.', ru: 'Она сочла коллегу грубым, а потом оказалось, что он просто застенчивый.' },
      },
      {
        id: '2',
        prompt: 'Speaker 2',
        answer: 'C',
        evidence: 'meeting new people still makes me really nervous',
        explanation: { pl: 'Towarzyscy są rodzice, nie mówiący. On sam czerwieni się przy obcych: „meeting new people still makes me really nervous”.', ru: 'Общительны его родители, а он сам краснеет при незнакомых.' },
      },
      {
        id: '3',
        prompt: 'Speaker 3',
        answer: 'E',
        evidence: 'What you wear says nothing about who you are.',
        explanation: { pl: 'Mowa o ubraniach i o tym, że nie świadczą o człowieku. Zdanie A nie pasuje: to koledzy ocenili chłopca źle, nie mówiący.', ru: 'Речь об одежде, которая ничего не говорит о человеке. A не подходит: ошиблись одноклассники, а не говорящий.' },
      },
      {
        id: '4',
        prompt: 'Speaker 4',
        answer: 'F',
        evidence: 'I couldn’t believe how alike we were.',
        explanation: { pl: 'Ten sam płaszcz, fryzura i zespół: „how alike we were”. Wygląd się nie zmienił, więc zdanie D nie pasuje.', ru: 'Одинаковые пальто, стрижка и группа. Внешность никто не менял, поэтому D не подходит.' },
      },
      {
        id: '5',
        prompt: 'Speaker 5',
        answer: 'B',
        evidence: 'Looking neat shows that you take the meeting seriously',
        explanation: { pl: 'Mówiąca wyjaśnia, dlaczego zawsze dba o wygląd na rozmowie o pracę. Zdanie E mówi co innego: że nie należy oceniać po ubraniu.', ru: 'Она объясняет, почему всегда хорошо одевается на собеседование. E говорит обратное.' },
      },
    ],
  },
  {
    id: 'czl-sl-2',
    level: 'P',
    format: 'multiple-choice',
    title: 'Rodzina i charakter',
    instructionPl:
      'Usłyszysz dwukrotnie trzy teksty. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania. Zaznacz literę A, B albo C.',
    requirements: ['II.3', 'II.4', 'II.5'],
    readingSeconds: 60,
    recordings: [
      {
        id: 'czl-sl-2-r1',
        label: 'Tekst 1',
        lines: [
          {
            speaker: 'Grandma',
            voice: 'gb-f-3',
            text: 'Hi Tom, it’s Grandma. I’m calling about Saturday. Your mum says you’re coming to help me paint the kitchen, which is very kind of you. Don’t bring any paint or brushes, I bought everything yesterday. But could you bring that old ladder from your garage? Mine is broken. Oh, and I’ll make your favourite apple cake. See you at ten!',
          },
        ],
      },
      {
        id: 'czl-sl-2-r2',
        label: 'Tekst 2',
        lines: [
          { speaker: 'Presenter', voice: 'us-m-1', text: 'Today on Teen Talk we’re asking: does your personality depend on your birth order? With me is psychologist Doctor Helen Marsh. Helen, is it true that the oldest child is always the responsible one?' },
          {
            speaker: 'Dr Marsh',
            voice: 'gb-f-2',
            text: 'Well, that’s a popular belief, but research doesn’t really support it. Some studies found small differences, but they’re much smaller than people think. Your friends, your school and your hobbies shape your character far more than whether you were born first or last.',
          },
        ],
      },
      {
        id: 'czl-sl-2-r3',
        label: 'Tekst 3',
        lines: [
          { speaker: 'Interviewer', voice: 'gb-m-1', text: 'Maya, you’ve just won the national prize for young photographers with a portrait of your grandfather. Why him?' },
          {
            speaker: 'Maya',
            voice: 'us-f-1',
            text: 'Because his face tells a story. He was a fisherman for forty years, and you can see the sea and the wind in every line. When I showed him the photo, he laughed and said he looked a hundred years old. But then he asked for a copy to put on the wall.',
          },
          { speaker: 'Interviewer', voice: 'gb-m-1', text: 'What’s next for you?' },
          {
            speaker: 'Maya',
            voice: 'us-f-1',
            text: 'I’d like to study photography, but first I want to travel around Poland and take pictures of older people in small villages, before their stories disappear.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        recordingId: 'czl-sl-2-r1',
        prompt: 'Why is Grandma calling Tom?',
        options: ['To invite him to a birthday party.', 'To ask him to bring something.', 'To thank him for some paint.'],
        answer: 'B',
        evidence: 'could you bring that old ladder from your garage?',
        explanation: { pl: 'Babcia prosi o drabinę. Farbę kupiła sama, a o przyjęciu nie ma mowy (II.3, intencja nadawcy).', ru: 'Бабушка просит привезти лестницу. Краску она купила сама.' },
      },
      {
        id: '2',
        recordingId: 'czl-sl-2-r2',
        prompt: 'Where can you hear this text?',
        options: ['On a radio programme.', 'In a school lesson.', 'At a family party.'],
        answer: 'A',
        evidence: 'Today on Teen Talk we’re asking',
        explanation: { pl: 'Prowadzący zapowiada audycję i gościa: „Today on Teen Talk…” (II.4, kontekst wypowiedzi).', ru: 'Ведущий объявляет передачу и гостя: это радио.' },
      },
      {
        id: '3',
        recordingId: 'czl-sl-2-r2',
        prompt: 'According to Dr Marsh, birth order',
        options: ['explains most differences between brothers and sisters.', 'has less influence on character than many people believe.', 'matters more for the oldest child than for the youngest.'],
        answer: 'B',
        evidence: 'they’re much smaller than people think',
        explanation: { pl: 'Różnice są „much smaller than people think”, a charakter kształtują bardziej przyjaciele, szkoła i hobby.', ru: 'Различия «гораздо меньше, чем думают люди».' },
      },
      {
        id: '4',
        recordingId: 'czl-sl-2-r3',
        prompt: 'What did Maya’s grandfather think of the photo?',
        options: ['He didn’t want anyone to see it.', 'He asked her to take a new one.', 'He joked about it but in the end he liked it.'],
        answer: 'C',
        evidence: 'But then he asked for a copy to put on the wall.',
        explanation: { pl: 'Najpierw żartował, że wygląda na sto lat, potem poprosił o kopię na ścianę.', ru: 'Сначала пошутил, что выглядит на сто лет, потом попросил копию на стену.' },
      },
      {
        id: '5',
        recordingId: 'czl-sl-2-r3',
        prompt: 'What does Maya want to do first?',
        options: ['Study photography.', 'Take photos of older people in the countryside.', 'Organise an exhibition of her grandfather’s photos.'],
        answer: 'B',
        evidence: 'first I want to travel around Poland and take pictures of older people in small villages',
        explanation: { pl: 'Studia są później („I’d like to study photography, but first…”). Najpierw podróż po wsiach.', ru: 'Учёба потом, сначала поездка по деревням.' },
      },
    ],
  },
  {
    id: 'czl-sl-3',
    level: 'P',
    format: 'open-gaps',
    title: 'Study Buddy',
    instructionPl:
      'Usłyszysz dwukrotnie komunikat. Uzupełnij luki 1–4 w notatce zgodnie z treścią nagrania. Luki należy uzupełnić w języku angielskim.',
    requirements: ['II.5'],
    readingSeconds: 30,
    recordings: [
      {
        id: 'czl-sl-3-r1',
        label: 'Komunikat',
        lines: [
          {
            speaker: 'Teacher',
            voice: 'gb-m-2',
            text: 'Good morning, everyone. This is an announcement about our new Study Buddy programme. Older students will help first-year students who are new to the school. If you want to become a study buddy, come to the first meeting this Thursday at half past two in the library. Please bring a recent photo for your buddy card. Each buddy will meet their first-year student twice a week, for about forty minutes. At the end of the year, every study buddy will get a certificate signed by the head teacher. It looks great in a CV! For more information, talk to Ms Collins, the English teacher.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'First meeting: Thursday at ___ in the library',
        answer: ['half past two', '2:30', '2.30', '14:30', '14.30', 'two thirty', 'half two', '2:30 pm', '2.30 pm'],
        strict: true,
        evidence: 'this Thursday at half past two in the library',
      },
      {
        id: '2',
        prompt: 'Bring: a ___ for your buddy card',
        answer: ['photo', 'recent photo', 'photograph', 'recent photograph', 'picture', 'photo of yourself'],
        evidence: 'Please bring a recent photo for your buddy card.',
      },
      {
        id: '3',
        prompt: 'Meetings with your first-year student: ___ a week',
        answer: ['twice', 'two times', '2 times'],
        strict: true,
        evidence: 'twice a week',
        explanation: { pl: 'Czterdzieści minut to długość spotkania, nie liczba spotkań.', ru: 'Сорок минут — это длительность встречи, а не их число.' },
      },
      {
        id: '4',
        prompt: 'At the end of the year: a ___ signed by the head teacher',
        answer: ['certificate'],
        strict: true,
        evidence: 'every study buddy will get a certificate signed by the head teacher',
      },
    ],
  },
];

export const listeningSetsByModule: Record<string, ListeningSet[]> = {
  czlowiek,
};

const FORMATS: ListeningFormat[] = ['speakers', 'multiple-choice', 'true-false', 'open-gaps', 'sentence-completion'];
const letter = (i: number) => String.fromCharCode(65 + i);

/** Broken data stops the build (§17, criterion 1): a missing key, evidence not in the transcript, an unknown format. */
export const validateListeningSets = (sets: Record<string, ListeningSet[]> = listeningSetsByModule): string[] => {
  const problems: string[] = [];
  const ids = new Set<string>();
  for (const [moduleId, list] of Object.entries(sets)) {
    for (const set of list) {
      const where = `${moduleId}/${set.id}`;
      if (ids.has(set.id)) problems.push(`${where}: the id is used twice`);
      ids.add(set.id);
      if (!FORMATS.includes(set.format)) problems.push(`${where}: unknown format ${set.format}`);
      if (!set.recordings.length) problems.push(`${where}: no recordings`);
      if (set.requirements.some((r) => !listeningRequirements[r])) problems.push(`${where}: unknown requirement`);
      const recordingIds = new Set(set.recordings.map((r) => r.id));
      if (recordingIds.size !== set.recordings.length) problems.push(`${where}: a recording id is used twice`);
      for (const r of set.recordings) if (!r.lines.length || r.lines.some((l) => !l.text.trim() || !l.voice)) problems.push(`${where}/${r.id}: an empty line or a line without a voice`);
      for (const item of set.items) {
        const at = `${where} item ${item.id}`;
        const letters = (item.options ?? set.options?.map((o) => o.id) ?? []).map((_, i) => letter(i));
        const closed = letters.length > 0;
        if (closed) {
          if (typeof item.answer !== 'string' || !letters.includes(item.answer)) problems.push(`${at}: the answer is not one of the letters ${letters.join('')}`);
        } else if (!Array.isArray(item.answer) || !item.answer.length || item.answer.some((a) => !a.trim())) {
          problems.push(`${at}: an open item needs a list of accepted answers`);
        }
        const recordings = item.recordingId ? set.recordings.filter((r) => r.id === item.recordingId) : set.recordings;
        if (item.recordingId && !recordings.length) problems.push(`${at}: unknown recording ${item.recordingId}`);
        const transcript = normalise(recordings.flatMap((r) => r.lines.map((l) => l.text)).join(' '));
        if (!item.evidence.trim() || !transcript.includes(normalise(item.evidence))) problems.push(`${at}: the evidence is not in the transcript`);
      }
      if (set.options && set.options.length <= set.items.length) problems.push(`${where}: a matching set needs one extra option`);
    }
  }
  return problems;
};
