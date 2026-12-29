import type { ExamKey, ExamTask, ReviewLink } from '../../../src/exam/types.js';
import { assemble } from '../exam/build.js';
import type { PaperRecording } from '../exam/paper.js';

// The short trial matura: 15 questions at the basic level. Reviewed text: Spec/stories/probna-matura/tresc.md.
// It repeats neither the modules nor the full papers (src/exam/content.test.ts).

/** In the names of the recordings: exam-probna-1-1/0. */
export const TRIAL_ID = 'probna';

const link = (moduleId: string, page: string, titlePl: string): ReviewLink => ({ moduleId, target: `${moduleId}/${page}`, titlePl });
const LISTENING = link('czlowiek', 'sluchanie/czl-sl-2', 'Wybór odpowiedzi do nagrania');
const READING = link('czlowiek', 'czytanie/czl-czyt-2', 'Szukanie informacji w tekście');
export const GAPS = link('czlowiek', 'srodki/czl-sj-2', 'Uzupełnianie luk');
const PAST_PERFECT = link('zycie-prywatne', 'gramatyka/zp-g1', 'Past Perfect');

const { tasks, keys } = assemble([
  {
    part: 'listening',
    title: '',
    instructionPl: 'Usłyszysz wypowiedź wolontariuszki. Wybierz właściwą odpowiedź.',
    items: [
      { prompt: 'Why did Maya become a volunteer?', options: ['to listen to concerts for free', 'to get better at talking to people', 'to spend time with her cousin'], answer: 'B', evidence: 'She told me it was the best way to practise talking to strangers', why: '„She told me it was the best way to practise talking to strangers”.', review: LISTENING },
      { prompt: 'What was Maya’s job?', options: ['looking after lost things', 'selling tickets', 'helping the musicians'], answer: 'A', evidence: 'they needed someone at the lost property tent', why: 'Miała sprzedawać bilety, ale „they needed someone at the lost property tent”.', review: LISTENING },
      { prompt: 'What was the most difficult thing for Maya?', options: ['the noise', 'getting up early', 'giving people bad news'], answer: 'C', evidence: 'It was telling people that we didn’t have their things', why: '„It was telling people that we didn’t have their things”. O hałasie mówi, że to nie on.', review: LISTENING },
      { prompt: 'What did the boy’s mother send Maya?', options: ['a toy', 'a photo', 'an invitation'], answer: 'B', evidence: 'His mum sent me a photo of them both', why: '„His mum sent me a photo of them both”.', review: LISTENING },
      { prompt: 'What will be different this year?', options: ['Maya will do another job.', 'Maya will work in the evenings.', 'Maya will go with someone she knows.'], answer: 'C', evidence: 'This time I’m taking a friend with me', why: '„This time I’m taking a friend with me”.', review: LISTENING },
    ],
  },
  {
    part: 'reading',
    title: '',
    instructionPl: 'Przeczytaj tekst. Wybierz właściwą odpowiedź.',
    texts: [
      {
        title: 'Bread at four in the morning',
        body: [
          'Ella Marsh has a small bakery in Dunmore. Like most bakers, she starts work at two in the morning, and for years she worked alone with the door locked. The shop opened at eight. One winter night somebody knocked on the window. It was a nurse on her way home from the hospital. She had smelled the bread from the street, and she wanted to know if she could buy a roll.',
          'Ella gave her one for free and thought about it all day. How many people in Dunmore were awake at that hour? A week later she put a lamp and two chairs outside and opened the door at four. The first customers were nurses and taxi drivers. Then students began to come before their exams. Nobody can order a cake or a sandwich at that time: there is only warm bread, butter and tea, and people pay what they want.',
          'Ella was afraid that she would lose money, but those early hours are now her best. There is one thing she had not expected, though. “People who work at night are often lonely,” she says. “Here they sit down and talk to strangers. Two of my customers are getting married in June.” When other bakers ask her how to begin, she does not talk about bread. “Unlock the door,” she says, “and see who is already outside.”',
        ].join('\n\n'),
      },
    ],
    items: [
      { prompt: 'For years Ella', options: ['baked while the shop was closed.', 'sold bread only at night.', 'kept the shop open all day and night.', 'worked in a hospital.'], answer: 'A', evidence: 'for years she worked alone with the door locked', why: '„For years she worked alone with the door locked”.', review: READING },
      { prompt: 'Ella got her idea from', options: ['a taxi driver.', 'another baker.', 'a woman who wanted to buy a roll.', 'a group of students.'], answer: 'C', evidence: 'she wanted to know if she could buy a roll', why: 'Pielęgniarka zapukała w okno i „wanted to know if she could buy a roll”.', review: READING },
      { prompt: 'What can people get at four in the morning?', options: ['a sandwich to take away', 'a birthday cake', 'free coffee', 'bread with butter'], answer: 'D', evidence: 'there is only warm bread, butter and tea', why: '„There is only warm bread, butter and tea”. Ciasta ani kanapki nie można wtedy zamówić.', review: READING },
      { prompt: 'What surprised Ella?', options: ['She started to lose money.', 'Her customers get to know each other.', 'Students wanted to work for her.', 'Nobody wanted to come so early.'], answer: 'B', evidence: 'Here they sit down and talk to strangers', why: '„There is one thing she had not expected”: „Here they sit down and talk to strangers”.', review: READING },
      { prompt: 'What does Ella tell other bakers to do?', options: ['let people in while they are working', 'bake better bread', 'open a second shop', 'ask customers what they want to eat'], answer: 'A', evidence: 'Unlock the door', why: '„Unlock the door”, „see who is already outside”.', review: READING },
    ],
  },
  {
    part: 'language',
    title: '',
    instructionPl: 'Przeczytaj tekst. Do każdej luki wybierz poprawne uzupełnienie.',
    texts: [
      {
        body: [
          'Last summer my brother and I travelled to Vienna by night train. It was the first time I [[3.1]] on a train. We had booked two beds, but when we got on, a man was already lying in one of [[3.2]]. He showed us his ticket, and it turned out that we were [[3.3]] the wrong carriage.',
          'The journey was supposed to take ten hours, [[3.4]] we arrived early, so we had breakfast in an empty city. If I [[3.5]] more time, I would go everywhere by train.',
        ].join('\n\n'),
      },
    ],
    items: [
      { options: ['have slept', 'had slept', 'sleep'], answer: 'B', why: 'Po „it was the first time” używamy Past Perfect.', review: PAST_PERFECT },
      { options: ['them', 'they', 'their'], answer: 'A', why: 'Po „of” stoi zaimek w formie dopełnienia: them.', review: GAPS },
      { options: ['to', 'at', 'in'], answer: 'C', why: 'Mówimy „in a carriage”, bo chodzi o wnętrze wagonu.', review: GAPS },
      { options: ['because', 'but', 'so'], answer: 'B', why: 'Druga część przeczy pierwszej, dlatego „but”.', review: GAPS },
      // No link: the rule of the second conditional is planned for "Zakupy i usługi" (Spec - Lekcje w 13 modułach.md).
      { options: ['had', 'have', 'would have'], answer: 'A', why: 'II tryb warunkowy: if + Past Simple, a potem would.' },
    ],
  },
]);

const line = (text: string) => ({ voice: 'gb-f-2', speaker: 'Maya', text });

export interface TrialPaper {
  tasks: ExamTask[];
  keys: Record<string, ExamKey>;
  recordings: PaperRecording[];
  /** The gaps of the last part as short sentences: the result shows the questions without the text. */
  sentences: Record<string, string>;
}

export const trial: TrialPaper = {
  tasks,
  keys,
  recordings: [
    {
      task: 1,
      // The learner reads the questions first and starts the recording by hand.
      readingSeconds: 0,
      texts: [
        {
          lines: [
            line('Last summer I worked as a volunteer at a music festival. I’m quite shy, so it wasn’t really my idea. My cousin had done it the year before. She said I’d hear all the bands for free, but that’s not why I agreed. She told me it was the best way to practise talking to strangers, and I needed that.'),
            line('I was supposed to sell tickets, but on the first morning they needed someone at the lost property tent. So I spent five days with other people’s phones, keys and jackets. I started at six every morning, but I got used to that, and after a while I didn’t even hear the noise. Something else was much harder. It was telling people that we didn’t have their things. One girl had lost her grandmother’s ring, and I didn’t know what to say.'),
            line('There were good moments too. On the last day a little boy found his toy elephant at the bottom of our box. His mum sent me a photo of them both, asleep on the sofa. It’s on my wall now, next to the invitation to this year’s festival. I’ll have the same job and the same early mornings. But last year I didn’t know anybody there. This time I’m taking a friend with me.'),
          ],
        },
      ],
    },
  ],
  sentences: {
    '3.1': 'It was the first time I ___ on a train.',
    '3.2': 'A man was already lying in one of ___.',
    '3.3': 'We were ___ the wrong carriage.',
    '3.4': 'It was supposed to take ten hours, ___ we arrived early.',
    '3.5': 'If I ___ more time, I would go everywhere by train.',
  },
};
