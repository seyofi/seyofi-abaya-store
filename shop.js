// Collection page: filters, sorting and favourites.
import { $, el, tr, pick, favourites, productCard, start } from './core.js';
import { PRODUCTS, FABRICS, COLOURS } from './data.js';

const state = { group: '', fabric: '', colour: '', sort: '', fav: new URLSearchParams(location.search).get('fav') === '1' };

function choices(host, key, options, dot) {
  host.replaceChildren(...options.map(([value, label, hex]) => {
    const b = el('button', { type: 'button', textContent: dot ? '' : label, title: label });
    if (dot) { b.style.setProperty('--c', hex); b.setAttribute('aria-label', label); }
    b.setAttribute('aria-pressed', String(state[key] === value));
    b.addEventListener('click', () => {
      state[key] = dot && state[key] === value ? '' : value; // a second tap on a colour clears it
      [...host.children].forEach((c, i) => c.setAttribute('aria-pressed', String(options[i][0] === state[key])));
      show();
    });
    return b;
  }));
}

function show() {
  const favs = favourites();
  const list = PRODUCTS.filter((p) => (!state.group || p.group === state.group) && (!state.fabric || p.fabric === state.fabric) && (!state.colour || p.colour === state.colour) && (!state.fav || favs.includes(p.id)));
  if (state.sort) list.sort((a, b) => (state.sort === 'low' ? a.price - b.price : b.price - a.price));
  $('#products').replaceChildren(...list.map(productCard));
  $('#count').textContent = tr(`عدد القطع: ${list.length}`, `${list.length} ${list.length === 1 ? 'piece' : 'pieces'}`);
  $('#empty').hidden = list.length > 0;
  $('#empty p').textContent = state.fav && !favs.length ? tr('لم تحفظي أي قطعة بعد. اضغطي على القلب في أي قطعة.', 'Nothing saved yet. Tap the heart on any piece.') : tr('لا توجد قطعة تطابق هذه الاختيارات.', 'No piece matches these choices.');
}

function build() {
  const all = ['', tr('الكل', 'All')];
  choices($('#f-group'), 'group', [all, ['event', tr('المناسبات', 'Occasions')], ['daily', tr('اليومي', 'Everyday')]]);
  choices($('#f-fabric'), 'fabric', [all, ...[...new Set(PRODUCTS.map((p) => p.fabric))].map((key) => [key, pick(FABRICS[key].name)])]);
  choices($('#f-colour'), 'colour', Object.entries(COLOURS).map(([key, c]) => [key, pick(c), c[2]]), true);
  $('#only-fav').checked = state.fav;
  show();
}

$('#sort').addEventListener('change', (e) => { state.sort = e.target.value; show(); });
$('#only-fav').addEventListener('change', (e) => { state.fav = e.target.checked; show(); });
$('#reset').addEventListener('click', () => { Object.assign(state, { group: '', fabric: '', colour: '', fav: false }); build(); });
document.addEventListener('thanya:fav', () => { if (state.fav) show(); });
start(build);
