// The extension is spelled out because vite.config.ts imports this file to check the data at build time.
import type { RolePlayTask, StimulusTask } from '../types/index.ts';
import * as czlowiek from './speaking/czlowiek.ts';
import * as miejsceZamieszkania from './speaking/miejsce-zamieszkania.ts';
import * as edukacja from './speaking/edukacja.ts';
import * as praca from './speaking/praca.ts';
import * as zyciePrywatne from './speaking/zycie-prywatne.ts';
import * as zywienie from './speaking/zywienie.ts';
import * as zakupy from './speaking/zakupy.ts';
import * as podroze from './speaking/podroze.ts';
import * as kultura from './speaking/kultura.ts';
import * as sport from './speaking/sport.ts';
import * as zdrowie from './speaking/zdrowie.ts';
import * as naukaTechnika from './speaking/nauka-technika.ts';
import * as przyroda from './speaking/przyroda.ts';
import * as panstwoSpoleczenstwo from './speaking/panstwo-spoleczenstwo.ts';

/**
 * Oral tasks 1 and 3 by topic (Spec - Egzamin i luki §7.2, §7.4). Written for this course after the sample sets
 * of the Informator 2024/2025 (s. 45–55), not taken from CKE. Task 2 is `pictureDescription` of each module.
 */
interface TopicOral {
  rolePlay: RolePlayTask | null;
  stimulus: StimulusTask | null;
}

const byTopic: Record<string, TopicOral> = {
  czlowiek,
  'miejsce-zamieszkania': miejsceZamieszkania,
  edukacja,
  praca,
  'zycie-prywatne': zyciePrywatne,
  zywienie,
  zakupy,
  podroze,
  kultura,
  sport,
  zdrowie,
  'nauka-technika': naukaTechnika,
  przyroda,
  'panstwo-spoleczenstwo': panstwoSpoleczenstwo,
};

export const rolePlayByModule: Record<string, RolePlayTask> = Object.fromEntries(
  Object.entries(byTopic).flatMap(([id, t]) => (t.rolePlay ? [[id, t.rolePlay]] : [])),
);
export const stimulusByModule: Record<string, StimulusTask> = Object.fromEntries(
  Object.entries(byTopic).flatMap(([id, t]) => (t.stimulus ? [[id, t.stimulus]] : [])),
);

/** Requirements IV, VI and VIII.1 of III.1.P, in Polish: shown as „Co sprawdza” (Dz.U. 2024 poz. 1019). */
export const speakingRequirements: Record<string, string> = {
  'IV.1': 'opisuje ludzi, zwierzęta, przedmioty, miejsca i zjawiska',
  'IV.2': 'opowiada o czynnościach, doświadczeniach i wydarzeniach z przeszłości i teraźniejszości',
  'IV.3': 'przedstawia fakty z przeszłości i teraźniejszości',
  'IV.4': 'przedstawia intencje, marzenia, nadzieje i plany na przyszłość',
  'IV.5': 'opisuje upodobania',
  'IV.6': 'wyraża i uzasadnia swoje opinie i poglądy, przedstawia i ustosunkowuje się do opinii i poglądów innych osób',
  'IV.7': 'wyraża i opisuje uczucia i emocje',
  'IV.8': 'przedstawia zalety i wady różnych rozwiązań',
  'IV.9': 'wyraża pewność, przypuszczenie, wątpliwości dotyczące zdarzeń z teraźniejszości i przyszłości',
  'IV.10': 'przedstawia sposób postępowania (np. udziela instrukcji, wskazówek, określa zasady)',
  'IV.11': 'stosuje formalny lub nieformalny styl wypowiedzi adekwatnie do sytuacji',
  'VI.1': 'przedstawia siebie i inne osoby',
  'VI.2': 'nawiązuje kontakty towarzyskie; rozpoczyna, prowadzi i kończy rozmowę; podtrzymuje rozmowę w przypadku trudności w jej przebiegu',
  'VI.3': 'uzyskuje i przekazuje informacje i wyjaśnienia',
  'VI.4': 'wyraża swoje opinie i uzasadnia je, pyta o opinie, zgadza się lub nie zgadza się z opiniami innych osób, wyraża wątpliwość',
  'VI.5': 'wyraża i uzasadnia swoje upodobania, preferencje, intencje i pragnienia, pyta o upodobania, preferencje, intencje i pragnienia innych osób',
  'VI.6': 'składa życzenia i gratulacje, odpowiada na życzenia i gratulacje',
  'VI.7': 'zaprasza i odpowiada na zaproszenie',
  'VI.8': 'proponuje, przyjmuje i odrzuca propozycje, zachęca; prowadzi proste negocjacje w sytuacjach życia codziennego',
  'VI.9': 'prosi o radę i udziela rady',
  'VI.10': 'pyta o pozwolenie, udziela i odmawia pozwolenia',
  'VI.11': 'ostrzega, nakazuje, zakazuje, instruuje',
  'VI.12': 'wyraża prośbę oraz zgodę na spełnienie prośby lub odmowę spełnienia prośby',
  'VI.13': 'wyraża uczucia i emocje',
  'VI.14': 'stosuje zwroty i formy grzecznościowe',
  'VI.15': 'dostosowuje styl wypowiedzi (formalny lub nieformalny) do sytuacji',
  'VIII.1': 'przekazuje w języku obcym informacje zawarte w materiałach wizualnych',
};

const blank = (s: string | undefined) => !s?.trim();

/** Broken oral tasks stop the build (§17, criterion 1): a wrong id, a point without an examiner's line, a picture path off the scheme. */
export const validateSpeaking = (moduleIds: readonly string[] = Object.keys(byTopic)): string[] => {
  const problems: string[] = [];
  for (const id of Object.keys(byTopic)) if (!moduleIds.includes(id)) problems.push(`speaking: unknown topic ${id}`);
  for (const [id, { rolePlay: r, stimulus: s }] of Object.entries(byTopic)) {
    if (r) {
      const where = `${id}/rola`;
      if (r.id !== `${id}-rola`) problems.push(`${where}: id should be ${id}-rola`);
      if (blank(r.situationPl) || blank(r.title) || blank(r.examinerRolePl)) problems.push(`${where}: empty situation, title or examiner's role`);
      if (r.elementsPl.length !== 4 || r.elementsPl.some(blank)) problems.push(`${where}: needs four points`);
      for (const e of [0, 1, 2, 3]) if (!r.examinerLines.some((l) => l.element === e)) problems.push(`${where}: no examiner's line for point ${e + 1}`);
      if (r.examinerLines.some((l) => blank(l.text))) problems.push(`${where}: an empty examiner's line`);
      if (r.modelDialogue[0]?.speaker !== 'candidate') problems.push(`${where}: the candidate starts the model dialogue`);
      if (r.modelDialogue.some((l) => blank(l.text))) problems.push(`${where}: an empty line in the model dialogue`);
      if (r.requirements.some((q) => !speakingRequirements[q])) problems.push(`${where}: unknown requirement`);
    }
    if (s) {
      const where = `${id}/material`;
      if (s.id !== `${id}-material`) problems.push(`${where}: id should be ${id}-material`);
      if (blank(s.instructionPl) || blank(s.title) || s.bulletsPl.length !== 2 || s.bulletsPl.some(blank)) problems.push(`${where}: empty instruction, title or bullets`);
      s.options.forEach((o, i) => {
        if (o.image !== `/images/stimulus/${id}-${'abc'[i]}.webp`) problems.push(`${where}: picture ${i + 1} should be /images/stimulus/${id}-${'abc'[i]}.webp`);
        if (blank(o.alt)) problems.push(`${where}: picture ${i + 1} has no description`);
      });
      if (s.options.length !== 3) problems.push(`${where}: needs three pictures`);
      if (s.questions.length !== 4 || s.questions.some(blank)) problems.push(`${where}: needs four questions`);
      const m = s.modelAnswer;
      if (![0, 1, 2].includes(m.chosen) || blank(m.choice) || blank(m.rejection) || m.answers.length !== 4 || m.answers.some(blank)) problems.push(`${where}: incomplete model answer`);
      if (s.requirements.some((q) => !speakingRequirements[q])) problems.push(`${where}: unknown requirement`);
    }
  }
  return problems;
};

/**
 * Questions for the rozmowa wstępna of the mock exam (§7.5): short questions about the learner, as the examiner asks
 * before the set (Informator 2024/2025, s. 45, gives examples by topic). Ours, written for this course.
 */
export const warmUpQuestions: string[] = [
  'What do you usually do after school?',
  'How do you like to spend your weekends? (Why?)',
  'Do you prefer spending time indoors or outdoors? (Why?)',
  'What kind of music do you listen to most often?',
  'Is there a sport you enjoy watching or doing? (Why? / Why not?)',
  'What is your favourite place in your town? (Why?)',
  'Have you got any plans for the summer holidays?',
  'Do you like cooking? (Why? / Why not?)',
  'How do you usually get to school?',
  'What would you like to do after the matura?',
  'Do you prefer reading books or watching films? (Why?)',
  'Who do you usually spend your free time with?',
];
