/**
 * Facts about the exam, each with its official source: one place for the site (<Fact>, <Sources>, the
 * matura pages) and the app (the "Matura" section). Nothing about the exam is typed into a page directly
 * (Spec - Landing §7.2; Spec - Egzamin i luki w kursie §14). Checked by the english-matura-expert skill;
 * updated every year from the CKE documents (calendar in Spec/TASKS.md).
 */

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
  /** Official document the fact comes from. */
  source: string;
  sourceUrl: string;
  /** Page, article or point in that document, e.g. "s. 28" or "art. 44zzl ust. 1 pkt 2". */
  page?: string;
  /** "stan na": when the fact was last checked against the source. */
  checkedOn: string;
}

type Source = Pick<ExamFact, 'source' | 'sourceUrl' | 'checkedOn'>;

/** The Informator in force for the 2027 exam (CKE confirms it in the general Informator of 20 August 2026). */
export const INFORMATOR: Source = {
  source: 'Informator o egzaminie maturalnym z języka angielskiego od roku szkolnego 2024/2025 (CKE)',
  sourceUrl: 'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Informatory/2024/Informator_EM_2024_angielski.pdf',
  checkedOn: '2026-12-20',
};

/** The pass rule is set by law, not by the Informator: the transitional rule for 2025–2027. */
export const PASS_RULE: Source = {
  source: 'Ustawa z 21 listopada 2024 r. o zmianie ustawy o systemie oświaty (Dz.U. 2024 poz. 1933), art. 9 ust. 1',
  sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/2024/1933/text.pdf',
  checkedOn: '2026-12-20',
};

/** The statute itself: the permanent pass rule (from 2028), wgląd, appeals. */
export const USTAWA: Source = {
  source: 'Ustawa z 7 września 1991 r. o systemie oświaty, Rozdział 3b (t.j. Dz.U. 2025 poz. 881)',
  sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/2025/881/text.pdf',
  checkedOn: '2026-12-20',
};

/** The Minister's matura regulation: the oral procedure, aids, recordings. */
export const ROZPORZADZENIE: Source = {
  source: 'Rozporządzenie w sprawie egzaminu maturalnego (t.j. Dz.U. 2024 poz. 302 ze zm.)',
  sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/2024/302/text.pdf',
  checkedOn: '2026-12-20',
};

/** How the 2027 session is run, published by CKE every year by 20 August. */
export const INFORMACJA_CKE: Source = {
  source: 'Informacja o sposobie organizacji i przeprowadzania egzaminu maturalnego w roku szkolnym 2026/2027 (CKE)',
  sourceUrl: 'https://bip.cke.gov.pl/attachments/download/10398',
  checkedOn: '2026-12-20',
};

/** Adaptations for the 2027 session; also says when the oral is recorded. */
export const DOSTOSOWANIA: Source = {
  source: 'Komunikat dyrektora CKE z 20 sierpnia 2026 r. w sprawie dostosowań w roku szkolnym 2026/2027',
  sourceUrl: 'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/komunikaty/2026_2027/20260820_EM_Komunikat_o_dostosowaniach_2027_fin.pdf',
  checkedOn: '2026-12-20',
};

export const ZASADY_PP: Source = {
  source: 'Zasady oceniania rozwiązań zadań, język angielski, poziom podstawowy, maj 2026 (CKE)',
  sourceUrl: 'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-2605-zasady.pdf',
  checkedOn: '2026-12-20',
};

export const ZASADY_PR: Source = {
  source: 'Zasady oceniania rozwiązań zadań, język angielski, poziom rozszerzony, maj 2026 (CKE)',
  sourceUrl: 'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Jezyk_angielski/poziom_rozszerzony/MJAP-R0-100-200-2605-zasady.pdf',
  checkedOn: '2026-12-20',
};

/** The 14 topics are requirement I.1–14 of the curriculum for a foreign language (III.1.P and III.1.R). */
export const PODSTAWA: Source = {
  source: 'Podstawa programowa kształcenia ogólnego, język obcy nowożytny III.1.P i III.1.R (Dz.U. 2024 poz. 1019)',
  sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/2024/1019/text.pdf',
  checkedOn: '2026-12-20',
};

/** Numbers and rules about the exam. Pages render <Fact id="…" />, so one change here updates every page. */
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
  passRule2028: {
    label: 'Warunek zdania od 2028 roku: wynik z jednego przedmiotu dodatkowego',
    value: 'co najmniej 30%',
    ...USTAWA,
    page: 'art. 44zzl ust. 1 pkt 2; Dz.U. 2024 poz. 1933, art. 10 ust. 7',
  },
  oralMinutes: { label: 'Czas części ustnej', value: 'około 15 minut', ...INFORMATOR },
  oralPoints: { label: 'Punkty w części ustnej', value: '30', ...INFORMATOR },
  oralTasks: { label: 'Zadania w części ustnej', value: '3 zadania i rozmowa wstępna', ...INFORMATOR },
  oralTask1: { label: 'Zadanie 1 części ustnej (rozmowa z odgrywaniem roli)', value: 'do 4 minut', ...INFORMATOR, page: 's. 9–10' },
  oralTask2: { label: 'Zadanie 2 części ustnej (opis ilustracji i trzy pytania)', value: 'do 3 minut', ...INFORMATOR, page: 's. 9–10' },
  oralTask3: { label: 'Zadanie 3 części ustnej (materiał stymulujący)', value: 'do 5 minut', ...INFORMATOR, page: 's. 9–10' },
  oralTask2Elements: { label: 'Ocena treści zadania 2 części ustnej', value: 'opis ilustracji to jeden z czterech elementów; trzy pozostałe to odpowiedzi na pytania', ...INFORMATOR, page: 's. 11' },
  oralNoPrep: { label: 'Czas na przygotowanie w części ustnej', value: 'brak osobnego czasu; czas na zapoznanie się z poleceniem wlicza się w czas zadania', ...INFORMATOR, page: 's. 9' },
  oralDraw: { label: 'Wybór zestawu zadań w części ustnej', value: 'zdający losuje numer zestawu', ...ROZPORZADZENIE, page: '§ 28 ust. 3' },
  oralCommittee: { label: 'Zespół przedmiotowy w części ustnej', value: 'co najmniej dwóch nauczycieli języka, w tym co najmniej jeden z innej szkoły', ...INFORMACJA_CKE, page: 'pkt 11' },
  oralResultSameDay: { label: 'Wynik części ustnej', value: 'ogłaszany w dniu egzaminu', ...ROZPORZADZENIE, page: '§ 32' },
  oralNotRecorded: { label: 'Nagrywanie części ustnej', value: 'egzamin nie jest nagrywany', ...DOSTOSOWANIA, page: 'przypis 3' },
  ppWritingWords: { label: 'Długość wypowiedzi pisemnej, poziom podstawowy', value: '100–150 słów', ...INFORMATOR },
  prWritingWords: { label: 'Długość wypowiedzi pisemnej, poziom rozszerzony', value: '200–250 słów', ...INFORMATOR },
  prWritingLengthScored: { label: 'Punkt za długość wypowiedzi pisemnej, poziom rozszerzony', value: '180–280 słów', ...ZASADY_PR, page: 's. 28' },
  ppWritingContentOnly: { label: 'Wypowiedź pisemna oceniana tylko za treść, poziom podstawowy', value: 'mniej niż 80 słów', ...INFORMATOR },
  prWritingContentOnly: { label: 'Wypowiedź pisemna oceniana tylko za zgodność z poleceniem, poziom rozszerzony', value: 'mniej niż 160 słów', ...INFORMATOR },
  prWritingForm: { label: 'Cechy formy wypowiedzi pisemnej, poziom rozszerzony', value: 'teza we wstępie rozprawki, tytuł artykułu, zwroty na początek i koniec listu formalnego', ...ZASADY_PR, page: 's. 28' },
  prPunctuation: { label: 'Interpunkcja w wypowiedzi pisemnej, poziom rozszerzony', value: 'jest oceniana, ale błędy interpunkcyjne są traktowane jako mniej istotne niż ortograficzne', ...ZASADY_PR },
  ppPunctuation: { label: 'Interpunkcja w wypowiedzi pisemnej, poziom podstawowy', value: 'nie jest oceniana', ...ZASADY_PP, page: 's. 34–35' },
  topics: { label: 'Zakresy tematyczne w podstawie programowej', value: '14', ...PODSTAWA },
} satisfies Record<string, ExamFact>;

export type ExamFactId = keyof typeof examFacts;

/**
 * What passing needs besides 30% at PP and 30% in the oral, by exam year. 2025–2027: an additional subject
 * must be sat, with no minimum (Dz.U. 2024 poz. 1933, art. 9 ust. 1). From 2028: at least 30% in one
 * additional subject (art. 44zzl ust. 1 pkt 2 ustawy), also for those who first sat in 2023–2027.
 */
export const passRule = (year: number): { additionalSubjectMin: string | null } => ({
  additionalSubjectMin: year >= 2028 ? '30%' : null,
});
