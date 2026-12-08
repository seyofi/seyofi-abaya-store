import { $, el, tr, pick, money, start } from './core.js';
import { FABRICS, DELIVERY } from './data.js';

start(() => {
  $('#rates').replaceChildren(...DELIVERY.map((d) => el('li', { textContent: `${pick(d.name)}${tr('، ', ', ')}${pick(d.note)}: ${money(d.fee)}` })));
  $('#cares').replaceChildren(...Object.entries(FABRICS).map(([key, f]) => el('li', {}, el('img', { src: `img/${key}.webp`, alt: '', width: 80, height: 80, loading: 'lazy' }), el('div', {}, el('h3', { textContent: pick(f.name) }), el('p', { textContent: pick(f.care) })))));
});
