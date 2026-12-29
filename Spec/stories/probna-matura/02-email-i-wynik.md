# 02. Ученик оставляет email и сразу видит результат

Status: draft
Spec: [Пробный Экзамен](https://claude.ai/artifact/U1i5TDHdS4EKRupeEeGxb1#d4f042bc-617b), «Экран с email», «Результат», «Если что-то пошло не так»; design: [Test Exam](https://claude.ai/artifact/8BdpAfmCZyeReoJNMerrw2), screens 91–95 (phone 101–104)
Compared with: claude/egzamin `7d7dfa9`, 2026-12-29
Depends on: 01
Open question: подходят ли строки под процентом из раздела «Строка под процентом»? Три взяты из макета, остальные предложены.

**Как** ученик, который закончил 15 вопросов, **я хочу** увидеть, сдам ли я, и разбор ошибок, **чтобы** знать, с чего начать.

## Дельта

| # | | Сейчас | Нужно | Спека |
|---|---|---|---|---|
| 1 | add | нет | Экран «Twój wynik jest gotowy»: одно поле email, «Pokaż wynik», ссылка на Politykę prywatności. Баллов на нём нет | Экран с email |
| 2 | add | нет | Отдельная галочка «Chcę dostawać plan powtórek i informacje o ofercie», выключена. Результат открывается и без неё | Экран с email |
| 3 | add | нет | Вывод: 11–15 «Duża szansa, że zdasz», 7–10 «Jesteś blisko progu», 0–6 «Na razie to za mało, ale wiemy, od czego zacząć», процент верных ответов и строка, что это оценка | Результат |
| 4 | add | нет | Счёт по каждой части, отметка самой слабой, «Pisanie i część ustna jeszcze nie sprawdzone» | Результат |
| 5 | add | нет | Под процентом одна строка о самой слабой части | макет 92–94 |
| 6 | add | нет | Разбор всех 15 вопросов: верный ответ, почему, свой ответ, если он неверный | Результат |
| 7 | add | нет | Ученик с открытым аккаунтом видит результат сразу, без экрана email | Если что-то пошло не так |
| 8 | add | нет | Закрытый экран email и потерянная связь не стирают ответы | Если что-то пошло не так |

## Критерии приёмки

- [ ] На экране email нет ни счёта, ни верных ответов; в браузер они до отправки адреса не загружены (1)
- [ ] Адрес без @ даёт «W adresie brakuje znaku @.», результат не открывается (1)
- [ ] С галочкой и без неё открывается один и тот же полный результат (2)
- [ ] При 11, 7 и 6 верных ответах вывод соответствует своей полосе (3)
- [ ] Видны счёт трёх частей и самая слабая часть (4)
- [ ] Строка под процентом соответствует полосе и самой слабой части (5)
- [ ] У каждого вопроса есть объяснение; у пропущенного видно, что ответа не было (6)
- [ ] После входа в аккаунт экрана email нет (7)
- [ ] Экран email закрыт: при возвращении ждёт «Pokaż wynik» (8)
- [ ] Связи нет: «Brak połączenia z internetem», ответы целы, результат открывается, когда связь вернулась (8)
- [ ] Всё работает на телефоне (1–8)

## Строка под процентом

| Слабее всего | 11–14 | 7–10 | 0–6 |
|---|---|---|---|
| Słuchanie | «Najwięcej punktów uciekło Ci w słuchaniu. To da się wyćwiczyć.» | «Kilka dobrych odpowiedzi więcej i masz zapas. Zacznij od słuchania.» | как в макете |
| Czytanie | «Najwięcej punktów uciekło Ci w czytaniu. To da się wyćwiczyć.» | «Kilka dobrych odpowiedzi więcej i masz zapas. Zacznij od czytania.» | как в макете |
| Środki językowe | макет: «Najwięcej punktów uciekło Ci w gramatyce. To da się szybko poprawić.» | макет: «Kilka dobrych odpowiedzi więcej i masz zapas. Zacznij od środków językowych.» | макет: «Zacznij od jednego działu. Pierwszy masz za darmo.» |
| Части равны, отметки «Najsłabsza część» нет | «Błędy rozłożyły się równo. Zacznij od pierwszego działu poniżej.» | «Kilka dobrych odpowiedzi więcej i masz zapas. Zacznij od pierwszego działu poniżej.» | как в макете |

При 15 из 15: «Wszystkie odpowiedzi poprawne. Teraz sprawdź pisanie i część ustną.»

## Для разработчика

- Считает сервер: `verdictOf` в `app/api/_lib/exam/score.ts:9` подходит, `scorePaper` и `weakestOf` рассчитаны на 60 пунктов.
- `exam_attempts.user_id` обязателен (`app/scripts/db-migrate.mjs`): для результата без аккаунта нужно своё место хранения. Дата и версия согласия хранятся вместе с галочкой.
- Публичные действия, лимиты запросов и `pickUtm`: `app/api/account.ts:49`, `:144`. Ответ не выдаёт, есть ли адрес в системе, и не показывает чужие результаты.
- В `site/src/pages/polityka-prywatnosci.astro` нет email и ответов пробного экзамена: добавить строку. Удаление аккаунта должно удалять и связанные с ним результаты.
- Красного цвета нет, ошибки цветом макета. Тексты на польском и английском.

## Не в этой стори

- Письмо и строка «Link do wyniku wysłaliśmy…»: 03. «Co powtórzyć najpierw» и абонемент: 04.
- Вероятность сдачи в процентах: спека откладывает её на потом.
