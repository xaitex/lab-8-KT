# Силовий Атлет — каталог силових вправ

Навчальний проєкт з дисципліни «Клієнтські технології вебпрограмування» (СумДУ, група ІН-42).
Варіант 8 «Тренування та вправи». Лабораторна робота № 8 «Динамічні сторінки на JavaScript: рендер каталогу з даних і обробка дій користувача».

## Сторінки

| Файл | Призначення |
|---|---|
| `index.html` | Каталог вправ |
| `details.html` | Сторінка деталей вправи + форма відгуку та запису на тренування |
| `about.html` | Про проєкт |
| `admin.html` | Таблиця вправ і форма додавання (навчальна імітація адмінки) |
| `admin-edit.html` | Форма редагування вправи |

## Словник полів моделі вправи

Повний словник разом із полями, доданими в ЛР8, - у файлі [`docs/model.md`](docs/model.md).

## Поля форми відгуку та запису на тренування

| `name` | Поле | Тип даних | Елемент керування | Обмеження |
|---|---|---|---|---|
| `exerciseId` | Вправа | number | `input type="hidden"` | — |
| `name` | Ім'я | string | `input type="text"` | `required`, `minlength="2"`, `maxlength="60"`, `autocomplete="name"` |
| `email` | Електронна пошта | string | `input type="email"` | `required`, `autocomplete="email"` |
| `phone` | Телефон | string | `input type="tel"` | необов'язкове, `pattern="\+380[0-9]{9}"`, `autocomplete="tel"` |
| `trainingAt` | Дата й час тренування | datetime | `input type="datetime-local"` | `required`, `min`/`max`, `step="1800"` (кожні 30 хв) |
| `rating` | Оцінка вправи | integer 1–5 | `input type="radio"` | `required` (група) |
| `rpe` | Відчуте навантаження (RPE) | integer 1–10 | `input type="range"` | `min="1"`, `max="10"`, `step="1"` |
| `comment` | Коментар | string | `textarea` | `minlength="10"`, `maxlength="500"` |
| `consent` | Згода з правилами | boolean | `input type="checkbox"` | `required` |
