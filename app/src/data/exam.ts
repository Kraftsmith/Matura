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
  /** ISO date of the written exam in English at the basic level (at writtenTime). */
  writtenDate: '2027-05-06',
  month: 'maj',
  /** Written English at the extended and bilingual levels (at writtenTime). */
  extendedDate: '2027-05-07',
  /** Start of both written exams in the main session. */
  writtenTime: '9:00',
  /** The oral exam: any day in this window except the listed ones; the school sets each candidate's day. */
  oralFrom: '2027-05-06',
  oralTo: '2027-05-31',
  /** Days in the oral window with no oral exams (Informacja CKE pkt 22, harmonogram). */
  oralExcluded: ['2027-05-09', '2027-05-16', '2027-05-23', '2027-05-27', '2027-05-30'],
  /** The only deklaracja: 7 February, moved to the 8th in 2027 because the 7th is a Sunday. */
  declarationDeadline: '2027-02-08',
  resultsDate: '2027-07-09',
  /** Termin poprawkowy: written on the first date, oral on the second. */
  retakeWrittenDate: '2027-08-23',
  retakeOralDate: '2027-08-24',
  /** Date of the announcement the dates come from. */
  publishedOn: '2026-08-20',
  source: 'Komunikat dyrektora CKE z 20 sierpnia 2026 r. w sprawie harmonogramu egzaminu maturalnego w 2027 roku',
  sourceUrl: 'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/komunikaty/2026_2027/20260820_E8_EM_Komunikat_o_harmonogramie_2027_fin.pdf',
  checkedOn: '2026-12-21',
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

/** The rules of the 2023 and 2024 papers: the Informator 2022/2023 amended for those two years. Historical, for old papers only. */
export const ANEKS: Source = {
  source: 'Aneks do Informatora o egzaminie maturalnym z języka angielskiego na lata szkolne 2022/2023 i 2023/2024 (CKE)',
  sourceUrl: 'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Informatory/2023/Aneks_2023_2024_jezyk_angielski_EM.pdf',
  checkedOn: '2026-12-21',
};

/** The papers of May 2023 and May 2024 (written under the Aneks): what was actually asked. */
export const ARKUSZE_PP_2023_2024: Source = {
  source: 'Arkusze CKE z języka angielskiego, poziom podstawowy, maj 2023 i maj 2024 (strony arkuszy z danego roku na cke.gov.pl)',
  sourceUrl: 'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2023/arkusze/2024-2/',
  checkedOn: '2026-12-21',
};

/** The papers of May 2025 and May 2026 (written under the Informator 2024/2025): what was actually asked. */
export const ARKUSZE_PP_2025_2026: Source = {
  source: 'Arkusze CKE z języka angielskiego, poziom podstawowy, maj 2025 i maj 2026 (strony arkuszy z danego roku na cke.gov.pl)',
  sourceUrl: 'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2023/arkusze/2026-2/',
  checkedOn: '2026-12-21',
};

/** The pass rule is set by law, not by the Informator: the transitional rules for 2025–2027 (art. 8–10). */
export const PASS_RULE: Source = {
  source: 'Ustawa z 21 listopada 2024 r. o zmianie ustawy o systemie oświaty (Dz.U. 2024 poz. 1933)',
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
  source: 'Informacja o sposobie organizacji i przeprowadzania egzaminu maturalnego w Formule 2023 oraz w Formule 2015 obowiązująca w roku szkolnym 2026/2027 (CKE)',
  sourceUrl: 'https://bip.cke.gov.pl/attachments/download/10398',
  checkedOn: '2026-12-21',
};

/** Adaptations for the 2027 session; also says when the oral is recorded. */
export const DOSTOSOWANIA: Source = {
  source: 'Komunikat dyrektora CKE z 20 sierpnia 2026 r. w sprawie szczegółowych sposobów dostosowania warunków i form przeprowadzania egzaminu maturalnego w roku szkolnym 2026/2027',
  sourceUrl: 'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/komunikaty/2026_2027/20260820_EM_Komunikat_o_dostosowaniach_2027_fin.pdf',
  checkedOn: '2026-12-21',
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

/** Aids allowed in the 2027 session: for English, only a black pen. */
export const PRZYBORY: Source = {
  source: 'Komunikat dyrektora CKE z 20 sierpnia 2026 r. w sprawie materiałów i przyborów pomocniczych w 2027 roku',
  sourceUrl: 'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/komunikaty/2026_2027/20260820_E8_EM_Komunikat_o_przyborach_2027_fin.pdf',
  checkedOn: '2026-12-21',
};

/** The timetable of the 2027 session (the same document as matura.source). */
export const HARMONOGRAM: Source = {
  source: 'Komunikat dyrektora CKE z 20 sierpnia 2026 r. w sprawie harmonogramu egzaminu maturalnego w 2027 roku',
  sourceUrl: 'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/komunikaty/2026_2027/20260820_E8_EM_Komunikat_o_harmonogramie_2027_fin.pdf',
  checkedOn: '2026-12-21',
};

/** The list of olympiads that exempt from the matura in 2026/2027 (update of 3 July 2026). */
export const OLIMPIADY: Source = {
  source: 'Komunikat Ministra Edukacji w sprawie wykazów olimpiad przedmiotowych w roku szkolnym 2026/2027',
  sourceUrl: 'https://www.gov.pl/web/edukacja/komunikat-ministra-edukacji-w-sprawie-wykazow-olimpiad-przedmiotowych-przeprowadzanych-z-przedmiotu-lub-przedmiotow-objetych-egzaminem-osmoklasisty-lub-egzaminem-maturalnym-oraz-konkursow-dla-uczniow-szkol-i-placowek-artystycznych',
  checkedOn: '2026-12-21',
};

/** Numbers and rules about the exam. Pages render <Fact id="…" />, so one change here updates every page. */
export const examFacts = {
  ppMinutes: { label: 'Czas części pisemnej, poziom podstawowy', value: '120 minut', ...INFORMATOR, page: 's. 8', checkedOn: '2026-12-21' },
  prMinutes: { label: 'Czas części pisemnej, poziom rozszerzony', value: '150 minut', ...INFORMATOR, page: 's. 8', checkedOn: '2026-12-21' },
  ppPoints: { label: 'Punkty w części pisemnej, poziom podstawowy', value: '60', ...INFORMATOR, page: 's. 15–17 (suma punktów za części)', checkedOn: '2026-12-21' },
  ppListening: { label: 'Rozumienie ze słuchu, poziom podstawowy', value: '15 pkt', ...INFORMATOR, page: 's. 15', checkedOn: '2026-12-21' },
  ppReading: { label: 'Rozumienie tekstów pisanych, poziom podstawowy', value: '20 pkt', ...INFORMATOR, page: 's. 16', checkedOn: '2026-12-21' },
  ppLanguage: { label: 'Znajomość środków językowych, poziom podstawowy', value: '13 pkt', ...INFORMATOR, page: 's. 16', checkedOn: '2026-12-21' },
  ppWriting: { label: 'Wypowiedź pisemna, poziom podstawowy', value: '12 pkt', ...INFORMATOR, page: 's. 17', checkedOn: '2026-12-21' },
  prPoints: { label: 'Punkty w części pisemnej, poziom rozszerzony', value: '60', ...INFORMATOR, page: 's. 15–17 (suma punktów za części)', checkedOn: '2026-12-21' },
  prLanguage: { label: 'Znajomość środków językowych, poziom rozszerzony', value: '14 pkt', ...INFORMATOR, page: 's. 16', checkedOn: '2026-12-21' },
  passThreshold: { label: 'Próg zdania (część pisemna na poziomie podstawowym i część ustna)', value: '30%', ...PASS_RULE, page: 'art. 9 ust. 1', checkedOn: '2026-12-21' },
  passRuleAdditional: {
    label: 'Warunek zdania w latach 2025–2027: przedmiot dodatkowy',
    value: 'trzeba przystąpić do jednego przedmiotu dodatkowego na poziomie rozszerzonym (z języka obcego: rozszerzonym albo dwujęzycznym), bez minimalnego wyniku; z tego obowiązku są zwolnione osoby z dyplomem technika, oprócz absolwentów oddziałów dwujęzycznych',
    ...PASS_RULE,
    page: 'art. 9 ust. 1 pkt 2; ustawa o systemie oświaty art. 44zzd ust. 4 i 4b–4c, art. 44zze ust. 3',
    checkedOn: '2026-12-21',
  },
  passRule2028: {
    label: 'Warunek zdania od 2028 roku: wynik z jednego przedmiotu dodatkowego',
    value: 'co najmniej 30%',
    ...USTAWA,
    page: 'art. 44zzl ust. 1 pkt 2; Dz.U. 2024 poz. 1933, art. 10 ust. 7',
  },
  resultScale: { label: 'Jak podaje się wynik', value: 'część ustna w procentach; część pisemna w procentach i na skali centylowej', ...USTAWA, page: 'art. 44zzk ust. 1', checkedOn: '2026-12-21' },
  oralMinutes: { label: 'Czas części ustnej', value: 'nie dłużej niż 15 minut', ...ROZPORZADZENIE, page: '§ 28 ust. 3', checkedOn: '2026-12-21' },
  oralPoints: { label: 'Punkty w części ustnej', value: '30', ...INFORMATOR, page: 's. 10 (suma punktów za kryteria)', checkedOn: '2026-12-21' },
  oralTasks: { label: 'Zadania w części ustnej', value: '3 zadania i rozmowa wstępna', ...INFORMATOR, page: 's. 9–10', checkedOn: '2026-12-21' },
  oralTask1: { label: 'Zadanie 1 części ustnej (rozmowa z odgrywaniem roli)', value: 'do 4 minut', ...INFORMATOR, page: 's. 9–10' },
  oralTask2: { label: 'Zadanie 2 części ustnej (opis ilustracji i trzy pytania)', value: 'do 3 minut', ...INFORMATOR, page: 's. 9–10' },
  oralTask3: { label: 'Zadanie 3 części ustnej (materiał stymulujący)', value: 'do 5 minut', ...INFORMATOR, page: 's. 9–10' },
  oralTaskElements: { label: 'Ocena treści zadań części ustnej', value: 'w każdym zadaniu są cztery elementy; liczy się, do ilu się odniosłeś i ile rozwinąłeś (0–6 pkt za zadanie)', ...INFORMATOR, page: 's. 9–13', checkedOn: '2026-12-21' },
  oralNoPrep: { label: 'Czas na przygotowanie w części ustnej', value: 'brak osobnego czasu; czas na zapoznanie się z poleceniem wlicza się w czas zadania', ...INFORMATOR, page: 's. 9' },
  oralDraw: { label: 'Wybór zestawu zadań w części ustnej', value: 'zdający losuje numer zestawu', ...ROZPORZADZENIE, page: '§ 28 ust. 3' },
  oralCommittee: { label: 'Zespół przedmiotowy w części ustnej', value: 'co najmniej dwóch nauczycieli języka, w tym co najmniej jeden z innej szkoły', ...INFORMACJA_CKE, page: 'pkt 11' },
  oralResultSameDay: { label: 'Wynik części ustnej', value: 'ogłaszany w dniu egzaminu', ...ROZPORZADZENIE, page: '§ 32' },
  oralNotRecorded: { label: 'Nagrywanie części ustnej', value: 'egzamin nie jest nagrywany; wyjątek to sytuacja, gdy nauczyciel wspomagający czyta zdającemu lub pisze za niego', ...DOSTOSOWANIA, page: 'przypis 3' },
  ppWritingWords: { label: 'Długość wypowiedzi pisemnej, poziom podstawowy', value: '100–150 słów', ...INFORMATOR, page: 's. 17', checkedOn: '2026-12-21' },
  prWritingWords: { label: 'Długość wypowiedzi pisemnej, poziom rozszerzony', value: '200–250 słów', ...INFORMATOR, page: 's. 17', checkedOn: '2026-12-21' },
  prWritingLengthScored: { label: 'Punkt za długość wypowiedzi pisemnej, poziom rozszerzony', value: '180–280 słów', ...ZASADY_PR, page: 's. 28' },
  ppWritingWords2023: { label: 'Długość wypowiedzi pisemnej, poziom podstawowy, arkusze 2023 i 2024', value: '80–130 słów', ...ANEKS, page: 's. 28' },
  ppWritingContentOnly2023: { label: 'Wypowiedź oceniana tylko za treść, poziom podstawowy, arkusze 2023 i 2024', value: '60 słów lub mniej', ...ANEKS, page: 's. 28' },
  ppListening2023: { label: 'Zadania ze słuchu, poziom podstawowy, w arkuszach 2023 i 2024', value: 'prawda/fałsz, dobieranie i wybór wielokrotny, po 5 pkt, wszystkie zamknięte', ...ARKUSZE_PP_2023_2024, page: 'zadania 1–3 w arkuszach z maja 2023 i maja 2024' },
  ppListening2025: { label: 'Zadania ze słuchu, poziom podstawowy, w arkuszach 2025 i 2026', value: 'trzy zadania za 5, 6 i 4 pkt; trzecie to zadanie otwarte z lukami', ...ARKUSZE_PP_2025_2026, page: 'zadania 1–3 w arkuszach z maja 2025 i maja 2026' },
  ppListeningOpen: { label: 'Zadania otwarte w rozumieniu ze słuchu, poziom podstawowy, od 2025 roku', value: 'co najmniej jedno zadanie otwarte', ...INFORMATOR, page: 's. 15', checkedOn: '2026-12-21' },
  ppWritingContentOnly: { label: 'Wypowiedź pisemna oceniana tylko za treść, poziom podstawowy', value: 'mniej niż 80 słów', ...INFORMATOR, page: 's. 25', checkedOn: '2026-12-21' },
  prWritingContentOnly: { label: 'Wypowiedź pisemna oceniana tylko za zgodność z poleceniem, poziom rozszerzony', value: 'mniej niż 160 słów', ...ZASADY_PR, page: 's. 41–42', checkedOn: '2026-12-21' },
  prWritingForm: { label: 'Cechy formy wypowiedzi pisemnej, poziom rozszerzony', value: 'teza we wstępie rozprawki, tytuł artykułu, zwroty na początek i koniec listu formalnego', ...ZASADY_PR, page: 's. 28' },
  prPunctuation: { label: 'Interpunkcja w wypowiedzi pisemnej, poziom rozszerzony', value: 'jest oceniana, ale błędy interpunkcyjne są traktowane jako mniej istotne niż ortograficzne', ...ZASADY_PR, page: 's. 40', checkedOn: '2026-12-21' },
  ppPunctuation: { label: 'Interpunkcja w wypowiedzi pisemnej, poziom podstawowy', value: 'nie jest oceniana', ...ZASADY_PP, page: 's. 34–35' },
  topics: { label: 'Zakresy tematyczne w podstawie programowej', value: '14', ...PODSTAWA },
  ppListeningRecording: { label: 'Nagranie do rozumienia ze słuchu, poziom podstawowy', value: 'około 25 minut', ...INFORMATOR, page: 's. 15' },
  prListeningRecording: { label: 'Nagranie do rozumienia ze słuchu, poziom rozszerzony', value: 'około 30 minut', ...INFORMATOR, page: 's. 15' },
  listeningTwice: { label: 'Odtwarzanie nagrań w części pisemnej', value: 'każdy tekst jest odtwarzany dwukrotnie', ...INFORMACJA_CKE, page: 'pkt 2.3.1' },
  ppReadingWords: { label: 'Długość tekstów do czytania, poziom podstawowy', value: 'około 1100–1500 słów łącznie', ...INFORMATOR, page: 's. 16' },
  prReadingWords: { label: 'Długość tekstów do czytania, poziom rozszerzony', value: 'około 1400–1800 słów łącznie', ...INFORMATOR, page: 's. 16' },
  prReading: { label: 'Rozumienie tekstów pisanych, poziom rozszerzony', value: '18 pkt', ...INFORMATOR, page: 's. 16' },
  prListening: { label: 'Rozumienie ze słuchu, poziom rozszerzony', value: '15 pkt', ...INFORMATOR, page: 's. 16' },
  prWriting: { label: 'Wypowiedź pisemna, poziom rozszerzony', value: '13 pkt', ...INFORMATOR, page: 's. 17' },
  wrongLanguageZero: { label: 'Odpowiedź w języku innym niż w poleceniu', value: '0 pkt', ...INFORMATOR, page: 's. 19' },
  openTaskSpelling: { label: 'Otwarte zadania ze środków językowych', value: 'wymagana jest pełna poprawność gramatyczna i ortograficzna', ...ZASADY_PP, page: 's. 2' },
  openAnswerComprehension: {
    label: 'Pisownia w otwartych zadaniach ze słuchu i z czytania',
    value: 'odpowiedź musi być komunikatywna; błąd w rzadszym słowie może być uznany, jeśli nie zakłóca komunikacji; liczby, godziny i często używane słowa trzeba zapisać poprawnie; błąd, który zmienia znaczenie albo robi z wyrazu słowo nie do rozpoznania, i zapis fonetyczny nie są uznawane',
    ...ZASADY_PP,
    page: 's. 2–3, 6',
    checkedOn: '2026-12-21',
  },
  blackPen: { label: 'Co wolno mieć na egzaminie pisemnym z języka angielskiego', value: 'tylko długopis lub pióro z czarnym tuszem; nie wolno używać pióra ścieralnego', ...PRZYBORY },
  noDictionary: { label: 'Słownik na egzaminie z języka obcego', value: 'nie wolno korzystać ze słownika ani w części pisemnej, ani w ustnej', ...ROZPORZADZENIE, page: '§ 40 ust. 3, § 28 ust. 6' },
  noDevices: {
    label: 'Urządzenia telekomunikacyjne',
    value: 'nie wolno ich wnosić do sali; za wniesienie lub użycie egzamin jest unieważniany; wyjątek to urządzenie do monitorowania stanu zdrowia, które leży na stoliku zespołu nadzorującego',
    ...USTAWA,
    page: 'art. 44zzt ust. 2 i 2a, art. 44zzv',
    checkedOn: '2026-12-21',
  },
  smartwatch: { label: 'Zegarek z funkcjami komunikacji', value: 'jest urządzeniem telekomunikacyjnym i nie wolno go wnosić', ...INFORMACJA_CKE, page: 'pkt 16' },
  waterAllowed: { label: 'Woda na egzaminie', value: 'wolno mieć butelkę wody', ...INFORMACJA_CKE, page: 'pkt 16' },
  lateArrival: {
    label: 'Spóźnienie na egzamin pisemny',
    value: 'po rozdaniu arkuszy spóźnionego zdającego nie wpuszcza się do sali; w uzasadnionych przypadkach przewodniczący może go wpuścić tylko do czasu zapisania godzin rozpoczęcia i zakończenia, a godzina zakończenia się nie zmienia',
    ...INFORMACJA_CKE,
    page: 'pkt 16',
  },
  answerSheet: { label: 'Karta odpowiedzi', value: 'odpowiedzi do zadań zamkniętych przenosi się na kartę w czasie egzaminu; odpowiedź zaznaczona na karcie jest ostateczna', ...INFORMACJA_CKE, page: 'pkt 16' },
  reviewWindow: { label: 'Wgląd do pracy egzaminacyjnej', value: 'w ciągu 6 miesięcy od wydania świadectwa lub informacji o wynikach; tylko część pisemna', ...USTAWA, page: 'art. 44zzz ust. 1' },
  verificationDays: { label: 'Wniosek o weryfikację sumy punktów', value: 'w ciągu 2 dni roboczych od wglądu', ...USTAWA, page: 'art. 44zzz ust. 3' },
  appealDays: { label: 'Odwołanie do Kolegium Arbitrażu Egzaminacyjnego', value: 'w ciągu 7 dni od otrzymania wyniku weryfikacji; tylko część pisemna; rozstrzygnięcie jest ostateczne', ...USTAWA, page: 'art. 44zzz ust. 7–18' },
  complaintDays: { label: 'Zastrzeżenie dotyczące przebiegu egzaminu (pisemnego lub ustnego)', value: 'do OKE w ciągu 2 dni roboczych od dnia egzaminu', ...USTAWA, page: 'art. 44zzy' },
  retakeWho: {
    label: 'Kto może przystąpić do egzaminu poprawkowego',
    value: 'zdający, który przystąpił do wszystkich egzaminów obowiązkowych i do co najmniej jednego przedmiotu dodatkowego w części pisemnej (jeśli miał taki obowiązek), nie zdał wyłącznie jednego przedmiotu obowiązkowego w części ustnej albo w części pisemnej i któremu nie unieważniono egzaminu',
    ...PASS_RULE,
    page: 'art. 10 ust. 1; ustawa o systemie oświaty art. 44zzm ust. 2',
    checkedOn: '2026-12-21',
  },
  retakeStatement: { label: 'Oświadczenie o przystąpieniu do egzaminu poprawkowego', value: 'w ciągu 7 dni od ogłoszenia wyników, w 2027 r. do 16 lipca', ...USTAWA, page: 'art. 44zzm ust. 3; Informacja CKE 2026/2027, pkt 13.4', checkedOn: '2026-12-21' },
  retakeResults: { label: 'Wyniki egzaminu poprawkowego 2027', value: '10 września 2027 r.', ...HARMONOGRAM },
  retakeYears: { label: 'Ile lat można zdawać tylko niezdane przedmioty', value: '5 lat, licząc od października roku pierwszego egzaminu', ...PASS_RULE, page: 'art. 10 ust. 2', checkedOn: '2026-12-21' },
  feeThirdAttempt: {
    label: 'Opłata za egzamin',
    value: '50 zł za każdy przedmiot w danej części i na danym poziomie; płaci się tylko za trzecie i kolejne podejście do tego samego przedmiotu albo za przedmiot dodatkowy, który ktoś wcześniej zadeklarował i do którego nie przystąpił; wpłata od 1 stycznia do 7 marca (w 2027 r. do 8 marca)',
    ...USTAWA,
    page: 'art. 44zzq ust. 1 i 3; rozporządzenie w sprawie egzaminu maturalnego § 56 ust. 1',
    checkedOn: '2026-12-21',
  },
  improveOnlyExtended: { label: 'Podwyższenie wyniku z języka obcego po uzyskaniu świadectwa', value: 'tylko na poziomie rozszerzonym albo dwujęzycznym, nie na podstawowym', ...INFORMACJA_CKE, page: 'pkt 7.6' },
  additionalDate: {
    label: 'Termin dodatkowy (choroba lub zdarzenie losowe) 2027',
    value: 'poziom rozszerzony i dwujęzyczny 2 czerwca, godz. 14:00; poziom podstawowy 3 czerwca, godz. 9:00; część ustna 7–9 czerwca',
    ...HARMONOGRAM,
  },
  additionalRequest: {
    label: 'Wniosek o termin dodatkowy',
    value: 'składa się najpóźniej w dniu egzaminu; OKE rozstrzyga w ciągu 2 dni, a jej decyzja jest ostateczna',
    ...USTAWA,
    page: 'art. 44zzj ust. 2–3',
    checkedOn: '2026-12-21',
  },
  dyslexiaCriteria: { label: 'Dysleksja na egzaminie z języka obcego', value: 'szczególne kryteria oceniania zadań otwartych; sama dysleksja nie daje dodatkowego czasu ani wolniejszego nagrania', ...INFORMACJA_CKE, page: 'pkt 32.2.8; komunikat o dostosowaniach, tabela 1.11' },
  adaptationDocs: { label: 'Dokumenty do dostosowań', value: 'opinia poradni lub zaświadczenie lekarskie składane razem z deklaracją, do 7 lutego (w 2027 r. do 8 lutego)', ...DOSTOSOWANIA },
  adaptationAccept: { label: 'Informacja o przyznanych dostosowaniach', value: 'szkoła informuje do 10 lutego, zdający przyjmuje lub odrzuca je do 15 lutego', ...DOSTOSOWANIA },
  listeningExtraTime: { label: 'Nagranie z wydłużonymi przerwami', value: 'z dodatkowymi 30 minutami, w osobnej sali, dla wskazanych w komunikacie grup zdających', ...DOSTOSOWANIA },
  oralExtraTime: { label: 'Wydłużenie części ustnej', value: 'nie więcej niż o 15 minut', ...DOSTOSOWANIA },
  hardOfHearingNoListening: { label: 'Zdający słabosłyszący', value: 'może pisać z nagraniem przez słuchawki albo dostać arkusz bez zadań ze słuchu', ...DOSTOSOWANIA, page: 'tabela 1.2' },
  deafOralExempt: { label: 'Zwolnienie z części ustnej', value: 'zdający niesłyszący oraz zdający, który trwale nie może mówić', ...USTAWA, page: 'art. 44zzg' },
  noCertificateExemption: { label: 'Certyfikaty językowe (Cambridge, IELTS, TOEFL)', value: 'nie zwalniają z egzaminu: ustawa nie przewiduje takiego zwolnienia', ...USTAWA, page: 'Rozdział 3b, art. 44zzg–44zzh' },
  olympiad100: { label: 'Laureaci i finaliści olimpiady', value: 'są zwolnieni z egzaminu i otrzymują 100%; dla angielskiego to Olimpiada Języka Angielskiego', ...USTAWA, page: 'art. 44zzh ust. 1 i 6' },
  olympiadList: { label: 'Olimpiada zwalniająca z języka angielskiego', value: 'Olimpiada Języka Angielskiego', ...OLIMPIADY },
  djLevel: { label: 'Poziom dwujęzyczny', value: '180 minut, 60 pkt, wypowiedź pisemna 300–350 słów; obowiązkowy dla absolwentów oddziałów dwujęzycznych', ...INFORMATOR, page: 's. 153, 160–171; ustawa art. 44zzd ust. 4a' },
  declarationOnly: {
    label: 'Deklaracja maturalna',
    value: 'jedna, do 7 lutego (w 2027 r. do 8 lutego); po terminie nie można zmienić przedmiotów ani poziomu, z dwoma wyjątkami: laureaci i finaliści olimpiad (w 2027 r. do 20 kwietnia) oraz osoby z dyplomem technika, które rezygnują z przedmiotów dodatkowych',
    ...INFORMACJA_CKE,
    page: 'pkt 7, 7.1.4, załącznik 5b; ustawa o systemie oświaty art. 44zzh ust. 5, art. 44zzia',
    checkedOn: '2026-12-21',
  },
  declarationWhere: {
    label: 'Gdzie składa się deklarację',
    value: 'uczniowie i absolwenci w swojej szkole; absolwenci szkół, których już nie ma, eksterni i osoby z uznanym świadectwem zagranicznym w OKE',
    ...ROZPORZADZENIE,
    page: '§ 12',
    checkedOn: '2026-12-21',
  },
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
