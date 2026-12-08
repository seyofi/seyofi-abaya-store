// One piece: photograph with close-up views, details, size, bag and favourite.
import { $, el, clamp, tr, pick, money, byId, heart, productCard, sizeChips, addToBag, start } from './core.js';
import { PRODUCTS, FABRICS } from './data.js';

const p = byId(new URLSearchParams(location.search).get('id'));
let view = 0;

// shows the whole photograph, or a window onto one part of it (the photograph is 3:4)
function frame(node, spot, zoom, tall) {
  node.style.backgroundImage = `url(img/${p.id}.webp)`;
  if (!spot) { node.style.backgroundSize = 'cover'; node.style.backgroundPosition = '50% 30%'; return; }
  const [fx, fy] = spot;
  node.style.backgroundSize = `${zoom * 100}% auto`;
  node.style.backgroundPosition = `${clamp((fx * zoom - 0.5) / (zoom - 1)) * 100}% ${clamp((fy * zoom * tall - 0.5) / (zoom * tall - 1)) * 100}%`;
}

function build() {
  if (!p) {
    $('#product').hidden = true;
    $('#related-sec').hidden = true;
    $('#missing').hidden = false;
    return;
  }
  const fabric = FABRICS[p.fabric];
  const views = [tr('القطعة كاملة', 'Full view'), tr('الحاشية', 'Border'), tr('الكم', 'Sleeve'), tr('الطرف', 'Hem')];
  const showView = () => {
    frame($('#viewer'), view ? p.crops[view - 1] : null, 2.6, 1);
    $('#viewer').setAttribute('aria-label', `${pick(p.name)}: ${views[view]}`);
    [...$('#thumbs').children].forEach((b, i) => b.setAttribute('aria-pressed', String(i === view)));
  };
  $('#thumbs').replaceChildren(...views.map((label, i) => {
    const win = el('i');
    frame(win, i ? p.crops[i - 1] : null, 3.4, 1200 / 896);
    const b = el('button', { type: 'button' }, win, el('span', { textContent: label }));
    b.addEventListener('click', () => { view = i; showView(); });
    return b;
  }));
  showView();

  document.title = `${pick(p.name)} | ${tr('ثَنْية', 'Thanya')}`;
  $('#occasion').textContent = pick(p.occasion);
  $('#name').textContent = pick(p.name);
  $('#price').textContent = money(p.price);
  $('#text').textContent = pick(p.text);
  $('#palette').replaceChildren(...p.palette.map((hex) => { const dot = el('i', { title: hex }); dot.style.background = hex; return dot; }));
  Object.assign($('#fabric-img'), { src: `img/${p.fabric}.webp`, alt: pick(fabric.name) });
  $('#care').replaceChildren(el('b', { textContent: pick(fabric.name) }), el('br'), pick(fabric.care));
  sizeChips($('#sizes'));
  $('#fav-slot').replaceChildren(heart(p));
  $('#tint-link').hidden = p.id !== 'zumurrud';
  const others = PRODUCTS.filter((q) => q !== p).sort((a, b) => Number(b.group === p.group) - Number(a.group === p.group));
  $('#related').replaceChildren(...others.slice(0, 3).map(productCard));
}

$('#add').addEventListener('click', () => addToBag(p.id));
start(build);
