# Три урока в остальных 13 модулях: предложение

**Статус:** утверждены модули Miejsce zamieszkania и Edukacja (владелец, 28.12.2026), остальные 11 ждут решения · **Дата:** 27.12.2026 · **Задача:** 3.1 из [Spec - Lekcje w tematach.md](Spec%20-%20Lekcje%20w%20tematach.md) (§8), 10b.2 из [TASKS.md](TASKS.md)

Содержание уроков пишется только после утверждения. Образец — модуль Człowiek.

## 1. Что получится

В каждом модуле три урока по семь разделов. Все готовые задания остаются, каждое стоит ровно в одном уроке, адреса и id не меняются.

Сейчас состав у всех 13 модулей одинаковый: 1 описание картинки, 1 ролевая игра, 1 выбор материала, 1 правило, 27 вопросов теста, 1 текст по лексике, 4 набора реакций, 3 текста в формате экзамена (2 P и 1 R), 2 записи (P и R), 2 письма (P и R).

На три урока этого не хватает. Новое нужно написать:

| Модуль | Уроки | Правила | Вопросы | Тексты | Записи P | Письма P | Описания картинки | Карточки | Картинки |
|---|---|---|---|---|---|---|---|---|---|
| Miejsce zamieszkania | Dom i okolica · Wynajem i przeprowadzka · Wnętrza i obowiązki domowe | 2 | 16 | 2 | 2 | 2 | 2 | 50 | 10 |
| Edukacja | Życie szkoły · Egzaminy i oceny · Jak się uczyć | 3 | 53 | 2 | 2 | 2 | 2 | 51 | 2 |
| Praca | Zawody i obowiązki · Szukanie pracy · Warunki pracy i kariera | 3 | 17 | 2 | 2 | 2 | 2 | 52 | 8 |
| Życie prywatne | Rodzina i święta · Przyjaciele i konflikty · Codzienność i czas wolny | 2 | 19 | 2 | 2 | 2 | 2 | 56 | 6 |
| Żywienie | Produkty i gotowanie · Nawyki żywieniowe i diety · W restauracji | 2 | 10 | 2 | 2 | 2 | 2 | 55 | 2 |
| Zakupy i usługi | W sklepie · Zakupy w internecie · Usługi i reklamacje | 2 | 10 | 2 | 2 | 2 | 2 | 54 | 2 |
| Podróżowanie i turystyka | Środki transportu · Nocleg i zwiedzanie · Kłopoty w podróży | 3 | 23 | 2 | 2 | 2 | 2 | 55 | 12 |
| Kultura | Film, teatr i muzyka · Książki i media · Sztuka, muzea i tradycje | 3 | 16 | 2 | 2 | 2 | 2 | 52 | 2 |
| Sport | Dyscypliny i sprzęt · Zawody i kibice · Trening i kondycja | 3 | 15 | 2 | 2 | 2 | 2 | 54 | 2 |
| Zdrowie | U lekarza · Zdrowy tryb życia · Samopoczucie i uzależnienia | 3 | 20 | 2 | 2 | 2 | 2 | 53 | 2 |
| Nauka i technika | Wynalazki i odkrycia · Urządzenia i internet · Sztuczna inteligencja i przyszłość | 3 | 32 | 2 | 2 | 2 | 2 | 55 | 12 |
| Świat przyrody | Pogoda i klęski żywiołowe · Rośliny i zwierzęta · Ochrona środowiska | 3 | 19 | 3 | 2 | 2 | 2 | 54 | 2 |
| Państwo i społeczeństwo | Pomoc innym · Problemy współczesnego świata · Wybory i głos obywatela | 3 | 17 | 2 | 2 | 2 | 2 | 54 | 2 |
| **Всего** | 39 уроков | **35** | **267** | **27** | **26** | **26** | **26** | **695** | **64** |

Ещё один новый набор реакций нужен в Nauka i technika, урок 3.

Как считали:

- **Правила.** В каждом уроке есть правило базового уровня. Сейчас в 10 модулях из 13 единственное правило помечено R, поэтому к нему добавляется правило P. `zak-g1` (I wish) становится P/R, см. §2.
- **Вопросы.** Не меньше 5 на правило, у страницы времени по 4 на каждую часть. Числа в таблице посчитаны 27.12.2026, строка Edukacja обновлена 28.12.2026 по написанному. Вопросы для Środki językowe добавлены, чтобы нигде не осталось упражнения из одного вопроса и в каждом уроке было упражнение P. 26 готовых вопросов теста переходят к новым правилам, их id прежние.
- **Тексты.** В каждом уроке один текст по лексике и хотя бы один в формате экзамена. Новые: 26 по лексике и 1 в формате экзамена (Świat przyrody, урок 1).
- **Карточки.** Около 30 слов на урок, как в спеке уроков (§2.1): 90 на модуль. Вычтены готовые карточки и 24 слова из словариков двух новых текстов.
- **Картинки.** 26 к новым текстам и 38 к примерам на страницах времён. Одна картинка служит и тексту, и описанию картинки, и карточке урока, как в Człowiek.

## 2. Решения, которые нужны от владельца

1. **Названия, цели и раскладка уроков** (§4).
2. **Mixed conditionals (`prz-g1`).** Смешанных условных нет в списке грамматики CKE ни на P, ни на R (Informator 2024/2025, s. 35–44). Предлагаю сделать из правила «Trzeci okres warunkowy i inwersja Had we…»: оба есть в списке R. Смешанный тип останется одной строкой с пометкой, что его в списке нет. Id правила прежний.
3. **Past Perfect и Future Perfect (задача 3.3).** Каждому своя страница времени. Третья часть страницы сравнивает его со вторым временем: Past Perfect Continuous (R) и Future Continuous (R). Шаблон §5.9 это позволяет, менять его не нужно.
4. **Остальные времена.** По решению от 26.12.2026 шаблон действует для любого времени. Поэтому страницами времён станут ещё шесть новых правил: Present Simple, Present Perfect, Present Perfect Continuous, Past Simple, Past Continuous, Future Simple. Вместе с Present Continuous из Człowiek закрыты все восемь времён базового уровня. Цена: 42 картинки вместе с Past Perfect и Future Perfect. 28.12.2026: в Edukacja по документу владельца страницы Present Perfect Continuous нет, поэтому картинок на 4 меньше, а есть ли это время в документе в другом модуле, надо проверить до работы над остальными модулями.
5. **Когда открывать модуль ученикам.** Предлагаю только с готовыми картинками и записями. Без файла запись читает голос браузера, а без картинок времени сборка готового модуля остановится.

Уровень `zak-g1` меняется по той же странице Informatora: «I wish you were here» стоит в списке P, а wish + Past Perfect, wish + would и if only только в R.

## 3. Границы и правила

- **Содержание по CKE.** Уроки идут по списку модуля из podstawy programowej (Dz.U. 2024 poz. 1019, Załącznik nr 1, III.1.P i III.1.R, I.2–I.14). В строке «Из списка CKE» указано, что берёт урок; пометка R значит, что пункт есть только на расширенном уровне. Stan na 20.12.2026.
- **Państwo i społeczeństwo.** На P в списке только общественные события, явления и проблемы современного мира. Выборы, политика, экономика и права человека относятся к R, поэтому задания P в уроке 3 говорят об участии молодёжи в жизни города и школы.
- **Космос** есть в списке R модуля Świat przyrody. Отдельного урока о нём нет, слова войдут в карточки урока 1.
- **Грамматика.** 35 новых правил взяты из списка P Informatora, расширения с пометкой R из списка R. Правила не повторяют Człowiek и друг друга. Условные разнесены: первый в Edukacja, третий в Świat przyrody, второй в Zakupy i usługi. По документу владельца в уроке 1 модуля Świat przyrody вместо условных стоят hard / hardly, late / lately.
- **Тексты с пропусками.** Семь вопросов внутри таких текстов сейчас привязаны к правилу: `praca-r1`, `zp-p5`, `zyw-r1`, `pod-r1`, `sp-r2`, `nt-r1`, `pan-r1`. Текст нельзя разрезать между разделами, поэтому привязка снимается, а вопрос остаётся в своём тексте.
- **Прежние домашние задания.** Упражнения, заданные до появления уроков, должны открываться. В раскладке ни одно прежнее упражнение не остаётся пустым; в 3.2 на это добавится тест.
- **Результат теста.** Новых вопросов P станет больше, поэтому процент за тест модуля у тех, кто его уже решал, снизится. Сохранённые ответы не пропадут. В Człowiek было так же.
- **Картинки** Claude не рисует: готовит задание для Antigravity в стиле прежних файлов `Spec/Illustrations…`.

## 4. Уроки по модулям

Без пометки «новое» стоят готовые задания. Темы новых текстов, записей и писем рабочие.

### 2. Miejsce zamieszkania

**Состояние на 28.12.2026:** раскладка и содержание написаны, вычитаны Antigravity, проверки проходят. По правилу владельца от 28.12.2026 в упражнении не меньше 5 вопросов: это выполнено во всём модуле, часть вопросов взята из документа владельца. Польские и русские пояснения к этим последним вопросам Antigravity ещё не вычитал. Не хватает 10 картинок ([бриф](Illustrations%20Miejsce%20zamieszkania%20for%20Antigravity.md)). Записи `dom-sl-3` и `dom-sl-4` сделаны. Когда всё будет готово, модуль добавляется в `unitsComplete`. До этого в `main` его не отдаём.

**Урок 1. Dom i okolica.** Opiszesz dom i okolicę i porównasz życie w mieście i na wsi.
Из списка CKE: дом и окрестности.

| Раздел | Задания |
|---|---|
| Mówienie | **новое** описание картинки: улица небольшого города с домами разных типов |
| Gramatyka | `dom-g1` Zdania przydawkowe: who, which, where, whose (P/R): готовых вопросов 3 (`dom-t3`, `dom-p10`, `dom-r9`), новых 3 |
| Środki językowe | `dom-sj-3` Pytanie o drogę w okolicy<br>текст «Out of the city», 4 пропуска (R)<br>вопросы: `dom-t1`, `dom-p7`, `dom-r6`, `dom-r7`, `dom-r8`, `dom-r11` |
| Czytanie | **новый** текст по лексике, P: район, где я вырос<br>`dom-czyt-2` Przeprowadzka na wieś (P) |
| Słuchanie | `dom-sl-1` Gdzie mieszkam (P) |
| Pisanie | `miejsce-zamieszkania-r` две темы: List formalny, Rozprawka (R)<br>**новое** P, блог: моя okolica и что в ней изменить |

**Урок 2. Wynajem i przeprowadzka.** Znajdziesz mieszkanie do wynajęcia, zgłosisz usterkę i opowiesz o przeprowadzce.
Из списка CKE: аренда, покупка и продажа жилья, переезд.

| Раздел | Задания |
|---|---|
| Mówienie | **новое** описание картинки: готовая картинка текста «Moving out»<br>`material` Mieszkanie dla kolegi na studiach |
| Gramatyka | **новое** Present Perfect (P, страница времени): готовых вопросов 1 (`dom-p8`), новых 7 |
| Środki językowe | `dom-sj-2` Skarga do właściciela<br>`dom-sj-4` Wynajem i problemy w domu<br>вопросы: `dom-p1`, `dom-p2`, `dom-p11`, `dom-r10`, `dom-r12`, `dom-r13`<br>**новых** вопросов P: 1 |
| Czytanie | `dom-txt-1` Moving out (P)<br>`dom-czyt-1` Ogłoszenia o wynajmie (P) |
| Słuchanie | `dom-sl-2` Szukając miejsca do życia (R)<br>**новая** запись P, multiple-choice: звонок по объявлению, осмотр квартиры, просьба хозяину |
| Pisanie | `miejsce-zamieszkania-p` Przeprowadzka do nowego mieszkania (P) |

**Урок 3. Wnętrza i obowiązki domowe.** Opiszesz pokoje i ich wyposażenie i ustalisz podział obowiązków.
Из списка CKE: помещения и обстановка, домашние обязанности.

| Раздел | Задания |
|---|---|
| Mówienie | `opis-foto` Nowoczesne wnętrze i życie domowe<br>`rola` Zasady we wspólnym mieszkaniu |
| Gramatyka | **новое** There is / there are i przyimki miejsca (P): новых 5 |
| Środki językowe | `dom-sj-1` Zapraszanie i oprowadzanie po domu<br>текст «Our new home», 3 пропуска (P)<br>вопросы: `dom-p3`, `dom-p9`, `dom-t2`, `dom-r5` |
| Czytanie | **новый** текст по лексике, P: кто что делает дома<br>`dom-czyt-3` Osobno, ale razem (R) |
| Słuchanie | **новая** запись P, open-gaps: советы по уборке и порядку |
| Pisanie | **новое** P, e-mail: ремонт моей комнаты |

### 3. Edukacja

**Состояние на 28.12.2026:** план из [документа владельца](https://claude.ai/artifact/U1i5TDHdS4EKRupeEeGxb1), раскладка и содержание написаны, в каждом упражнении не меньше 5 вопросов, проверки проходят. PROOF_STATE Не хватает 2 картинок ([бриф](Illustrations%20Edukacja%20for%20Antigravity.md)) и записей `edu-sl-3` и `edu-sl-4`. Когда всё будет готово, модуль добавляется в `unitsComplete`. До этого в `main` его не отдаём.

**Урок 1. Życie szkoły.** Opowiesz o swojej szkole, jej zasadach i zajęciach pozalekcyjnych.
Из списка CKE: школа и помещения, предметы, школьная жизнь, внеклассные занятия.

| Раздел | Задания |
|---|---|
| Mówienie | **новое** `edu-foto-2` Kółko robotyki<br>`material` Zmiana w szkole |
| Gramatyka | **новое** `edu-g2` Must, have to, mustn’t, don’t have to (P): 10 вопросов, из них готовый `edu-p10` |
| Środki językowe | `edu-sj-1` Pozwolenie, wyjaśnienia, zachęta<br>текст «My new school», 5 пропусков (P), из них 2 новых<br>5 вопросов P и 5 R, из них по 2 новых |
| Czytanie | **новый** `edu-txt-2` Room 214 (P)<br>`edu-czyt-1` Nowe centrum nauki w szkole (P), добавлен пятый пропуск |
| Słuchanie | `edu-sl-1` Szkolne sprawy (P) |
| Pisanie | `edukacja-p` Zajęcia pozalekcyjne (P) |

**Урок 2. Egzaminy i oceny.** Opowiesz o przygotowaniach do egzaminu, ocenach, sukcesach i porażkach.
Из списка CKE: учёба, школьные оценки; R: система образования.

| Раздел | Задания |
|---|---|
| Mówienie | **новое** `edu-foto-3` Wieczór przed egzaminem: готовая картинка текста «Exam season»<br>`rola` Zapisy na kurs przygotowujący do egzaminu |
| Gramatyka | **новое** `edu-g3` Pierwszy okres warunkowy (P): 10 вопросов, из них готовый `edu-p12`<br>`edu-g1` Should have, needn’t have (R): 5 вопросов, из них 2 новых |
| Środki językowe | `edu-sj-3` и `edu-sj-4`, в каждом теперь 5 мини-диалогов<br>5 вопросов P с выбором, 5 P с вводом, 5 R, из них 10 новых |
| Czytanie | `edu-txt-1` Exam season (P)<br>`edu-czyt-2` Szkoła bez ocen (P), добавлен пятый абзац |
| Słuchanie | **новая** `edu-sl-3` Jak przygotowuję się do egzaminów (P)<br>`edu-sl-2` Oceny i egzaminy (R) |
| Pisanie | **новое** `edukacja-p-2` Nieudany sprawdzian (P)<br>`edukacja-r` две темы: Rozprawka, List formalny (R) |

**Урок 3. Jak się uczyć.** Opowiesz, jak się uczysz, porównasz sposoby nauki i powiesz, dlaczego warto uczyć się przez całe życie.
Из списка CKE: учёба, в том числе в течение всей жизни.

| Раздел | Задания |
|---|---|
| Mówienie | `opis-foto` Wspólna nauka w bibliotece |
| Gramatyka | **новое** `edu-g4` Czasownik + -ing czy to + czasownik (P): 10 новых вопросов |
| Środki językowe | `edu-sj-2` Prośba o wyjaśnienie, usprawiedliwianie się<br>текст «Lessons on screen», 5 пропусков (R), из них 1 новый<br>5 вопросов P и 5 R, из них 6 новых |
| Czytanie | **новый** `edu-txt-3` Ten words a day (P)<br>`edu-czyt-3` Jak uczyć się mądrzej (R) |
| Słuchanie | **новая** `edu-sl-4` Letni kurs językowy (P) |
| Pisanie | **новое** `edukacja-p-3` блог: Aplikacja czy kurs z nauczycielem? (P) |

### 4. Praca

**Урок 1. Zawody i obowiązki.** Opiszesz zawody, miejsce pracy i codzienne obowiązki.
Из списка CKE: профессии и обязанности, место работы, подработка.

| Раздел | Задания |
|---|---|
| Mówienie | **новое** описание картинки: работники за делом в мастерской или пекарне<br>`material` Praca na wakacje |
| Gramatyka | **новое** Present Simple (P, страница времени): новых 8 |
| Środki językowe | `praca-sj-4` Praca: rozmowy i ustalenia<br>текст «My summer job», 3 пропуска (P)<br>вопросы: `praca-p4`, `praca-p9` |
| Czytanie | **новый** текст по лексике, P: один день из жизни фельдшера<br>`praca-czyt-1` Wakacyjna praca ratowniczki (P) |
| Słuchanie | **новая** запись P, speakers: люди о своих профессиях |
| Pisanie | `praca-p` Praca w kawiarni (P) |

**Урок 2. Szukanie pracy.** Napiszesz i opowiesz o doświadczeniu i poradzisz sobie na rozmowie kwalifikacyjnej.
Из списка CKE: выбор профессии, поиск работы; R: рынок труда.

| Раздел | Задания |
|---|---|
| Mówienie | **новое** описание картинки: готовая картинка текста «The interview»<br>`rola` Rozmowa o pracę na obozie dla dzieci |
| Gramatyka | **новое** Mowa zależna: zdania, pytania i polecenia (P): готовых вопросов 2 (`praca-p10`, `praca-p11`), новых 3<br>`praca-g1` Czasowniki relacjonujące (R): готовых вопросов 3 (`praca-t1`, `praca-r5`, `praca-r7`), новых 2 |
| Środki językowe | `praca-sj-1` Rozmowa telefoniczna<br>`praca-sj-2` Rozmowa kwalifikacyjna<br>текст «My first real job», 4 пропуска (R)<br>вопросы: `praca-p5`, `praca-p12`, `praca-p13`, `praca-r12`, `praca-r13` |
| Czytanie | `praca-txt-1` The interview (R)<br>`praca-czyt-2` Moja pierwsza praca (P) |
| Słuchanie | `praca-sl-1` Praca w hotelu nad morzem (P) |
| Pisanie | `praca-r` две темы: Artykuł, List formalny (R)<br>**новое** P, e-mail: моё собеседование |

**Урок 3. Warunki pracy i kariera.** Porównasz pracę w biurze i pracę zdalną i powiesz, co jest dla ciebie ważne.
Из списка CKE: условия труда; R: карьера, мобильность.

| Раздел | Задания |
|---|---|
| Mówienie | `opis-foto` Praca zdalna w zespole |
| Gramatyka | **новое** Bezokolicznik czy forma -ing (P/R): готовых вопросов 1 (`praca-r6`), новых 4 |
| Środki językowe | `praca-sj-3` Polecenia, zgoda i odmowa<br>вопросы: `praca-p1`, `praca-p2`, `praca-p3`, `praca-r8`, `praca-r9`, `praca-r10`, `praca-r11` |
| Czytanie | **новый** текст по лексике, P: работа из дома, плюсы и минусы<br>`praca-czyt-3` Praca na nowych zasadach (R) |
| Słuchanie | `praca-sl-2` Zmiany w karierze (R)<br>**новая** запись P, multiple-choice: график, отпуск, конфликт с начальником |
| Pisanie | **новое** P, форум: офис или удалёнка |

### 5. Życie prywatne

**Урок 1. Rodzina i święta.** Opowiesz o rodzinie i uroczystościach i zaprosisz gościa na święta.
Из списка CKE: семья, праздники и торжества.

| Раздел | Задания |
|---|---|
| Mówienie | `opis-foto` Rodzinne przygotowywanie obiadu<br>`rola` Zaproszenie na święta w Polsce |
| Gramatyka | `zp-g1` Past Perfect (P/R, страница времени): готовых вопросов 3 (`zp-t1`, `zp-p9`, `zp-r9`), новых 9 |
| Środki językowe | `zp-sj-1` Gratulacje, współczucie, zaproszenia<br>текст «A Christmas surprise», 3 пропуска (P)<br>текст «Fifty years together», 4 пропуска (R)<br>вопросы: `zp-p3`, `zp-p8` |
| Czytanie | `zp-txt-1` A family celebration (P)<br>`zp-czyt-1` Przyjęcie niespodzianka (P) |
| Słuchanie | **новая** запись P, speakers: семейные традиции |
| Pisanie | `zycie-prywatne-p` Rocznica ślubu dziadków (P) |

**Урок 2. Przyjaciele i konflikty.** Opowiesz o przyjaźni i kłótniach i umówisz się ze znajomym.
Из списка CKE: знакомые и друзья, конфликты и проблемы.

| Раздел | Задания |
|---|---|
| Mówienie | **новое** описание картинки: двое друзей мирятся на скамейке<br>`material` Urodziny przyjaciela |
| Gramatyka | **новое** Pytania rozłączne i So do I / Neither do I (P): новых 5 |
| Środki językowe | `zp-sj-3` Przyjmowanie i odrzucanie zaproszeń<br>`zp-sj-4` Współczucie i umawianie się<br>вопросы: `zp-p1`, `zp-p2`, `zp-p10`, `zp-p12`, `zp-r6`, `zp-r7`, `zp-r10`, `zp-r11`, `zp-r14` |
| Czytanie | **новый** текст по лексике, P: ссора и примирение<br>`zp-czyt-3` Przyjaciele na zawsze? (R) |
| Słuchanie | `zp-sl-2` Rodzina i przyjaciele (R)<br>**новая** запись P, multiple-choice: разговоры друзей |
| Pisanie | `zycie-prywatne-r` две темы: Rozprawka, Artykuł (R)<br>**новое** P, e-mail: ссора с другом, просьба о совете |

**Урок 3. Codzienność i czas wolny.** Opowiesz o swoim dniu, weekendzie i stylu życia.
Из списка CKE: повседневные дела, обозначение времени, свободное время, стиль жизни.

| Раздел | Задания |
|---|---|
| Mówienie | **новое** описание картинки: семья за настольной игрой |
| Gramatyka | **новое** Przyimki i wyrażenia czasu: at, on, in, for, until, by (P): новых 5 |
| Środki językowe | `zp-sj-2` Umawianie się<br>вопросы: `zp-p4`, `zp-p11`, `zp-r5`, `zp-r8`, `zp-r12`, `zp-r13` |
| Czytanie | **новый** текст по лексике, P: мой обычный день и выходные<br>`zp-czyt-2` Piątkowa zasada (P) |
| Słuchanie | `zp-sl-1` Klub wnuków i dziadków (P) |
| Pisanie | **новое** P, блог: выходные без планов |

### 6. Żywienie

**Урок 1. Produkty i gotowanie.** Zrobisz zakupy na kolację i wyjaśnisz, jak przygotować potrawę.
Из списка CKE: продукты, блюда и их приготовление.

| Раздел | Задания |
|---|---|
| Mówienie | `opis-foto` Wybór świeżych produktów<br>`rola` Polska kolacja dla rodziny goszczącej |
| Gramatyka | `zyw-g1` Much, many, a few, few, a little, little (P): готовых вопросов 3 (`zyw-t1`, `zyw-p9`, `zyw-p10`), новых 2 |
| Środki językowe | `zyw-sj-4` Skarga i propozycje przy stole<br>вопросы: `zyw-p4`, `zyw-p8`, `zyw-r6`, `zyw-r8`, `zyw-r9`, `zyw-r14` |
| Czytanie | **новый** текст по лексике, P: рецепт, который не вышел<br>`zyw-czyt-2` Zeszyt z przepisami (P) |
| Słuchanie | **новая** запись P, open-gaps: рецепт по радио |
| Pisanie | **новое** P, e-mail: ужин для друзей |

**Урок 2. Nawyki żywieniowe i diety.** Opiszesz, co jesz, i porównasz diety.
Из списка CKE: пищевые привычки, диеты.

| Раздел | Задания |
|---|---|
| Mówienie | **новое** описание картинки: готовая картинка текста «Eating well on a budget»<br>`material` Kiermasz dla schroniska |
| Gramatyka | **новое** Too, enough, so, such (P/R): готовых вопросов 2 (`zyw-p11`, `zyw-r13`), новых 3 |
| Środki językowe | `zyw-sj-3` Częstowanie i upodobania<br>текст «Goodbye, fast food», 4 пропуска (R)<br>вопросы: `zyw-p1`, `zyw-p2`, `zyw-r10`, `zyw-r11`, `zyw-r12` |
| Czytanie | `zyw-txt-1` Eating well on a budget (P)<br>`zyw-czyt-1` Szkolna kawiarnia (P) |
| Słuchanie | `zyw-sl-1` Przy stole (P) |
| Pisanie | `zywienie-p` Tydzień bez mięsa (P) |

**Урок 3. W restauracji.** Zamówisz posiłek, złożysz skargę i ocenisz restaurację.
Из списка CKE: заведения общепита.

| Раздел | Задания |
|---|---|
| Mówienie | **новое** описание картинки: гости и официант в небольшом ресторане |
| Gramatyka | **новое** Pytania pośrednie: Could you tell me…? (P): новых 5 |
| Środki językowe | `zyw-sj-1` W restauracji<br>`zyw-sj-2` Częstowanie i zamawianie<br>текст «My favourite restaurant», 3 пропуска (P)<br>вопросы: `zyw-p3`, `zyw-p12`, `zyw-r5`, `zyw-r7` |
| Czytanie | **новый** текст по лексике, P: отзыв о кафе<br>`zyw-czyt-3` Kuchnia bez odpadków (R) |
| Słuchanie | `zyw-sl-2` Restauracja bez odpadów (R)<br>**новая** запись P, multiple-choice: заказ, жалоба, бронь |
| Pisanie | `zywienie-r` две темы: List formalny, Artykuł (R)<br>**новое** P, форум: лучшее место, где поесть в моём городе |

### 7. Zakupy i usługi

**Урок 1. W sklepie.** Kupisz ubranie, zapytasz o cenę i rozmiar i opowiesz o promocjach.
Из списка CKE: виды магазинов, товары, покупка и продажа, акции и реклама.

| Раздел | Задания |
|---|---|
| Mówienie | `opis-foto` Zakupy w supermarkecie<br>`material` Prezent dla babci |
| Gramatyka | **новое** Drugi okres warunkowy (P): готовых вопросов 2 (`zak-p10`, `zak-p12`), новых 3 |
| Środki językowe | `zak-sj-1` W sklepie: cena, rozmiar, zwrot<br>`zak-sj-3` Porady przy zakupach, reklamacja<br>вопросы: `zak-p1`, `zak-p2`, `zak-p3`, `zak-p5`, `zak-p11`, `zak-p13`, `zak-r6`, `zak-r9` |
| Czytanie | **новый** текст по лексике, P: день распродаж<br>`zak-czyt-3` Pułapki supermarketu (R) |
| Słuchanie | `zak-sl-2` Z drugiej ręki (R)<br>**новая** запись P, speakers: где и как я покупаю одежду |
| Pisanie | `zakupy-r` две темы: Rozprawka, List formalny (R)<br>**новое** P, блог: удачная покупка на распродаже |

**Урок 2. Zakupy w internecie.** Porównasz zakupy w sieci i w sklepie i powiesz, czego żałujesz.
Из списка CKE: средства оплаты, покупки онлайн; R: финансы.

| Раздел | Задания |
|---|---|
| Mówienie | **новое** описание картинки: готовая картинка текста «Click or walk?» |
| Gramatyka | `zak-g1` I wish i if only (P/R): готовых вопросов 3 (`zak-t1`, `zak-r5`, `zak-r7`), новых 3 |
| Środki językowe | `zak-sj-2` Płatności i reklamacje<br>текст «A happy ending», 3 пропуска (P)<br>текст «Shopping from the sofa», 4 пропуска (R)<br>вопросы: `zak-r10`, `zak-r11` |
| Czytanie | `zak-txt-1` Click or walk? (R)<br>`zak-czyt-1` Jak robimy zakupy (P) |
| Słuchanie | `zak-sl-1` W sklepie i w sieci (P) |
| Pisanie | **новое** P, форум: безопасные покупки в сети |

**Урок 3. Usługi i reklamacje.** Zareklamujesz towar i zamówisz naprawę, wizytę lub usługę.
Из списка CKE: услуги, рекламация; R: банковские услуги.

| Раздел | Задания |
|---|---|
| Mówienie | **новое** описание картинки: мастерская по ремонту велосипедов<br>`rola` Reklamacja słuchawek |
| Gramatyka | **новое** Have / get something done (P/R): готовых вопросов 1 (`zak-r8`), новых 4 |
| Środki językowe | `zak-sj-4` Reklamacja i w banku<br>вопросы: `zak-p4`, `zak-p9`, `zak-r12`, `zak-r13` |
| Czytanie | **новый** текст по лексике, P: ремонт телефона<br>`zak-czyt-2` Kawiarnia naprawcza (P) |
| Słuchanie | **новая** запись P, open-gaps: сообщение сервиса клиентке |
| Pisanie | `zakupy-p` Wadliwy produkt ze sklepu internetowego (P) |

### 8. Podróżowanie i turystyka

**Урок 1. Środki transportu.** Kupisz bilet, zapytasz o drogę i porównasz środki transportu.
Из списка CKE: транспорт, ориентирование, дорожное движение.

| Раздел | Задания |
|---|---|
| Mówienie | **новое** описание картинки: утро на вокзале или остановке |
| Gramatyka | **новое** Zdania czasowe: when, as soon as, before, until (P): новых 5 |
| Środki językowe | `pod-sj-1` Bilety, droga, hotel<br>вопросы: `pod-p1`, `pod-p2`, `pod-p3`, `pod-p9`, `pod-p11`, `pod-p13`, `pod-r7`, `pod-r8`, `pod-r13` |
| Czytanie | **новый** текст по лексике, P: месяц без машины<br>`pod-czyt-1` Nocnym pociągiem przez Europę (P) |
| Słuchanie | `pod-sl-2` Do Singapuru bez samolotu (R)<br>**новая** запись P, multiple-choice: объявления и разговоры в пути |
| Pisanie | **новое** P, e-mail: как до меня добраться |

**Урок 2. Nocleg i zwiedzanie.** Zarezerwujesz nocleg i opowiesz o wycieczce.
Из списка CKE: жильё для туристов, экскурсии, осмотр.

| Раздел | Задания |
|---|---|
| Mówienie | **новое** описание картинки: туристы с картой в старом городе<br>`rola` Przedłużenie pobytu w hostelu<br>`material` Trzydniowa wycieczka klasowa |
| Gramatyka | **новое** Past Simple (P, страница времени): новых 8 |
| Środki językowe | `pod-sj-2` Zameldowanie w hotelu<br>`pod-sj-3` Prośba o informację<br>вопросы: `pod-p4`, `pod-p5`, `pod-r5`, `pod-r6`, `pod-r9`, `pod-r11` |
| Czytanie | **новый** текст по лексике, P: два дня в Гданьске<br>`pod-czyt-3` Wioska pełna turystów (R) |
| Słuchanie | **новая** запись P, open-gaps: экскурсовод о программе дня |
| Pisanie | `podroze-p` Weekend pod namiotem (P) |

**Урок 3. Kłopoty w podróży.** Opowiesz, co poszło nie tak w podróży i jak sobie poradziłeś.
Из списка CKE: аварии и происшествия; R: безопасность в пути.

| Раздел | Задания |
|---|---|
| Mówienie | `opis-foto` Wyprawa z plecakiem |
| Gramatyka | **новое** Past Continuous (P, страница времени): готовых вопросов 2 (`pod-p10`, `pod-p12`), новых 6<br>`pod-g1` Inwersja: No sooner… than, Hardly… when (R): готовых вопросов 1 (`pod-t1`), новых 4 |
| Środki językowe | `pod-sj-4` Podróż: pytania i problemy<br>текст «A holiday to remember», 3 пропуска (P)<br>текст «A night at the airport», 4 пропуска (R)<br>вопросы: `pod-r10`, `pod-r12` |
| Czytanie | `pod-txt-1` Off the beaten track (R)<br>`pod-czyt-2` Gdzie jest moja walizka? (P) |
| Słuchanie | `pod-sl-1` Wspomnienia z podróży (P) |
| Pisanie | `podroze-r` две темы: Artykuł, List formalny (R)<br>**новое** P, e-mail: опоздание на поезд |

### 9. Kultura

**Урок 1. Film, teatr i muzyka.** Opowiesz o filmie lub koncercie i zaprosisz znajomego na pokaz.
Из списка CKE: области культуры, участие в культуре.

| Раздел | Задания |
|---|---|
| Mówienie | `opis-foto` Wydarzenie kulturalne i koncert<br>`rola` Wieczór z polskim filmem |
| Gramatyka | **новое** Present Perfect czy Past Simple (P): готовых вопросов 1 (`kul-p11`), новых 4 |
| Środki językowe | `kul-sj-1` Polecanie i opinie<br>`kul-sj-4` Bilety i polecanie<br>вопросы: `kul-p1`, `kul-p2`, `kul-p3`, `kul-p4`, `kul-p5`, `kul-p9`, `kul-p13`, `kul-r6`, `kul-r8`, `kul-r10`, `kul-r11`, `kul-r13` |
| Czytanie | `kul-txt-1` A night at the festival (R)<br>`kul-czyt-2` Zapomniana kwestia (P) |
| Słuchanie | **новая** запись P, speakers: лучший концерт или спектакль |
| Pisanie | **новое** P, e-mail: концерт, на котором я был |

**Урок 2. Książki i media.** Opowiesz o książce i jej ekranizacji i o tym, skąd czerpiesz wiadomości.
Из списка CKE: авторы и произведения, медиа.

| Раздел | Задания |
|---|---|
| Mówienie | **новое** описание картинки: подростки в книжном магазине |
| Gramatyka | **новое** Strona bierna (P/R): готовых вопросов 5 (`kul-p10`, `kul-p12`, `kul-r5`, `kul-r7`, `kul-r9`), новых 1<br>`kul-g1` Strona bierna: It is said that… / He is said to… (R): готовых вопросов 2 (`kul-t1`, `kul-r12`), новых 3 |
| Środki językowe | `kul-sj-2` Opinie o filmie i książce<br>текст «A book everyone is talking about», 3 пропуска (P) |
| Czytanie | **новый** текст по лексике, P: откуда подростки узнают новости<br>`kul-czyt-3` Czy słuchanie to czytanie? (R) |
| Słuchanie | `kul-sl-2` Książka czy film? (R)<br>**новая** запись P, multiple-choice: радио, подкаст, интервью |
| Pisanie | `kultura-p` Książka czy film? (P) |

**Урок 3. Sztuka, muzea i tradycje.** Opowiesz o wystawie, artyście i tradycjach w swoim regionie.
Из списка CKE: творцы и их произведения, традиции и обычаи.

| Раздел | Задания |
|---|---|
| Mówienie | **новое** описание картинки: народный фестиваль на рынке<br>`material` Wyjście kulturalne z klasą |
| Gramatyka | **новое** Przedimki: a / an, the i bez przedimka (P): новых 5 |
| Środki językowe | `kul-sj-3` Zgadzanie się i niezgadzanie<br>текст «A surprise hit», 4 пропуска (R)<br>**новых** вопросов P: 3 |
| Czytanie | **новый** текст по лексике, P: местный праздник<br>`kul-czyt-1` Muzea dla młodych (P) |
| Słuchanie | `kul-sl-1` Teatr, galeria, książka (P) |
| Pisanie | `kultura-r` две темы: Rozprawka, Artykuł (R)<br>**новое** P, блог: традиция моего региона |

### 10. Sport

**Урок 1. Dyscypliny i sprzęt.** Opowiesz, co trenujesz i czego do tego potrzebujesz, i zapiszesz się do klubu.
Из списка CKE: виды спорта, инвентарь, объекты.

| Раздел | Задания |
|---|---|
| Mówienie | **новое** описание картинки: тренировка на скалодроме<br>`rola` Zapisy do klubu tenisowego<br>`material` Nowe zajęcia sportowe w szkole |
| Gramatyka | **новое** Stopniowanie przymiotników i as… as (P): готовых вопросов 2 (`sp-p9`, `sp-p10`), новых 3<br>`sp-g1` The more…, the more… (R): готовых вопросов 2 (`sp-t1`, `sp-r12`), новых 3 |
| Środki językowe | `sp-sj-3` Proponowanie aktywności i zachęta<br>вопросы: `sp-p3`, `sp-p8`, `sp-p12` |
| Czytanie | **новый** текст по лексике, P: новый вид спорта в нашем городе<br>`sp-czyt-2` Mój sport (P) |
| Słuchanie | **новая** запись P, multiple-choice: разговоры в спортклубе |
| Pisanie | **новое** P, форум: какой спорт выбрать |

**Урок 2. Zawody i kibice.** Opowiesz o meczu, wynikach i atmosferze na trybunach.
Из списка CKE: спортивные мероприятия; R: проблемы современного спорта.

| Раздел | Задания |
|---|---|
| Mówienie | `opis-foto` Bieg lekkoatletyczny na stadionie |
| Gramatyka | **новое** Przysłówki: well, hard / hardly, late / lately (P): новых 5 |
| Środki językowe | `sp-sj-1` Wyniki, propozycje, doping<br>`sp-sj-2` Propozycje i doping<br>вопросы: `sp-p1`, `sp-p2`, `sp-p13`, `sp-r5`, `sp-r6`, `sp-r9`, `sp-r10`, `sp-r13` |
| Czytanie | **новый** текст по лексике, P: мой первый матч на стадионе<br>`sp-czyt-3` Sędzia na boisku (R) |
| Słuchanie | `sp-sl-2` Na boisku i poza nim (R)<br>**новая** запись P, speakers: болельщики о своих командах |
| Pisanie | `sport-p` Mecz siatkówki na żywo (P) |

**Урок 3. Trening i kondycja.** Opowiesz o treningu, kontuzji i o tym, co sport daje i czym grozi.
Из списка CKE: занятия спортом, плюсы и минусы спорта.

| Раздел | Задания |
|---|---|
| Mówienie | **новое** описание картинки: готовая картинка текста «The last kilometre» |
| Gramatyka | **новое** Can, could, be able to (P/R): готовых вопросов 1 (`sp-r7`), новых 4 |
| Środki językowe | `sp-sj-4` Reakcje na wiadomości<br>текст «A young champion», 3 пропуска (P)<br>текст «Back on the track», 4 пропуска (R)<br>вопросы: `sp-p4`, `sp-p11`, `sp-r8`, `sp-r11` |
| Czytanie | `sp-txt-1` The last kilometre (P)<br>`sp-czyt-1` Sobotni bieg w parku (P) |
| Słuchanie | `sp-sl-1` Bieg charytatywny (P) |
| Pisanie | `sport-r` две темы: List formalny, Rozprawka (R)<br>**новое** P, e-mail: травма и возвращение к тренировкам |

### 11. Zdrowie

**Урок 1. U lekarza.** Opiszesz objawy, umówisz wizytę i zrozumiesz zalecenia.
Из списка CKE: болезни, симптомы и лечение.

| Раздел | Задания |
|---|---|
| Mówienie | `opis-foto` Wizyta lekarska w nowoczesnym gabinecie |
| Gramatyka | **новое** Pytania: szyk, słówka pytające, pytania o podmiot (P): новых 5 |
| Środki językowe | `zd-sj-1` U lekarza<br>`zd-sj-4` Objawy i rozmowa z lekarzem<br>текст «Flu week», 3 пропуска (P)<br>вопросы: `zd-p1`, `zd-p2`, `zd-p3`, `zd-p5`, `zd-p9`, `zd-p11`, `zd-p12`, `zd-r5`, `zd-r7`, `zd-r8`, `zd-r9`, `zd-r10`, `zd-r12` |
| Czytanie | `zd-txt-1` Just a cold? (P)<br>`zd-czyt-3` Chór na receptę (R) |
| Słuchanie | **новая** запись P, multiple-choice: у врача, в аптеке, звонок в клинику |
| Pisanie | `zdrowie-p` Skręcona kostka (P) |

**Урок 2. Zdrowy tryb życia.** Opowiesz o śnie, ruchu i diecie i doradzisz, co zmienić.
Из списка CKE: образ жизни; R: болезни цивилизации.

| Раздел | Задания |
|---|---|
| Mówienie | **новое** описание картинки: пробежка или зарядка в парке<br>`material` Plakat kampanii promującej zdrowy styl życia |
| Gramatyka | **новое** Had better: rady i ostrzeżenia (P): новых 5<br>`zd-g1` It’s (high) time (R): готовых вопросов 2 (`zd-t1`, `zd-r6`), новых 3 |
| Środki językowe | `zd-sj-2` Objawy i rady<br>текст «The medicine nobody takes», 4 пропуска (R)<br>вопросы: `zd-p4`, `zd-p13`, `zd-r11`, `zd-r13` |
| Czytanie | **новый** текст по лексике, P: маленькие изменения за месяц<br>`zd-czyt-1` Dlaczego nastolatki są zmęczone (P) |
| Słuchanie | `zd-sl-1` Jak dbamy o zdrowie (P)<br>`zd-sl-2` Sen nastolatków (R) |
| Pisanie | **новое** P, блог: неделя здоровых привычек |

**Урок 3. Samopoczucie i uzależnienia.** Opowiesz o stresie i nałogach i o tym, jak wspierać innych.
Из списка CKE: самочувствие, инвалидность, зависимости.

| Раздел | Задания |
|---|---|
| Mówienie | **новое** описание картинки: друг поддерживает подростка<br>`rola` Stres przed egzaminami |
| Gramatyka | **новое** Someone, anything, nobody, everywhere (P): новых 5 |
| Środki językowe | `zd-sj-3` Wyrażanie troski i rady<br>вопросы: `zd-p10`<br>**новых** вопросов P: 2 |
| Czytanie | **новый** текст по лексике, P: спортсмен на коляске<br>`zd-czyt-2` Stres przed egzaminem (P) |
| Słuchanie | **новая** запись P, open-gaps: телефон доверия и группа поддержки |
| Pisanie | `zdrowie-r` две темы: Artykuł, List formalny (R)<br>**новое** P, e-mail: друг не расстаётся с телефоном |

### 12. Nauka i technika

**Урок 1. Wynalazki i odkrycia.** Opowiesz o wynalazku, jego twórcy i zastosowaniu.
Из списка CKE: люди науки, открытия, изобретения.

| Раздел | Задания |
|---|---|
| Mówienie | **новое** описание картинки: подростки на школьной научной ярмарке |
| Gramatyka | **новое** Zdania celu: to, in order to, so that (P/R): готовых вопросов 1 (`nt-r9`), новых 4 |
| Środki językowe | `nt-sj-3` Instrukcje i prośby o pomoc<br>текст «From phone boxes to smartphones», 3 пропуска (P)<br>вопросы: `nt-p9`, `nt-p12`, `nt-r8`, `nt-r11` |
| Czytanie | **новый** текст по лексике, P: случайное изобретение<br>`nt-czyt-2` Laska, która widzi (P) |
| Słuchanie | **новая** запись P, open-gaps: лекция об учёной |
| Pisanie | `nauka-technika-r` две темы: Rozprawka, Artykuł (R)<br>**новое** P, блог: посещение музея науки |

**Урок 2. Urządzenia i internet.** Wyjaśnisz, jak działa urządzenie, zgłosisz usterkę i ocenisz swój czas przed ekranem.
Из списка CKE: устройства и интернет, их польза и риски.

| Раздел | Задания |
|---|---|
| Mówienie | **новое** описание картинки: готовая картинка текста «Digital detox»<br>`rola` Tydzień bez smartfona<br>`material` Urządzenie dla dziadków |
| Gramatyka | **новое** Polecenia i instrukcje; how to + bezokolicznik (P): готовых вопросов 1 (`nt-p11`), новых 4 |
| Środki językowe | `nt-sj-1` Pomoc z urządzeniem<br>`nt-sj-2` Instrukcje i usterki<br>`nt-sj-4` Opisywanie usterki<br>вопросы: `nt-p1`, `nt-p2`, `nt-p3`, `nt-p4`, `nt-p5`, `nt-p10`, `nt-p13`, `nt-r6`, `nt-r13` |
| Czytanie | `nt-txt-1` Digital detox (R)<br>`nt-czyt-1` Technologia na co dzień (P) |
| Słuchanie | `nt-sl-1` Technologia na co dzień (P)<br>`nt-sl-2` Cyfrowy detoks (R) |
| Pisanie | `nauka-technika-p` Tydzień bez smartfona (P) |

**Урок 3. Sztuczna inteligencja i przyszłość.** Powiesz, jak technologia zmieni świat, i ocenisz szanse i zagrożenia.
Из списка CKE: возможности и угрозы; R: последствия прогресса.

| Раздел | Задания |
|---|---|
| Mówienie | `opis-foto` Laboratorium robotyki i innowacji |
| Gramatyka | **новое** Future Simple (P, страница времени): новых 12<br>`nt-g1` Future Perfect (R, страница времени): готовых вопросов 3 (`nt-t1`, `nt-r5`, `nt-r10`), новых 9 |
| Środki językowe | **новое** реакции: мнения и прогнозы (P)<br>текст «Robots in the classroom?», 4 пропуска (R)<br>вопросы: `nt-r7`, `nt-r12`<br>**новых** вопросов P: 3 |
| Czytanie | **новый** текст по лексике, P: школа через двадцать лет<br>`nt-czyt-3` Robot w domu opieki (R) |
| Słuchanie | **новая** запись P, speakers: чего ждут от искусственного интеллекта |
| Pisanie | **новое** P, форум: помогает ли чат-бот учиться |

### 13. Świat przyrody

**Урок 1. Pogoda i klęski żywiołowe.** Opiszesz pogodę i klimat i opowiesz o burzy lub powodzi.
Из списка CKE: погода, времена года, климат, стихийные бедствия; R: космос.

| Раздел | Задания |
|---|---|
| Mówienie | **новое** описание картинки: гроза над полем, люди бегут в укрытие |
| Gramatyka | **новое** Hard czy hardly, late czy lately (P): новых 5. Первый условный стоит в Edukacja, урок 2, поэтому `prz-p11` здесь обычный вопрос |
| Środki językowe | `prz-sj-2` Rozmowa o pogodzie, ostrzeżenia<br>`prz-sj-4` Pogoda i zagrożenia<br>вопросы: `prz-p1`, `prz-p2`, `prz-p3`, `prz-p4`, `prz-p10`, `prz-p11`, `prz-p12`, `prz-r7`, `prz-r12` |
| Czytanie | **новый** текст по лексике, P: лето, когда не было дождя<br>**новый** текст в формате экзамена, P, multiple-choice: наводнение в маленьком городе |
| Słuchanie | **новая** запись P, multiple-choice: прогноз, предупреждение, разговор |
| Pisanie | **новое** P, e-mail: поход и внезапная буря |

**Урок 2. Rośliny i zwierzęta.** Opiszesz krajobraz, rośliny i zwierzęta i powiesz, co im zagraża.
Из списка CKE: растения и животные, ландшафт; R: экологические катастрофы.

| Раздел | Задания |
|---|---|
| Mówienie | **новое** описание картинки: готовая картинка текста «Why the bees matter» |
| Gramatyka | **новое** Liczba mnoga i dopełniacz: leaves, sheep, the bird’s nest (P): новых 5 |
| Środki językowe | `prz-sj-1` Pogoda, ostrzeżenia, obawy<br>текст «Bringing back the bison», 4 пропуска (R)<br>вопросы: `prz-p5`, `prz-r10`, `prz-r13`<br>**новых** вопросов P: 2 |
| Czytanie | `prz-txt-1` Why the bees matter (R)<br>`prz-czyt-1` Autostrada dla jeży (P)<br>`prz-czyt-3` Bobry wracają (R) |
| Słuchanie | `prz-sl-1` Liczymy ptaki (P)<br>`prz-sl-2` Dzika przyroda obok nas (R) |
| Pisanie | `przyroda-r` две темы: List formalny, Artykuł (R)<br>**новое** P, блог: встреча с диким животным |

**Урок 3. Ochrona środowiska.** Powiesz, jak na co dzień dbasz o środowisko, i zaplanujesz akcję.
Из списка CKE: угрозы и охрана природы.

| Раздел | Задания |
|---|---|
| Mówienie | `opis-foto` Wolontariat na rzecz czystego środowiska<br>`rola` Ekologia w domu rodziny goszczącej<br>`material` Szkolny projekt ekologiczny |
| Gramatyka | **новое** Because, so, although, despite, however (P): новых 5<br>`prz-g1` Trzeci okres warunkowy i inwersja Had we… (R): готовых вопросов 2 (`prz-t1`, `prz-r5`), новых 3 |
| Środki językowe | `prz-sj-3` Przekonywanie i obawy<br>текст «Our plastic-free school», 3 пропуска (P)<br>вопросы: `prz-p9`, `prz-p13`, `prz-r6`, `prz-r8`, `prz-r9`, `prz-r11` |
| Czytanie | **новый** текст по лексике, P: месяц без пластика<br>`prz-czyt-2` Las na boisku (P) |
| Słuchanie | **новая** запись P, speakers: что я делаю для природы |
| Pisanie | `przyroda-p` Sprzątanie lasu (P) |

### 14. Państwo i społeczeństwo

**Урок 1. Pomoc innym.** Opowiesz o wolontariacie i zachęcisz innych do pomocy.
Из списка CKE: общественные события и явления; R: общественные организации.

| Раздел | Задания |
|---|---|
| Mówienie | **новое** описание картинки: волонтёры собирают посылки<br>`material` Wybór wolontariatu |
| Gramatyka | **новое** Zaimki zwrotne i each other (P): новых 5 |
| Środki językowe | `pan-sj-3` Uprzejme niezgadzanie się i propozycje<br>текст «Saturdays at the food bank», 3 пропуска (P)<br>вопросы: `pan-p1`, `pan-p2`, `pan-p3` |
| Czytanie | **новый** текст по лексике, P: моя первая смена волонтёра<br>`pan-czyt-2` Wspólna lodówka (P) |
| Słuchanie | `pan-sl-1` Razem dla innych (P) |
| Pisanie | `panstwo-spoleczenstwo-p` Zbiórka żywności (P) |

**Урок 2. Problemy współczesnego świata.** Nazwiesz ważne problemy społeczne i zaproponujesz rozwiązania.
Из списка CKE: проблемы современного мира; R: экономика, права человека.

| Раздел | Задания |
|---|---|
| Mówienie | **новое** описание картинки: подростки из разных стран за общим столом |
| Gramatyka | **новое** Czasowniki i przymiotniki z przyimkami: deal with, responsible for (P): новых 5 |
| Środki językowe | `pan-sj-1` Opinie i propozycje<br>вопросы: `pan-p4`, `pan-p9`, `pan-p10`, `pan-p13`, `pan-r6`, `pan-r7` |
| Czytanie | **новый** текст по лексике, P: новая одноклассница из другой страны<br>`pan-czyt-3` Wylosowani obywatele (R) |
| Słuchanie | **новая** запись P, multiple-choice: новости города, опрос, интервью |
| Pisanie | `panstwo-spoleczenstwo-r` две темы: Rozprawka, List formalny (R)<br>**новое** P, форум: главная проблема моего города |

**Урок 3. Wybory i głos obywatela.** Powiesz, jak młodzi ludzie mogą wpływać na swoje miasto, i uzasadnisz swoje zdanie.
Из списка CKE: R: политика, права граждан; P: участие молодёжи.

| Раздел | Задания |
|---|---|
| Mówienie | `opis-foto` Obywatele na placu miejskim przed gmachem publicznym<br>`rola` Petycja w obronie biblioteki |
| Gramatyka | **новое** Przypuszczenia: may, might, must, can’t (P): новых 5<br>`pan-g1` Inwersja: Not only…, Seldom…, Under no circumstances… (R): готовых вопросов 3 (`pan-t1`, `pan-r5`, `pan-r12`), новых 2 |
| Środki językowe | `pan-sj-2` Wyrażanie opinii<br>`pan-sj-4` Argumentowanie<br>текст «Young voices in the town hall», 4 пропуска (R)<br>вопросы: `pan-p5`, `pan-p11`, `pan-p12`, `pan-r8`, `pan-r9`, `pan-r10`, `pan-r11`, `pan-r13` |
| Czytanie | `pan-txt-1` First time at the ballot box (R)<br>`pan-czyt-1` Młodzieżowa rada miasta (P) |
| Słuchanie | `pan-sl-2` Młodzieżowa rada miasta (R)<br>**новая** запись P, open-gaps: выборы в школьный совет |
| Pisanie | **новое** P, e-mail: я кандидат в школьный совет |

## 5. Новые записи

26 записей P. Готовые записи, их тексты, голоса и id не меняются.

- Miejsce zamieszkania › Wynajem i przeprowadzka: multiple-choice: звонок по объявлению, осмотр квартиры, просьба хозяину
- Miejsce zamieszkania › Wnętrza i obowiązki domowe: open-gaps: советы по уборке и порядку
- Edukacja › Egzaminy i oceny: `edu-sl-3`, speakers: как я готовлюсь к экзаменам
- Edukacja › Jak się uczyć: `edu-sl-4`, open-gaps: летний языковой курс
- Praca › Zawody i obowiązki: speakers: люди о своих профессиях
- Praca › Warunki pracy i kariera: multiple-choice: график, отпуск, конфликт с начальником
- Życie prywatne › Rodzina i święta: speakers: семейные традиции
- Życie prywatne › Przyjaciele i konflikty: multiple-choice: разговоры друзей
- Żywienie › Produkty i gotowanie: open-gaps: рецепт по радио
- Żywienie › W restauracji: multiple-choice: заказ, жалоба, бронь
- Zakupy i usługi › W sklepie: speakers: где и как я покупаю одежду
- Zakupy i usługi › Usługi i reklamacje: open-gaps: сообщение сервиса клиентке
- Podróżowanie i turystyka › Środki transportu: multiple-choice: объявления и разговоры в пути
- Podróżowanie i turystyka › Nocleg i zwiedzanie: open-gaps: экскурсовод о программе дня
- Kultura › Film, teatr i muzyka: speakers: лучший концерт или спектакль
- Kultura › Książki i media: multiple-choice: радио, подкаст, интервью
- Sport › Dyscypliny i sprzęt: multiple-choice: разговоры в спортклубе
- Sport › Zawody i kibice: speakers: болельщики о своих командах
- Zdrowie › U lekarza: multiple-choice: у врача, в аптеке, звонок в клинику
- Zdrowie › Samopoczucie i uzależnienia: open-gaps: телефон доверия и группа поддержки
- Nauka i technika › Wynalazki i odkrycia: open-gaps: лекция об учёной
- Nauka i technika › Sztuczna inteligencja i przyszłość: speakers: чего ждут от искусственного интеллекта
- Świat przyrody › Pogoda i klęski żywiołowe: multiple-choice: прогноз, предупреждение, разговор
- Świat przyrody › Ochrona środowiska: speakers: что я делаю для природы
- Państwo i społeczeństwo › Problemy współczesnego świata: multiple-choice: новости города, опрос, интервью
- Państwo i społeczeństwo › Wybory i głos obywatela: open-gaps: выборы в школьный совет

## 6. Порядок работы

1. Miejsce zamieszkania целиком: раскладка, тексты, вычитка Antigravity, проверки. Скриншоты владельцу, дальше после его ответа.
2. Остальные модули по одному, в порядке курса. Past Perfect делается вместе с Życie prywatne, Future Perfect вместе с Nauka i technika.
3. Для каждого модуля сразу готовятся задание на картинки и список записей.
4. Модуль попадает в `main`, только когда он готов: флаг `UNITS_LIVE` общий, и запись в `courseUnits.ts` сразу видна ученикам.
