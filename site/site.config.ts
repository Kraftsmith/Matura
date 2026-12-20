/**
 * Everything about the site that is a decision, not content: the name, the addresses, the exam facts
 * with their sources, the open topics. Content itself comes from ../app/src/data (Spec - Landing §3.1).
 */

import { checkoutOpen, freeAccountModules } from '@app/data/access';

/** Product name. Placeholder until the owner decides (Spec - Landing §18, question 1). */
export const SITE_NAME = 'Matura Angielski';

/** Public origin of the site; the app is served under /app/ on the same host. */
export const SITE_URL = import.meta.env.SITE_URL ?? 'https://maturaenglish.pl';
export const APP_PATH = '/app/';

/** Topics open in full on the site, without an account. Adding an id here publishes all of its pages. */
export const openModules: readonly string[] = ['czlowiek'];
export const isOpenModule = (id: string) => openModules.includes(id);

/**
 * The exam the countdown and the "terminy" page talk about. Dates come from the CKE timetable, which
 * the director of CKE publishes by 20 August of the year before the exam; until then the chip says "w maju".
 */
export const matura = {
  year: 2027,
  dateConfirmed: true,
  /** ISO date of the written exam in English at the basic level (9:00). */
  writtenDate: '2027-05-06',
  month: 'maj',
  /** Written English at the extended and bilingual levels (9:00). */
  extendedDate: '2027-05-07',
  /** The oral exam: any day in this window except the listed ones; the school sets each candidate's day. */
  oralFrom: '2027-05-06',
  oralTo: '2027-05-31',
  /** The only deklaracja: 7 February, moved to the 8th in 2027 because the 7th is a Sunday. */
  declarationDeadline: '2027-02-08',
  resultsDate: '2027-07-09',
  /** Termin poprawkowy: written on the first date, oral on the second. */
  retakeWrittenDate: '2027-08-23',
  retakeOralDate: '2027-08-24',
  source: 'Komunikat dyrektora CKE z 20 sierpnia 2026 r. w sprawie harmonogramu egzaminu maturalnego w 2027 roku',
  sourceUrl: 'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/komunikaty/2026_2027/20260820_E8_EM_Komunikat_o_harmonogramie_2027_fin.pdf',
  checkedOn: '2026-12-20',
};

export interface ExamFact {
  /** What the number is; shown in the footnote. */
  label: string;
  value: string;
  /** Official CKE document the number comes from. */
  source: string;
  sourceUrl: string;
  /** "stan na": when the fact was last checked against the source. */
  checkedOn: string;
}

/** The Informator in force for the 2027 exam (CKE confirms it in the general Informator of 20 August 2026). */
const INFORMATOR = {
  source: 'Informator o egzaminie maturalnym z języka angielskiego od roku szkolnego 2024/2025 (CKE)',
  sourceUrl: 'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Informatory/2024/Informator_EM_2024_angielski.pdf',
  checkedOn: '2026-12-20',
};

/** The pass rule is set by law, not by the Informator; from 2028 it also needs 30% in one additional subject. */
const PASS_RULE = {
  source: 'Ustawa z 21 listopada 2024 r. o zmianie ustawy o systemie oświaty (Dz.U. 2024 poz. 1933), art. 9 ust. 1',
  sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/2024/1933/text.pdf',
  checkedOn: '2026-12-20',
};

/** The 14 topics are requirement I.1–14 of the curriculum for a foreign language (III.1.P and III.1.R). */
const PODSTAWA = {
  source: 'Podstawa programowa kształcenia ogólnego, język obcy nowożytny III.1.P i III.1.R (Dz.U. 2024 poz. 1019)',
  sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/2024/1019/text.pdf',
  checkedOn: '2026-12-20',
};

/**
 * Numbers about the exam, each with its source. Nothing about the exam is typed into a page directly:
 * pages render <Fact id="…" /> so that one change here updates every page (Spec - Landing §7.2).
 */
export const examFacts = {
  ppMinutes: { label: 'Czas części pisemnej, poziom podstawowy', value: '120 minut', ...INFORMATOR },
  prMinutes: { label: 'Czas części pisemnej, poziom rozszerzony', value: '150 minut', ...INFORMATOR },
  ppPoints: { label: 'Punkty w części pisemnej, poziom podstawowy', value: '60', ...INFORMATOR },
  ppListening: { label: 'Rozumienie ze słuchu, poziom podstawowy', value: '15 pkt', ...INFORMATOR },
  ppReading: { label: 'Rozumienie tekstów pisanych, poziom podstawowy', value: '20 pkt', ...INFORMATOR },
  ppLanguage: { label: 'Znajomość środków językowych, poziom podstawowy', value: '13 pkt', ...INFORMATOR },
  ppWriting: { label: 'Wypowiedź pisemna, poziom podstawowy', value: '12 pkt', ...INFORMATOR },
  prPoints: { label: 'Punkty w części pisemnej, poziom rozszerzony', value: '60', ...INFORMATOR },
  prLanguage: { label: 'Znajomość środków językowych, poziom rozszerzony', value: '14 pkt', ...INFORMATOR },
  passThreshold: { label: 'Próg zdania (poziom podstawowy i część ustna)', value: '30%', ...PASS_RULE },
  oralMinutes: { label: 'Czas części ustnej', value: 'około 15 minut', ...INFORMATOR },
  oralPoints: { label: 'Punkty w części ustnej', value: '30', ...INFORMATOR },
  oralTasks: { label: 'Zadania w części ustnej', value: '3 zadania i rozmowa wstępna', ...INFORMATOR },
  ppWritingWords: { label: 'Długość wypowiedzi pisemnej, poziom podstawowy', value: '100–150 słów', ...INFORMATOR },
  prWritingWords: { label: 'Długość wypowiedzi pisemnej, poziom rozszerzony', value: '200–250 słów', ...INFORMATOR },
  ppWritingContentOnly: { label: 'Wypowiedź pisemna oceniana tylko za treść, poziom podstawowy', value: 'mniej niż 80 słów', ...INFORMATOR },
  prWritingContentOnly: { label: 'Wypowiedź pisemna oceniana tylko za zgodność z poleceniem, poziom rozszerzony', value: 'mniej niż 160 słów', ...INFORMATOR },
  topics: { label: 'Zakresy tematyczne w podstawie programowej', value: '14', ...PODSTAWA },
} satisfies Record<string, ExamFact>;

export type ExamFactId = keyof typeof examFacts;

/**
 * The free topic, the plans and their prices live in app/src/data/access.ts, shared with the app
 * (Spec - Subskrypcje i cennik §8): the site never types a price. Here only what the pages need by name.
 */
export const pricing = {
  /** Topics a free account opens in full; the same list the app's lock uses. */
  freeAccountModules,
  /** False until the checkout exists: the buy buttons lead to the waiting list instead. */
  checkoutOpen,
};

/** Social accounts, Polish ones first; empty strings hide the link. */
export const social = {
  tiktok: '',
  instagram: '',
  youtube: '',
};

export const CONTACT_EMAIL = 'kontakt@example.com';
