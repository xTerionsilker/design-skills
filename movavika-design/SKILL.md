---
name: movavika-design
description: "Применяй при создании и ревью лендингов, продуктовых карточек, навигации и кнопок в стиле Мовавики (Movavika). Содержит токены главной страницы www.movavika.ru и темы для CSS, Tailwind, React, shadcn/ui и Figma."
---

# Movavika

Источник — [главная страница Мовавики](https://www.movavika.ru/). Начни с [отчёта о дизайне](references/movavika-ru-design-language.md). Сверяй сочетания цветов, типографику и форму элементов с [HTML-превью](references/movavika-ru-preview.html).

## Do

- Набирай основной текст Aeroport, крупные заголовки — normalidad-ultraextended. Добавляй sans-serif в конец каждого стека. Размеры и межстрочные интервалы подбирай попарно из таблицы Typography.
- Для основного действия используй белый текст на синем #0034f5, для второго — чёрный на зелёном #75fb6d. Дополнительный синий акцент — #2373f2.
- Разделяй группы элементов отступами и сменой фона. Выбирай интервалы из шкалы Spacing по плотности блока, например 8 px внутри группы и 16 px между группами.
- Для крупных панелей выбирай скругление 16 или 21 px. Для вытянутых кнопок с круглыми торцами используй радиус 60 px. Сверяй вариант кнопки с [описанием компонента](references/movavika-ru-prompts/recipe-button.md).
- Проверяй контраст текста в каждом состоянии кнопки. Оценка WCAG в отчёте охватывает только проверенные пары цветов.

## Don't

- Не используй широкий заголовочный шрифт для длинных абзацев.
- Не ставь белый текст на зелёный фон #75fb6d. Сохраняй тёмную подпись при наведении.
- Не добавляй объёмные тени для разделения карточек. На исходной странице экстрактор не обнаружил теней.
- Не копируй значения `[object Object]` из автоматических экспортов. Бери семейства шрифтов из Typography, варианты компонентов из раздела Component Anatomy. Для повторяющихся `--radius-lg` и `--radius-full` сверяй числовые значения с Border Radii.

## Файлы для реализации

Выбери нужный формат в `references/` по префиксу `movavika-ru-`.

- [Токены DTCG](references/movavika-ru-design-tokens.json) и [переменные CSS](references/movavika-ru-variables.css)
- [Tailwind v3](references/movavika-ru-tailwind.config.js) и [Tailwind v4](references/movavika-ru-tailwind-v4.css)
- [React](references/movavika-ru-theme.js), [shadcn/ui](references/movavika-ru-shadcn-theme.css) и [Figma](references/movavika-ru-figma-variables.json)
- [Анимации](references/movavika-ru-motion-tokens.json) и [градиенты](references/movavika-ru-gradients.json)
