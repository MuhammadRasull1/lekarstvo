# MedInfo — React v2.0

Справочник по лекарствам: формы выпуска, как принимать, с чем нельзя, AI-ассистент.

## Структура

```
src/
├── App.jsx                  — главный компонент
├── data.js                  — все данные (лекарства, переводы, иконки)
├── index.css                — стили
└── components/
    ├── Overlay.jsx          — окно предупреждения при входе
    ├── Header.jsx           — поиск, язык, кнопка AI
    ├── MedGrid.jsx          — сетка популярных лекарств
    ├── MedCard.jsx          — детальная карточка + выбор формы
    ├── AiPanel.jsx          — AI-ассистент (чат)
    └── Footer.jsx           — экстренные контакты
```

## Запуск

```bash
npm install
npm run dev
```

Открой `http://localhost:5173`

## AI-ассистент

По умолчанию работает в **демо-режиме** (без API ключа) — отвечает на частые вопросы про симптомы, аналоги, приём лекарств.

Чтобы подключить реальный AI:
1. Получи API ключ на https://console.anthropic.com
2. Создай файл `.env` в корне проекта:
   ```
   VITE_ANTHROPIC_KEY=sk-ant-xxxxx
   ```
3. Перезапусти `npm run dev`

## Добавить новое лекарство

В `src/data.js` добавь ключ в объект `MEDS`:
```js
mojenazvaniye: {
  severity: 'green',         // green / yellow / red
  forms: ['tablet', 'syrup'], // доступные формы
  base: {
    ru: { name:'...', when:'...', ... },
    uz: { ... },
    en: { ... },
  },
  overrides: {
    syrup: { ru: { when:'Другие инструкции для сиропа' }, ... }
  }
}
```
И добавь SVG-иконку в `ICONS`.
