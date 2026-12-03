import { createCard } from './card.js';

// Порожній стан: окремий елемент списку без класу catalog__item, тож підсітка картки
// на нього не поширюється, а правило grid-column: 1 / -1 з ЛР7 розтягує його на всю ширину
export function createEmptyState() {
  const item = document.createElement('li');
  item.className = 'catalog__empty';
  item.textContent = 'Вправ не знайдено. Спробуйте змінити параметри відбору.';
  return item;
}

// Замінює вміст списку одним викликом і повертає кількість відрендерених карток
export function renderCatalog(list, items, template) {
  if (items.length === 0) {
    list.replaceChildren(createEmptyState());
    return 0;
  }
  list.replaceChildren(...items.map((item) => createCard(item, template)));
  return items.length;
}
