// Home page: the folding hero, the collection, the colour studio, size by height and fabrics.
import { $, $$, el, clamp, reduced, tr, pick, money, byId, pageUrl, productCard, sizeChips, setSize, addToBag, toast, start } from './core.js';
import { PRODUCTS, FABRICS, TINTS } from './data.js';

const ease = (t) => t * t * (3 - 2 * t);
const ring = $('#ring');
const emerald = byId('zumurrud');

/* ---------- home screen: four scenes the scroll folds through ---------- */
let step = 0;
function heroFrame(now) {
  const hero = $('#hero');
  const box = hero.getBoundingClientRect();
  if (box.bottom < 0) return;
  const p = reduced ? 0 : clamp(-box.top / Math.max(1, hero.offsetHeight - innerHeight));
  const seg = p * 3.6; // three folds, then the ring keeps turning
  const k = [1, 2, 3].map((i) => (reduced ? 0 : ease(clamp((seg - (i - 0.62)) / 0.55))));
  k.forEach((v, i) => {
    const s = $(`#s${i + 2}`);
    s.style.setProperty('--k', v.toFixed(3));
    s.style.visibility = v > 0.002 ? 'visible' : 'hidden';
    s.style.setProperty('--shade', (Math.sin(v * Math.PI) * 0.85).toFixed(3));
  });
  hero.style.setProperty('--p', p.toFixed(3));
  hero.style.setProperty('--zoom', reduced ? 1 : (1 + clamp(seg - 1.6, 0, 1.4) * 0.22).toFixed(3));
  const next = k[2] > 0.5 ? 3 : k[1] > 0.5 ? 2 : k[0] > 0.5 ? 1 : 0;
  if (next !== step) {
    step = next;
    $$('.cap').forEach((c, i) => c.classList.toggle('is-on', i === step));
    hero.dataset.step = step;
  }
  if (k[2] > 0) {
    const turn = clamp((seg - 2.4) / 1.2) * 4 + (now / 1000) * 0.07;
    const spread = ring.offsetWidth * (innerWidth < 760 ? 0.66 : 0.9);
    [...ring.children].forEach((card, i) => {
      const o = ((((i - turn + 3) % 6) + 6) % 6) - 3; // -3..3, front card at 0
      const far = Math.abs(o);
      card.style.transform = `translateX(${o * spread}px) translateZ(${-far * 170}px) rotateY(${-o * 13}deg)`;
      card.style.opacity = clamp((3 - far) * 0.9).toFixed(2);
      card.style.filter = `brightness(${(1 - Math.min(far, 2.5) * 0.2).toFixed(2)})`;
      card.style.zIndex = Math.round(30 - far * 10);
      card.style.pointerEvents = far < 2.2 && step === 3 ? 'auto' : 'none';
      card.tabIndex = far < 1.5 && step === 3 ? 0 : -1;
    });
  }
}

/* ---------- colour studio: recolours only the garment in the photograph ---------- */
let tint = TINTS[0], source = null, mask = null, reference = 90;
const tintCtx = $('#tint').getContext('2d', { willReadFrequently: true });

function loadStudio() {
  const img = new Image();
  img.onload = () => {
    tintCtx.drawImage(img, 0, 0, 896, 1200);
    source = tintCtx.getImageData(0, 0, 896, 1200);
    const d = source.data;
    mask = new Float32Array(d.length / 4);
    let sum = 0, weight = 0;
    for (let i = 0, j = 0; i < d.length; i += 4, j++) {
      const r = d[i], g = d[i + 1], b = d[i + 2], max = Math.max(r, g, b), c = max - Math.min(r, g, b);
      if (!c || max !== g) continue; // the garment is the only green thing in the picture
      const hue = 60 * ((b - r) / c + 2), sat = c / max;
      const m = clamp((hue - 98) / 22) * clamp((205 - hue) / 20) * clamp((sat - 0.12) / 0.2);
      mask[j] = m;
      sum += max * m;
      weight += m;
    }
    reference = sum / Math.max(1, weight);
    applyTint();
  };
  img.src = 'img/zumurrud.webp';
}

function applyTint() {
  if (!source) return;
  if (!tint.rgb) { tintCtx.putImageData(source, 0, 0); return; }
  const out = new ImageData(new Uint8ClampedArray(source.data), 896, 1200), d = out.data, [red, green, blue] = tint.rgb;
  for (let i = 0, j = 0; j < mask.length; i += 4, j++) {
    const m = mask[j];
    if (!m) continue;
    const value = Math.max(d[i], d[i + 1], d[i + 2]);
    const shade = (value / reference) ** 0.92, lift = Math.max(0, value - reference * 1.25) * 0.28; // keep folds and sheen
    d[i] += (red * shade + lift - d[i]) * m;
    d[i + 1] += (green * shade + lift - d[i + 1]) * m;
    d[i + 2] += (blue * shade + lift - d[i + 2]) * m;
  }
  tintCtx.putImageData(out, 0, 0);
}

function buildStudio() {
  const host = $('#tint-colors');
  host.setAttribute('role', 'radiogroup');
  host.setAttribute('aria-label', tr('اللون', 'Colour'));
  host.replaceChildren(...TINTS.map((t) => {
    const b = el('button', { type: 'button', title: pick(t.name) });
    b.style.setProperty('--c', t.hex);
    b.setAttribute('aria-label', pick(t.name));
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', String(t === tint));
    b.addEventListener('click', () => {
      tint = t;
      [...host.children].forEach((c) => c.setAttribute('aria-checked', String(c === b)));
      $('#tint-name').textContent = pick(t.name);
      applyTint();
    });
    return b;
  }));
  $('#tint-name').textContent = pick(tint.name);
  $('#tint-price').textContent = money(emerald.price);
  sizeChips($('#tint-sizes'));
}
$('#tint-add').addEventListener('click', () => addToBag(emerald.id, tint.key));
new IntersectionObserver((entries, self) => { if (entries.some((e) => e.isIntersecting)) { self.disconnect(); loadStudio(); } }, { rootMargin: '800px' }).observe($('#studio'));

/* ---------- size from height ---------- */
let suggested = 56;
function fitSize() {
  const height = Number($('#height').value);
  suggested = clamp(2 * Math.round((50 + (height + ($('#heels').checked ? 5 : 0) - 150) * 0.4) / 2), 50, 60);
  $('#height-out').textContent = tr(`${height} سم`, `${height} cm`);
  $('#size').textContent = suggested;
  $('#size-cm').textContent = tr(`طول العباية نحو ${Math.round(suggested * 2.54)} سم`, `About ${Math.round(suggested * 2.54)} cm long`);
}
$('#height').addEventListener('input', fitSize);
$('#heels').addEventListener('change', fitSize);
$('#apply-size').addEventListener('click', () => { setSize(suggested); toast(tr(`اعتُمد المقاس ${suggested}`, `Size ${suggested} selected`)); });

function build() {
  ring.replaceChildren(...PRODUCTS.map((p) => el('a', { href: pageUrl(p), tabIndex: -1 }, el('img', { src: `img/${p.id}.webp`, alt: pick(p.name), width: 896, height: 1200 }), el('span', { textContent: pick(p.name) }))));
  $('#products').replaceChildren(...PRODUCTS.map(productCard));
  $('#swatches').replaceChildren(...Object.entries(FABRICS).filter(([, f]) => f.swatch).map(([key, f]) => el('li', {}, el('figure', {}, el('img', { src: `img/${key}.webp`, alt: tr(`لقطة قريبة لقماش ${f.name[0]}`, `Close-up of ${f.name[1]}`), width: 504, height: 504, loading: 'lazy' })), el('h3', { textContent: pick(f.name) }), el('p', { textContent: pick(f.text) }))));
  buildStudio();
  fitSize();
}

const solid = () => $('.bar').classList.toggle('is-solid', $('#hero').getBoundingClientRect().bottom < 80);
start(build);
addEventListener('scroll', solid, { passive: true });
solid();
requestAnimationFrame(function frame(now) { requestAnimationFrame(frame); heroFrame(now); });
