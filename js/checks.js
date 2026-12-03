// Тимчасові перевірки чистих функцій (ЛР8). Модуль видаляється перед фінальним комітом.
import { buildDetailsUrl, formatNumber, formatDate, formatFavorites, formatIntensity, formatRange, formatReps, pluralize, EXERCISE_FORMS, REPETITION_FORMS } from './format.js';
import { exercises } from './data.js';
import { findExercise } from './details.js';

const cases = [
  [pluralize(1, EXERCISE_FORMS) === 'вправа', 'pluralize(1)'],
  [pluralize(2, EXERCISE_FORMS) === 'вправи', 'pluralize(2)'],
  [pluralize(5, EXERCISE_FORMS) === 'вправ', 'pluralize(5)'],
  [pluralize(11, EXERCISE_FORMS) === 'вправ', 'pluralize(11)'],
  [pluralize(21, EXERCISE_FORMS) === 'вправа', 'pluralize(21)'],
  [pluralize(22, EXERCISE_FORMS) === 'вправи', 'pluralize(22)'],
  [pluralize(111, EXERCISE_FORMS) === 'вправ', 'pluralize(111)'],
  [pluralize(1.5, EXERCISE_FORMS) === 'вправи', 'pluralize(1.5) - категорія other'],
  [formatDate('2026-02-14') === '14 лютого 2026 р.', 'formatDate(2026-02-14)'],
  [formatDate('2026-09-01') === '1 вересня 2026 р.', 'formatDate(2026-09-01)'],
  [formatReps(25, 5) === '25 підйомів (5×5)', 'formatReps(25, 5)'],
  [formatReps(32, 4) === '32 підйоми (4×8)', 'formatReps(32, 4)'],
  [formatRange(8, 10, REPETITION_FORMS) === '8-10 повторень', 'formatRange(8, 10)'],
  [formatIntensity(0, 0) === 'власна вага', 'formatIntensity(0, 0)'],
  [formatFavorites(21) === 'У вибраному 21 вправа', 'formatFavorites(21)'],
  [buildDetailsUrl(2, 'http://127.0.0.1:8770/index.html') === 'http://127.0.0.1:8770/details.html?id=2', 'buildDetailsUrl(2)'],
  [buildDetailsUrl('a&b #c', 'http://127.0.0.1:8770/') === 'http://127.0.0.1:8770/details.html?id=a%26b+%23c', 'buildDetailsUrl кодує & # і пробіл'],
  [findExercise(exercises, '2')?.code === 'BP-001', "findExercise('2')"],
  [findExercise(exercises, 'x9') === null, "findExercise('x9')"],
  [findExercise(exercises, null) === null, 'findExercise(null)'],
  [findExercise(exercises, '2<img>') === null, "findExercise('2<img>')"],
];
for (const [ok, name] of cases) {
  console.assert(ok, `Перевірку не пройдено: ${name}`);
}
const CHECK_FORMS = { one: 'перевірка', few: 'перевірки', many: 'перевірок', other: 'перевірки' };
console.info(`checks.js: виконано ${formatNumber(cases.length)} ${pluralize(cases.length, CHECK_FORMS)}, невдалі виведено вище`);
