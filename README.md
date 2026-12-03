# Силовий Атлет — каталог силових вправ

Навчальний проєкт з дисципліни «Клієнтські технології вебпрограмування» (СумДУ, група ІН-42).
Варіант 8 «Тренування та вправи». Лабораторна робота № 7 «Компонування сторінок засобами CSS Grid».

## Сторінки

| Файл | Призначення |
|---|---|
| `index.html` | Каталог вправ |
| `details.html` | Сторінка деталей вправи + форма відгуку та запису на тренування |
| `about.html` | Про проєкт |
| `admin.html` | Таблиця вправ і форма додавання (навчальна імітація адмінки) |
| `admin-edit.html` | Форма редагування вправи |

## Словник полів моделі вправи

Ці назви використовуються без змін в атрибутах `name`, у валідації JavaScript, в інтерфейсі TypeScript і в ключах JSON для API.

| `name` | Поле | Тип даних | Елемент керування | Обмеження |
|---|---|---|---|---|
| `id` | Ідентифікатор | number | `input type="hidden"` | лише у формі редагування |
| `title` | Назва вправи | string | `input type="text"` | `required`, `minlength="3"`, `maxlength="80"` |
| `code` | Код вправи | string | `input type="text"` | `required`, `pattern="[A-Z]{2}-[0-9]{3}"` (напр. `SQ-001`) |
| `category` | Група м'язів | enum: `legs`, `chest`, `back`, `shoulders`, `core` | `select` | `required`, перший пункт порожній |
| `difficulty` | Рівень складності | enum: `beginner`, `intermediate`, `advanced` | `input type="radio"` | `required` (група) |
| `reps` | Обсяг повторень за тренування | integer | `input type="number"` | `required`, `min="1"`, `max="200"`, `step="1"` |
| `addedAt` | Дата затвердження в програмі | date (ISO 8601) | `input type="date"` | `required`, `min="2024-01-01"`, `max="2027-12-31"` |
| `image` | Зображення | file | `input type="file"` | `accept="image/avif,image/webp,image/jpeg,image/png"` |
| `description` | Опис техніки | string | `textarea` | `minlength="20"`, `maxlength="1000"` |
| `isBase` | Базова змагальна вправа | boolean | `input type="checkbox"` | `value="true"`; невідмічений прапорець не надсилається |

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
