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
