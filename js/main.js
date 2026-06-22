/* =============================================
   100 HP RESTAURANT - MAIN JS
   ============================================= */

let currentLang = 'es';
let menuData = null;

const i18n = {
  es: {
    heroTitle: 'EL ÚNICO RESTAURANTE VEGANO EN EL MUNDO DISEÑADO PARA CARNÍVOROS',
    heroSubtitle: 'Engañamos Carnívoros',
    heroBtn: 'Ver Menú',
    menuTitle: 'Nuestro <span>Menú</span>',
    filterAll: 'Todo',
    langBtn: '🌐 English',
    footer: '© 2026 Cien Por Ciento HP · Puerto Rico',
    priceAsk: 'Consultar',
    slogan: 'Engañamos Carnívoros',
  },
  en: {
    heroTitle: 'THE ONLY VEGAN RESTAURANT IN THE WORLD DESIGNED FOR CARNIVORES',
    heroSubtitle: 'We Fool Carnivores',
    heroBtn: 'View Menu',
    menuTitle: 'Our <span>Menu</span>',
    filterAll: 'All',
    langBtn: '🌐 Español',
    footer: '© 2026 Cien Por Ciento HP · Puerto Rico',
    priceAsk: 'Ask us',
    slogan: 'We Fool Carnivores',
  }
};

// Category icons map
const categoryIcons = {
  default: '🍽️',
  'PA\' PICAR HP': '🍟', 'TO SNACK ON HP': '🍟',
  'EMPANADILLAS': '🥟', 'TURNOVERS': '🥟',
  'COMIDA CRIOLLA HP': '🍛', 'CREOLE FOOD HP': '🍛',
  'AGUACATES RELLENOS': '🥑', 'STUFFED AVOCADOS': '🥑',
  'MAJADO DE AMARILLO': '🍌', 'MASHED SWEET PLANTAINS': '🍌',
  'MOFONGOS': '🫙', 'MOFONGO': '🫙',
  'BURGERS HP': '🍔',
  'SALSAS': '🧃', 'SAUCES': '🧃',
  'SANDWICHES Y WRAPS HP': '🌯', 'SANDWICHES & WRAPS HP': '🌯',
  'LO MÁS PEGAO\'': '⭐', 'FUNKY FAVORITES': '⭐',
  'SIDES HP': '🥗',
  'COMIDA ASIÁTICA HP': '🍜', 'ASIAN FOOD HP': '🍜',
  'MEXICANO HP': '🌮', 'MEXICAN HP': '🌮',
  'MARTES DE TACOS': '🌮', 'TACO TUESDAY': '🌮',
  'HP KIDS': '👶',
  'PA\' BEBER - CAFÉ': '☕', 'COFFEE': '☕',
  'PA\' BEBER - AGUA': '💧', 'WATER & REFRESHERS': '💧',
  'PA\' BEBER - JUGOS': '🍹', 'JUICES': '🍹',
  'PA\' BEBER - BATIDAS': '🥤', 'MILKSHAKES': '🥤',
  'PA\' BEBER - REFRESCOS': '🥃', 'SODAS': '🥃',
  'CERVEZAS': '🍺', 'BEER': '🍺',
  'SANGRÍA': '🍷',
  'MOJITOS': '🍸',
  'MEGA MOJITOS': '🍸',
  'MARGARITAS': '🍹',
  'MEZCALITAS': '🥃',
  'COCKTAILS': '🍸', 'COCKTAIL': '🍸',
};

async function loadMenu(lang) {
  const file = lang === 'es' ? 'data/menu-es.json' : 'data/menu-en.json';
  const res = await fetch(file);
  return res.json();
}

function buildFilters(categories) {
  const bar = document.getElementById('filterBar');
  bar.innerHTML = '';
  const t = i18n[currentLang];

  const allBtn = document.createElement('button');
  allBtn.className = 'filter-btn active';
  allBtn.textContent = t.filterAll;
  allBtn.onclick = () => filterCategory(null, allBtn);
  bar.appendChild(allBtn);

  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'filter-btn';
    const icon = categoryIcons[cat] || categoryIcons.default;
    btn.textContent = `${icon} ${cat}`;
    btn.onclick = () => filterCategory(cat, btn);
    bar.appendChild(btn);
  });
}

function filterCategory(cat, clickedBtn) {
  // Update active button
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  clickedBtn.classList.add('active');

  // Show/hide blocks
  document.querySelectorAll('.category-block').forEach(block => {
    if (!cat || block.dataset.category === cat) {
      block.style.display = '';
    } else {
      block.style.display = 'none';
    }
  });
}

function buildMenuCard(item) {
  const price = item.precio === 0
    ? `<span class="card-price free">${i18n[currentLang].priceAsk}</span>`
    : `<span class="card-price">$${item.precio.toFixed(2)}</span>`;

  const imgSrc = item.imagen || item.image || '';
  const imgHtml = imgSrc
    ? `<img src="${imgSrc}" alt="${item.nombre}" loading="lazy" />`
    : `<img src="https://loremflickr.com/300/200/food?lock=${item.id}" alt="${item.nombre}" loading="lazy" style="width: 100%; height: 100%; object-fit: cover;" />`;

  return `
    <div class="menu-card">
      <div class="card-img-wrap">${imgHtml}</div>
      <div class="card-body">
        <div>
          <p class="card-name">${item.nombre}</p>
          <p class="card-desc">${item.descripcion}</p>
        </div>
        <div class="card-footer">${price}</div>
      </div>
    </div>`;
}

function renderMenu(data) {
  const container = document.getElementById('menuContainer');
  container.innerHTML = '';

  const categories = data.menu.map(c => c.categoria);
  buildFilters(categories);

  data.menu.forEach(cat => {
    const icon = categoryIcons[cat.categoria] || categoryIcons.default;
    const block = document.createElement('div');
    block.className = 'category-block';
    block.dataset.category = cat.categoria;

    block.innerHTML = `
      <h3 class="category-title">${icon} ${cat.categoria}</h3>
      <div class="menu-grid">
        ${cat.platos.map(buildMenuCard).join('')}
      </div>`;

    container.appendChild(block);
  });
}

function updateStaticText() {
  const t = i18n[currentLang];
  document.getElementById('heroTitle').textContent = t.heroTitle;
  document.getElementById('heroSubtitle').textContent = t.heroSubtitle;
  document.getElementById('heroBtn').textContent = t.heroBtn;
  document.getElementById('menuTitle').innerHTML = t.menuTitle;
  document.getElementById('langToggle').textContent = t.langBtn;
  document.getElementById('slogan').textContent = t.slogan;
  document.getElementById('footerText').textContent = t.footer;
  document.documentElement.lang = currentLang;
}

async function toggleLanguage() {
  currentLang = currentLang === 'es' ? 'en' : 'es';
  updateStaticText();
  const data = await loadMenu(currentLang);
  menuData = data;
  renderMenu(data);
}

async function init() {
  updateStaticText();
  const data = await loadMenu(currentLang);
  menuData = data;
  renderMenu(data);
}

init();
