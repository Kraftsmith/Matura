// The extension is spelled out because vite.config.ts imports this file to check the data at build time.
import type { ListeningFormat, ListeningSet } from '../types/index.ts';
import { normalise, wordCount } from '../text.ts';
import { sets as miejsceZamieszkania } from './listeningSets/miejsce-zamieszkania.ts';
import { sets as edukacja } from './listeningSets/edukacja.ts';
import { sets as praca } from './listeningSets/praca.ts';
import { sets as zyciePrywatne } from './listeningSets/zycie-prywatne.ts';
import { sets as zywienie } from './listeningSets/zywienie.ts';
import { sets as zakupy } from './listeningSets/zakupy.ts';
import { sets as podroze } from './listeningSets/podroze.ts';
import { sets as kultura } from './listeningSets/kultura.ts';
import { sets as sport } from './listeningSets/sport.ts';
import { sets as zdrowie } from './listeningSets/zdrowie.ts';
import { sets as naukaTechnika } from './listeningSets/nauka-technika.ts';
import { sets as przyroda } from './listeningSets/przyroda.ts';
import { sets as panstwoSpoleczenstwo } from './listeningSets/panstwo-spoleczenstwo.ts';

/**
 * Listening sets by module (Spec - Egzamin i luki §9). Texts are written for this course, not taken from CKE papers.
 * Formats as in the exam: P has five speakers to statements A–F (one extra), three texts with options A–C, and
 * a note with gaps in English; R has texts with options A–C or A–D, speakers to statements (one extra) and sentences
 * to complete in English (Informator 2024/2025, s. 15–16, 89–95). One P set and one R set per topic.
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

/** The requirements for listening at R, III.1.R II (same act): II.3 adds attitudes, II.8–II.10 differ from P. */
export const listeningRequirementsR: Record<string, string> = {
  ...listeningRequirements,
  'II.3': 'określanie intencji, nastawienia i postaw nadawcy',
  'II.8': 'odróżnianie informacji o faktach od opinii',
  'II.9': 'rozpoznawanie informacji wyrażonych pośrednio',
  'II.10': 'rozróżnianie formalnego i nieformalnego stylu wypowiedzi',
};

/** The requirement list of a set's level. */
export const listeningRequirementsOf = (level: 'P' | 'R'): Record<string, string> => (level === 'R' ? listeningRequirementsR : listeningRequirements);

const czlowiek: ListeningSet[] = [
  {
    id: 'czl-sl-1',
    level: 'P',
    format: 'speakers',
    title: 'Pierwsze wrażenie',
    instructionPl:
      'Usłyszysz dwukrotnie pięć wypowiedzi związanych z poznawaniem nowych ludzi. Do każdej wypowiedzi (1–5) dopasuj odpowiadające jej zdanie (A–F). Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.',
    requirements: ['II.2'],
    readingSeconds: 45,
    options: [
      { id: 'A', text: 'This person admits that their first opinion of someone was wrong.' },
      { id: 'B', text: 'This person explains why appearance matters to them when they meet an employer.' },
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
            text: 'My parents are both very sociable. They can start a conversation with anybody, at a bus stop or in a store. I’m not like that at all. At parties I usually stand near the wall and hope that someone I know will come over. When a stranger asks me a question, my face goes red and I forget what I wanted to say. I’m working on it, but meeting new people still makes me really nervous.',
          },
          {
            speaker: 'Speaker 3',
            voice: 'gb-m-1',
            text: 'Last year a boy joined our class who wore really old, scruffy clothes. Some of my classmates laughed at him and said he must be lazy. But he turned out to be the cleverest and kindest person in the school. What you wear says nothing about who you are. I think we should look at how people behave, not at their trainers or their jacket.',
          },
          {
            speaker: 'Speaker 4',
            voice: 'us-f-1',
            text: 'I found my roommate, Kasia, on a website for students looking for rooms. Before we met, we only exchanged a few short messages about the rent, so I knew almost nothing about her. But when she arrived with her suitcase, we couldn’t stop laughing. We had the same coat, the same haircut and even the same favourite band on our T-shirts. Later we found out we were born in the same month, too. I couldn’t believe how alike we were.',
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
        prompt: 'Wypowiedź 1',
        answer: 'A',
        evidence: 'I was completely mistaken about him',
        explanation: { pl: 'Mówiąca uznała kolegę za niegrzecznego, a potem okazało się, że jest nieśmiały: „I was completely mistaken about him”.', ru: 'Она сочла коллегу грубым, а потом оказалось, что он просто застенчивый.' },
      },
      {
        id: '2',
        prompt: 'Wypowiedź 2',
        answer: 'C',
        evidence: 'When a stranger asks me a question, my face goes red and I forget what I wanted to say.',
        explanation: { pl: 'Towarzyscy są rodzice, nie mówiący. On sam przy obcych czerwieni się i zapomina, co chciał powiedzieć.', ru: 'Общительны его родители, а сам он при незнакомых краснеет и забывает, что хотел сказать.' },
      },
      {
        id: '3',
        prompt: 'Wypowiedź 3',
        answer: 'E',
        evidence: 'What you wear says nothing about who you are.',
        explanation: { pl: 'Mowa o ubraniach i o tym, że nie świadczą o człowieku. Zdanie A nie pasuje: to koledzy ocenili chłopca źle, nie mówiący.', ru: 'Речь об одежде, которая ничего не говорит о человеке. A не подходит: ошиблись одноклассники, а не говорящий.' },
      },
      {
        id: '4',
        prompt: 'Wypowiedź 4',
        answer: 'F',
        evidence: 'I couldn’t believe how alike we were.',
        explanation: { pl: 'Ten sam płaszcz, fryzura i zespół: „how alike we were”. Mówiąca nie miała wcześniej żadnej opinii o Kasi, więc zdanie A nie pasuje, a wygląd się nie zmienił, więc nie pasuje D.', ru: 'Одинаковые пальто, стрижка и группа. Мнения о Касе у неё заранее не было, поэтому A не подходит, а внешность никто не менял, поэтому не подходит D.' },
      },
      {
        id: '5',
        prompt: 'Wypowiedź 5',
        answer: 'B',
        evidence: 'Looking neat shows that you take the meeting seriously, and it gives me confidence, too.',
        explanation: { pl: 'Mówiąca wyjaśnia, dlaczego zawsze dba o wygląd na rozmowie o pracę. Zdanie E mówi co innego: że nie należy oceniać po ubraniu.', ru: 'Она объясняет, почему всегда хорошо одевается на собеседование. E говорит обратное.' },
      },
    ],
  },
  {
    id: 'czl-sl-2',
    level: 'P',
    format: 'multiple-choice',
    title: 'Wygląd i charakter',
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
            speaker: 'Kate',
            voice: 'gb-f-3',
            text: 'Hi Ola, it’s Kate. Listen, I’ve got a problem. My cousin Jack is arriving at the station tomorrow at five, but I have to stay late at work, so could you meet him for me? You’ve never seen him, so here’s what he looks like. He’s very tall and thin, with short curly hair. He used to have long hair, but he cut it last month. He doesn’t wear glasses any more, either. Oh, and he’ll have a big red backpack. He’s a bit shy, so you’ll probably have to say hello first. Thanks a million!',
          },
        ],
      },
      {
        id: 'czl-sl-2-r2',
        label: 'Tekst 2',
        lines: [
          { speaker: 'Presenter', voice: 'us-m-1', text: 'Good afternoon, listeners. Today on Teen Talk we’re asking: does your personality depend on your birth order? With me is psychologist Doctor Helen Marsh. Helen, is it true that the oldest child is always the responsible one?' },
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
        prompt: 'Why is Kate calling Ola?',
        options: ['To invite her for a coffee at the station.', 'To ask her to meet someone instead of her.', 'To tell her that her cousin’s train is late.'],
        answer: 'B',
        evidence: 'could you meet him for me?',
        explanation: { pl: 'Kate musi zostać dłużej w pracy i prosi Olę, żeby odebrała kuzyna (II.3, intencja nadawcy).', ru: 'Кейт задерживается на работе и просит Олю встретить кузена.' },
      },
      {
        id: '2',
        recordingId: 'czl-sl-2-r1',
        prompt: 'How will Ola recognise Jack?',
        options: ['He has long curly hair.', 'He wears glasses.', 'He will be carrying a red bag.'],
        answer: 'C',
        evidence: 'he’ll have a big red backpack',
        explanation: { pl: 'Długie włosy i okulary to przeszłość: „He used to have long hair”, „He doesn’t wear glasses any more”.', ru: 'Длинные волосы и очки — в прошлом: он подстригся и больше не носит очки.' },
      },
      {
        id: '3',
        recordingId: 'czl-sl-2-r2',
        prompt: 'Where can you hear this conversation?',
        options: ['On a radio programme.', 'During a school lesson.', 'At a family party.'],
        answer: 'A',
        evidence: 'Good afternoon, listeners. Today on Teen Talk we’re asking',
        explanation: { pl: 'Prowadzący zapowiada audycję i gościa: „Today on Teen Talk…” (II.4, kontekst wypowiedzi).', ru: 'Ведущий объявляет передачу и гостя: это радио.' },
      },
      {
        id: '4',
        recordingId: 'czl-sl-2-r2',
        prompt: 'According to Dr Marsh, birth order',
        options: ['explains most differences between brothers and sisters.', 'has less influence on character than many people believe.', 'matters more for the oldest child than for the youngest.'],
        answer: 'B',
        evidence: 'Some studies found small differences, but they’re much smaller than people think. Your friends, your school and your hobbies shape your character far more than whether you were born first or last.',
        explanation: { pl: 'Różnice są „much smaller than people think”, a charakter kształtują bardziej przyjaciele, szkoła i hobby.', ru: 'Различия «гораздо меньше, чем думают люди».' },
      },
      {
        id: '5',
        recordingId: 'czl-sl-2-r3',
        prompt: 'What did Maya’s grandfather think of the photo?',
        options: ['He didn’t want anyone to see it.', 'He asked her to take a new one.', 'He joked about it but in the end he liked it.'],
        answer: 'C',
        evidence: 'When I showed him the photo, he laughed and said he looked a hundred years old. But then he asked for a copy to put on the wall.',
        explanation: { pl: 'Najpierw żartował, że wygląda na sto lat, potem poprosił o kopię na ścianę.', ru: 'Сначала пошутил, что выглядит на сто лет, потом попросил копию на стену.' },
      },
      {
        id: '6',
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
      'Usłyszysz dwukrotnie komunikat. Uzupełnij luki 1–5 w notatce zgodnie z treścią nagrania. Luki należy uzupełnić w języku angielskim.',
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
            text: 'Good morning, everyone. This is an announcement about our new Study Buddy programme. Friendly, patient older students will help shy first-year students who are new to the school. If you want to become a study buddy, come to the first meeting this Thursday at half past two in the library. Please bring a recent photo for your buddy card. Each buddy will meet their first-year student twice a week, for about forty minutes. At the end of the year, every study buddy will get a certificate signed by the head teacher. It looks great on your CV! For more information, talk to Ms Collins, the English teacher.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'First meeting: Thursday at ___ in the library',
        answer: ['half past two', 'half past 2', '2:30', '2.30', '14:30', '14.30', 'two thirty', 'half two', '2:30 pm', '2.30 pm', '2:30pm', '2.30pm', '2:30 p.m.', '2.30 p.m.', 'half past two in the afternoon', '2:30 in the afternoon', '2.30 in the afternoon', 'half past 2 in the afternoon', 'half two in the afternoon', 'two thirty in the afternoon', 'half past two pm', 'half past two p.m.', 'two thirty pm', 'two thirty p.m.', 'half two pm', 'half two p.m.'],
        strict: true,
        evidence: 'come to the first meeting this Thursday at half past two in the library',
        explanation: { pl: '„Half past two” to wpół do trzeciej, czyli 14:30, a nie 15:30.', ru: '«Half past two» — половина третьего, то есть 14:30, а не 15:30.' },
      },
      {
        id: '2',
        prompt: 'Bring: a ___ for your buddy card',
        answer: ['recent photo', 'recent photograph', 'recent picture', 'photo', 'photograph', 'picture', 'new photo', 'current photo', 'photo of yourself', 'recent photo of yourself', 'picture of yourself', 'photograph of yourself', 'recent photograph of yourself', 'recent picture of yourself', 'photo of you', 'photograph of you', 'picture of you', 'recent photo of you', 'recent photograph of you', 'recent picture of you', 'new photograph', 'new picture', 'current photograph', 'up-to-date photo', 'up-to-date photograph'],
        evidence: 'Please bring a recent photo for your buddy card.',
        explanation: { pl: 'W nagraniu: „a recent photo”, czyli aktualne zdjęcie do karty.', ru: 'В записи: «a recent photo» — недавнее фото для карточки.' },
      },
      {
        id: '3',
        prompt: 'Meetings with your first-year student: ___ a week',
        answer: ['twice', 'two times', '2 times'],
        strict: true,
        evidence: 'Each buddy will meet their first-year student twice a week, for about forty minutes.',
        explanation: { pl: 'Czterdzieści minut to długość spotkania, nie liczba spotkań.', ru: 'Сорок минут — это длительность встречи, а не их число.' },
      },
      {
        id: '4',
        prompt: 'At the end of the year: a ___ signed by the head teacher',
        answer: ['certificate', 'study buddy certificate', 'buddy certificate'],
        evidence: 'every study buddy will get a certificate signed by the head teacher',
        explanation: { pl: '„Certificate” to zaświadczenie. Dyrektor podpisze je każdemu, kto pomagał.', ru: '«Certificate» — свидетельство. Директор подпишет его каждому, кто помогал.' },
      },
      {
        id: '5',
        prompt: 'More information: Ms Collins, the ___ teacher',
        answer: ['English', 'English language'],
        evidence: 'talk to Ms Collins, the English teacher',
        explanation: { pl: 'O przedmiocie mówią słowa zaraz po nazwisku: „the English teacher”, nauczycielka angielskiego.', ru: 'Предмет назван сразу после фамилии: «the English teacher» — учительница английского.' },
      },
    ],
  },
  {
    id: 'czl-sl-4',
    level: 'R',
    format: 'speakers',
    title: 'Cechy charakteru',
    instructionPl:
      'Usłyszysz dwukrotnie pięć wypowiedzi na temat cech charakteru. Do każdej wypowiedzi (1–5) dopasuj odpowiadające jej zdanie (A–F). Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.',
    requirements: ['II.3', 'II.5', 'II.9'],
    readingSeconds: 60,
    options: [
      { id: 'A', text: 'The speaker admits that other people noticed a change in them before they did.' },
      { id: 'B', text: 'The speaker suggests that a trait often seen as a weakness has helped them at work.' },
      { id: 'C', text: 'The speaker mentions a piece of advice that turned out to be useless.' },
      { id: 'D', text: 'The speaker regrets reacting too emotionally to criticism.' },
      { id: 'E', text: 'The speaker describes a trait they share with a family member, although they would not admit it to them.' },
      { id: 'F', text: 'The speaker has stopped trying to change something about themselves.' },
    ],
    recordings: [
      {
        id: 'czl-sl-4-r1',
        label: 'Wypowiedzi 1–5',
        lines: [
          {
            speaker: 'Speaker 1',
            voice: 'gb-f-1',
            text: 'For as long as I can remember, people have told me I’m too stubborn. Teachers, boyfriends, my flatmates – you name it. I spent years trying to fix it. I read all those self-help books, and one of them suggested counting to ten before arguing, which, to be fair, did help a bit. But at some point I realised I was exhausting myself trying to be someone else. These days I’ve made my peace with it. I’m stubborn, full stop. I’d rather put that energy into choosing which battles are worth fighting.',
          },
          {
            speaker: 'Speaker 2',
            voice: 'us-m-1',
            text: 'My friends tease me constantly for being a worrier. I check the oven three times before I leave the house, I read the small print on everything, and on holiday I’m the guy who arrives at the airport four hours early. They think it’s hilarious. But I’m a pharmacist, and in my line of work, double-checking everything is exactly what you want. One wrong label could put someone in hospital. My manager actually told me last year that my attention to detail was the main reason I got promoted.',
          },
          {
            speaker: 'Speaker 3',
            voice: 'gb-m-1',
            text: 'At school I was painfully shy. I joined the drama club to become more outgoing, and it didn’t work at all – I just got stage fright on top of everything else. Then after my exams I spent a year volunteering abroad, and honestly, I didn’t think I’d changed a bit. It was my sister who pointed it out at Christmas. She said, “Since when do you chat to strangers in the queue?” And my old friends said the same thing when we met up. Only then did it sink in that I wasn’t that shy boy any more.',
          },
          {
            speaker: 'Speaker 4',
            voice: 'us-f-1',
            text: 'I can’t stand waiting. Slow queues, slow drivers, slow internet – it all drives me up the wall. And every time I sigh at the woman in front of me counting out coins, I hear my dad. He does exactly the same thing: the heavy sigh, the drumming fingers, the eyes rolling to the ceiling. My boyfriend says we’re like two peas in a pod. He’s right, of course, but if Dad ever asked me, I’d deny it completely. I spent my teens telling him to calm down, so I can’t exactly start agreeing with him now.',
          },
          {
            speaker: 'Speaker 5',
            voice: 'gb-f-2',
            text: 'In my first job, my manager went through my report in front of the whole team and pointed out a few mistakes. I felt humiliated. My face went bright red, I said something really sharp to her and walked out of the meeting. I spent the rest of the day hiding in the toilets. When I read her comments again a week later, I had to admit they were completely fair. I wish I’d just taken notes and gone to talk to her afterwards. I did apologise, but I think it took her quite a while to trust me again.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Wypowiedź 1',
        answer: 'F',
        evidence: 'These days I’ve made my peace with it. I’m stubborn, full stop.',
        explanation: {
          pl: 'Mówiąca pogodziła się ze swoim uporem i nie próbuje go już zmieniać. Zdanie C nie pasuje: rada z książki („counting to ten”) trochę pomogła, więc nie była bezużyteczna.',
          ru: 'Она смирилась со своим упрямством и больше не пытается его менять. C не подходит: совет из книги немного помог, значит, бесполезным он не был.',
        },
      },
      {
        id: '2',
        prompt: 'Wypowiedź 2',
        answer: 'B',
        evidence: 'They think it’s hilarious. But I’m a pharmacist, and in my line of work, double-checking everything is exactly what you want.',
        explanation: {
          pl: 'Znajomi śmieją się z jego zamartwiania się, a w pracy farmaceuty ta cecha pomogła mu dostać awans. To, że uchodzi za wadę, wynika pośrednio z kpin przyjaciół (II.9).',
          ru: 'Друзья смеются над его тревожностью, а в работе фармацевта эта черта помогла ему получить повышение. Что её считают недостатком, понятно из насмешек друзей.',
        },
      },
      {
        id: '3',
        prompt: 'Wypowiedź 3',
        answer: 'A',
        evidence: 'I didn’t think I’d changed a bit. It was my sister who pointed it out at Christmas.',
        explanation: {
          pl: 'Mówiący nie zauważył, że przestał być nieśmiały, dopóki nie powiedziały mu tego siostra i przyjaciele. Zdanie F nie pasuje: kółko teatralne było dawną próbą zmiany, a zmiana w końcu nastąpiła.',
          ru: 'Он не замечал, что перестал быть застенчивым, пока ему не сказали сестра и друзья. F не подходит: театральный кружок был давней попыткой, а перемена в итоге произошла.',
        },
      },
      {
        id: '4',
        prompt: 'Wypowiedź 4',
        answer: 'E',
        evidence: 'My boyfriend says we’re like two peas in a pod. He’s right, of course, but if Dad ever asked me, I’d deny it completely.',
        explanation: {
          pl: 'Mówiąca jest niecierpliwa tak samo jak tata, ale nigdy by mu tego nie przyznała (II.3, postawa).',
          ru: 'Она так же нетерпелива, как отец, но никогда бы ему в этом не призналась.',
        },
      },
      {
        id: '5',
        prompt: 'Wypowiedź 5',
        answer: 'D',
        evidence: 'I wish I’d just taken notes and gone to talk to her afterwards.',
        explanation: {
          pl: '„I wish I’d…” wyraża żal: mówiąca żałuje, że zareagowała na krytykę szefowej zbyt emocjonalnie. Nikt niczego jej nie doradził, więc zdanie C nie pasuje.',
          ru: '«I wish I’d…» выражает сожаление: она жалеет, что слишком эмоционально отреагировала на критику. Совета ей никто не давал, поэтому C не подходит.',
        },
      },
    ],
  },
];

/** Listening sets per topic; a topic without sets has no Słuchanie tab (§9.1). */
export const listeningSetsByModule: Record<string, ListeningSet[]> = Object.fromEntries(
  Object.entries({
    czlowiek,
    'miejsce-zamieszkania': miejsceZamieszkania,
    'edukacja': edukacja,
    'praca': praca,
    'zycie-prywatne': zyciePrywatne,
    'zywienie': zywienie,
    'zakupy': zakupy,
    'podroze': podroze,
    'kultura': kultura,
    'sport': sport,
    'zdrowie': zdrowie,
    'nauka-technika': naukaTechnika,
    'przyroda': przyroda,
    'panstwo-spoleczenstwo': panstwoSpoleczenstwo,
  }).filter(([, list]) => list.length),
);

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
      if (set.requirements.some((r) => !listeningRequirementsOf(set.level)[r])) problems.push(`${where}: unknown requirement for level ${set.level}`);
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
        } else if (item.maxWords) {
          for (const a of item.answer) if (wordCount(a) > item.maxWords) problems.push(`${at}: the accepted answer "${a}" is longer than ${item.maxWords} words`);
        }
        if (!closed && set.format === 'sentence-completion' && (item.prompt ?? '').split('___').length !== 2) problems.push(`${at}: a sentence to complete needs exactly one gap ___`);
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
