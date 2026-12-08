// Shared by every page: language, header, footer with contact, bag, favourites, product card.
import { PRODUCTS, SIZES, TINTS } from './data.js';

export const SEYOFI = 'https://seyofi.github.io/seyofi-intelligent-core/';
const WHATSAPP = '966508500819';
const EMAIL = 'seyofi85@gmail.com';

export const $ = (s) => document.querySelector(s);
export const $$ = (s) => [...document.querySelectorAll(s)];
export const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- what is remembered on this device: language, size, bag, favourites ---------- */
const memory = {};
export function read(key, fallback) {
  if (!(key in memory)) {
    try { memory[key] = JSON.parse(localStorage.getItem(`thanya:${key}`)) ?? fallback; } catch { memory[key] = fallback; }
  }
  return memory[key];
}
export function write(key, value) {
  memory[key] = value;
  try { localStorage.setItem(`thanya:${key}`, JSON.stringify(value)); } catch { /* storage blocked: lasts until the page closes */ }
}

let lang = read('lang', 'ar') === 'en' ? 'en' : 'ar';
export const tr = (ar, en) => (lang === 'ar' ? ar : en);
export const pick = (pair) => pair[lang === 'ar' ? 0 : 1];
export const money = (v) => tr(`${v} ر.س`, `SAR ${v}`);
export const byId = (id) => PRODUCTS.find((p) => p.id === id);
export const pageUrl = (p) => `product.html?id=${p.id}`;

export const bagItems = () => {
  const list = read('bag', []);
  return Array.isArray(list) ? list.filter((i) => i && byId(i.id) && SIZES.includes(i.size)) : [];
};
export const chosenSize = () => (SIZES.includes(read('size', 56)) ? read('size', 56) : 56);
export const favourites = () => {
  const list = read('fav', []);
  return Array.isArray(list) ? list.filter(byId) : [];
};

let toastTimer;
export function toast(text) {
  const t = $('#toast');
  t.textContent = text;
  t.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('is-on'), 2200);
}

export function addToBag(id, tintKey) {
  write('bag', [...bagItems(), { id, size: chosenSize(), tint: tintKey }]);
  renderBag();
  toast(tr('أُضيفت إلى الحقيبة', 'Added to your bag'));
}

export function itemDetail(item) {
  const tint = TINTS.find((t) => t.key === item.tint);
  return [tint ? pick(tint.name) : pick(byId(item.id).line), tr(`مقاس ${item.size}`, `size ${item.size}`)].join(tr('، ', ', '));
}

function renderBag() {
  const items = bagItems();
  $('#bag-count').textContent = items.length;
  $('#bag-items').replaceChildren(...(items.length ? items.map((item, i) => {
    const remove = el('button', { type: 'button', textContent: tr('حذف', 'Remove') });
    remove.addEventListener('click', () => { write('bag', bagItems().filter((_, j) => j !== i)); renderBag(); });
    return el('li', {}, el('div', {}, el('strong', { textContent: pick(byId(item.id).name) }), el('small', { textContent: itemDetail(item) }), remove), el('span', { textContent: money(byId(item.id).price) }));
  }) : [el('li', { textContent: tr('الحقيبة فارغة. اختاري قطعة من المجموعة.', 'Your bag is empty. Pick a piece from the collection.') })]));
  $('#bag-total').textContent = money(items.reduce((sum, i) => sum + byId(i.id).price, 0));
  $('#bag-checkout').hidden = !items.length;
  document.dispatchEvent(new Event('thanya:bag'));
}

/* ---------- favourites ---------- */
const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.4-4.5-8.9-8.9C2 7.9 4.2 5 7.4 5c1.9 0 3.6 1.1 4.6 2.7C13 6.1 14.7 5 16.6 5c3.2 0 5.4 2.9 4.3 6.1C19.4 15.5 12 20 12 20Z"/></svg>';
const countFavourites = () => { $('#fav-count').textContent = favourites().length; };
export function heart(p) {
  const b = el('button', { type: 'button', className: 'heart', innerHTML: HEART });
  const paint = () => {
    const on = favourites().includes(p.id);
    b.setAttribute('aria-pressed', String(on));
    b.setAttribute('aria-label', `${on ? tr('إزالة من المفضلة', 'Remove from favourites') : tr('أضيفي للمفضلة', 'Add to favourites')}: ${pick(p.name)}`);
  };
  b.addEventListener('click', () => {
    const list = favourites();
    write('fav', list.includes(p.id) ? list.filter((id) => id !== p.id) : [...list, p.id]);
    paint();
    countFavourites();
    document.dispatchEvent(new Event('thanya:fav'));
  });
  paint();
  return b;
}

/* ---------- shared pieces ---------- */
export function productCard(p) {
  const photo = el('a', { className: 'shot', href: pageUrl(p) }, el('img', { src: `img/${p.id}.webp`, alt: `${pick(p.name)}${tr('، ', ', ')}${pick(p.line)}`, width: 896, height: 1200, loading: 'lazy' }), el('span', { className: 'badge', textContent: pick(p.occasion) }));
  const card = el('li', { className: 'card' }, photo,
    el('div', { className: 'title' }, el('h3', { textContent: pick(p.name) }), heart(p)),
    el('p', { className: 'meta', textContent: pick(p.line) }),
    el('div', { className: 'row' }, el('strong', { textContent: money(p.price) }), el('a', { className: 'btn', href: pageUrl(p), textContent: tr('تفاصيل القطعة', 'View piece') })));
  card.addEventListener('pointermove', (e) => {
    if (reduced || e.pointerType === 'touch') return;
    const r = photo.getBoundingClientRect();
    photo.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 9}deg`);
    photo.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 7}deg`);
  });
  card.addEventListener('pointerleave', () => { photo.style.removeProperty('--rx'); photo.style.removeProperty('--ry'); });
  return card;
}

export function sizeChips(host) {
  host.setAttribute('role', 'radiogroup');
  host.setAttribute('aria-label', tr('المقاس', 'Size'));
  host.replaceChildren(...SIZES.map((n) => {
    const b = el('button', { type: 'button', textContent: n });
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', String(n === chosenSize()));
    b.addEventListener('click', () => setSize(n, host));
    return b;
  }));
}
export function setSize(n, host) {
  write('size', n);
  (host ? [...host.children] : $$('.chips[role="radiogroup"] button[role="radio"]')).forEach((b) => b.setAttribute('aria-checked', String(Number(b.textContent) === n)));
}

/* ---------- frame around every page ---------- */
const MARK = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M11 5C9 14 9 19 5 27M16 5v22M21 5c2 9 2 14 6 22"/></svg>';
const TOP = `
<a class="skip" href="#main" data-en="Skip to content">انتقلي إلى المحتوى</a>
<header class="bar">
  <a class="brand" href="index.html">${MARK}<span class="kufi" data-en="Thanya">ثنية</span></a>
  <nav aria-label="الأقسام" data-en-label="Sections">
    <a href="shop.html" data-en="Collection">المجموعة</a>
    <a href="index.html#studio" data-en="Try colours">جرّبي اللون</a>
    <a href="info.html" data-en="Sizing">المقاسات</a>
    <a href="#contact" data-en="Contact">تواصل معنا</a>
  </nav>
  <div class="tools">
    <a class="fav-link" href="shop.html?fav=1" aria-label="المفضلة" data-en-label="Favourites">${HEART}<b id="fav-count">0</b></a>
    <button type="button" id="lang">EN</button>
    <button type="button" id="bag-open"><span data-en="Bag">الحقيبة</span> <b id="bag-count">0</b></button>
  </div>
</header>
<p class="ribbon" data-en="Concept store: nothing is sold and no payment is taken">متجر تجريبي: لا بيع ولا دفع حقيقي</p>`;

const BOTTOM = `
<section class="contact" id="contact" aria-labelledby="contact-title">
  <h2 id="contact-title" data-en="Contact us">تواصل معنا</h2>
  <p data-en="Like this store? We can design one that carries your own brand.">أعجبكم هذا المتجر؟ نصمّم لكم متجرًا يحمل هوية علامتكم.</p>
  <div class="contact-actions">
    <a class="btn" id="wa" target="_blank" rel="noopener" data-en="WhatsApp">واتساب</a>
    <a class="btn ghost" id="mail" data-en="Email">البريد الإلكتروني</a>
  </div>
  <p class="note" data-en="These reach Seyofi Intelligent Core, who designed this concept, not an abaya shop.">التواصل مع Seyofi Intelligent Core التي صمّمت هذا النموذج، وليس مع متجر عبايات.</p>
</section>
<footer>
  <p class="foot-brand kufi" data-en="Thanya">ثنية</p>
  <p data-en="Thanya is a concept brand made to present a store design. The models and garments in the pictures were generated with AI (Google Gemini); they are not real people or products. Prices and policies are samples.">ثَنْية علامة مفاهيمية لعرض تصميم متجر. العارضات والعبايات في الصور مولَّدة بالذكاء الاصطناعي (Google Gemini) وليست لأشخاص أو منتجات حقيقية، والأسعار والسياسات توضيحية.</p>
  <p lang="en" dir="ltr"><a class="credit" href="${SEYOFI}" target="_blank" rel="noopener">Concept design by Seyofi Intelligent Core</a></p>
</footer>
<dialog id="bag" aria-labelledby="bag-title">
  <form method="dialog" class="bag-head">
    <h2 id="bag-title" data-en="Your bag">حقيبتكِ</h2>
    <button aria-label="إغلاق" data-en-label="Close">✕</button>
  </form>
  <ul id="bag-items"></ul>
  <p class="bag-total"><span data-en="Total">المجموع</span><output id="bag-total"></output></p>
  <a class="btn" id="bag-checkout" href="checkout.html" data-en="Checkout (demo)">إتمام الطلب (تجريبي)</a>
</dialog>
<p class="toast" id="toast" role="status"></p>`;

function applyLanguage() {
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $$('[data-en]').forEach((n) => { n.dataset.ar ??= n.textContent; n.textContent = n.dataset[lang]; });
  for (const [attr, key, selector] of [['aria-label', 'enLabel', '[data-en-label]'], ['alt', 'enAlt', '[data-en-alt]']]) {
    $$(selector).forEach((n) => { n.dataset[`${key}Ar`] ??= n.getAttribute(attr); n.setAttribute(attr, lang === 'ar' ? n.dataset[`${key}Ar`] : n.dataset[key]); });
  }
  $('#lang').textContent = lang === 'ar' ? 'EN' : 'ع';
  $('#lang').lang = lang === 'ar' ? 'en' : 'ar';
  const hello = tr('مرحبًا، اطلعت على متجر ثَنْية التجريبي وأرغب في متجر مشابه.', 'Hello, I saw the Thanya concept store and would like a store like it.');
  $('#wa').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(hello)}`;
  $('#mail').href = `mailto:${EMAIL}?subject=${encodeURIComponent(tr('متجر مثل ثَنْية', 'A store like Thanya'))}`;
}

/** Adds the frame, then runs build() now and again whenever the language changes. */
export function start(build = () => {}) {
  document.body.insertAdjacentHTML('afterbegin', TOP);
  document.body.insertAdjacentHTML('beforeend', BOTTOM);
  const run = () => { applyLanguage(); build(); renderBag(); countFavourites(); };
  $('#lang').addEventListener('click', () => { lang = lang === 'ar' ? 'en' : 'ar'; write('lang', lang); run(); });
  $('#bag-open').addEventListener('click', () => $('#bag').showModal());
  $('#bag').addEventListener('click', (e) => { if (e.target === $('#bag')) $('#bag').close(); });
  // a page brought back with the Back button must show the current bag and favourites
  addEventListener('pageshow', (e) => { if (e.persisted) { delete memory.bag; delete memory.fav; delete memory.size; delete memory.lang; lang = read('lang', 'ar') === 'en' ? 'en' : 'ar'; run(); } });
  if (document.body.classList.contains('inner')) $('.bar').classList.add('is-solid');
  run();
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
}
