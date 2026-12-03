// Точка входу каталогу: знаходить елементи, реєструє обробники, викликає інші модулі.
import { exercises } from './data.js';
import { requireElement } from './dom.js';
import { renderCatalog } from './catalog.js';
import { countFavorites, handleCatalogClick } from './actions.js';
import { formatFavorites } from './format.js';

const list = requireElement('#catalog-list');
const template = requireElement('#card-template');
const counter = requireElement('#favorites-counter');

renderCatalog(list, exercises, template);

list.addEventListener('click', (event) => {
  if (handleCatalogClick(event) === 'favorite') {
    counter.textContent = formatFavorites(countFavorites(list));
  }
});
