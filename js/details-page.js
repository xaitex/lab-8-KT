// Точка входу сторінки деталей: знаходить елементи, читає параметр id, викликає інші модулі.
import { exercises } from './data.js';
import { requireElement } from './dom.js';
import { buildPageTitle, findExercise, renderBreadcrumbs, renderDetails, renderNotFound } from './details.js';

const container = requireElement('#details-content');
const detailsTemplate = requireElement('#details-template');
const notFoundTemplate = requireElement('#not-found-template');
const crumbCurrent = requireElement('#bc-current');
const crumbCategory = requireElement('#bc-category');
const feedback = requireElement('#feedback');
const feedbackId = requireElement('#feedback-exercise-id');
const backBottom = requireElement('#back-bottom');

const rawId = new URLSearchParams(window.location.search).get('id');
const item = findExercise(exercises, rawId);

renderBreadcrumbs(crumbCurrent, crumbCategory, item);

if (item === null) {
  renderNotFound(container, notFoundTemplate, rawId);
  document.title = buildPageTitle('Позицію не знайдено');
  feedback.hidden = true;
  backBottom.hidden = true;   // у повідомленні вже є посилання на каталог
} else {
  renderDetails(container, item, detailsTemplate);
  document.title = buildPageTitle(item.title);
  feedbackId.value = String(item.id);
}
