// بيانات تجريبية: لاحقاً تأتي من قاعدة البيانات
const DOCTORS = [
  { id: 1, name: 'د. أحمد (مثال)', spec: 'باطنية', hospital: 'مستشفى 1', price: 'حسب المستشفى' },
  { id: 2, name: 'د. سارة (مثال)', spec: 'أطفال', hospital: 'مستشفى 1', price: 'حسب المستشفى' },
  { id: 3, name: 'د. محمد (مثال)', spec: 'أسنان', hospital: 'مستشفى 2', price: 'حسب المستشفى' },
  { id: 4, name: 'د. منى (مثال)', spec: 'عيون', hospital: 'مستشفى 2', price: 'حسب المستشفى' },
  { id: 5, name: 'د. هدى (مثال)', spec: 'نساء وولادة', hospital: 'مستشفى 1', price: 'حسب المستشفى' },
  { id: 6, name: 'د. عمر (مثال)', spec: 'عظام', hospital: 'مستشفى 2', price: 'حسب المستشفى' },
];

function load(key, fallback = []) {
  return JSON.parse(localStorage.getItem(key)) ?? fallback;
}
function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
function el(tag, cls, parent, text = '') {
  const node = document.createElement(tag);
  node.className = cls;
  node.textContent = text;
  parent.appendChild(node);
  return node;
}
function card(b, parent) {
  const c = el('div', 'card', parent);
  el('strong', '', c, 'رقم الحجز: ' + b.id);
  el('span', '', c, 'المريض: ' + b.name);
  el('span', '', c, b.doctor + ' - ' + b.hospital);
  el('span', 'tag', c, b.day + '، ' + b.time);
  return c;
}
