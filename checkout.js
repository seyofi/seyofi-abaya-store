// Demo checkout: shows the order and the choices. Nothing leaves the page and nothing personal is asked.
import { $, el, tr, pick, money, byId, bagItems, itemDetail, start } from './core.js';
import { DELIVERY } from './data.js';

const CITIES = [['الرياض', 'Riyadh'], ['جدة', 'Jeddah'], ['الدمام', 'Dammam'], ['مكة المكرمة', 'Makkah'], ['المدينة المنورة', 'Madinah'], ['أبها', 'Abha'], ['الكويت', 'Kuwait City'], ['دبي', 'Dubai'], ['الدوحة', 'Doha'], ['المنامة', 'Manama'], ['مسقط', 'Muscat']];
let delivery = DELIVERY[0].key;

function totals() {
  const items = bagItems();
  const subtotal = items.reduce((sum, i) => sum + byId(i.id).price, 0);
  const fee = DELIVERY.find((d) => d.key === delivery).fee;
  $('#empty').hidden = items.length > 0;
  $('#checkout').hidden = !items.length;
  $('#lines').replaceChildren(...items.map((item) => el('li', {}, el('img', { src: `img/${item.id}.webp`, alt: '', width: 48, height: 64 }), el('div', {}, el('strong', { textContent: pick(byId(item.id).name) }), el('small', { textContent: itemDetail(item) })), el('span', { textContent: money(byId(item.id).price) }))));
  $('#subtotal').textContent = money(subtotal);
  $('#fee').textContent = money(fee);
  $('#total').textContent = money(subtotal + fee);
  $('#done').textContent = '';
}

function build() {
  const city = Math.max(0, $('#city').selectedIndex);
  $('#city').replaceChildren(...CITIES.map((c) => el('option', { textContent: pick(c) })));
  $('#city').selectedIndex = city;
  $('#delivery').replaceChildren(...DELIVERY.map((d) => {
    const input = el('input', { type: 'radio', name: 'delivery', value: d.key, checked: d.key === delivery });
    input.addEventListener('change', () => { delivery = d.key; totals(); });
    return el('label', {}, input, el('span', { textContent: `${pick(d.name)}${tr('، ', ', ')}${pick(d.note)}` }), el('b', { textContent: money(d.fee) }));
  }));
}

$('#checkout').addEventListener('submit', (e) => {
  e.preventDefault();
  $('#done').textContent = tr('هنا ينتهي العرض التجريبي: لم يُرسل أي طلب ولم يُطلب منكِ أي بيانات.', 'The demo ends here: no order was sent and no details were asked of you.');
});
document.addEventListener('thanya:bag', totals); // also runs after start() and when an item is removed
start(build);
