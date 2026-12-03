// Точка входу каталогу: знаходить елементи, реєструє обробники, викликає інші модулі.
import { exercises } from './data.js';
import { requireElement } from './dom.js';
import { renderCatalog } from './catalog.js';

const list = requireElement('#catalog-list');
const template = requireElement('#card-template');

renderCatalog(list, exercises, template);
