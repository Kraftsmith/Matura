# Спецификация: пробелы курса и раздел «Matura» об экзамене

**Статус:** черновик, ждёт решений владельца (§19) · **Дата:** 20.12.2026 · **Связано с:** [Spec for Matura.md](Spec%20for%20Matura.md), [Spec - Srodki jezykowe.md](Spec%20-%20Srodki%20jezykowe.md), [Spec - Landing i strony publiczne.md](Spec%20-%20Landing%20i%20strony%20publiczne.md), [Spec - Kalendarz i zadania domowe.md](Spec%20-%20Kalendarz%20i%20zadania%20domowe.md), [Spec - Subskrypcje i cennik.md](Spec%20-%20Subskrypcje%20i%20cennik.md), [Spec - Student cabinet and teacher notes.md](Spec%20-%20Student%20cabinet%20and%20teacher%20notes.md)

**Факты об экзамене** взяты из официальных документов: ustawa o systemie oświaty, rozporządzenia, komunikaty CKE на 2026/2027, Informator 2024/2025, arkusze и zasady oceniania 2023–2026. Они проверены скиллом `english-matura-expert` и относятся к сессии 2027 года. Документ и страница для каждого факта указаны в скобках, полный список в §20. Stan na 20.12.2026.

---

## 1. Цель

1. Курс готовит ко **всем частям экзамена на обоих уровнях**, и объём практики соответствует баллам. Сейчас из 60 баллов базового уровня 35 приходятся на части без практики: аудирование (15) и чтение (20). В устной части из трёх заданий тренируется одно, а задания 1 и 3 дают 12 из 18 баллов за коммуникацию (Informator 2024/2025, s. 9–11).
2. **Уровень ученика из профиля** влияет на то, что он видит. Базовый уровень сдают все, кто выбрал английский обязательным языком (art. 44zzd ust. 2 ustawy o systemie oświaty). Поэтому сначала заполняется базовый уровень во всех темах.
3. Появляется **раздел «Matura»** в приложении. В нём личный план (даты, что нужно для сдачи, карта частей экзамена с прогрессом), правила экзамена, ссылки на arkusze CKE и пробный устный экзамен. На сайте добавляются **страницы о правилах**, которых там нет: что брать с собой, за что аннулируют работу, что делать после экзамена, дислексия и сертификаты, arkusze CKE.
4. Факты об экзамене хранятся **в одном месте** и обновляются раз в год по документам CKE. Сейчас цифры разъезжаются: лимит 80–130 слов три месяца жил в пяти файлах.

Чего здесь нет: автоматической проверки письма и речи искусственным интеллектом, полного пробного письменного экзамена, курса двуязычного уровня (DJ). См. §18.

---

## 2. Как устроено сейчас

### 2.1. Части экзамена и курс

Посчитано по `app/src/data` 20.12.2026. Сайт показывает тот же материал.

| Часть экзамена | Баллы PP / PR | Что есть в курсе | Где в коде |
|---|---|---|---|
| Rozumienie ze słuchu | 15 / 15 | Ничего. Аудирование обещано в [Spec for Matura.md](Spec%20for%20Matura.md) («Аудирование и чтение»), но не сделано | — |
| Rozumienie tekstów pisanych | 20 / 18 | 19 коротких текстов (9 P, 10 R) с упражнениями на слова. Экзаменационных форматов нет | Słownictwo: [vocabularyTexts.ts](../app/src/data/vocabularyTexts.ts), [vocabularyExercises.ts](../app/src/data/vocabularyExercises.ts) |
| Znajomość środków językowych | 13 / 14 | 56 упражнений на функции языка, все P. 29 заданий в тестах тем (9 P, 20 R), из них 14 в теме Człowiek, 3 в Miejsce zamieszkania, в остальных 12 темах по одному | [languageUseExercises.ts](../app/src/data/languageUseExercises.ts); `testQuestions` в [modulesData.ts](../app/src/data/modulesData.ts) |
| Wypowiedź pisemna | 12 / 13 | По одному заданию на тему: 4 P (2 e-mail, 2 записи в блоге) и 10 R (7 rozprawek, 3 статьи). В заданиях 3 пункта вместо 4. Образцы ответов — заглушки на 16–49 слов | `writingPrompt` в модулях, [WritingTrainerView.tsx](../app/src/components/WritingTrainerView.tsx) |
| Część ustna | 30, без уровня | Задание 2 (описание картинки и 3 вопроса), по одному на тему | `pictureDescription`, [PictureDescriptionView.tsx](../app/src/components/PictureDescriptionView.tsx) |

### 2.2. Уровни

- В профиле ученик выбирает уровень (`ExamLevel` в [users.ts](../app/src/users.ts)). Уровень только выводится на панели ([DashboardView.tsx:73](../app/src/components/DashboardView.tsx)), на содержание он не влияет.
- У каждой темы есть значок `badge`: B1+ у 7 тем, B2 у 4, B2+ у 3. По значку шапка темы пишет «poziom podstawowy» или «poziom rozszerzony» ([ModuleHeader.tsx:34](../app/src/components/ModuleHeader.tsx)). Значок также показан в сайдбаре, в разделе fiszek и в сетке тем на сайте ([TopicGrid.astro](../site/src/components/TopicGrid.astro)). Но 14 тем одни и те же на обоих уровнях, различается только сложность языка внутри темы (podstawa programowa III.1.P и III.1.R, I.1–14). Ученик базового уровня видит «poziom rozszerzony» у темы «Praca» и решает, что она не для него.
- Уровень хранится в двух записях: `'P' | 'R'` в новых типах и `'Podstawowy' | 'Rozszerzony'` в `TestQuestion` и `WritingPrompt`.
- В тренажёре описания картинки фразы подписаны «na poziomie B2/B2+» ([PictureDescriptionView.tsx:314](../app/src/components/PictureDescriptionView.tsx)). Но устный экзамен идёт без уровня и строится на требованиях III.1.P (Informator 2024/2025, s. 7, tabela 1), то есть на уровне B1 (Dz.U. 2024 poz. 1019, s. 11).

### 2.3. Правила экзамена

- На сайте есть хаб `/matura-z-angielskiego` и пять подстраниц: punkty-i-progi, czesc-ustna, srodki-jezykowe, wypowiedz-pisemna, terminy. Числа берутся из `examFacts` в [site.config.ts](../site/site.config.ts) через `<Fact>`.
- Нет ни слова о том, что брать на экзамен, за что аннулируют работу, как проходит устный экзамен, что можно сделать после экзамена, о дислексии, сертификатах, пересдаче и arkuszach CKE.
- В приложении об экзамене нет ничего, кроме даты матуры из профиля.

### 2.4. Ошибки в фактах, которые остались после правок 20.12.2026

| Где | Что не так | Как правильно |
|---|---|---|
| [punkty-i-progi.astro:34](../site/src/pages/matura-z-angielskiego/punkty-i-progi.astro) | «Nie ma progu» без оговорки | В 2027 году порога нет. С 2028 года нужно не меньше 30% по одному дополнительному предмету (art. 44zzl ust. 1 pkt 2 ustawy; Dz.U. 2024 poz. 1933, art. 10 ust. 7) |
| [wypowiedz-pisemna.astro](../site/src/pages/matura-z-angielskiego/wypowiedz-pisemna.astro) | Нет правила о длине на PR и о пунктуации на PP | На PR балл за длину дают при 180–280 словах (Zasady oceniania PR 2026, s. 28). На PP пунктуацию не проверяют (Zasady oceniania PP 2026, s. 34–35) |
| [czesc-ustna.astro](../site/src/pages/matura-z-angielskiego/czesc-ustna.astro) | Нет процедуры | Номер задания тянут по жребию, отдельного времени на подготовку нет, в комиссии не меньше двух учителей, хотя бы один из другой школы, результат объявляют в тот же день, запись не ведётся (rozporządzenie § 28 ust. 3, § 32; Informacja CKE 2026/2027, pkt 11, 22) |
| [modulesData.ts:1190](../app/src/data/modulesData.ts) | grammarSummary темы «Nauka i technika» называет Future Perfect и Future Continuous без пометки R | Future Continuous есть только на расширенном уровне (Informator 2024/2025, s. 38) |
| [Spec for Matura.md](Spec%20for%20Matura.md), раздел модуля | «6 обязательным ступеням CKE» | Шесть шагов — наш метод. CKE считает описание картинки одним элементом из четырёх, три других элемента — ответы на вопросы (Informator 2024/2025, s. 11) |
| [matura_angielski.md](../matura_angielski.md) | 80–130 слов, «5 минут на ознакомление», неофициальные названия тем | Файл без источников. Пометить устаревшим или удалить (§19, вопрос 9) |
| [PictureDescriptionView.tsx:314](../app/src/components/PictureDescriptionView.tsx) | «na poziomie B2/B2+» | См. §6.4 |

---

## 3. Решения

Рекомендации к утверждению. Если владелец решит иначе, меняются связанные разделы.

1. **Каждая тема покрывает все пять частей экзамена на обоих уровнях.** Минимальный объём в §5. Сначала базовый уровень во всех темах, потом расширенный.
2. **Уровень хранится у задания, а не у темы.** Значок B1+/B2/B2+ и подпись «poziom podstawowy / rozszerzony» убираются из шапки темы, сайдбара, раздела fiszek и сетки тем на сайте. Причина в §2.2.
3. **Уровень из профиля фильтрует по умолчанию.** У ученика базового уровня задания R свёрнуты под «Na poziom rozszerzony». Ученик расширенного уровня видит всё, потому что обычно сдаёт и базовый уровень: английский как обязательный язык сдают на PP, а PR — это дополнительный предмет (art. 44zzd ust. 2 и 4 ustawy; это мой вывод о типичном случае). Ученик без уровня видит всё.
4. **Устная часть — одна вкладка «Mówienie» с тремя заданиями.** Адрес `opis-foto` остаётся за заданием 2, чтобы не сломать домашние задания в базе и адреса сайта. Новые адреса: `rola` (задание 1) и `material` (задание 3).
5. **Две новые вкладки: «Czytanie» и «Słuchanie».** Вкладок становится восемь: Mówienie, Gramatyka, Słownictwo, Środki językowe, Czytanie, Słuchanie, Pisanie, Fiszki.
6. **Аудио делаем заранее, как статические MP3-файлы**, а не синтезом речи в браузере. На экзамене звучат записи носителей языка (rozporządzenie § 40 ust. 2), а голос `speechSynthesis` в браузере на это не похож и звучит по-разному на разных устройствах. Чем записывать (нейросетевой синтез или дикторы), решает владелец: §19, вопрос 1.
7. **Раздел «Środki językowe» остаётся базовым.** Функции языка и минидиалоги — форматы PP. Практика R по środkom идёт в тест темы, в новых форматах (§10). Так «исправлять» отсутствие R в этом разделе не нужно.
8. **Открытые ответы проверяются по-разному.** В środkach принимается только правильно написанный ответ, как на экзамене: «wymagana jest pełna poprawność gramatyczna i ortograficzna» (Zasady oceniania PP 2026, s. 2). В чтении и аудировании CKE прощает ошибки в редких словах и принимает любой верный ответ (там же, s. 2–3). Поэтому там, если ответа нет в ключе, ученик видит образец и может засчитать ответ сам («Uznaję swoją odpowiedź»). Учитель видит такие отметки.
9. **Факты об экзамене живут в одном файле** `app/src/data/exam.ts`, его читают и сайт, и приложение. Прецедент: `freeAccountModules` уже переехал так в `app/src/data/access.ts`. Правило о пороге зависит от года: с `matura.year >= 2028` выводится требование 30% по дополнительному предмету.
10. **Раздел об экзамене состоит из двух частей.**
    - В приложении страница `#matura`, короткая и личная: даты, порог для своего уровня, карта частей с прогрессом, пробный устный экзамен, краткие правила со ссылками на сайт.
    - На сайте длинные страницы с правилами, они же нужны для поиска.

    Длинный текст правил живёт только на сайте, чтобы его не приходилось поддерживать в двух местах.
11. **Arkusze CKE — только ссылками** на страницы CKE, без копий у нас. В arkuszach есть тексты сторонних авторов, а условия CKE на перепубликацию мы не проверяли (§19, вопрос 3).
12. **Двуязычный уровень (DJ) в курс не входит.** На хабе появляется один абзац: что это, кто обязан его сдавать, 300–350 слов в письме (Informator 2024/2025, s. 153, 162; art. 44zzd ust. 4a ustawy).
13. **Пробный устный экзамен входит в объём, пробный письменный — нет.** Устный собирается из уже готовых заданий тем. Для письменного нужно сначала наполнить чтение и аудирование.
14. **Всё новое содержание оригинальное и проходит вычитку учителем** до выпуска, как в Środkach. Тексты не берутся из arkuszy, учебников и сайтов. Формат и требования к заданиям — по Informatorowi и arkuszom CKE.

---

## 4. Понятия

| Термин | Значение |
|---|---|
| **Zestaw (wiązka) zadań** | Одно экзаменационное задание: текст или запись, инструкция и 3–8 пунктов, как задание 4 в arkuszu. Единица хранения и прогресса в разделах Czytanie и Słuchanie |
| **Pozycja** | Один пункт зестава (4.1, 4.2…), 1 балл |
| **Zadanie zamknięte / otwarte** | Выбор из вариантов / ответ, который ученик пишет сам |
| **Poziom zadania** | P или R: на каком уровне такое задание встречается на экзамене. У устных заданий уровня нет |
| **Element** | В устных заданиях и в письме PP — один из четырёх пунктов, которые нужно затронуть (odnieść się) и развить (rozwinąć). Из них складываются баллы за коммуникацию (Informator 2024/2025, s. 11; Zasady oceniania PP 2026, s. 23) |
| **Wymaganie** | Номер требования podstawy, которое проверяет задание, например III.4 — «znajduje w tekście określone informacje». Показывается ученику как «Co sprawdza» |
| **Tryb egzaminu / ćwiczeń** | В аудировании: запись звучит дважды без паузы и перемотки, как на экзамене / сколько угодно раз, с паузой |

---

## 5. Объём содержимого

Минимум на каждую из 14 тем. В теме Człowiek уже больше заданий, чем в остальных, но и для неё действует этот минимум.

| Часть | P на тему | R на тему | Всего в курсе | Форматы: каждый не меньше 3 раз на уровень |
|---|---|---|---|---|
| Słuchanie | 1 зестав | 1 зестав | 28 зеставов | P: подобрать высказывание к говорящему (A–F, один лишний); выбор A/B/C по трём текстам; открытое задание с пропусками по-английски. R: выбор ответа; подбор A–F; дописать предложения по-английски |
| Czytanie | 2 зестава | 1 зестав | 42 зестава | P: заголовки к абзацам (два лишних); подбор; выбор A–D, в том числе по литературному тексту; текст с вырезанными предложениями (одно лишнее); открытые пропуски по-английски и по-польски, до 6 слов. R: вопросы к абзацам; текст с вырезанными предложениями A–F; два текста с выбором и открытыми пропусками |
| Środki językowe (тест темы) | 13 позиций | 14 позиций | 378 позиций | P: ближайший по смыслу вариант к выделенному фрагменту; одно слово для двух предложений; open cloze; слово из рамки в нужной форме; словообразование; трансформация (до 4 слов); перевод фрагментов; gramatykalizacja; set leksykalny. R: выбор A–D в тексте; словообразование; слово из рамки; слова в скобках; трансформация (до 5 слов); перевод; gramatykalizacja; set leksykalny |
| Pisanie | 1 задание | 1 задание с двумя темами на выбор | 14 P, 28 тем R | P: e-mail, запись в блоге, запись на форуме, каждый тип не меньше 4 раз. R: rozprawka, artykuł publicystyczny, list formalny, каждый тип не меньше 6 тем |
| Mówienie | по одному заданию 1, 2 и 3 | — | 14 + 14 + 14 | Задание 2 уже есть, добавляются 28 заданий 1 и 3 |

Почему такие числа:
- 13 и 14 позиций на тему — это объём одной части arkusza (PP 13, PR 14; Informator 2024/2025, s. 16). Список типов открытых заданий там же одинаков для обоих уровней: zadanie z lukami, transformacje, słowotwórstwo, tłumaczenie, gramatykalizacja, set leksykalny.
- Два зестава чтения P на тему, потому что чтение — самая большая часть базового уровня (20 баллов, 33%; там же, s. 16).
- Форматы взяты из Informatora (s. 15–17) и arkuszy 2023–2026. Форматы меняются от года к году: например, задание 9 PP было «одно слово для двух предложений» в 2023 и 2025 годах и «ближайший смысл» в 2024 и 2026 годах. Поэтому каждый формат нужен хотя бы три раза.
- Środki — самая слабая часть на PR каждый год (Sprawozdania CKE 2023–2026). На PP 2026 открытые задания средств решены на 57%, закрытые на 87% (Sprawozdanie 2026, s. 36).

Длина текстов ориентируется на экзамен. На PP все тексты чтения вместе — около 1100–1500 слов на 4–5 зеставов, на PR 1400–1800 (Informator 2024/2025, s. 16). Значит, один текст P — около 250–350 слов, R — 300–450. Запись аудирования на PP длится около 25 минут на весь arkusz (там же, s. 15), один зестав — 4–8 минут вместе с двумя проигрываниями.

---

## 6. Уровень ученика в интерфейсе

### 6.1. Тема без уровня

- Из `MaturaModule` убрать `badge`. Шапка темы ([ModuleHeader.tsx](../app/src/components/ModuleHeader.tsx)) показывает название и число заданий по уровням: «12 zadań P · 9 zadań R».
- Сайдбар, раздел fiszek и [TopicGrid.astro](../site/src/components/TopicGrid.astro) показывают значок без уровня.
- В `i18n.ts` удалить `hdr.levelBasic` и `hdr.levelExtended`, если их больше никто не использует.

### 6.2. Фильтр уровня

- В разделах с заданиями обоих уровней (Gramatyka → test, Czytanie, Słuchanie, Pisanie) над списком стоит переключатель: «Mój poziom: podstawowy» / «rozszerzony» / «Wszystkie».
- По умолчанию значение берётся из профиля. Переключение действует до ухода со страницы и профиль не меняет.
- `podstawowa`: задания P видны, задания R свёрнуты в блок «Na poziom rozszerzony (N)». `rozszerzona` или не указан: видно всё, сначала P, потом R, как на экзамене.
- У каждого задания чип «P» или «R» с подсказкой: «Poziom podstawowy: zdają wszyscy» / «Poziom rozszerzony: przedmiot dodatkowy».

### 6.3. Если уровень не выбран

На панели и на странице «Matura» показывается карточка «Wybierz poziom w profilu, a pokażemy zadania dla Twojego poziomu» со ссылкой на `#profile`.

### 6.4. Устная часть

Подпись «Przydatne zwroty na poziomie B2/B2+» в [PictureDescriptionView.tsx:314](../app/src/components/PictureDescriptionView.tsx) меняется на «Przydatne zwroty». Под ней строка: «Egzamin ustny nie ma poziomu: zadania są na poziomie podstawowym (B1)». Источник: Informator 2024/2025, s. 7, tabela 1; Dz.U. 2024 poz. 1019, s. 11.

---

## 7. Mówienie

### 7.1. Вкладка и адреса

- Вкладка «Mówienie» в [ModuleHeader.tsx](../app/src/components/ModuleHeader.tsx) заменяет «Opis ilustracji». Внутри неё три подвкладки: «Zadanie 1. Rozmowa z odgrywaniem roli», «Zadanie 2. Opis ilustracji», «Zadanie 3. Materiał stymulujący».
- Адреса: `#<temat>/rola`, `#<temat>/opis-foto[/pytanie-N]` (как сейчас), `#<temat>/material`. Вкладка «Mówienie» активна для любого из трёх.
- `SectionType` получает `'rola' | 'material'`. Старые цели домашних заданий `…/opis-foto/…` продолжают работать без миграции.
- На сайте: `/tematy/<id>/odgrywanie-roli`, `/tematy/<id>/opis-ilustracji` (как сейчас), `/tematy/<id>/material-stymulujacy`. Соответствие задаётся в той же функции адресов, что и `opis-foto` ↔ `opis-ilustracji` ([Spec - Landing](Spec%20-%20Landing%20i%20strony%20publiczne.md) §5).

### 7.2. Задание 1: rozmowa z odgrywaniem roli

Как на экзамене: ситуация по-польски с четырьмя элементами, около 30 секунд на чтение, разговор до 4 минут вместе с чтением, разговор начинает ученик (Informator 2024/2025, s. 9–10).

Данные (`RolePlayTask`, по одному на тему):
- `situationPl` — описание ситуации и роли ученика;
- `elementsPl: [string, string, string, string]` — четыре пункта;
- `examinerLines` — реплики экзаменатора: открывающая, по одной на каждый элемент, уточняющие вопросы;
- `modelDialogue` — образцовый диалог, где все четыре элемента развиты;
- `usefulPhrases`; `requirement` (VI — reagowanie ustne).

Ход задания:
1. Экран ситуации с таймером 0:30 («Czas na zapoznanie się z poleceniem»). Кнопку «Zaczynam» можно нажать раньше.
2. Разговор: таймер до 4:00. Реплики экзаменатора показываются текстом и звучат. Звук — из файлов, когда они будут (§9.4), до тех пор `speechSynthesis` из [speech.ts](../app/src/speech.ts). Ученик отвечает вслух и переходит к следующей реплике кнопкой.
3. Можно записать себя на устройство (`MediaRecorder`) и прослушать. Запись никуда не отправляется и удаляется при уходе со страницы.
4. Самопроверка: по каждому элементу ученик отмечает «Nie poruszyłem / Odniosłem się / Rozwinąłem». Внизу появляется подпись: «Tak oceniłby to egzaminator: N/6 pkt za sprawność komunikacyjną». Баллы считаются по TABELI A (Informator 2024/2025, s. 11) и показываются как ориентир, не как оценка.
5. Образцовый диалог и фразы.

### 7.3. Задание 2: opis ilustracji

Остаётся как есть, плюс правки §6.4. Самопроверка в том же виде: описание картинки — один элемент, три ответа на вопросы — ещё три (Informator 2024/2025, s. 11).

### 7.4. Задание 3: materiał stymulujący

Как на экзамене: три иллюстрации (плакаты, фотографии) и инструкция по-польски, около минуты на чтение, ответ до 5 минут вместе с чтением. Ученик выбирает вариант, который лучше подходит к условию, обосновывает выбор, объясняет, почему отказался от остальных, и отвечает на два вопроса (Informator 2024/2025, s. 10).

Данные (`StimulusTask`, по одному на тему):
- `instructionPl`;
- `options: [{ image, alt }] × 3` — иллюстрации делаются по тем же правилам, что картинки к заданию 2 ([Illustrations for Antigravity.md](Illustrations%20for%20Antigravity.md));
- `questions: [string, string]`;
- `modelAnswer` — выбор с обоснованием, отказ от двух других вариантов, ответы на вопросы;
- `usefulPhrases`; `requirement` (IV, VI, VIII.1).

Ход задания: таймер 1:00 на чтение, потом до 5:00 на ответ. Четыре элемента самопроверки: выбор с обоснованием, отказ от остальных, вопрос 1, вопрос 2 (Informator 2024/2025, s. 11). Дальше — как в §7.2, шаги 3–5.

### 7.5. Пробный устный экзамен

На странице «Matura» (§12) кнопка «Próbna matura ustna», адрес `#matura/proba-ustna`.

1. Набор собирается случайно («losowanie zestawu»): задания 1, 2 и 3 из тем, открытых ученику. Темы у трёх заданий разные, если открыто больше одной темы.
2. Rozmowa wstępna: три вопроса о себе, без таймера и без баллов. Подпись: «Ta część nie ma osobnych punktów, ale egzaminator słucha już od pierwszego zdania» (Informator 2024/2025, s. 11).
3. Задания идут подряд с таймерами из §7.2–7.4. Вернуться к законченному заданию нельзя (Informator 2024/2025, s. 9).
4. В конце сводка: самопроверка трёх заданий (до 18 баллов за коммуникацию по TABELI A) и пояснение остальных 12 баллов (zakres 4, poprawność 4, wymowa 2, płynność 2). Их мы не считаем: «Te kryteria oceni nauczyciel albo egzaminator».
5. Результат сохраняется: дата и баллы самопроверки. Учитель видит его в кабинете ученика.

---

## 8. Czytanie

### 8.1. Данные

Новый файл `app/src/data/reading.ts` с `readingSetsByModule: Record<string, ReadingSet[]>`, по образцу [languageUseExercises.ts](../app/src/data/languageUseExercises.ts).

```ts
type ReadingFormat =
  | 'headings'          // заголовки к абзацам
  | 'matching'          // подбор: вопросы к текстам или абзацам
  | 'multiple-choice'   // выбор A–D
  | 'gapped-text'       // вырезанные предложения
  | 'open-gaps';        // открытые пропуски

interface ReadingSet {
  id: string;                    // 'czl-czyt-1'
  level: 'P' | 'R';
  format: ReadingFormat;
  instructionPl: string;         // как в arkuszu
  texts: { title?: string; body: string; literary?: boolean }[];
  options?: { id: string; text: string }[];          // заголовки, предложения A–F
  items: {
    id: string;                  // '1', '2'…
    prompt?: string;
    options?: string[];          // для выбора A–D
    answer: string | string[];   // буква варианта или принимаемые ответы
    answerLanguage?: 'en' | 'pl';  // для открытых пропусков
    maxWords?: number;           // 'maksymalnie 6 wyrazów'
    evidence: string;            // фрагмент текста, где ответ
    explanation?: string;
  }[];
  requirement: string;           // 'III.1', 'III.4', 'VIII.2'…
}
```

### 8.2. Интерфейс

- Список зеставов с фильтром уровня (§6.2): название, формат, число позиций, результат.
- Зестав: на широком экране текст слева, позиции справа. На узком сначала текст, потом позиции.
- Закрытые позиции — `OptionCard` или выпадающий список, открытые — `InlineInput`. Кнопки как в Środkach: «Sprawdź», «Spróbuj ponownie», «Pokaż odpowiedzi».
- После проверки у каждой позиции подсвечивается фрагмент текста из `evidence` («Gdzie jest odpowiedź»), чтобы ученик видел, почему ответ такой. CKE пишет, что ученики выбирают ответ по совпадению одного слова, не читая контекст (Sprawozdanie 2026, s. 52–53). Подсветка учит обратному.
- Открытые пропуски:
  - если инструкция требует польский язык, ответ по-английски получает 0 с объяснением: «Odpowiedź w złym języku: na egzaminie 0 pkt» (Informator 2024/2025, s. 19);
  - ответ длиннее `maxWords` получает 0 с объяснением;
  - ответа нет среди принимаемых — ученик видит образец и кнопку «Uznaję swoją odpowiedź» (§3, решение 8).
- Над зеставом строка «Co sprawdza: III.4 — znajdowanie określonych informacji» с текстом требования из podstawy.

### 8.3. Прогресс и домашние задания

- `ModuleProgress.reading?: Record<setId, { best: number; last: number; of: number; attempts: number; lastAt: string; selfAccepted?: string[] }>`.
- Цель домашнего задания: `<temat>/czytanie/<setId>`, тип `exercise` (считается сам). Учитель видит отметки «uznane przez ucznia».

---

## 9. Słuchanie

### 9.1. Данные

`app/src/data/listening.ts`, `listeningSetsByModule`. Те же поля, что у `ReadingSet`, плюс:

```ts
interface ListeningSet extends Omit<ReadingSet, 'texts' | 'format'> {
  format: 'speakers' | 'multiple-choice' | 'true-false' | 'open-gaps' | 'sentence-completion';
  recordings: {
    src: string;           // '/app/audio/czlowiek/czl-sl-1-1.mp3'
    transcript: { speaker?: string; text: string }[];
    seconds: number;
  }[];
}
```

Формат `true-false` был в arkuszach PP 2023–2024. Он нужен не для нового экзамена, а для работы с прошлыми arkuszami (Arkusze PP 2023, 2024).

### 9.2. Плеер

- **Tryb egzaminu** (по умолчанию): каждая запись звучит дважды с паузой между проигрываниями. Паузы и перемотки нет, как на экзамене, где запись идёт без остановки (Informator 2024/2025, s. 15; Informacja CKE 2026/2027, pkt 2.3.1). Перед первым проигрыванием есть время прочитать задания.
- **Tryb ćwiczeń**: сколько угодно проигрываний, пауза, перемотка на 5 секунд назад, скорость 0,75×.
- Транскрипция открывается только после проверки, в ней подсвечены фрагменты `evidence`.
- Проверка, прогресс и домашние задания — как в чтении: `ModuleProgress.listening`, цель `<temat>/sluchanie/<setId>`.
- Открытые ответы: в числах, времени и частых словах ошибка считается ошибкой («8 peple», «eiht» = 0; Zasady oceniania PP 2026, s. 6). В остальном — `Uznaję swoją odpowiedź` (§3, решение 8).

### 9.3. Доступность

- Транскрипция доступна после проверки всем. Ученик с нарушением слуха может открыть её до проверки переключателем «Pokaż transkrypcję od razu» в настройках.
- Плеер управляется с клавиатуры, у кнопок есть подписи.

### 9.4. Как делаются записи

- Скрипт `app/scripts/build-audio.mjs` читает реплики из `listening.ts` и реплики экзаменатора из устных заданий и делает MP3 в `app/public/audio/<temat>/`. Файлы попадают в репозиторий. Скрипт пересобирает только изменённые реплики, сверяя хэш текста.
- Голоса британские и американские, у каждого говорящего свой голос. Темп обычный, без замедления.
- Формат: моно, 64 кбит/с, около 0,5 МБ на минуту. Файлы загружаются по требованию, а не вместе с приложением.
- Каждую запись слушает учитель до выпуска.
- Чем записывать, решает владелец (§19, вопрос 1).

---

## 10. Środki językowe: новые форматы в тесте темы

### 10.1. Типы

Расширить `QuestionType` в [types/index.ts](../app/src/types/index.ts):

| Тип | Формат | Уровень | Пример из arkuszy |
|---|---|---|---|
| `closest-meaning` | Выбрать вариант, ближайший по смыслу к выделенному фрагменту | P | PP 2026, zad. 9 |
| `one-word-two-sentences` | Одно слово, подходящее к обоим предложениям | P | PP 2023, 2025 |
| `open-cloze` | Пропуски в тексте, одно слово | P, R | PP 2023, 2025 |
| `word-bank-form` | Слово из рамки в правильной форме | P, R | PP 2024, 2026; PR 2025 |
| `cloze-abcd` | Выбор A–D для пропусков в тексте | R | PR 2026, zad. 7 |
| `words-in-brackets` | Дописать предложение, используя слова в скобках | R | PR 2023–2025, zad. 9 |
| `grammaticalisation` | Gramatykalizacja: составить фрагмент из данных слов | P, R | Informator 2024/2025, s. 16 |
| `lexical-set` | Set leksykalny: одно слово к трём предложениям | P, R | Informator 2024/2025, s. 16 |

Существующие `multiple-choice`, `word-formation`, `key-word-transformation`, `translation` остаются. У трансформации появляется `maxWords`: 4 для P и 5 для R, как в arkuszach 2026.

### 10.2. Задания в тексте

Для `open-cloze`, `cloze-abcd`, `word-bank-form` вопросы одного текста объединяются: у `TestQuestion` появляется `passageId`, а у темы — `testPassages: { id, title?, body }[]`, где пропуски размечены `{{1}}`, `{{2}}`. Тест показывает текст один раз, а под ним его позиции.

### 10.3. Проверка

- Открытые ответы сравниваются с `correctAnswers` после `normalise` из [text.ts](../app/src/text.ts) (регистр, апострофы, пробелы). Это соответствует CKE: «pełna poprawność gramatyczna i ortograficzna», регистр букв не важен, кроме имён собственных (Zasady oceniania PP 2026, s. 2).
- Самостоятельного засчитывания в środkach нет (§3, решение 8). Расхождение: `normalise` превращает дефис в пробел, и «self employed» засчитается вместо «self-employed». Нужно ли это менять — §19, вопрос 4.
- Лишнее слово делает трансформацию неверной (Sprawozdanie 2026, s. 47: «rather you sent me»). Проверка ловит это сама, потому что сравнивает строку целиком. Нужен один тест на такой случай.

### 10.4. Уровни и `level`

У новых заданий `level: 'P' | 'R'`. Существующие `'Podstawowy' | 'Rozszerzony'` переводятся на `'P' | 'R'` одной миграцией данных и типов. Подписи в интерфейсе не меняются.

---

## 11. Pisanie

### 11.1. Данные

- `MaturaModule.writingPrompt` → `writingPrompts: WritingPrompt[]`: одно задание P и одно задание R на тему.
- `WritingPrompt.type` добавляет `'Wpis na forum'` и `'List formalny'`.
- Задание P: `bulletPoints` ровно из четырёх пунктов, как на экзамене (Informator 2024/2025, s. 17).
- Задание R: `topics: [{ title, elements: [string, string], type }] × 2`. Ученик выбирает одну тему из двух, в каждой два элемента (Informator 2024/2025, s. 17).
- `modelAnswer` укладывается в лимит: P — 100–150 слов, все четыре пункта развиты; R — 200–250 слов. Заглушки на 16–49 слов заменяются.
- Работа ученика (`ModuleProgress.essay`) хранится по ключу задания: `essays: Record<promptId, { text, at, topicIndex? }>`. Старое поле `essay` переносится в задание P или R той темы, где оно было.

### 11.2. Счётчик слов

Считает по правилам CKE: слова, разделённые пробелами; сокращения и слова через дефис — одно слово; подпись и данное начало не считаются (Zasady oceniania PP 2026, s. 36). Подсказки:

| Уровень | Число слов | Подсказка |
|---|---|---|
| P | меньше 80 | «Poniżej 80 słów egzaminator oceni tylko treść, za pozostałe kryteria będzie 0» (Informator 2024/2025, s. 25) |
| P | 80–99 | «Do limitu brakuje N słów» |
| P | 100–150 | «W limicie» |
| P | больше 150 | «Ponad limit. Na poziomie podstawowym za to nie odejmuje się punktów, ale dłuższy tekst to więcej okazji do błędów» (это наш совет; правила о превышении в критериях PP нет, Zasady oceniania PP 2026, s. 35–36) |
| R | меньше 160 | «Poniżej 160 słów oceniana jest tylko zgodność z poleceniem» (Zasady oceniania PR 2026, s. 41–42) |
| R | 160–179 и больше 280 | «Poza zakresem 180–280 słów: tracisz punkt za długość» (там же, s. 28) |
| R | 180–199 и 251–280 | «Punkt za długość jest, ale polecenie mówi 200–250» |
| R | 200–250 | «W limicie» |

### 11.3. Самопроверка по критериям

Под текстом раскрывается «Sprawdź się jak egzaminator».

- **P** (Zasady oceniania PP 2026, s. 22–36):
  - treść — по каждому из четырёх пунктов «nie odniosłem się / odniosłem się / rozwinąłem», баллы по таблице (s. 23). Под таблицей объяснение: «Odniesienie się do wszystkich czterech punktów bez rozwinięcia daje 2 z 5»;
  - spójność — 0–2;
  - zakres — 0–3;
  - poprawność — 0–2, с припиской «Interpunkcji się nie ocenia».
- **R** (Zasady oceniania PR 2026, s. 25–42):
  - элементы содержания по 0–1–2: вступление (тезис, интересное начало или цель письма), элемент 1, элемент 2, завершение, нет отступлений от темы;
  - элементы формы по 0–1: признаки типа (тезис во вступлении, заголовок статьи, формулы письма), композиция, абзацы, длина 180–280;
  - перевод в 0–5 по таблице (s. 28);
  - spójność — 0–2, zakres — 0–3, poprawność — 0–3 (здесь учитывается и пунктуация).
- Итог «N/12» или «N/13» с подписью «Samoocena, nie wynik egzaminu».

### 11.4. Оценка учителем

Сейчас учитель ставит за домашнее эссе одну отметку. Добавляется форма с теми же критериями (§11.3), ученик видит баллы по каждому критерию и комментарий. Это расширяет [Spec - Kalendarz i zadania domowe.md](Spec%20-%20Kalendarz%20i%20zadania%20domowe.md). Делать ли это сейчас — §19, вопрос 6.

---

## 12. Раздел «Matura» в приложении

### 12.1. Место и доступ

- Адрес `#matura`, отдельный раздел (`standaloneSections` в [routing.ts](../app/src/routing.ts)).
- В сайдбаре пункт «Matura {year}» после «Fiszki».
- Открыт всем ролям и всем аккаунтам, включая бесплатные: это та же информация, что на открытом сайте. Пробный устный экзамен берёт задания только из доступных ученику тем.

### 12.2. Блоки страницы

Каждый блок заканчивается строкой «Źródło: … · stan na {date}», как на сайте. Числа берутся из `app/src/data/exam.ts` (§14).

1. **Twoja matura.**
   - Даты: PP в четверг 6 мая 2027, 9:00; PR в пятницу 7 мая, 9:00; устный экзамен 6–31 мая, день назначает школа; результаты 9 июля (Komunikat CKE o harmonogramie 2027). Если у ученика в профиле своя дата, рядом с ней выводится и официальная.
   - Обратный отсчёт до письменного экзамена его уровня.
   - «Co trzeba, żeby zdać» для его уровня: 30% на PP (18 из 60) и 30% в устной части (9 из 30). Ещё нужно сдавать один дополнительный предмет на расширенном уровне; в 2027 году без порога, с 2028 года нужно 30% по одному дополнительному предмету (Dz.U. 2024 poz. 1933, art. 9 ust. 1; art. 44zzl ust. 1 pkt 2 ustawy).
   - Пока не прошёл срок деклараций (8 февраля 2027 года, потому что 7 февраля — воскресенье; Informacja CKE 2026/2027, pkt 7), показывается напоминание: «Deklarację składasz w szkole do 8 lutego 2027 r. Potem nie można zmienić przedmiotów ani poziomu».
2. **Mapa egzaminu.** Таблица частей для уровня ученика (переключатель P/R): баллы, время, форматы и колонка «W kursie»: сколько зеставов или заданий есть и сколько сделано («Czytanie: 9 z 28 zestawów»). Кнопка «Ćwicz» ведёт на первое несделанное задание этой части в открытых темах. Под таблицей ссылка на страницу части на сайте.
3. **Część ustna.** Три задания с временем, 30 баллов и порог 9. Кнопка «Próbna matura ustna» (§7.5). Ссылка на `/matura-z-angielskiego/czesc-ustna`.
4. **W dniu egzaminu.** Короткий список:
   - только ручка с чёрными чернилами, стираемые ручки нельзя (Komunikat CKE o przyborach 2027);
   - словаря нет ни на письменном, ни на устном экзамене (rozporządzenie § 40 ust. 3, § 28 ust. 6);
   - телефоны и смарт-часы приносить нельзя, за любое устройство связи работу аннулируют (art. 44zzt ust. 2, art. 44zzv ustawy; Informacja CKE 2026/2027, pkt 16);
   - вода разрешена (там же);
   - опоздавших после раздачи arkuszy обычно не пускают (там же);
   - записи аудирования звучат дважды;
   - ответы на закрытые задания переносятся на kartę odpowiedzi во время экзамена, проверяют только её.
   
   Ссылка «Więcej» на `/matura-z-angielskiego/zasady`.
5. **Po egzaminie.**
   - Wgląd, weryfikacja баллов и апелляция в Kolegium Arbitrażu Egzaminacyjnego — только для письменной части (art. 44zzz ustawy).
   - Устный экзамен не записывается, по нему можно только пожаловаться на нарушение процедуры в течение 2 рабочих дней (art. 44zzy ustawy; Komunikat CKE o dostosowaniach, przypis 3).
   - Poprawka 23 августа (письменная) и 24 августа (устная), если не сдан ровно один обязательный экзамен (Dz.U. 2024 poz. 1933, art. 10 ust. 1).
   
   Ссылка на `/matura-z-angielskiego/po-egzaminie`.
6. **Dostosowania i zwolnienia.**
   - Дислексия: особые критерии проверки открытых заданий, но дополнительного времени она сама по себе не даёт (Komunikat CKE o dostosowaniach, tabela 1.11; Informacja CKE 2026/2027, pkt 32.2.8).
   - Сертификаты не освобождают от экзамена: в законе такого освобождения нет.
   - 100% получают лауреаты и финалисты Olimpiady Języka Angielskiego (art. 44zzh ustawy).
   
   Ссылка на `/matura-z-angielskiego/dostosowania-i-zwolnienia`.
7. **Arkusze CKE.** Годы 2023–2026, PP и PR, ссылки на страницы CKE, где лежат arkusz, MP3, транскрипция и zasady oceniania. Под списком: «Arkusze z 2023 i 2024 roku mają inne zadania ze słuchu na poziomie podstawowym i limit 80–130 słów. Od 2025 roku obowiązuje Informator 2024/2025» (Informator 2024/2025, s. 15, 17). Ссылка на `/matura-z-angielskiego/arkusze-cke`.

### 12.3. Учитель и родитель

Видят ту же страницу. Учитель видит блок 1 без личных дат и без отсчёта, а блок 2 без колонки «zrobione». Родитель видит блоки детей так, как их видит ребёнок, если это позволяют правила роли ([Spec - Role i uprawnienia.md](Spec%20-%20Role%20i%20uprawnienia.md)).

---

## 13. Сайт

### 13.1. Новые страницы `/matura-z-angielskiego/…`

Правила как у существующих подстраниц ([Spec - Landing](Spec%20-%20Landing%20i%20strony%20publiczne.md) §7.2): каждая страница отвечает на один вопрос из заголовка, 600–1200 слов, таблица или схема, числа через `<Fact>`, `<Sources>` внизу, в конце «Jak to ćwiczyć u nas». Запросы в таблице — мои предположения: перед публикацией их нужно сверить с Search Console или инструментом подбора слов.

| Адрес | Что на странице | Запрос (предположение) | Очередь |
|---|---|---|---|
| `rozumienie-ze-sluchu` | Форматы PP и PR, записи звучат дважды, открытое задание на PP с 2025 года, когда прощают ошибки в написании | `rozumienie ze słuchu matura angielski` | 2 |
| `rozumienie-tekstow` | Форматы, длина текстов, ответы по-польски и по-английски, 0 за ответ не на том языке | `rozumienie tekstów pisanych matura angielski` | 2 |
| `zasady` | Что взять, устройства, аннулирование, опоздание, karta odpowiedzi, brudnopis | `co można mieć na maturze z angielskiego` | 1 |
| `po-egzaminie` | Результаты, wgląd, weryfikacja, KAE, жалоба по устной части, poprawka, 5 лет на пересдачу, плата 50 zł с третьей попытки, świadectwo и пересдача PP только на PR или DJ | `poprawka matura angielski`, `wgląd do pracy maturalnej` | 1 |
| `dostosowania-i-zwolnienia` | Дислексия, другие dostosowania и их сроки, сертификаты, олимпиада, освобождение от устной части (глухота) | `dysleksja matura angielski`, `czy certyfikat zwalnia z matury` | 1 |
| `arkusze-cke` | Где официальные arkusze, что в них, чем 2023–2024 отличаются от 2025+, как решать с часами | `arkusze matura angielski cke` | 1 |

Очередь 1 — до февраля 2027 года, когда растёт спрос ([Spec - Landing](Spec%20-%20Landing%20i%20strony%20publiczne.md) §5). Очередь 2 — вместе с разделами Czytanie и Słuchanie, чтобы «Jak to ćwiczyć u nas» вёл в готовые задания.

### 13.2. Правки существующих страниц

- **Хаб** ([index.astro](../site/src/pages/matura-z-angielskiego/index.astro)): строки таблицы частей ведут на страницы частей, в список «Co dalej» добавляются новые страницы, появляется абзац о DJ (§3, решение 12).
- **punkty-i-progi**: оговорка про 2028 год; одна строка о том, что дополнительный предмет нужно сдавать уже сейчас.
- **wypowiedz-pisemna**: 180–280 слов для балла за длину на PR; на PP пунктуацию не проверяют; признаки формы на PR (тезис, заголовок, формулы письма); запись на форуме на PP.
- **czesc-ustna**: процедура (§2.4); задания 1 и 3 со ссылками на практику в теме Człowiek; подпись, что «6 kroków» — наш метод, а CKE оценивает описание как один элемент из четырёх.
- **srodki-jezykowe**: список форматов из §10.1 с годами, когда они были в arkuszach.

### 13.3. Страницы тем

- Новые разделы появляются на сайте так же, как существующие ([Spec - Landing](Spec%20-%20Landing%20i%20strony%20publiczne.md) §8): `/tematy/<id>/czytanie[/<setId>]`, `/tematy/<id>/sluchanie[/<setId>]`, `/tematy/<id>/odgrywanie-roli`, `/tematy/<id>/material-stymulujacy`.
- Тема Człowiek открыта целиком, остальные показывают начало и плашку доступа.
- Аудио на сайте играет тот же плеер, что в приложении.

### 13.4. Новые факты в `examFacts`

| id | Значение | Источник |
|---|---|---|
| `ppListeningRecording` | около 25 минут | Informator 2024/2025, s. 15 |
| `ppReadingWords`, `prReadingWords` | около 1100–1500 / 1400–1800 слов | там же, s. 16 |
| `prWritingLengthScored` | 180–280 слов | Zasady oceniania PR 2026, s. 28 |
| `oralTask1`, `oralTask2`, `oralTask3` | до 4 / 3 / 5 минут | Informator 2024/2025, s. 9–10 |
| `passRule2028` | 30% по одному дополнительному предмету | art. 44zzl ust. 1 pkt 2 ustawy; Dz.U. 2024 poz. 1933, art. 10 ust. 7 |
| `retakeYears` | 5 лет | Dz.U. 2024 poz. 1933, art. 10 ust. 2 |
| `feeThirdAttempt` | 50 zł с третьей попытки | rozporządzenie § 56 ust. 1; art. 44zzq ust. 1 ustawy |
| `reviewWindow`, `verificationDays`, `complaintDays` | 6 месяцев / 2 рабочих дня после wglądu / 2 рабочих дня после экзамена | art. 44zzz ust. 1 и 3, art. 44zzy ustawy |

Сроки 2027 года (poprawka, результаты, деклараци) уже лежат в `matura`.

---

## 14. Факты: один источник и ежегодное обновление

- `examFacts`, `matura` и константы источников (`INFORMATOR`, `PASS_RULE`, `PODSTAWA` и новые) переезжают из [site.config.ts](../site/site.config.ts) в `app/src/data/exam.ts`. Сайт реэкспортирует их, `<Fact>` и `<Sources>` не меняются. Приложение читает тот же файл (§12).
- У каждого факта есть `source`, `sourceUrl`, `page` и `checkedOn`, как сейчас.
- Правило о пороге зависит от года: функция `passRule(year)` возвращает правило 2025–2027 или постоянное с 2028 года.
- **Календарь обновления** (запись в [TASKS.md](TASKS.md)):
  - к 1 сентября каждого года — даты, пособия, dostosowania и процедура по комуникатам CKE от 20 августа;
  - в июле — критерии по новым zasadom oceniania, они выходят в конце июня;
  - в октябре — данные из sprawozdań, они выходят в сентябре;
  - сразу — если CKE выпускает новый Informator или aneks.
- Проверку делает скилл `english-matura-expert`. Он же сверяет факты в `site/`, `app/src/data`, `Spec/` и `Social Media/`.

---

## 15. Кабинет ученика и панель учителя

- Сводка прогресса ([progressSummary.ts](../app/src/progressSummary.ts)) считает по частям экзамена и уровням: Słuchanie, Czytanie, Środki (test и раздел), Pisanie, Mówienie. Кабинет показывает строку на часть: «Czytanie P: 6/28 · R: 1/14».
- Учитель видит те же строки у каждого ученика и результаты пробного устного экзамена (§7.5).
- Все новые разделы можно задать как домашнее задание ([courseTargets.ts](../app/src/courseTargets.ts)):
  - `czytanie/<setId>` и `sluchanie/<setId>` — тип `exercise`;
  - `rola`, `material` и `opis-foto` — тип `manual`: выполнено, когда ученик отметил самопроверку;
  - `pisanie/<promptId>` — тип `essay`.
- Старые цели `<temat>/pisanie` открывают задание того уровня, что указан в профиле ученика, а если уровня нет — задание P.

---

## 16. Тексты интерфейса

| Ключ | pl | en |
|---|---|---|
| `tab.speaking` | Mówienie | Speaking |
| `tab.reading` | Czytanie | Reading |
| `tab.listening` | Słuchanie | Listening |
| `speak.task1` | Zadanie 1. Rozmowa z odgrywaniem roli | Task 1. Role-play |
| `speak.task2` | Zadanie 2. Opis ilustracji | Task 2. Describing a picture |
| `speak.task3` | Zadanie 3. Materiał stymulujący | Task 3. Stimulus material |
| `speak.readTime` | Czas na zapoznanie się z poleceniem | Time to read the task |
| `speak.start` | Zaczynam | Start |
| `speak.self.none` / `.addressed` / `.developed` | Nie poruszyłem / Odniosłem się / Rozwinąłem | Not covered / Mentioned / Developed |
| `speak.self.score` | Tak oceniłby to egzaminator: {n}/6 pkt za sprawność komunikacyjną | An examiner would give: {n}/6 for communication |
| `speak.record` / `.stop` / `.play` | Nagraj się / Zatrzymaj / Odsłuchaj | Record yourself / Stop / Play |
| `speak.recordNote` | Nagranie zostaje na tym urządzeniu i znika po wyjściu ze strony | The recording stays on this device and is gone when you leave the page |
| `level.mine` | Mój poziom | My level |
| `level.all` | Wszystkie | All |
| `level.collapsed` | Na poziom rozszerzony ({n}) | For the extended level ({n}) |
| `level.chipP` / `.chipR` | Poziom podstawowy: zdają wszyscy / Poziom rozszerzony: przedmiot dodatkowy | Basic level: everyone takes it / Extended level: an additional subject |
| `level.pick` | Wybierz poziom w profilu, a pokażemy zadania dla Twojego poziomu | Choose your level in your profile to see tasks for it |
| `read.evidence` | Gdzie jest odpowiedź | Where the answer is |
| `read.wrongLang` | Odpowiedź w złym języku: na egzaminie 0 pkt | Answer in the wrong language: 0 points in the exam |
| `read.tooLong` | Za dużo słów: najwyżej {n} | Too many words: {n} at most |
| `read.selfAccept` | Uznaję swoją odpowiedź | I accept my answer |
| `read.requirement` | Co sprawdza | What it tests |
| `listen.examMode` / `.practiceMode` | Tryb egzaminu / Tryb ćwiczeń | Exam mode / Practice mode |
| `listen.playsLeft` | Odtworzenie {n} z 2 | Play {n} of 2 |
| `listen.transcript` | Transkrypcja | Transcript |
| `write.selfCheck` | Sprawdź się jak egzaminator | Check yourself like an examiner |
| `write.selfNote` | Samoocena, nie wynik egzaminu | Self-assessment, not an exam result |
| `matura.nav` | Matura {year} | Matura {year} |
| `matura.yours` | Twoja matura | Your matura |
| `matura.toPass` | Co trzeba, żeby zdać | What you need to pass |
| `matura.map` | Mapa egzaminu | Exam map |
| `matura.inCourse` | W kursie | In the course |
| `matura.practice` | Ćwicz | Practise |
| `matura.oralMock` | Próbna matura ustna | Mock oral exam |
| `matura.examDay` | W dniu egzaminu | On the day |
| `matura.after` | Po egzaminie | After the exam |
| `matura.adapt` | Dostosowania i zwolnienia | Adjustments and exemptions |
| `matura.papers` | Arkusze CKE | CKE past papers |
| `matura.more` | Więcej | More |
| `matura.source` | Źródło: {source} · stan na {date} | Source: {source} · as of {date} |

Тексты блоков страницы «Matura» и сайта пишутся по-польски по фактам из `exam.ts`. Новых чисел, которых нет в этом файле, в тексте быть не должно.

---

## 17. Критерии приёмки

1. В каждой из 14 тем есть объём из §5: зеставы чтения и аудирования, задания 1, 2 и 3 устной части, задания на письмо P и R, позиции теста P и R. Проверка данных в `vite.config.ts` падает, если минимума нет.
2. Каждый формат из §5 встречается в курсе не меньше трёх раз на своём уровне. Это проверяет та же проверка данных.
3. Ни у одной темы нет уровня: значка B1+/B2/B2+ и подписи «poziom podstawowy / rozszerzony» нет в приложении и на сайте.
4. Ученик с уровнем `podstawowa` открывает тест темы и видит задания P, а задания R свёрнуты. С уровнем `rozszerzona` или без уровня видит всё.
5. В тренажёре аудирования в режиме экзамена каждая запись звучит ровно два раза, паузы и перемотки нет. Транскрипция открывается только после проверки (кроме настройки из §9.3).
6. В открытом пропуске чтения, где требуется польский, английский ответ получает 0 и объяснение. Ответ длиннее `maxWords` получает 0.
7. В открытом задании środków «leafs» вместо «leaves» засчитывается как неверный ответ, кнопки самостоятельного засчитывания нет.
8. Счётчик слов в письме даёт подсказки из §11.2 на границах 79/80, 99/100, 150/151 для P и 159/160, 179/180, 280/281 для R.
9. Все образцы ответов на письмо укладываются в лимит своего уровня, у каждого задания P четыре пункта, у каждого задания R две темы по два элемента.
10. Пробный устный экзамен собирает три задания из разных доступных тем, ведёт таймеры 0:30/4:00, 3:00, 1:00/5:00, не даёт вернуться к законченному заданию и сохраняет результат самопроверки.
11. Страница `#matura` открывается у бесплатного аккаунта, показывает даты 2027 года, порог для уровня ученика и ссылки на новые страницы сайта. Каждый блок заканчивается источником и датой stan na.
12. Шесть новых страниц сайта собраны, у каждой есть `<Sources>` со ссылками на официальные документы. В sitemap они есть, в хабе на них есть ссылки.
13. Ни одно число об экзамене на сайте и в приложении не записано мимо `exam.ts`: в `site/src` и `app/src/components` нет строк «100–150», «200–250», «30%», «18 pkt» и подобных вне `<Fact>` и `exam.ts`. Проверяется поиском.
14. Ошибки из §2.4 исправлены.
15. Новые разделы можно задать как домашнее задание, их результат виден учителю.
16. `npx tsc -b`, `npx vitest run` (приложение) и `npm run build` (сайт) проходят.

---

## 18. Вне объёма (можно сделать позже)

- Автоматическая проверка письма и речи искусственным интеллектом: транскрибация, оценка по критериям. Она описана в [Spec for Matura.md](Spec%20for%20Matura.md), а платная проверка работ стоит в «Не входит в текущий объём» [TASKS.md](TASKS.md).
- Пробный письменный экзамен на 120/150 минут из заданий курса.
- Курс двуязычного уровня (DJ).
- Задание учителем внешнего arkusza CKE как домашнего с ручной отметкой.
- Записи дикторов вместо синтеза, если на старте выбран синтез.
- Адаптированные версии заданий: увеличенный шрифт, записи с удлинёнными паузами (такие есть на экзамене для отдельных групп; Komunikat CKE o dostosowaniach).
- Статистика по заданиям («это задание решили 34% учеников»).

---

## 19. Открытые вопросы к владельцу

1. **Чем записывать аудио.** Рекомендация: нейросетевой синтез с британскими и американскими голосами, лицензия которого позволяет коммерческое использование. Файлы генерируются заранее (§9.4), каждую запись слушает учитель. Дикторов — позже, для самых популярных тем. Нужно выбрать сервис и бюджет.
2. **Иллюстрации к заданию 3**: 42 картинки (по 3 на тему). Рекомендация: тот же процесс, что для картинок задания 2 ([Illustrations for Antigravity.md](Illustrations%20for%20Antigravity.md)).
3. **Arkusze CKE**: только ссылки (рекомендация) или копии у нас, например чтобы решать прошлые arkusze прямо в приложении. Для копий нужно сначала выяснить условия CKE и авторов текстов.
4. **Дефис в открытых ответах środków.** Сейчас «self employed» засчитывается вместо «self-employed». Рекомендация: оставить как есть до вычитки учителем и решить по примерам из zasad oceniania.
5. **Порядок работ.** Рекомендация в §21: факты и раздел «Matura» → письмо → чтение → аудирование → устная часть → тесты. До экзамена 6 мая 2027 года 137 дней, поэтому весь базовый уровень во всех темах важнее расширенного.
6. **Оценка письма учителем по критериям** (§11.4): сейчас или позже.
7. **Кто пишет и вычитывает содержание.** Объём §5 — около 70 текстов и записей, 378 позиций теста, 28 заданий на письмо и 28 новых устных заданий. Нужен график вычитки учителем.
8. **Пункт «Matura» в сайдбаре у учителя и родителя**: показывать (рекомендация) или только у ученика.
9. **matura_angielski.md**: удалить (рекомендация: в нём нет ничего, чего нет в спеках и на сайте) или пометить устаревшим.
10. **Пробный устный экзамен у бесплатного аккаунта**: только из темы Człowiek (так следует из правил доступа) или закрыт целиком.

---

## 20. Источники фактов

Stan na 20.12.2026, для сессии 2027 года.

- Ustawa z 7 września 1991 r. o systemie oświaty, Rozdział 3b, t.j. Dz.U. 2025 poz. 881: art. 44zzd, 44zzg, 44zzh, 44zzl, 44zzm, 44zzq, 44zzt, 44zzv, 44zzy, 44zzz — https://api.sejm.gov.pl/eli/acts/DU/2025/881/text.pdf
- Ustawa z 21 listopada 2024 r., Dz.U. 2024 poz. 1933, art. 9 ust. 1, art. 10 ust. 1, 2, 7 — https://api.sejm.gov.pl/eli/acts/DU/2024/1933/text.pdf
- Rozporządzenie w sprawie egzaminu maturalnego, t.j. Dz.U. 2024 poz. 302 ze zm. (Dz.U. 2024 poz. 1143, 2025 poz. 140): § 28, § 32, § 40, § 56 — https://api.sejm.gov.pl/eli/acts/DU/2024/302/text.pdf
- Podstawa programowa, Dz.U. 2024 poz. 1019, s. 11–12, III.1.P и III.1.R — https://api.sejm.gov.pl/eli/acts/DU/2024/1019/text.pdf
- Informator o egzaminie maturalnym z języka angielskiego od roku szkolnego 2024/2025, s. 7, 9–11, 15–17, 19, 25, 38, 153, 162 — https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Informatory/2024/Informator_EM_2024_angielski.pdf
- Komunikaty dyrektora CKE z 20 sierpnia 2026 r.: o harmonogramie, o przyborach, o dostosowaniach (tabela 1.11, przypis 3) — https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2023/harmonogram-komunikaty-i-informacje/rok-szkolny-2026-2027/
- Informacja o sposobie organizacji i przeprowadzania egzaminu maturalnego w roku szkolnym 2026/2027, pkt 2.3.1, 7, 7.6, 11, 16, 22, 32.2.8 — та же страница CKE
- Arkusze i zasady oceniania 2023–2026, PP i PR; Zasady oceniania PP 2026, s. 2–6, 22–36; Zasady oceniania PR 2026, s. 25–42 — https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2023/arkusze/2026-2/ (и 2023-2, 2024-2, 2025-2)
- Sprawozdania z egzaminu maturalnego z języka angielskiego 2023–2026; Sprawozdanie 2026, s. 36, 47, 52–53 — https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Informacje_o_wynikach/2026/sprawozdanie_matura_2026_angielski_F23.pdf

Сайт CKE переехал на egzaminy.gov.pl/cke 1 декабря 2026 года, старые ссылки могут перенаправлять. Перед публикацией страниц сайта ссылки проверяются заново.

---

## 21. Чеклист задач

**Выполнено: 0 / 53.** После каждого этапа приложение и сайт собираются и остаются рабочими. Содержание каждого этапа сначала делается для темы Człowiek (она открыта на сайте), потом для остальных тем: сначала задания P, потом R.

### Этап 0. Факты и уровень

Готово, когда: ошибок из §2.4 нет, факты лежат в `exam.ts`, у тем нет уровня.

- [ ] **0.1** Создать `app/src/data/exam.ts` и перенести туда `examFacts`, `matura` и источники из [site.config.ts](../site/site.config.ts); сайт их реэкспортирует. Добавить `passRule(year)` (§14).
- [ ] **0.2** [punkty-i-progi.astro:34](../site/src/pages/matura-z-angielskiego/punkty-i-progi.astro): оговорка про 2028 год через `passRule`.
- [ ] **0.3** [wypowiedz-pisemna.astro](../site/src/pages/matura-z-angielskiego/wypowiedz-pisemna.astro): 180–280 слов, пунктуация на PP, признаки формы на PR, запись на форуме (§13.2).
- [ ] **0.4** [czesc-ustna.astro](../site/src/pages/matura-z-angielskiego/czesc-ustna.astro): процедура и подпись о методе «6 kroków» (§13.2).
- [ ] **0.5** [modulesData.ts:1190](../app/src/data/modulesData.ts): пометка R у Future Perfect и Future Continuous.
- [ ] **0.6** [Spec for Matura.md](Spec%20for%20Matura.md): «6 обязательным ступеням CKE» → наш метод.
- [ ] **0.7** Убрать `badge` из `MaturaModule`, [ModuleHeader.tsx](../app/src/components/ModuleHeader.tsx), [Sidebar.tsx](../app/src/components/Sidebar.tsx), [FlashcardsHubView.tsx](../app/src/components/FlashcardsHubView.tsx), [TopicGrid.astro](../site/src/components/TopicGrid.astro) (§6.1).
- [ ] **0.8** [PictureDescriptionView.tsx:314](../app/src/components/PictureDescriptionView.tsx): подпись из §6.4.
- [ ] **0.9** `level` в `TestQuestion` и `WritingPrompt`: `'Podstawowy' | 'Rozszerzony'` → `'P' | 'R'` (§10.4).
- [ ] **0.10** `matura_angielski.md` по решению вопроса 9.
- [ ] **0.11** Запись о ежегодном обновлении фактов в [TASKS.md](TASKS.md) (§14).

### Этап 1. Раздел «Matura» и страницы правил

Готово, когда: `#matura` открывается у всех ролей, четыре страницы очереди 1 есть на сайте.

- [ ] **1.1** `'matura'` в `SectionType` и `standaloneSections`, маршрут `#matura`, пункт в сайдбаре (§12.1).
- [ ] **1.2** Блоки 1, 3–7 страницы (§12.2). Блок 2 — с теми частями, что уже есть в курсе; остальные части показываются с «W kursie: wkrótce».
- [ ] **1.3** Страницы `zasady`, `po-egzaminie`, `dostosowania-i-zwolnienia`, `arkusze-cke` (§13.1) и новые факты (§13.4).
- [ ] **1.4** Хаб: ссылки на новые страницы, абзац о DJ (§13.2).
- [ ] **1.5** Тексты интерфейса `matura.*` (§16).

### Этап 2. Уровень в интерфейсе

Готово, когда: выполняется критерий 4.

- [ ] **2.1** Компонент переключателя уровня и чипы P/R (§6.2).
- [ ] **2.2** Подключить к тесту темы и к Pisaniu; Czytanie и Słuchanie подключаются в своих этапах.
- [ ] **2.3** Карточка «Wybierz poziom» на панели и на `#matura` (§6.3).

### Этап 3. Pisanie

Готово, когда: выполняются критерии 8 и 9.

- [ ] **3.1** Типы: `writingPrompts`, `topics` для R, новые типы текста, `essays` по ключу задания с переносом старого `essay` (§11.1).
- [ ] **3.2** Счётчик слов и подсказки §11.2.
- [ ] **3.3** Самопроверка §11.3.
- [ ] **3.4** Содержание: 14 заданий P (четыре пункта, образец 100–150 слов) и 14 заданий R по две темы (образцы 200–250 слов), типы по §5.
- [ ] **3.5** Домашние задания `pisanie/<promptId>` и старые цели (§15).
- [ ] **3.6** Оценка учителем по критериям (§11.4), если решено делать сейчас.

### Этап 4. Czytanie

Готово, когда: в каждой теме 2 зестава P и 1 зестав R, выполняется критерий 6.

- [ ] **4.1** Типы и `reading.ts` (§8.1), проверка данных на минимум и форматы.
- [ ] **4.2** Вкладка, маршрут `czytanie/<setId>`, список зеставов с фильтром уровня.
- [ ] **4.3** Экран зестава: текст, позиции, проверка, подсветка `evidence`, язык ответа, `maxWords`, «Uznaję swoją odpowiedź» (§8.2).
- [ ] **4.4** Прогресс, домашние задания, сводка (§8.3, §15).
- [ ] **4.5** Содержание Człowiek, вычитка учителем.
- [ ] **4.6** Страница темы на сайте и страница `rozumienie-tekstow` (§13).
- [ ] **4.7** Содержание остальных 13 тем: сначала P, потом R.

### Этап 5. Słuchanie

Готово, когда: в каждой теме 1 зестав P и 1 зестав R со звуком, выполняется критерий 5.

- [ ] **5.1** Решение по вопросу 1, скрипт `build-audio.mjs` (§9.4).
- [ ] **5.2** Типы и `listening.ts` (§9.1).
- [ ] **5.3** Плеер с двумя режимами, транскрипция, доступность (§9.2–9.3).
- [ ] **5.4** Вкладка, маршрут, проверка, прогресс, домашние задания.
- [ ] **5.5** Содержание и записи Człowiek, прослушивание учителем.
- [ ] **5.6** Страница темы на сайте и страница `rozumienie-ze-sluchu`.
- [ ] **5.7** Содержание остальных тем.

### Этап 6. Mówienie

Готово, когда: в каждой теме три устных задания, выполняется критерий 10.

- [ ] **6.1** Вкладка «Mówienie» с тремя подвкладками, маршруты `rola` и `material`, соответствие адресам сайта (§7.1).
- [ ] **6.2** Задание 1: данные, таймеры, реплики, запись на устройство, самопроверка (§7.2).
- [ ] **6.3** Задание 3: данные, иллюстрации, таймеры, самопроверка (§7.4).
- [ ] **6.4** Самопроверка в задании 2 (§7.3).
- [ ] **6.5** Содержание и иллюстрации Człowiek, потом остальных тем.
- [ ] **6.6** Пробный устный экзамен (§7.5).
- [ ] **6.7** Страницы тем на сайте и ссылки с `czesc-ustna`.

### Этап 7. Тест темы: новые форматы

Готово, когда: в каждой теме 13 позиций P и 14 позиций R, выполняются критерии 2 и 7.

- [ ] **7.1** Новые `QuestionType`, `passageId`, `testPassages`, `maxWords` (§10.1–10.2).
- [ ] **7.2** Отображение заданий в тексте и проверка (§10.3), тест на лишнее слово в трансформации.
- [ ] **7.3** Содержание Człowiek, потом остальных тем.
- [ ] **7.4** Страница `srodki-jezykowe`: список форматов (§13.2).

### Этап 8. Проверка и выпуск

- [ ] **8.1** Сводка прогресса по частям и уровням в кабинете и у учителя (§15).
- [ ] **8.2** Скилл `english-matura-expert` сверяет все факты в `exam.ts`, на новых страницах и в разделе «Matura».
- [ ] **8.3** Критерии приёмки §17, сборка, тесты, проверка в браузере.
