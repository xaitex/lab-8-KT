# Словник моделі вправи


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

### Поля, додані в ЛР8 (дані каталогу в `js/data.js`)

Ці поля не мають елементів керування у формах адміністратора: їх використовує рендер карток і сторінки деталей.

| Поле | Значення | Тип даних | Де показується | Обмеження |
|---|---|---|---|---|
| `sets` | Кількість підходів у рекомендованій схемі | integer | картка (схема «підходи × повторення»), деталі | `reps` ділиться на `sets` без остачі |
| `imageAlt` | Альтернативний текст зображення | string | `alt` зображення в картці й на сторінці деталей | описує вміст зображення, а не назву вправи |
| `imageCaption` | Підпис до зображення | string | `figcaption` на сторінці деталей | - |
| `biomechanics` | Абзаци розділу «Опис та біомеханіка» | string[] | сторінка деталей | щонайменше один абзац, лише текст без розмітки |
| `muscles` | Цільові м'язи | string | список характеристик | - |
| `equipment` | Необхідне обладнання | string | список характеристик | - |
| `available` | Вправа доступна в програмі | boolean | позначка стану в картці, атрибут `data-available` | `false` - тимчасово недоступна |
| `programLevels` | Програма за рівнями (варіант 8) | object[] | таблиця на сторінці деталей | рівно три рівні |

Поле `image` у даних зберігає адресу зображення без параметрів; ширину й формат додає функція `buildImageUrl`. Поле `id` у даних - число, у рядку запиту - рядок із цифр (`details.html?id=2`).

Структура елемента `programLevels`:

| Поле | Значення | Тип даних | Як виводиться |
|---|---|---|---|
| `level` | Рівень підготовки (стаж) | string | `<th scope="row">` |
| `sets` | Кількість робочих підходів | integer | `<data>`, «3 підходи» |
| `repsFrom`, `repsTo` | Повторення в підході, діапазон | integer | `<data value="repsTo">`, «8-10 повторень» |
| `intensityFrom`, `intensityTo` | Інтенсивність, % від 1RM | integer | `<data>`, «65-70 %»; 0 означає вагу власного тіла |
| `restMinutes` | Відпочинок між підходами, хв | integer | `<time datetime="PT2M">`, «2 хвилини» |
