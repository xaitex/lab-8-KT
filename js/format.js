// Чисті функції: отримують значення, повертають рядок; DOM не чіпають.

// Адреса сторінки деталей: значення id кодується автоматично
export function buildDetailsUrl(id, base = window.location.href) {
  const url = new URL('details.html', base);
  url.searchParams.set('id', String(id));
  return url.href;
}

// Адреса зображення потрібної ширини (і формату) з базової адреси без параметрів
export function buildImageUrl(image, width, format) {
  const url = new URL(image);
  url.searchParams.set('auto', 'format');
  url.searchParams.set('fit', 'crop');
  url.searchParams.set('w', String(width));
  url.searchParams.set('q', '80');
  if (format) {
    url.searchParams.set('fm', format);
  }
  return url.href;
}

// ---------- Форматування засобами Intl ----------
const numberFormat = new Intl.NumberFormat('uk-UA');
// timeZone: 'UTC': рядок '2026-09-01' розбирається як північ UTC, і в тому самому поясі
// його треба форматувати, інакше в поясах західніше UTC дата стала б на день меншою
const dateFormat = new Intl.DateTimeFormat('uk-UA', { dateStyle: 'long', timeZone: 'UTC' });
const pluralRules = new Intl.PluralRules('uk-UA');

export const LIFT_FORMS = { one: 'підйом', few: 'підйоми', many: 'підйомів', other: 'підйому' };
export const SET_FORMS = { one: 'підхід', few: 'підходи', many: 'підходів', other: 'підходу' };
export const REPETITION_FORMS = { one: 'повторення', few: 'повторення', many: 'повторень', other: 'повторення' };
export const MINUTE_FORMS = { one: 'хвилина', few: 'хвилини', many: 'хвилин', other: 'хвилини' };
export const EXERCISE_FORMS = { one: 'вправа', few: 'вправи', many: 'вправ', other: 'вправи' };

export function formatNumber(value) {
  return numberFormat.format(value);
}

export function formatDate(isoDate) {
  return dateFormat.format(new Date(isoDate));
}

// Форма слова для числа: категорія one / few / many / other від Intl.PluralRules
export function pluralize(count, forms) {
  return forms[pluralRules.select(count)];
}

// «25 підйомів (5×5)»: загальний обсяг і схема «підходи × повторення»
export function formatReps(reps, sets) {
  return `${formatNumber(reps)} ${pluralize(reps, LIFT_FORMS)} (${sets}×${reps / sets})`;
}

// «8-10 повторень» або «5 повторень»; форма слова - за верхньою межею
export function formatRange(from, to, forms) {
  const value = from === to ? formatNumber(to) : `${formatNumber(from)}-${formatNumber(to)}`;
  return `${value} ${pluralize(to, forms)}`;
}

// «65-70 %», 0 - робота з вагою власного тіла
export function formatIntensity(from, to) {
  if (to === 0) {
    return 'власна вага';
  }
  return from === to ? `${from} %` : `${from}-${to} %`;
}

export function formatFavorites(count) {
  return `У вибраному ${formatNumber(count)} ${pluralize(count, EXERCISE_FORMS)}`;
}
