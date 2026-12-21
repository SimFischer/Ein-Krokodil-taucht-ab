export function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

export function btn(text, onClick, className = '') {
  const node = el('button', className, text);
  node.type = 'button';
  node.addEventListener('click', onClick);
  return node;
}

const SVG_NS = 'http://www.w3.org/2000/svg';
export function svgEl(tag, attrs = {}) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
}

let toastTimer;
export function toast(message) {
  const node = document.querySelector('#toast');
  node.textContent = message;
  node.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.remove('show'), 3200);
}

// Ein gemeinsamer Dialog für Fragen, Bilder und Aufträge.
const modal = () => document.querySelector('#modal');

export function openModal(content, { dismissable = true, wide = false } = {}) {
  const dialog = modal();
  dialog.querySelector('.modal-body').replaceChildren(content);
  dialog.classList.toggle('wide', wide);
  dialog.dataset.dismissable = String(dismissable);
  if (!dialog.open) dialog.showModal();
}

export function closeModal() {
  const dialog = modal();
  if (dialog.open) dialog.close();
}

export function initModal() {
  const dialog = modal();
  dialog.addEventListener('cancel', event => {
    if (dialog.dataset.dismissable === 'false') event.preventDefault();
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog && dialog.dataset.dismissable !== 'false') dialog.close();
  });
  dialog.querySelector('.modal-close').addEventListener('click', () => dialog.close());
}

export const isTeacher = () => document.body.classList.contains('teacher');
