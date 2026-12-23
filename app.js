const storeTypes = {
  perfume: {
    name: 'Parfyumeriya', icon: '✿', mark: 'p', accent: '#a44d78', dark: '#7c3157',
    soft: '#f8eaf1', pale: '#fcf3f7', intro: 'Xushbo‘y tanlovlar va sevimli atirlar',
    products: [
      ['Rose Oud atiri', 'Atirlar', '🌹', 385000, 18],
      ['Musk Al Tahara', 'Sharqona atirlar', '🧴', 245000, 12],
      ['Vanilla Bloom', 'Ayollar atiri', '🌸', 420000, 9],
      ['Cedar Noir', 'Erkaklar atiri', '🪵', 510000, 7],
      ['Amber Mist', 'Atirlar', '✨', 295000, 15],
      ['Sakura body mist', 'Tana parvarishi', '🌺', 125000, 21]
    ]
  },
  electronics: {
    name: 'Maishiy texnika', icon: '⌁', mark: 't', accent: '#3867c8', dark: '#254b9c',
    soft: '#eaf0fc', pale: '#f2f6ff', intro: 'Kundalik hayot uchun aqlli texnologiyalar',
    products: [
      ['Simsiz quloqchin', 'Audio', '🎧', 590000, 14],
      ['Smart soat S8', 'Aqlli qurilmalar', '⌚', 890000, 8],
      ['Portativ kolonka', 'Audio', '🔊', 720000, 11],
      ['Tez quvvatlagich', 'Aksessuarlar', '🔌', 185000, 26],
      ['Mini blender', 'Oshxona texnikasi', '🥤', 460000, 6],
      ['Kuzatuv kamerasi', 'Xavfsizlik', '📷', 680000, 5]
    ]
  },
  clothing: {
    name: 'Kiyim-kechak', icon: '◇', mark: 'k', accent: '#c16b42', dark: '#954a2c',
    soft: '#faeee8', pale: '#fdf5f1', intro: 'Har kun uchun o‘ziga xos uslub',
    products: [
      ['Zarafshon ko‘ylak', 'Ko‘ylaklar', '👗', 390000, 12],
      ['Atlas ro‘mol', 'Aksessuarlar', '🧣', 160000, 24],
      ['Klassik ko‘ylak', 'Erkaklar', '👔', 320000, 9],
      ['Charm sumka', 'Sumkalar', '👜', 540000, 6],
      ['Yengil krossovka', 'Oyoq kiyim', '👟', 475000, 8],
      ['Paxta futbolka', 'Kundalik', '👕', 145000, 31]
    ]
  },
  grocery: {
    name: 'Oziq-ovqat', icon: '❋', mark: 'o', accent: '#5d9b48', dark: '#3e7531',
    soft: '#edf6e9', pale: '#f5faf2', intro: 'Yangi va sifatli mahsulotlar har kuni',
    products: [
      ['Tog‘ asali', 'Tabiiy mahsulotlar', '🍯', 95000, 20],
      ['Samarqand noni', 'Non mahsulotlari', '🥖', 18000, 35],
      ['Quritilgan meva', 'Yeguliklar', '🍑', 68000, 16],
      ['Ko‘k choy', 'Ichimliklar', '🍵', 42000, 23],
      ['Yong‘oq aralashmasi', 'Yeguliklar', '🥜', 56000, 13],
      ['Anor sharbati', 'Ichimliklar', '🧃', 29000, 19]
    ]
  },
  home: {
    name: 'Uy-ro‘zg‘or', icon: '⌂', mark: 'u', accent: '#b08b38', dark: '#84651f',
    soft: '#f8f2e3', pale: '#fcf8ee', intro: 'Xonadoningiz uchun qulay va chiroyli buyumlar',
    products: [
      ['Keramika piyola', 'Oshxona', '☕', 85000, 17],
      ['Paxta choyshab', 'To‘qimachilik', '🛏️', 360000, 8],
      ['Xushbo‘y sham', 'Dekor', '🕯️', 125000, 13],
      ['Sopol guldon', 'Dekor', '🏺', 195000, 7],
      ['Qo‘l sochiq', 'To‘qimachilik', '🧺', 68000, 28],
      ['Stol chirog‘i', 'Yoritish', '💡', 240000, 5]
    ]
  },
  other: {
    name: 'Boshqa do‘kon', icon: '✦', mark: 's', accent: '#3867c8', dark: '#254b9c',
    soft: '#eaf0fc', pale: '#f2f6ff', intro: 'Do‘koningiz uchun sodda savdo boshqaruvi',
    products: [
      ['Yangi mahsulot', 'Mahsulotlar', '📦', 125000, 10],
      ['Ommabop tanlov', 'Mahsulotlar', '⭐', 185000, 14],
      ['Maxsus taklif', 'Aksessuarlar', '🎁', 95000, 8],
      ['Kundalik tovar', 'Mahsulotlar', '🛍️', 75000, 22],
      ['Yangi kolleksiya', 'Yangi kelgan', '✨', 220000, 6],
      ['Xaridor tanlovi', 'Ommabop', '💎', 340000, 4]
    ]
  }
};

const backgroundThemes = {
  blue: { name: 'Ko‘k', page: '#c2d9f6', topbar: '#b5cff0' },
  mint: { name: 'Yalpiz', page: '#cbe9dc', topbar: '#bee0d0' },
  peach: { name: 'Shaftoli', page: '#f2d5bd', topbar: '#edc5a5' },
  lavender: { name: 'Binafsha', page: '#dbd3f2', topbar: '#cfc4eb' },
  sand: { name: 'Qumrang', page: '#f1e0ae', topbar: '#e8d294' },
  red: { name: 'Qizil', page: '#efb7b7', topbar: '#dfa0a0' },
  green: { name: 'Yashil', page: '#b8dfb5', topbar: '#9bcf98' },
  yellow: { name: 'Sariq', page: '#f4dda0', topbar: '#e9ca79' },
  orange: { name: 'To‘q sariq', page: '#f2c4a3', topbar: '#e7a97c' },
  pink: { name: 'Pushti', page: '#efb9cf', topbar: '#dea2ba' },
  cyan: { name: 'Moviy', page: '#b7e1e8', topbar: '#96cfd8' },
  purple: { name: 'Binafsha-to‘q', page: '#c9b5df', topbar: '#b69bd1' },
  teal: { name: 'Ko‘k-yashil', page: '#aedbd1', topbar: '#91c8bb' },
  brown: { name: 'Jigarrang', page: '#d2b69d', topbar: '#bd9b7e' },
  gray: { name: 'Kulrang', page: '#ccd3d5', topbar: '#b3bdc0' },
  white: { name: 'Oq', page: '#ffffff', topbar: '#f1f4f6' },
  black: { name: 'Qora', page: '#5f676e', topbar: '#4a5157' }
};

const viewTitles = {
  dashboard: 'Boshqaruv paneli', storefront: 'Mahsulotlar', pos: 'Kassa',
  credit: 'Nasiya', currency: 'Dollar boshqaruvi', setup: 'Do‘kon sozlamalari'
};
const ACCOUNT_KEY = 'savdo-store-accounts';
const SESSION_KEY = 'savdo-current-session';

function normalizePhone(value) {
  return String(value).replace(/\D/g, '');
}
function formatPhone(value) {
  const phone = normalizePhone(value);
  return phone.length === 12 && phone.startsWith('998')
    ? `+998 ${phone.slice(3, 5)} ${phone.slice(5, 8)} ${phone.slice(8, 10)} ${phone.slice(10)}`
    : `+${phone}`;
}

function readAccounts() {
  try {
    const value = JSON.parse(localStorage.getItem(ACCOUNT_KEY) || '[]');
    return Array.isArray(value) ? value : [];
  } catch (error) {
    console.warn('Hisoblarni o‘qib bo‘lmadi:', error);
    return [];
  }
}

function saveAccounts(accounts) {
  localStorage.setItem(ACCOUNT_KEY, JSON.stringify(accounts));
}

function currentSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
  } catch (error) {
    return null;
  }
}

function scopedKey(baseKey) {
  const session = currentSession();
  return session ? `${baseKey}-${normalizePhone(session.phone)}` : baseKey;
}

const session = currentSession();
const saved = readSaved();
const savedData = readData();
const savedType = storeTypes[saved.type]
  ? saved.type
  : (session && storeTypes[session.storeType] ? session.storeType : 'other');
const savedBackground = backgroundThemes[saved.background] || isValidHexColor(saved.background) ? saved.background : 'blue';
const savedColors = saved.colors && typeof saved.colors === 'object' ? saved.colors : {};
const defaultPalette = getBackgroundTheme(savedBackground);
const savedStoreName = typeof saved.storeName === 'string' && saved.storeName.trim()
  ? saved.storeName.trim()
  : (session && session.storeName ? session.storeName : 'Mening do‘konim');
const validCustomProducts = Array.isArray(savedData.products) ? savedData.products.filter(product =>
  product && typeof product.id === 'string' && typeof product.name === 'string' &&
  Number.isFinite(product.price) && product.price > 0 &&
  (product.costPrice === undefined || (Number.isFinite(product.costPrice) && product.costPrice >= 0)) &&
  (product.currency === 'USD' || product.currency === 'UZS')
) : [];
const validDebts = Array.isArray(savedData.debts) ? savedData.debts.filter(debt =>
  debt && typeof debt.id === 'string' && typeof debt.name === 'string' &&
  Number.isFinite(debt.amount) && Number.isFinite(debt.paid) &&
  debt.amount > 0 && debt.paid >= 0 && debt.paid <= debt.amount &&
  (debt.currency === 'USD' || debt.currency === 'UZS')
) : [];
const state = {
  type: savedType,
  committedType: savedType,
  background: savedBackground,
  committedBackground: savedBackground,
  colors: {
    page: isValidHexColor(savedColors.page) ? savedColors.page : defaultPalette.page,
    topbar: isValidHexColor(savedColors.topbar) ? savedColors.topbar : defaultPalette.topbar,
    surface: isValidHexColor(savedColors.surface) ? savedColors.surface : tintColor(defaultPalette.page, 0.78),
    accent: isValidHexColor(savedColors.accent) ? savedColors.accent : storeTypes[savedType].accent,
    text: isValidHexColor(savedColors.text) ? savedColors.text : getTextColor(defaultPalette.page)
  },
  committedColors: null,
  storeName: savedStoreName,
  committedStoreName: savedStoreName,
  view: 'dashboard',
  category: 'Hammasi',
  search: '',
  cart: [],
  customProducts: validCustomProducts,
  debts: validDebts,
  exchangeRate: Number.isFinite(savedData.exchangeRate) && savedData.exchangeRate > 0 ? savedData.exchangeRate : 12800,
  showProductForm: false,
  payingDebtId: null,
  toastTimer: null
};
state.committedColors = { ...state.colors };

function readSaved() {
  try {
    const value = JSON.parse(localStorage.getItem(scopedKey('savdo-store-settings')) || '{}');
    return value && typeof value === 'object' ? value : {};
  } catch (error) {
    console.warn('Saqlangan sozlamalarni o‘qib bo‘lmadi:', error);
    return {};
  }
}

function readData() {
  try {
    const value = JSON.parse(localStorage.getItem(scopedKey('savdo-business-data')) || '{}');
    return value && typeof value === 'object' ? value : {};
  } catch (error) {
    console.warn('Saqlangan savdo ma’lumotlarini o‘qib bo‘lmadi:', error);
    return {};
  }
}

function saveBusinessData() {
  try {
    localStorage.setItem(scopedKey('savdo-business-data'), JSON.stringify({
      products: state.customProducts,
      debts: state.debts,
      exchangeRate: state.exchangeRate
    }));
    return true;
  } catch (error) {
    console.error('Savdo ma’lumotlarini saqlab bo‘lmadi:', error);
    return false;
  }
}

function saveSettings() {
  try {
    localStorage.setItem(scopedKey('savdo-store-settings'), JSON.stringify({
      type: state.type,
      storeName: state.storeName,
      background: state.background,
      colors: state.colors
    }));
    const session = currentSession();
    if (session) {
      const accounts = readAccounts();
      const index = accounts.findIndex(account => normalizePhone(account.phone) === normalizePhone(session.phone));
      if (index >= 0) {
        accounts[index] = {
          ...accounts[index],
          storeName: state.storeName,
          storeType: state.type
        };
        saveAccounts(accounts);
        localStorage.setItem(SESSION_KEY, JSON.stringify(accounts[index]));
      }
    }
    return true;
  } catch (error) {
    console.error('Do‘kon sozlamalarini saqlab bo‘lmadi:', error);
    return false;
  }
}

function currentType() { return storeTypes[state.type] || storeTypes.other; }
function products() {
  const examples = currentType().products.map((p, index) => ({
    id: `sample-${index}`, name: p[0], category: p[1], icon: p[2], price: p[3], stock: p[4], currency: 'UZS'
  }));
  return [...examples, ...state.customProducts.filter(product => product.storeType === state.type)];
}
function money(value) { return new Intl.NumberFormat('uz-UZ').format(value) + ' so‘m'; }
function shortMoney(value) { return new Intl.NumberFormat('uz-UZ').format(value); }
function formatPrice(value, currency) {
  return currency === 'USD'
    ? `$${new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value)}`
    : money(value);
}
function toUZS(value, currency) { return currency === 'USD' ? value * state.exchangeRate : value; }
function debtBalance(debt) { return Math.max(0, debt.amount - debt.paid); }
function isValidHexColor(value) { return typeof value === 'string' && /^#[\da-f]{6}$/i.test(value); }
function normalizeHexColor(value) {
  const color = String(value).trim();
  if (/^[\da-f]{6}$/i.test(color)) return `#${color.toLowerCase()}`;
  return isValidHexColor(color) ? color.toLowerCase() : null;
}
function tintColor(hex, whiteAmount) {
  const channels = hex.slice(1).match(/.{2}/g).map(channel => parseInt(channel, 16));
  return `#${channels.map(channel => Math.round(channel * (1 - whiteAmount) + 255 * whiteAmount).toString(16).padStart(2, '0')).join('')}`;
}
function getTextColor(hex) {
  const color = hex.slice(1);
  const red = parseInt(color.slice(0, 2), 16);
  const green = parseInt(color.slice(2, 4), 16);
  const blue = parseInt(color.slice(4, 6), 16);
  return (red * 299 + green * 587 + blue * 114) / 1000 < 145 ? '#f7f9ff' : '#202a28';
}
function darkenColor(hex, amount) {
  const channels = hex.slice(1).match(/.{2}/g).map(channel => parseInt(channel, 16));
  return `#${channels.map(channel => Math.round(channel * (1 - amount)).toString(16).padStart(2, '0')).join('')}`;
}
function getBackgroundTheme(value) {
  if (backgroundThemes[value]) return backgroundThemes[value];
  if (isValidHexColor(value)) return { page: value, topbar: value };
  return backgroundThemes.blue;
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function applyTheme() {
  const type = currentType();
  const root = document.documentElement;
  const accent = state.colors.accent || type.accent;
  root.style.setProperty('--accent', accent);
  root.style.setProperty('--accent-dark', darkenColor(accent, 0.2));
  root.style.setProperty('--accent-soft', tintColor(accent, 0.88));
  root.style.setProperty('--accent-pale', tintColor(accent, 0.95));
  root.style.setProperty('--accent-contrast', getTextColor(accent));
  root.style.setProperty('--page', state.colors.page);
  root.style.setProperty('--topbar', state.colors.topbar);
  root.style.setProperty('--surface', state.colors.surface);
  root.style.setProperty('--surface-input', tintColor(state.colors.surface, 0.12));
  root.style.setProperty('--ink', state.colors.text);
  root.style.setProperty('--muted', tintColor(state.colors.text, 0.25));
  root.style.setProperty('--page-ink', state.colors.text);
  root.style.setProperty('--page-muted', tintColor(state.colors.text, 0.25));
  document.getElementById('brand-mark').textContent = type.mark;
  document.getElementById('brand-name').textContent = type.name.split(' ')[0];
  document.getElementById('store-avatar').textContent = type.icon;
  document.getElementById('store-name-side').textContent = state.storeName;
  document.getElementById('store-type-side').textContent = type.name;
  document.getElementById('crumb-store').textContent = state.storeName;
  document.getElementById('crumb-page').textContent = viewTitles[state.view];
  document.title = `${state.storeName} — Savdo boshqaruvi`;
}

function pageHeading(title, subtitle, action = '') {
  return `<div class="page-heading"><div><p class="eyebrow">${escapeHtml(currentType().name)}</p><h1>${title}</h1><p class="heading-subtitle">${subtitle}</p></div>${action}</div>`;
}

function dashboardView() {
  const type = currentType();
  const best = products().slice(0, 4);
  return `${pageHeading('Xush kelibsiz, do‘kon egasi!', `${escapeHtml(state.storeName)} do‘koningizning bugungi savdo holati.`, '<span class="date-pill">◷ &nbsp; Bugun</span>')}
    <section class="welcome-banner"><div class="banner-copy"><p class="eyebrow">BUGUNGI KUN</p><h2>${escapeHtml(type.intro)}</h2><p>Mahsulotlarni boshqaring, savdoni kuzating va xaridorlaringizga xizmat ko‘rsating.</p></div><button class="button banner-action" data-view="pos">Yangi savdo <span>↗</span></button></section>
    <section class="metric-grid" aria-label="Savdo ko‘rsatkichlari">
      <article class="metric-card"><div class="metric-top">Bugungi savdo <span class="metric-icon">↗</span></div><div class="metric-value">2 845 000</div><span class="metric-change">↑ 12,8% <span class="metric-change neutral">kechagiga nisbatan</span></span></article>
      <article class="metric-card"><div class="metric-top">Buyurtmalar <span class="metric-icon">▣</span></div><div class="metric-value">38</div><span class="metric-change">↑ 8,2% <span class="metric-change neutral">kechagiga nisbatan</span></span></article>
      <article class="metric-card"><div class="metric-top">Mahsulotlar <span class="metric-icon">▦</span></div><div class="metric-value">${products().length}</div><span class="metric-change neutral">Katalogingizda mavjud</span></article>
      <article class="metric-card"><div class="metric-top">O‘rtacha savdo <span class="metric-icon">◉</span></div><div class="metric-value">74 868</div><span class="metric-change">↑ 3,4% <span class="metric-change neutral">kechagiga nisbatan</span></span></article>
    </section>
    <section class="dashboard-grid">
      <article class="panel"><div class="panel-heading"><div><h3>Savdo dinamikasi</h3><p>Hafta davomida tushum</p></div><select class="select-small" aria-label="Davr"><option>Oxirgi 7 kun</option><option>Oxirgi 30 kun</option></select></div>
        <div class="chart-area"><div class="chart-values"><span>3 mln</span><span>2 mln</span><span>1 mln</span><span>0</span></div><div class="chart-grid"><span></span><span></span><span></span><span></span></div>
          <svg class="chart-svg" viewBox="0 0 600 145" preserveAspectRatio="none" aria-label="Haftalik savdo grafigi"><path class="chart-fill" d="M0 113 C40 105 48 73 90 83 S151 106 190 67 S248 85 290 56 S350 75 390 38 S449 67 490 28 S548 49 600 12 L600 145 L0 145 Z"></path><path class="chart-line" d="M0 113 C40 105 48 73 90 83 S151 106 190 67 S248 85 290 56 S350 75 390 38 S449 67 490 28 S548 49 600 12"></path><circle class="chart-dot" cx="600" cy="12" r="4"></circle></svg>
          <div class="chart-labels"><span>Du</span><span>Se</span><span>Ch</span><span>Pa</span><span>Ju</span><span>Sh</span><span>Ya</span></div></div></article>
      <article class="panel"><div class="panel-heading"><div><h3>Ko‘p sotilganlar</h3><p>Ushbu haftada</p></div><button class="text-link" data-view="storefront">Barchasi →</button></div><div class="product-rank-list">${best.map((product, index) => `<div class="rank-row"><span class="product-emoji">${escapeHtml(product.icon)}</span><div class="rank-copy"><strong>${escapeHtml(product.name)}</strong><small>${[24, 19, 16, 11][index]} dona sotildi</small></div><span class="rank-amount">${formatPrice(product.price, product.currency)}</span></div>`).join('')}</div></article>
    </section>
    <section class="panel recent-panel"><div class="panel-heading"><div><h3>So‘nggi savdolar</h3><p>Bugun amalga oshirilgan savdolar</p></div><button class="text-link" data-view="pos">Yangi savdo →</button></div><div class="table-wrap"><table class="data-table"><thead><tr><th>CHEK RAQAMI</th><th>XARIDOR</th><th>VAQT</th><th>TO‘LOV TURI</th><th>SUMMA</th><th>HOLATI</th></tr></thead><tbody><tr><td>#S-1048</td><td>Malika A.</td><td>14:32</td><td>Plastik karta</td><td>385 000 so‘m</td><td><span class="status">Yakunlandi</span></td></tr><tr><td>#S-1047</td><td>Javohir R.</td><td>14:15</td><td>Naqd</td><td>245 000 so‘m</td><td><span class="status">Yakunlandi</span></td></tr><tr><td>#S-1046</td><td>Dilnoza K.</td><td>13:58</td><td>Click</td><td>510 000 so‘m</td><td><span class="status">Yakunlandi</span></td></tr></tbody></table></div></section>`;
}

function filteredProducts() {
  const query = state.search.trim().toLocaleLowerCase('uz');
  return products().filter(product => (state.category === 'Hammasi' || product.category === state.category) &&
    (!query || `${product.name} ${product.category}`.toLocaleLowerCase('uz').includes(query)));
}

function categoryTabs() {
  const categories = ['Hammasi', ...new Set(products().map(product => product.category))];
  return `<div class="category-tabs">${categories.map(category => `<button class="category-chip ${category === state.category ? 'active' : ''}" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>`).join('')}</div>`;
}

function productCards(pos = false) {
  const list = filteredProducts();
  if (!list.length) return '<div class="empty-state">Qidiruvingizga mos mahsulot topilmadi.</div>';
  return list.map(product => pos
    ? `<button class="pos-product" data-add="${escapeHtml(product.id)}"><span class="product-emoji">${escapeHtml(product.icon)}</span><span class="pos-product-copy"><strong>${escapeHtml(product.name)}</strong><small>${formatPrice(product.price, product.currency)}</small></span></button>`
    : `<article class="product-card"><div class="product-art"><span>${escapeHtml(product.icon)}</span><small class="stock-badge">${product.stock} dona</small></div><div class="product-info"><small>${escapeHtml(product.category)}${product.currency === 'USD' ? ' · USD' : ''}</small><h3>${escapeHtml(product.name)}</h3>${Number.isFinite(product.costPrice) ? `<small class="cost-price">Tannarx: ${formatPrice(product.costPrice, product.currency)}</small>` : ''}<div class="product-buy-row"><span class="product-price"><small>Sotuv:</small> ${formatPrice(product.price, product.currency)}</span><button class="add-button" data-add="${escapeHtml(product.id)}" aria-label="${escapeHtml(product.name)} savatga qo‘shish">+</button></div>${product.currency === 'USD' ? `<small class="converted-price">≈ ${money(toUZS(product.price, product.currency))}</small>` : ''}</div></article>`
  ).join('');
}

function cartMarkup() {
  const allProducts = products();
  const count = state.cart.reduce((total, item) => total + item.quantity, 0);
  const total = state.cart.reduce((sum, item) => {
    const product = allProducts.find(row => row.id === item.id);
    return product ? sum + toUZS(product.price, product.currency) * item.quantity : sum;
  }, 0);
  return `<div class="cart-heading"><h3>Savatcha</h3><span class="cart-count">${count} ta</span></div>
    <div class="cart-items">${state.cart.length ? state.cart.map(item => { const product = allProducts.find(row => row.id === item.id); if (!product) return ''; return `<div class="cart-row"><span class="cart-emoji">${escapeHtml(product.icon)}</span><div><div class="cart-name">${escapeHtml(product.name)}</div><div class="cart-price">${formatPrice(product.price, product.currency)}</div></div><div class="qty-control"><button data-qty="${escapeHtml(product.id)}" data-change="-1" aria-label="Kamaytirish">−</button><span>${item.quantity}</span><button data-qty="${escapeHtml(product.id)}" data-change="1" aria-label="Ko‘paytirish">+</button></div></div>`; }).join('') : '<div class="cart-empty">Savatcha hozircha bo‘sh.<br>Mahsulot qo‘shish uchun + tugmasini bosing.</div>'}</div>
    <div class="cart-total"><span>Jami (so‘mda)</span><span>${money(total)}</span></div>
    <p class="cart-rate-note">USD mahsulotlari 1 USD = ${shortMoney(state.exchangeRate)} so‘m kursida hisoblanadi.</p>
    <label class="payment-label" for="customer-first-name">Xaridor (nasiya uchun)</label><input id="customer-first-name" class="form-input" maxlength="40" placeholder="Ismi">
    <input id="customer-last-name" class="form-input" maxlength="40" placeholder="Familiyasi">
    <input id="customer-phone" class="form-input" type="tel" inputmode="tel" placeholder="Telefon raqami">
    <label class="payment-label" for="payment-method">To‘lov turi</label>
    <select class="payment-select" id="payment-method"><option>Naqd pul</option><option>Plastik karta</option><option>Click / Payme</option><option value="credit">Nasiya</option></select>
    <button class="button button-primary" data-checkout ${count ? '' : 'disabled'}>Sotuvni yakunlash <span>→</span></button>`;
}

function storefrontView() {
  const action = `<div class="heading-actions"><button class="button button-secondary" id="toggle-product-form">${state.showProductForm ? 'Bekor qilish' : '＋ Mahsulot qo‘shish'}</button><button class="button button-primary" data-view="pos">Yangi savdo</button></div>`;
  return `${pageHeading('Mahsulotlar', 'Do‘koningizdagi mahsulotlarni ko‘ring va savatga qo‘shing.', action)}
    ${state.showProductForm ? productFormMarkup() : ''}
    <div class="toolbar"><div class="search-box"><span>⌕</span><input class="search-input" id="product-search" placeholder="Mahsulot qidirish..." value="${escapeHtml(state.search)}"></div><button class="button button-secondary" data-view="setup">⚙ Do‘kon turi</button></div>
    ${categoryTabs()}<div class="products-layout"><div class="product-grid">${productCards()}</div><aside class="panel cart-panel" id="cart-panel">${cartMarkup()}</aside></div>`;
}

function productFormMarkup() {
  return `<section class="panel product-form-panel"><div class="panel-heading"><div><h3>Yangi mahsulot</h3><p>Tannarx va sotuv narxini bir xil valyutada kiriting.</p></div></div>
    <div class="product-form-grid"><label class="form-field">Mahsulot nomi<input class="form-input" id="new-product-name" maxlength="60" placeholder="Masalan, Simsiz quloqchin"></label>
    <label class="form-field">Kategoriya<input class="form-input" id="new-product-category" maxlength="35" placeholder="Masalan, Aksessuarlar"></label>
    <label class="form-field">Tannarxi<input class="form-input" id="new-product-cost" type="number" min="0" step="0.01" placeholder="0"></label>
    <label class="form-field">Sotuv narxi<input class="form-input" id="new-product-price" type="number" min="0.01" step="0.01" placeholder="0"></label>
    <label class="form-field">Valyuta<select class="form-input" id="new-product-currency"><option value="UZS">So‘m (UZS)</option><option value="USD">Dollar (USD)</option></select></label>
    <label class="form-field">Qoldiq soni<input class="form-input" id="new-product-stock" type="number" min="0" step="1" value="1"></label>
    <label class="form-field">Belgisi (emoji)<input class="form-input" id="new-product-icon" maxlength="4" placeholder="📦"></label></div>
    <button class="button button-primary" id="save-product">Mahsulotni saqlash</button></section>`;
}

function posView() {
  return `${pageHeading('Yangi savdo', 'Mahsulotlarni tanlang va xaridni rasmiylashtiring.', `<span class="date-pill">1 USD = ${shortMoney(state.exchangeRate)} so‘m</span>`)}
    <div class="toolbar"><div class="search-box"><span>⌕</span><input class="search-input" id="product-search" placeholder="Kassada mahsulot qidirish..." value="${escapeHtml(state.search)}"></div></div>
    ${categoryTabs()}<div class="pos-layout"><section><div class="pos-product-grid">${productCards(true)}</div></section><aside class="panel checkout-card" id="cart-panel">${cartMarkup()}</aside></div>`;
}

function creditView() {
  const openDebts = state.debts.filter(debt => debtBalance(debt) > 0);
  const totalOwed = openDebts.reduce((sum, debt) => sum + toUZS(debtBalance(debt), debt.currency), 0);
  const rows = state.debts.length ? state.debts.slice().reverse().map(debt => {
    const balance = debtBalance(debt);
    const paymentForm = state.payingDebtId === debt.id ? `<div class="repayment-form"><input class="form-input" id="debt-payment-amount" type="number" min="0.01" max="${balance}" step="0.01" placeholder="To‘lov miqdori (${debt.currency})"><button class="button button-primary button-small" data-confirm-payment="${escapeHtml(debt.id)}">To‘lovni yozish</button><button class="button button-secondary button-small" data-cancel-payment>Bekor qilish</button></div>` : '';
    return `<article class="debt-row"><div class="debt-avatar">${escapeHtml(debt.name.charAt(0).toUpperCase())}</div><div class="debt-person"><strong>${escapeHtml(debt.name)}</strong><small>${debt.phone ? `Tel: ${escapeHtml(formatPhone(debt.phone))} · ` : ''}${new Date(debt.createdAt).toLocaleDateString('uz-UZ')} · Jami: ${formatPrice(debt.amount, debt.currency)} · To‘langan: ${formatPrice(debt.paid, debt.currency)}</small>${paymentForm}</div><div class="debt-balance"><strong>${formatPrice(balance, debt.currency)}</strong><small>${balance > 0 ? 'Qolgan qarz' : 'To‘liq to‘langan'}</small></div><button class="button ${balance > 0 ? 'button-soft' : 'button-secondary'} button-small" data-pay-debt="${escapeHtml(debt.id)}" ${balance > 0 ? '' : 'disabled'}>${balance > 0 ? 'To‘lov' : 'Yopildi'}</button></article>`;
  }).join('') : '<div class="empty-state">Hozircha nasiya yozuvi yo‘q. Yangi nasiyani shu sahifadan qo‘shishingiz mumkin.</div>';
  return `${pageHeading('Nasiya hisob-kitobi', 'Mijozlarning qarzlari va qisman to‘lovlarini kuzating.', '')}
    <section class="metric-grid credit-metrics"><article class="metric-card"><div class="metric-top">Jami qaytarilishi kerak <span class="metric-icon">◷</span></div><div class="metric-value">${shortMoney(totalOwed)}</div><span class="metric-change neutral">So‘m ekvivalentida</span></article><article class="metric-card"><div class="metric-top">Ochiq nasiya <span class="metric-icon">♙</span></div><div class="metric-value">${openDebts.length}</div><span class="metric-change neutral">Mijoz hisoblari</span></article></section>
    <div class="credit-layout"><section class="panel"><div class="panel-heading"><div><h3>Nasiya qo‘shish</h3><p>Mijozning ma’lumotlari va qarz miqdorini kiriting.</p></div></div><div class="debt-form"><label class="form-field">Ismi<input class="form-input" id="debt-customer-first-name" maxlength="40" placeholder="Ismi"></label><label class="form-field">Familiyasi<input class="form-input" id="debt-customer-last-name" maxlength="40" placeholder="Familiyasi"></label><label class="form-field">Telefon raqami<input class="form-input" id="debt-customer-phone" type="tel" inputmode="tel" placeholder="+998 90 123 45 67"></label><label class="form-field">Qarz miqdori<input class="form-input" id="debt-amount" type="number" min="0.01" step="0.01" placeholder="0"></label><label class="form-field">Valyuta<select class="form-input" id="debt-currency"><option value="UZS">So‘m (UZS)</option><option value="USD">Dollar (USD)</option></select></label><button class="button button-primary" id="save-debt">Nasiya yozish</button></div><p class="cart-rate-note">Dollar qarzi amaldagi ${shortMoney(state.exchangeRate)} so‘m kursida hisoblanadi.</p></section>
    <section class="panel debt-list-panel"><div class="panel-heading"><div><h3>Mijozlar nasiya ro‘yxati</h3><p>${state.debts.length} ta yozuv</p></div></div><div class="debt-list">${rows}</div></section></div>`;
}

function currencyView() {
  return `${pageHeading('Dollar boshqaruvi', 'USD kursini belgilang — dollardagi mahsulotlar va nasiyalar shu kursda so‘mga hisoblanadi.', '')}
    <div class="currency-layout"><section class="panel currency-card"><div class="currency-symbol">$</div><p class="eyebrow">ASOSIY VALYUTA</p><h2>Dollar kursi</h2><p class="heading-subtitle">Kursni o‘zingiz yangilang. Qiymat ushbu qurilmada saqlanadi.</p><label class="form-field currency-rate-field" for="exchange-rate-input">1 AQSh dollari (USD) = <span><input class="form-input" id="exchange-rate-input" type="number" min="1" step="1" value="${state.exchangeRate}"> so‘m</span></label><button class="button button-primary" id="save-exchange-rate">Kursni saqlash</button></section>
    <aside class="panel conversion-card"><p class="eyebrow">TEZKOR HISOB</p><h3>Joriy kurs bo‘yicha</h3><div class="conversion-row"><span>$1 USD</span><strong>${money(state.exchangeRate)}</strong></div><div class="conversion-row"><span>$10 USD</span><strong>${money(state.exchangeRate * 10)}</strong></div><div class="conversion-row"><span>$100 USD</span><strong>${money(state.exchangeRate * 100)}</strong></div><p class="cart-rate-note">Mahsulot qo‘shishda USD tanlasangiz, kassada jami so‘mga o‘giriladi.</p></aside></div>`;
}

function setupView() {
  const colorControls = [
    ['page', 'Sahifa foni'],
    ['topbar', 'Yuqori panel'],
    ['surface', 'Yon menyu va kartalar'],
    ['accent', 'Tugmalar va belgilashlar'],
    ['text', 'Matn']
  ];
  return `${pageHeading('Do‘koningizni sozlang', 'Savdo sahifasi va boshqaruv paneli do‘koningizga moslashadi.', '')}
    <div class="setup-layout"><section class="setup-card"><h3>Do‘kon ma’lumotlari</h3><p class="setup-description">Sayt ko‘rinishining ranglarini shu yerdan sozlang.</p>
      <div class="form-group"><label for="store-name-input">Do‘kon nomi</label><input id="store-name-input" class="form-input" maxlength="40" value="${escapeHtml(state.storeName)}" placeholder="Masalan, Baraka Market"><small class="form-help">Bu nom boshqaruv paneli va do‘kon sahifasida ko‘rinadi.</small></div>
      <div class="form-group"><label>Do‘kon boshqaruvi va orqa fon rangi</label><div class="background-options">${Object.entries(backgroundThemes).map(([key, theme]) => `<button class="background-option ${key === state.background ? 'selected' : ''}" data-background="${key}" aria-label="${theme.name} fon" title="${theme.name}"><span style="background:${theme.page}"></span><small>${theme.name}</small></button>`).join('')}</div></div>
      <div class="form-group"><label>Sayt ranglari</label><div class="theme-color-grid">${colorControls.map(([key, label]) => {
        const pageControl = key === 'page';
        const pickerId = pageControl ? 'custom-background-input' : `theme-${key}-picker`;
        const hexId = pageControl ? 'background-hex-input' : `theme-${key}-hex`;
        return `<div class="theme-color-control"><label for="${pickerId}">${label}</label><div class="theme-color-inputs"><input id="${pickerId}" class="theme-color-picker" data-color-key="${key}" type="color" value="${state.colors[key]}" aria-label="${label} rangini tanlash"><input id="${hexId}" class="form-input theme-color-hex ${pageControl ? 'background-hex-input' : ''}" data-color-key="${key}" value="${state.colors[key].toUpperCase()}" maxlength="7" placeholder="#RRGGBB" aria-label="${label} HEX kodi"></div></div>`;
      }).join('')}</div><small class="form-help" id="background-hex-help">Fon, panel, tugma va matn ranglari alohida o‘zgartiriladi; barcha sahifalarda qo‘llanadi.</small></div>
      <div class="setup-actions"><button class="button button-secondary" id="cancel-settings">Bekor qilish</button><button class="button button-primary" id="save-settings">O‘zgarishlarni saqlash</button></div>
    </section><aside><section class="setup-card theme-preview"><div class="preview-color"><div class="preview-window"><div class="preview-brand"><span class="preview-dot"></span><span id="preview-name">${escapeHtml(state.storeName)}</span></div><div class="preview-lines"><i></i><i></i><i></i></div></div></div><div class="preview-copy"><strong id="preview-type">${currentType().name}</strong><p id="preview-intro">${currentType().intro}</p><div class="preview-products"><i></i><i></i><i></i></div></div></section><div class="preview-note"><span>✦</span><div><strong>Har do‘kon uchun o‘ziga xos ko‘rinish</strong><br>Parfyumeriyaga nafis tuslar, texnikaga zamonaviy ranglar — tanlovingizga mos tema avtomatik qo‘llanadi.</div></div></aside></div>`;
}

function render() {
  applyTheme();
  const content = document.getElementById('page-content');
  content.innerHTML = ({
    dashboard: dashboardView, storefront: storefrontView, pos: posView,
    credit: creditView, currency: currencyView, setup: setupView
  }[state.view] || dashboardView)();
  document.querySelectorAll('.nav-link').forEach(button => button.classList.toggle('active', button.dataset.view === state.view));
  const today = new Date();
  const weekdays = ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];
  const months = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
  document.getElementById('today-label').textContent = `${weekdays[today.getDay()]}, ${today.getDate()}-${months[today.getMonth()]}`;
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

function setThemeColor(key, value) {
  const color = normalizeHexColor(value);
  const hexInput = document.getElementById(key === 'page' ? 'background-hex-input' : `theme-${key}-hex`);
  const picker = document.getElementById(key === 'page' ? 'custom-background-input' : `theme-${key}-picker`);
  if (!color) {
    if (hexInput) hexInput.classList.add('invalid');
    return false;
  }
  state.colors[key] = color;
  if (key === 'page') {
    state.background = color;
    document.querySelectorAll('.background-option').forEach(button => {
      button.classList.toggle('selected', button.dataset.background === color);
    });
  }
  if (picker) picker.value = color;
  if (hexInput) {
    hexInput.value = color.toUpperCase();
    hexInput.classList.remove('invalid');
  }
  applyTheme();
  return true;
}

function addToCart(id) {
  const existing = state.cart.find(item => item.id === id);
  if (existing) existing.quantity += 1;
  else state.cart.push({ id, quantity: 1 });
  render();
}

document.addEventListener('click', event => {
  const target = event.target.closest('button');
  if (!target) return;
  if (target.dataset.view) {
    state.view = target.dataset.view;
    state.search = '';
    state.category = 'Hammasi';
    document.getElementById('sidebar').classList.remove('open');
    render();
    return;
  }
  if (target.id === 'mobile-menu') {
    document.getElementById('sidebar').classList.toggle('open');
    return;
  }
  if (target.dataset.type) {
    if (state.type !== target.dataset.type && state.cart.length) {
      state.cart = [];
      showToast('Do‘kon turi o‘zgardi — savat tozalandi.');
    }
    state.type = target.dataset.type;
    render();
    return;
  }
  if (target.dataset.background) {
    state.background = target.dataset.background;
    const theme = getBackgroundTheme(state.background);
    state.colors.page = theme.page;
    state.colors.topbar = theme.topbar;
    state.colors.surface = tintColor(theme.page, 0.78);
    render();
    return;
  }
  if (target.dataset.category) {
    state.category = target.dataset.category;
    render();
    return;
  }
  if (target.dataset.add !== undefined) {
    addToCart(target.dataset.add);
    return;
  }
  if (target.dataset.qty !== undefined) {
    const item = state.cart.find(row => row.id === target.dataset.qty);
    if (item) {
      item.quantity += Number(target.dataset.change);
      if (item.quantity <= 0) state.cart = state.cart.filter(row => row !== item);
      render();
    }
    return;
  }
  if (target.id === 'save-settings') {
    const invalidColorInput = Array.from(document.querySelectorAll('.theme-color-hex')).find(input =>
      !setThemeColor(input.dataset.colorKey, input.value)
    );
    if (invalidColorInput) {
      showToast('Barcha ranglarni to‘g‘ri HEX formatida kiriting.');
      invalidColorInput.focus();
      return;
    }
    const input = document.getElementById('store-name-input');
    state.storeName = input.value.trim() || 'Mening do‘konim';
    const savedSuccessfully = saveSettings();
    state.committedType = state.type;
    state.committedStoreName = state.storeName;
    state.committedBackground = state.background;
    state.committedColors = { ...state.colors };
    state.view = 'dashboard';
    render();
    showToast(savedSuccessfully
      ? 'Do‘kon sozlamalari saqlandi.'
      : 'Sozlamalar bu qurilmada saqlanmadi. Brauzer xotirasini tekshiring.');
    return;
  }
  if (target.id === 'cancel-settings') {
    state.type = state.committedType;
    state.storeName = state.committedStoreName;
    state.background = state.committedBackground;
    state.colors = { ...state.committedColors };
    state.view = 'dashboard';
    render();
    return;
  }
  if (target.id === 'toggle-product-form') {
    state.showProductForm = !state.showProductForm;
    render();
    return;
  }
  if (target.id === 'save-product') {
    const name = document.getElementById('new-product-name').value.trim();
    const costPrice = Number(document.getElementById('new-product-cost').value);
    const price = Number(document.getElementById('new-product-price').value);
    const stock = Number(document.getElementById('new-product-stock').value);
    if (!name || !Number.isFinite(costPrice) || costPrice < 0 ||
      !Number.isFinite(price) || price <= 0 || price < costPrice ||
      !Number.isInteger(stock) || stock < 0) {
      showToast('Mahsulot nomi, tannarx va sotuv narxini to‘g‘ri kiriting.');
      return;
    }
    state.customProducts.push({
      id: `custom-${Date.now()}-${state.customProducts.length}`,
      storeType: state.type,
      name,
      category: document.getElementById('new-product-category').value.trim() || 'Boshqa',
      costPrice,
      price,
      currency: document.getElementById('new-product-currency').value,
      stock,
      icon: document.getElementById('new-product-icon').value.trim() || '📦'
    });
    const savedSuccessfully = saveBusinessData();
    state.showProductForm = false;
    render();
    showToast(savedSuccessfully
      ? 'Mahsulot qo‘shildi.'
      : 'Mahsulot qo‘shildi, lekin bu qurilmada saqlanmadi.');
    return;
  }
  if (target.id === 'save-debt') {
    const firstName = document.getElementById('debt-customer-first-name').value.trim();
    const lastName = document.getElementById('debt-customer-last-name').value.trim();
    const phone = normalizePhone(document.getElementById('debt-customer-phone').value);
    const amount = Number(document.getElementById('debt-amount').value);
    if (!firstName || !lastName || phone.length < 9 || !Number.isFinite(amount) || amount <= 0) {
      showToast('Ism, familiya, to‘g‘ri telefon raqami va musbat qarz miqdorini kiriting.');
      return;
    }
    state.debts.push({
      id: `debt-${Date.now()}-${state.debts.length}`,
      name: `${firstName} ${lastName}`,
      firstName,
      lastName,
      phone,
      amount,
      paid: 0,
      currency: document.getElementById('debt-currency').value,
      createdAt: new Date().toISOString()
    });
    const savedSuccessfully = saveBusinessData();
    render();
    showToast(savedSuccessfully ? 'Nasiya ro‘yxatga qo‘shildi.' : 'Nasiya qo‘shildi, lekin saqlanmadi.');
    return;
  }
  if (target.dataset.payDebt) {
    state.payingDebtId = target.dataset.payDebt;
    render();
    return;
  }
  if (target.dataset.confirmPayment) {
    const debt = state.debts.find(item => item.id === target.dataset.confirmPayment);
    const payment = Number(document.getElementById('debt-payment-amount').value);
    if (!debt || !Number.isFinite(payment) || payment <= 0 || payment > debtBalance(debt)) {
      showToast('To‘lov miqdorini qolgan qarzdan oshirmasdan kiriting.');
      return;
    }
    debt.paid = Math.min(debt.amount, Math.round((debt.paid + payment) * 100) / 100);
    state.payingDebtId = null;
    const savedSuccessfully = saveBusinessData();
    render();
    showToast(savedSuccessfully ? 'To‘lov qayd etildi.' : 'To‘lov qayd etildi, lekin saqlanmadi.');
    return;
  }
  if (target.hasAttribute('data-cancel-payment')) {
    state.payingDebtId = null;
    render();
    return;
  }
  if (target.id === 'save-exchange-rate') {
    const rate = Number(document.getElementById('exchange-rate-input').value);
    if (!Number.isFinite(rate) || rate <= 0) {
      showToast('Dollar kursini musbat son bilan kiriting.');
      return;
    }
    state.exchangeRate = rate;
    const savedSuccessfully = saveBusinessData();
    render();
    showToast(savedSuccessfully ? 'Dollar kursi yangilandi.' : 'Kurs yangilandi, lekin saqlanmadi.');
    return;
  }
  if (target.hasAttribute('data-checkout')) {
    if (!state.cart.length) return;
    let creditSaved = true;
    if (document.getElementById('payment-method').value === 'credit') {
      const firstNameInput = document.getElementById('customer-first-name');
      const lastNameInput = document.getElementById('customer-last-name');
      const phoneInput = document.getElementById('customer-phone');
      const firstName = firstNameInput.value.trim();
      const lastName = lastNameInput.value.trim();
      const phone = normalizePhone(phoneInput.value);
      if (!firstName || !lastName || phone.length < 9) {
        showToast('Nasiya uchun ism, familiya va to‘g‘ri telefon raqamini kiriting.');
        (!firstName ? firstNameInput : !lastName ? lastNameInput : phoneInput).focus();
        return;
      }
      const total = state.cart.reduce((sum, item) => {
        const product = products().find(row => row.id === item.id);
        return product ? sum + toUZS(product.price, product.currency) * item.quantity : sum;
      }, 0);
      state.debts.push({
        id: `debt-${Date.now()}-${state.debts.length}`,
        name: `${firstName} ${lastName}`,
        firstName,
        lastName,
        phone,
        amount: Math.round(total * 100) / 100,
        paid: 0,
        currency: 'UZS',
        createdAt: new Date().toISOString()
      });
      creditSaved = saveBusinessData();
    }
    state.cart = [];
    render();
    showToast(creditSaved
      ? 'Savdo muvaffaqiyatli yakunlandi.'
      : 'Savdo yakunlandi, lekin nasiya bu qurilmada saqlanmadi.');
  }
});

document.addEventListener('input', event => {
  if (event.target.id === 'product-search') {
    const cursor = event.target.selectionStart;
    state.search = event.target.value;
    const content = document.getElementById('page-content');
    if (state.view === 'storefront') {
      const grid = content.querySelector('.product-grid');
      if (grid) grid.innerHTML = productCards();
    } else if (state.view === 'pos') {
      const grid = content.querySelector('.pos-product-grid');
      if (grid) grid.innerHTML = productCards(true);
    }
    const input = document.getElementById('product-search');
    input.focus();
    input.setSelectionRange(cursor, cursor);
  }
  if (event.target.id === 'store-name-input') {
    const preview = document.getElementById('preview-name');
    if (preview) preview.textContent = event.target.value || 'Mening do‘konim';
  }
  if (event.target.matches('.theme-color-picker, .theme-color-hex')) {
    setThemeColor(event.target.dataset.colorKey, event.target.value);
  }
});

document.addEventListener('change', event => {
  if (event.target.id === 'store-name-input') {
    const preview = document.getElementById('preview-name');
    if (preview) preview.textContent = event.target.value || 'Mening do‘konim';
  }
  if (event.target.matches('.theme-color-picker, .theme-color-hex')) {
    setThemeColor(event.target.dataset.colorKey, event.target.value);
  }
});

const loginTab = document.getElementById('login-tab');
const registerTab = document.getElementById('register-tab');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const authError = document.getElementById('auth-error');

function setAuthTab(register) {
  loginTab.classList.toggle('active', !register);
  registerTab.classList.toggle('active', register);
  loginForm.hidden = register;
  registerForm.hidden = !register;
  authError.textContent = '';
}

loginTab.addEventListener('click', () => setAuthTab(false));
registerTab.addEventListener('click', () => setAuthTab(true));

loginForm.addEventListener('submit', event => {
  event.preventDefault();
  const phone = normalizePhone(document.getElementById('login-phone').value);
  const password = document.getElementById('login-password').value;
  const account = readAccounts().find(item => normalizePhone(item.phone) === phone);
  if (!account || account.password !== password) {
    authError.textContent = 'Telefon raqam yoki parol noto‘g‘ri.';
    return;
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify(account));
  window.location.reload();
});

registerForm.addEventListener('submit', event => {
  event.preventDefault();
  const account = {
    storeName: document.getElementById('register-store').value.trim(),
    storeType: document.getElementById('register-store-type').value,
    firstName: document.getElementById('register-first-name').value.trim(),
    lastName: document.getElementById('register-last-name').value.trim(),
    phone: normalizePhone(document.getElementById('register-phone').value),
    password: document.getElementById('register-password').value
  };
  if (!account.storeName || !account.firstName || !account.lastName || account.phone.length < 9 || account.password.length < 6) {
    authError.textContent = 'Barcha maydonlarni to‘ldiring va parol kamida 6 belgidan iborat bo‘lsin.';
    return;
  }
  const accounts = readAccounts();
  if (accounts.some(item => normalizePhone(item.phone) === account.phone)) {
    authError.textContent = 'Bu telefon raqami bilan hisob mavjud.';
    return;
  }
  accounts.push(account);
  saveAccounts(accounts);
  localStorage.setItem(SESSION_KEY, JSON.stringify(account));
  window.location.reload();
});

const profileButton = document.getElementById('profile-button');
if (profileButton) {
  profileButton.addEventListener('click', () => {
    localStorage.removeItem(SESSION_KEY);
    window.location.reload();
  });
}

if (session) {
  document.body.classList.add('authenticated');
  const profileName = document.getElementById('profile-name');
  const profileAvatar = document.getElementById('profile-avatar');
  if (profileName) profileName.textContent = `${session.firstName || ''} ${session.lastName || ''}`.trim() || 'Do‘kon egasi';
  if (profileAvatar) profileAvatar.textContent = (session.firstName || 'M').charAt(0).toUpperCase();
} else {
  document.body.classList.remove('authenticated');
}

render();
