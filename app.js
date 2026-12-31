/* ============================================================================
   SABAN Food Court & Travel Lounge — v7 Warm Hospitality Application
   Drives all sections from window.SABAN_CONFIG (saban-config.js), including
   the 4-card Bestsellers Spotlight, 33-dish Order View & Printed Menu Sheet,
   split Google Reviews summary, dual contact cards & WhatsApp Order Bag.
   ============================================================================ */

(function () {
  'use strict';

  const cfg = window.SABAN_CONFIG;
  if (!cfg) {
    console.error('SABAN_CONFIG missing. Ensure saban-config.js loads before app.js.');
    return;
  }

  const LANG_KEY = 'saban_lang';
  const CART_KEY = 'saban_cart_v2';
  const BESTSELLER_IDS = [
    'loaded-fries',
    'chicken-cheese-burger',
    'chicken-sandwich',
    'lime-cheese-bread-omelette'
  ];

  let currentLang = safeGetStorage(LANG_KEY) === 'ta' ? 'ta' : 'en';
  let activeCategory = 'all';
  let activeMenuView = 'cards';
  let vegOnly = false;
  let cart = loadCart();
  let selectedSize = {};
  let lightboxIndex = 0;

  function safeGetStorage(key) {
    try { return window.localStorage.getItem(key); } catch (_) { return null; }
  }
  function safeSetStorage(key, val) {
    try { window.localStorage.setItem(key, val); } catch (_) { /* ignore */ }
  }
  function loadCart() {
    try {
      const raw = window.localStorage.getItem(CART_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_) {
      return {};
    }
  }
  function saveCart() {
    safeSetStorage(CART_KEY, JSON.stringify(cart));
  }
  function t(obj) {
    if (obj == null) return '';
    if (typeof obj === 'string') return obj;
    return obj[currentLang] || obj.en || '';
  }
  function ui(key) {
    return (cfg.ui[currentLang] && cfg.ui[currentLang][key]) || (cfg.ui.en && cfg.ui.en[key]) || key;
  }
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
  function formatCurrency(amount) {
    return '₹' + Number(amount || 0).toLocaleString('en-IN');
  }
  function cleanWaDigits(phone) {
    return String(phone || '').replace(/[^\d]/g, '');
  }
  function cleanTelHref(phone) {
    return 'tel:' + String(phone || '').replace(/[^\d+]/g, '');
  }
  function getMenuById(id) {
    return cfg.menuItems.find((m) => m.id === id);
  }
  function formatItemCount(count) {
    if (currentLang === 'ta') return `${count} ${ui('board_items_word')}`;
    return `${count} ${count === 1 ? 'item' : 'items'}`;
  }
  function resolveCartKey(cartKey) {
    const [itemId, sizeId] = String(cartKey).split('::');
    const item = getMenuById(itemId);
    if (!item) return null;
    if (sizeId && item.sizes) {
      const sizeObj = item.sizes.find((s) => s.id === sizeId);
      if (sizeObj) {
        return {
          item,
          size: sizeObj,
          unitPrice: sizeObj.price,
          labelEn: `${item.name.en} (${sizeObj.label.en})`,
          label: `${t(item.name)} (${t(sizeObj.label)})`
        };
      }
    }
    return {
      item,
      size: null,
      unitPrice: item.price,
      labelEn: item.name.en,
      label: t(item.name)
    };
  }
  function activeKeyForItem(item) {
    if (item.sizes && item.sizes.length) {
      const chosen = selectedSize[item.id] || item.sizes[0].id;
      return `${item.id}::${chosen}`;
    }
    return item.id;
  }
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove('is-show'), 2400);
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;

    document.querySelectorAll('.lang-toggle__btn').forEach((btn) => {
      const isActive = btn.dataset.lang === currentLang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = ui(key);
      if (val) {
        if (val.includes('<strong>') || val.includes('<code>')) el.innerHTML = val;
        else el.textContent = val;
      }
    });

    const heroKicker = document.getElementById('hero-kicker');
    if (heroKicker) {
      heroKicker.textContent = currentLang === 'ta'
        ? 'NH-79 · சேலம்–சென்னை நெடுஞ்சாலை · தேவியாக்குறிச்சி'
        : 'NH-79 · Salem–Chennai Highway · Deviakurichi';
    }
    const heroTitle = document.getElementById('hero-title');
    if (heroTitle) {
      heroTitle.innerHTML = currentLang === 'ta'
        ? 'நல்ல உணவு, சூடான காபி &amp; <em>இனிமையான ஓய்வு.</em>'
        : 'Good food, warm coffee &amp; a <em>restful stop.</em>';
    }
    const heroDesc = document.getElementById('hero-desc');
    if (heroDesc) {
      heroDesc.textContent = currentLang === 'ta'
        ? 'தலைவாசல் வட்டாட்சியர் அலுவலகம் எதிரில் NH-79. ஒரே கூரையில் சபன் கஃபே, நாகூர் பிரியாணி, இட்லி இல்லம் — ஸ்லீப்பிங் பாட்ஸ் & இலவச பார்க்கிங் வசதியுடன்.'
        : 'Opposite Thalaivasal Taluk Office on NH-79. Three counters under one roof — SABAN Café, Nagur Biryani, and Idli Illam — with Sleeping Pods and free highway parking.';
    }

    document.getElementById('hero-rating-text').textContent = t(cfg.business.ratingPillText);
    document.getElementById('strip-hours-val').textContent = t(cfg.business.hoursShort);
    document.getElementById('strip-loc-val').textContent = currentLang === 'ta' ? 'தலைவாசல் தாலுகா அலுவலகம் எதிரில்' : 'Opp. Thalaivasal Taluk Office';
    document.getElementById('strip-perk-val').textContent = currentLang === 'ta' ? 'ஸ்லீப்பிங் பாட்ஸ் & இலவச பார்க்கிங்' : 'Sleeping Pods & Free Parking';

    document.getElementById('drawer-hours-meta').textContent = t(cfg.business.hoursShort);
    document.getElementById('footer-address').textContent = t(cfg.business.address);
    document.getElementById('footer-hours').textContent = t(cfg.business.hoursFull);
    document.getElementById('footer-phone').textContent = cfg.business.phoneDisplay;

    const mapsUrl = cfg.business.googleMapsUrl;
    const cafeUrl = cfg.sisterCafe.googleMapsUrl || mapsUrl;
    const telHref = cleanTelHref(cfg.business.phoneRaw);

    ['nav-map-btn', 'hero-directions-btn', 'drawer-directions-link', 'map-fallback-btn', 'google-reviews-btn', 'footer-fc-link', 'mobile-bar-dir']
      .forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.href = mapsUrl;
      });
    document.getElementById('footer-cafe-link').href = cafeUrl;
    document.getElementById('mobile-bar-call').href = telHref;

    // Localized placeholders
    document.getElementById('grp-name').placeholder = currentLang === 'ta' ? 'எ.கா. கார்த்திக் / குழு தலைவர்' : 'e.g. Karthik / Tour Lead';
    document.getElementById('grp-eta').placeholder = currentLang === 'ta' ? 'எ.கா. இன்று மதியம் 1:30' : 'e.g. Today, 1:30 PM';
    document.getElementById('grp-notes').placeholder = currentLang === 'ta' ? 'குழந்தைகள் இருக்கை, பேருந்து பார்க்கிங், ஸ்லீப்பிங் பாட்ஸ்...' : 'Kids seating, bus parking, Sleeping Pods inquiry...';
    document.getElementById('cart-cust-name').placeholder = currentLang === 'ta' ? 'உங்கள் பெயர் (பார்சல் / இருக்கைக்கு)' : 'Name for pickup / table';

    renderOutlets();
    renderAmenities();
    renderBestsellers();
    renderMenuTabs();
    renderMenuGrid();
    renderMenuBoard();
    applyMenuView();
    renderStorySpots();
    renderGallery();
    renderHighlights();
    renderGroupPerks();
    renderContactCards();
    renderFaq();
    updateCartUI();
    updateJsonLd();
  }

  function renderOutlets() {
    const grid = document.getElementById('outlets-grid');
    if (!grid || !cfg.outlets) return;
    grid.innerHTML = cfg.outlets.map((o) => `
      <article class="outlet-card">
        <div class="outlet-card__media">
          <img src="${escapeHtml(o.image)}" alt="${escapeHtml(t(o.name))}" loading="lazy" />
          <span class="outlet-card__badge">${escapeHtml(t(o.badge))}</span>
        </div>
        <div class="outlet-card__body">
          <h3 class="outlet-card__title">${escapeHtml(t(o.name))}</h3>
          <p class="outlet-card__desc">${escapeHtml(t(o.desc))}</p>
        </div>
      </article>
    `).join('');
  }

  function renderAmenities() {
    const grid = document.getElementById('amenities-grid');
    if (!grid) return;
    grid.innerHTML = cfg.amenities.map((a, i) => `
      <div class="amenity-item">
        <span class="amenity-item__num">0${i + 1}</span>
        <div>
          <h3 class="amenity-item__title">${escapeHtml(t(a.title))}</h3>
          <p class="amenity-item__desc">${escapeHtml(t(a.desc))}</p>
        </div>
      </div>
    `).join('');
  }

  function renderBestsellers() {
    const grid = document.getElementById('bestsellers-grid');
    if (!grid) return;
    const items = BESTSELLER_IDS.map((id) => getMenuById(id)).filter(Boolean);
    grid.innerHTML = items.map((item) => {
      const key = activeKeyForItem(item);
      const qty = cart[key] || 0;
      const dietClass = item.isVeg ? 'fssai-mark--veg' : 'fssai-mark--nonveg';
      const dietText = item.isVeg ? ui('diet_veg') : ui('diet_nonveg');
      const actionHtml = qty > 0
        ? `<div class="qty-control" data-id="${escapeHtml(key)}">
             <button type="button" data-action="dec" data-id="${escapeHtml(key)}" aria-label="Decrease quantity">−</button>
             <span>${qty}</span>
             <button type="button" data-action="inc" data-id="${escapeHtml(key)}" aria-label="Increase quantity">+</button>
           </div>`
        : `<button type="button" class="add-btn" data-action="add" data-id="${escapeHtml(key)}">+ ${escapeHtml(ui('btn_add'))}</button>`;
      return `
        <article class="best-card">
          <button type="button" class="best-card__media" data-menu-zoom="${escapeHtml(item.id)}" aria-label="View photo of ${escapeHtml(t(item.name))}">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(t(item.name))}" loading="lazy" />
            <span class="price-tag">${formatCurrency(item.price)}</span>
          </button>
          <div class="best-card__body">
            <div class="best-card__top">
              <span class="fssai-mark ${dietClass}" title="${escapeHtml(dietText)}" aria-label="${escapeHtml(dietText)}"></span>
              <span class="best-card__tag">${escapeHtml(item.badge ? t(item.badge) : 'Bestseller')}</span>
            </div>
            <h3 class="best-card__name">${escapeHtml(t(item.name))}</h3>
            <p class="best-card__desc">${escapeHtml(t(item.desc))}</p>
            <div class="best-card__foot">
              <span class="best-card__price">${formatCurrency(item.price)}</span>
              ${actionHtml}
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderMenuTabs() {
    const container = document.getElementById('menu-tabs');
    if (!container) return;
    container.innerHTML = cfg.menuCategories.map((cat) => {
      const active = cat.id === activeCategory;
      return `<button type="button" class="menu-tab${active ? ' is-active' : ''}" role="tab" aria-selected="${active}" data-cat="${escapeHtml(cat.id)}">${escapeHtml(t(cat.label))}</button>`;
    }).join('');
  }

  function renderMenuGrid() {
    const grid = document.getElementById('menu-grid');
    if (!grid) return;

    const filtered = cfg.menuItems.filter((item) => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      const matchVeg = !vegOnly || item.isVeg;
      return matchCat && matchVeg;
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="menu-empty">${escapeHtml(ui('menu_empty'))}</div>`;
      return;
    }

    grid.innerHTML = filtered.map((item) => {
      const key = activeKeyForItem(item);
      const qty = cart[key] || 0;
      const dietClass = item.isVeg ? 'fssai-mark--veg' : 'fssai-mark--nonveg';
      const dietText = item.isVeg ? ui('diet_veg') : ui('diet_nonveg');
      const badgeHtml = item.badge
        ? `<span class="dish-tag${item.badgeType === 'spice' ? ' dish-tag--spice' : ''}">${escapeHtml(t(item.badge))}</span>`
        : '';

      let activePrice = item.price;
      let priceBadge = formatCurrency(item.price);
      let sizeHtml = `<span class="menu-card__meta-note">${escapeHtml(dietText)}</span>`;
      if (item.sizes && item.sizes.length) {
        const currentSizeId = selectedSize[item.id] || item.sizes[0].id;
        const sizeObj = item.sizes.find((s) => s.id === currentSizeId) || item.sizes[0];
        activePrice = sizeObj.price;
        priceBadge = item.sizes.map((s) => formatCurrency(s.price)).join(' / ');
        sizeHtml = `<div class="size-select" role="group" aria-label="Choose size">${item.sizes.map((s) => `
          <button type="button" class="size-btn${s.id === sizeObj.id ? ' is-active' : ''}" data-size-item="${escapeHtml(item.id)}" data-size-id="${escapeHtml(s.id)}">${escapeHtml(t(s.label))} ${formatCurrency(s.price)}</button>
        `).join('')}</div>`;
      }

      const actionHtml = qty > 0
        ? `<div class="qty-control" data-id="${escapeHtml(key)}">
             <button type="button" data-action="dec" data-id="${escapeHtml(key)}" aria-label="Decrease quantity">−</button>
             <span>${qty}</span>
             <button type="button" data-action="inc" data-id="${escapeHtml(key)}" aria-label="Increase quantity">+</button>
           </div>`
        : `<button type="button" class="add-btn" data-action="add" data-id="${escapeHtml(key)}">+ ${escapeHtml(ui('btn_add'))}</button>`;

      return `
        <article class="menu-card">
          <div class="menu-card__main">
            <div class="menu-card__body">
              <div class="menu-card__head">
                <span class="fssai-mark ${dietClass}" title="${escapeHtml(dietText)}" aria-label="${escapeHtml(dietText)}"></span>
                <h3 class="menu-card__name">${escapeHtml(t(item.name))}</h3>
                ${badgeHtml}
              </div>
              <div class="menu-card__price">${formatCurrency(activePrice)}</div>
              <p class="menu-card__desc">${escapeHtml(t(item.desc))}</p>
            </div>
            <button type="button" class="menu-card__thumb" data-menu-zoom="${escapeHtml(item.id)}" aria-label="View photo of ${escapeHtml(t(item.name))}">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(t(item.name))}" loading="lazy" />
              <span class="price-tag">${escapeHtml(priceBadge)}</span>
            </button>
          </div>
          <div class="menu-card__foot">
            ${sizeHtml}
            ${actionHtml}
          </div>
        </article>
      `;
    }).join('');
  }

  function applyMenuView() {
    const isBoard = activeMenuView === 'board';
    document.querySelectorAll('.menu-view-btn').forEach((btn) => {
      const match = btn.dataset.menuView === activeMenuView;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-pressed', String(match));
    });
    document.getElementById('menu-tabs').hidden = isBoard;
    document.getElementById('menu-grid').hidden = isBoard;
    document.getElementById('menu-card-board').hidden = !isBoard;
  }

  function renderMenuBoard() {
    const board = document.getElementById('menu-card-board');
    if (!board) return;
    const cats = cfg.menuCategories.filter((c) => c.id !== 'all');
    const sectionsHtml = cats.map((cat) => {
      const items = cfg.menuItems.filter((item) => item.category === cat.id && (!vegOnly || item.isVeg));
      if (!items.length) return '';

      const rowsHtml = items.map((item) => {
        const key = activeKeyForItem(item);
        const qty = cart[key] || 0;
        const dietClass = item.isVeg ? 'fssai-mark--veg' : 'fssai-mark--nonveg';
        const dietText = item.isVeg ? ui('diet_veg') : ui('diet_nonveg');
        const priceText = item.sizes && item.sizes.length
          ? item.sizes.map((s) => formatCurrency(s.price)).join(' / ')
          : formatCurrency(item.price);
        const metaText = item.sizes && item.sizes.length
          ? item.sizes.map((s) => `${t(s.label)} ${formatCurrency(s.price)}`).join(' · ')
          : dietText;
        const badgeHtml = item.badge
          ? `<span class="dish-tag${item.badgeType === 'spice' ? ' dish-tag--spice' : ''}">${escapeHtml(t(item.badge))}</span>`
          : '';
        const actionHtml = qty > 0
          ? `<div class="qty-control" data-id="${escapeHtml(key)}">
               <button type="button" data-action="dec" data-id="${escapeHtml(key)}" aria-label="Decrease quantity">−</button>
               <span>${qty}</span>
               <button type="button" data-action="inc" data-id="${escapeHtml(key)}" aria-label="Increase quantity">+</button>
             </div>`
          : `<button type="button" class="sheet-item__add" data-action="add" data-id="${escapeHtml(key)}">+ ${escapeHtml(ui('btn_add'))}</button>`;

        return `
          <article class="sheet-item">
            <button type="button" class="sheet-item__thumb" data-menu-zoom="${escapeHtml(item.id)}" aria-label="View photo of ${escapeHtml(t(item.name))}">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(t(item.name))}" loading="lazy" />
              <span class="price-tag">${escapeHtml(priceText)}</span>
            </button>
            <div class="sheet-item__body">
              <div class="sheet-item__row">
                <span class="fssai-mark ${dietClass}" style="margin-top: 3px;" title="${escapeHtml(dietText)}" aria-label="${escapeHtml(dietText)}"></span>
                <h4 class="sheet-item__name">${escapeHtml(t(item.name))}</h4>
              </div>
              <p class="sheet-item__desc">${escapeHtml(t(item.desc))}</p>
              <div class="sheet-item__foot">
                <span class="sheet-item__tag-row">${escapeHtml(metaText)} ${badgeHtml}</span>
                ${actionHtml}
              </div>
            </div>
          </article>
        `;
      }).join('');

      return `
        <section class="menu-sheet__section">
          <div class="menu-sheet__cat-head">
            <h3 class="menu-sheet__cat-title">${escapeHtml(t(cat.label))}</h3>
            <span class="menu-sheet__cat-count">${escapeHtml(formatItemCount(items.length))}</span>
          </div>
          <div class="menu-sheet__grid">${rowsHtml}</div>
        </section>
      `;
    }).join('');

    board.innerHTML = `
      <header class="menu-sheet__head">
        <img src="assets/saban-logo.svg" alt="SABAN Cafe logo" class="menu-sheet__logo" width="74" height="74" />
        <h3 class="menu-sheet__title">SABAN Café</h3>
        <p class="menu-sheet__tagline">${escapeHtml(t(cfg.business.tagline))} · ${escapeHtml(cfg.business.signageTagline)}</p>
        <p class="menu-sheet__meta">${escapeHtml(cfg.business.phoneDisplay)} · ${escapeHtml(t(cfg.business.hoursShort))} · ${escapeHtml(ui('board_order_rule'))}</p>
      </header>
      ${sectionsHtml || `<div class="menu-empty">${escapeHtml(ui('menu_empty'))}</div>`}
      <footer class="menu-sheet__foot">
        <span>${escapeHtml(ui('board_footer_note'))}</span>
        <span>${escapeHtml(cfg.business.name)} · ${escapeHtml(cfg.business.plusCode)}</span>
      </footer>
    `;
  }

  function renderStorySpots() {
    const container = document.getElementById('story-spots');
    if (!container) return;
    const spots = [
      {
        label: t(cfg.business.spotLabel),
        title: cfg.business.name,
        desc: t(cfg.business.spotDesc),
        coords: `${cfg.business.coords.lat}, ${cfg.business.coords.lng} · ${cfg.business.plusCode}`,
        url: cfg.business.googleMapsUrl
      },
      {
        label: t(cfg.sisterCafe.spotLabel),
        title: cfg.sisterCafe.name,
        desc: t(cfg.sisterCafe.spotDesc),
        coords: `${cfg.sisterCafe.coords.lat}, ${cfg.sisterCafe.coords.lng} · ${cfg.sisterCafe.plusCode}`,
        url: cfg.sisterCafe.googleMapsUrl
      }
    ];
    container.innerHTML = spots.map((s) => `
      <div class="spot-row">
        <div>
          <div class="spot-row__label">${escapeHtml(s.label)}</div>
          <h3 class="spot-row__title">${escapeHtml(s.title)}</h3>
          <p class="spot-row__desc">${escapeHtml(s.desc)}</p>
          <div class="spot-row__coords">${escapeHtml(s.coords)}</div>
        </div>
        <a href="${escapeHtml(s.url)}" class="spot-row__link" target="_blank" rel="noopener">${escapeHtml(ui('btn_directions'))} ↗</a>
      </div>
    `).join('');
  }

  function renderGallery() {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;
    grid.innerHTML = cfg.gallery.map((g, i) => `
      <button type="button" class="gallery-item" data-lightbox-idx="${i}" aria-label="${escapeHtml(t(g.title))}">
        <div class="gallery-item__frame">
          <img src="${escapeHtml(g.src)}" alt="${escapeHtml(t(g.alt))}" loading="lazy" />
        </div>
        <div class="gallery-item__meta">
          <span class="gallery-item__caption">${escapeHtml(t(g.title))}</span>
          <span class="gallery-item__sub">${escapeHtml(t(g.sub))}</span>
        </div>
      </button>
    `).join('');
  }

  function renderHighlights() {
    const grid = document.getElementById('highlights-grid');
    if (!grid) return;
    grid.innerHTML = cfg.highlights.items.map((h) => {
      const starsStr = '★'.repeat(h.stars || 5) + '☆'.repeat(Math.max(0, 5 - (h.stars || 5)));
      return `
        <article class="review-card">
          <div class="review-card__head">
            <span class="review-stars" aria-label="${h.stars} out of 5 stars">${starsStr}</span>
            <span class="review-outlet">${escapeHtml(t(h.outlet))}</span>
          </div>
          <p class="review-card__text">${escapeHtml(t(h.text))}</p>
          <div class="review-author">${escapeHtml(h.author)}</div>
        </article>
      `;
    }).join('');
  }

  function renderGroupPerks() {
    const el = document.getElementById('group-perks');
    if (!el) return;
    el.innerHTML = cfg.groupPerks.map((p) => `
      <div class="group-note-row">
        <div class="group-note-row__title">${escapeHtml(t(p.title))}</div>
        <div class="group-note-row__desc">${escapeHtml(t(p.desc))}</div>
      </div>
    `).join('');
  }

  function renderContactCards() {
    const container = document.getElementById('contact-cards-grid');
    if (!container) return;
    const waDigits = cleanWaDigits(cfg.business.whatsappRaw);
    const waTextFc = encodeURIComponent(`Hello ${cfg.business.name}, I would like to confirm availability / order ahead.`);
    const waTextCafe = encodeURIComponent(`Hello SABAN Cafe, I have a quick inquiry.`);

    container.innerHTML = `
      <article class="contact-card">
        <div class="contact-card__head">
          <div>
            <h3 class="contact-card__title">${escapeHtml(cfg.business.name)}</h3>
            <p class="contact-card__sub">${escapeHtml(currentLang === 'ta' ? 'முதன்மை NH-79 நெடுஞ்சாலை நிறுத்தம்' : 'Flagship NH-79 Highway Stop')}</p>
          </div>
          <span class="contact-card__rating">4.0 ★ (34)</span>
        </div>
        <div class="contact-card__body">
          <div class="contact-row">
            <span class="contact-row__label">${escapeHtml(ui('loc_addr_label'))}</span>
            <div>
              <div class="contact-row__val">${escapeHtml(t(cfg.business.address))}</div>
              <div class="contact-row__hint">${escapeHtml(t(cfg.business.landmark))}</div>
            </div>
          </div>
          <div class="contact-row">
            <span class="contact-row__label">${escapeHtml(ui('loc_hours_label'))}</span>
            <div>
              <div class="contact-row__val">${escapeHtml(t(cfg.business.hoursFull))}</div>
              <div class="contact-row__hint">${escapeHtml(t(cfg.business.hoursNote))}</div>
            </div>
          </div>
          <div class="contact-row">
            <span class="contact-row__label">${escapeHtml(ui('loc_phone_label'))}</span>
            <div>
              <div class="contact-row__val tabular">${escapeHtml(cfg.business.phoneDisplay)}</div>
              <div class="contact-row__hint">${escapeHtml(t(cfg.business.phoneNote))}</div>
            </div>
          </div>
          <div class="contact-actions">
            <a href="${escapeHtml(cleanTelHref(cfg.business.phoneRaw))}" class="btn btn--dark btn--sm">${escapeHtml(ui('btn_call_now'))}</a>
            <a href="https://wa.me/${waDigits}?text=${waTextFc}" class="btn btn--whatsapp btn--sm" target="_blank" rel="noopener">${escapeHtml(ui('btn_whatsapp_short'))}</a>
            <a href="${escapeHtml(cfg.business.googleMapsUrl)}" class="btn btn--outline-dark btn--sm" target="_blank" rel="noopener"><svg class="btn-icon btn-icon--amber-dark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg><span>${escapeHtml(ui('btn_directions'))}</span></a>
          </div>
        </div>
      </article>

      <article class="contact-card">
        <div class="contact-card__head">
          <div>
            <h3 class="contact-card__title">${escapeHtml(cfg.sisterCafe.name)}</h3>
            <p class="contact-card__sub">${escapeHtml(currentLang === 'ta' ? '~2.30 கி.மீ தூரம் · Justdial 4.1★ (547)' : '~2.30 km away · Justdial 4.1★ (547 ratings)')}</p>
          </div>
          <span class="contact-card__rating">4.1 ★ (543)</span>
        </div>
        <div class="contact-card__body">
          <div class="contact-row">
            <span class="contact-row__label">${escapeHtml(ui('loc_addr_label'))}</span>
            <div>
              <div class="contact-row__val">${escapeHtml(t(cfg.sisterCafe.address))}</div>
              <div class="contact-row__hint">Plus Code: ${escapeHtml(cfg.sisterCafe.plusCode)}</div>
            </div>
          </div>
          <div class="contact-row">
            <span class="contact-row__label">${escapeHtml(ui('loc_hours_label'))}</span>
            <div>
              <div class="contact-row__val">${escapeHtml(t(cfg.sisterCafe.hours))}</div>
              <div class="contact-row__hint">${escapeHtml(currentLang === 'ta' ? 'மணிவிழுந்தான் / தேவியாக்குறிச்சி' : 'Manivilundhan / Deviyakurichi')}</div>
            </div>
          </div>
          <div class="contact-row">
            <span class="contact-row__label">${escapeHtml(ui('loc_phone_label'))}</span>
            <div>
              <div class="contact-row__val tabular">${escapeHtml(cfg.sisterCafe.phoneDisplay)}</div>
              <div class="contact-row__hint tabular">${escapeHtml(currentLang === 'ta' ? `Justdial எண்: ${cfg.business.justdialForwarding}` : `Justdial forwarding: ${cfg.business.justdialForwarding}`)}</div>
            </div>
          </div>
          <div class="contact-actions">
            <a href="${escapeHtml(cleanTelHref(cfg.sisterCafe.phoneRaw))}" class="btn btn--dark btn--sm">${escapeHtml(ui('btn_call_now'))}</a>
            <a href="https://wa.me/${waDigits}?text=${waTextCafe}" class="btn btn--whatsapp btn--sm" target="_blank" rel="noopener">${escapeHtml(ui('btn_whatsapp_short'))}</a>
            <a href="${escapeHtml(cfg.sisterCafe.googleMapsUrl)}" class="btn btn--outline-dark btn--sm" target="_blank" rel="noopener"><svg class="btn-icon btn-icon--amber-dark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg><span>${escapeHtml(ui('btn_directions'))}</span></a>
            <a href="${escapeHtml(cfg.sisterCafe.justdialUrl)}" class="btn btn--outline-dark btn--sm" target="_blank" rel="noopener">${escapeHtml(ui('btn_justdial'))}</a>
          </div>
        </div>
      </article>
    `;
  }

  function renderFaq() {
    const list = document.getElementById('faq-list');
    if (!list) return;
    list.innerHTML = cfg.faq.map((item, idx) => `
      <div class="faq-item${idx === 0 ? ' is-open' : ''}">
        <button type="button" class="faq-trigger" aria-expanded="${idx === 0}">
          <span>${escapeHtml(t(item.q))}</span>
          <span class="faq-sign" aria-hidden="true">${idx === 0 ? '−' : '+'}</span>
        </button>
        <div class="faq-panel">
          <div class="faq-panel__inner">
            <p class="faq-answer">${escapeHtml(t(item.a))}</p>
          </div>
        </div>
      </div>
    `).join('');
  }

  function updateJsonLd() {
    const scriptEl = document.getElementById('ld-json');
    if (!scriptEl) return;
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'FoodEstablishment',
      name: cfg.business.name,
      servesCuisine: ['Cafe', 'South Indian', 'Biryani', 'Burgers', 'Sandwiches'],
      openingHours: 'Mo-Su 00:00-23:59',
      geo: {
        '@type': 'GeoCoordinates',
        latitude: cfg.business.coords.lat,
        longitude: cfg.business.coords.lng
      },
      hasMap: cfg.business.googleMapsUrl
    };
    if (!cfg.business.isPhonePlaceholder && cfg.business.phoneRaw) schema.telephone = cfg.business.phoneRaw;
    if (cfg.business.verifiedAddressSchema) schema.address = cfg.business.verifiedAddressSchema;
    if (cfg.business.verifiedRating && cfg.business.verifiedRating.value) {
      schema.aggregateRating = {
        '@type': 'AggregateRating',
        ratingValue: cfg.business.verifiedRating.value,
        reviewCount: cfg.business.verifiedRating.count
      };
    }
    scriptEl.textContent = JSON.stringify(schema, null, 2);
  }

  function getCartEntries() {
    return Object.entries(cart)
      .map(([key, qty]) => {
        const resolved = resolveCartKey(key);
        return resolved && qty > 0 ? { key, ...resolved, qty } : null;
      })
      .filter(Boolean);
  }

  function updateCartUI() {
    const entries = getCartEntries();
    const totalCount = entries.reduce((sum, e) => sum + e.qty, 0);
    const subtotal = entries.reduce((sum, e) => sum + e.unitPrice * e.qty, 0);

    document.getElementById('nav-cart-badge').textContent = String(totalCount);
    document.getElementById('mobile-bar-cart-label').textContent =
      totalCount > 0 ? `${ui('mbar_bag')} (${totalCount})` : ui('nav_order');

    const emptyEl = document.getElementById('cart-empty');
    const filledEl = document.getElementById('cart-filled');
    const footEl = document.getElementById('cart-foot');
    const itemsEl = document.getElementById('cart-items');
    const subtotalEl = document.getElementById('cart-subtotal-val');

    if (!entries.length) {
      emptyEl.style.display = 'block';
      filledEl.style.display = 'none';
      footEl.style.display = 'none';
      itemsEl.innerHTML = '';
      subtotalEl.textContent = '₹0';
      return;
    }

    emptyEl.style.display = 'none';
    filledEl.style.display = 'block';
    footEl.style.display = 'block';
    subtotalEl.textContent = formatCurrency(subtotal);

    itemsEl.innerHTML = entries.map((e) => `
      <div class="cart-item">
        <img src="${escapeHtml(e.item.image)}" alt="${escapeHtml(e.label)}" class="cart-item__img" />
        <div class="cart-item__info">
          <div class="cart-item__name">${escapeHtml(e.label)}</div>
          <div class="cart-item__price">${formatCurrency(e.unitPrice)} × ${e.qty} = ${formatCurrency(e.unitPrice * e.qty)}</div>
        </div>
        <div class="cart-item__right">
          <div class="qty-control">
            <button type="button" data-action="dec" data-id="${escapeHtml(e.key)}" aria-label="Decrease quantity">−</button>
            <span>${e.qty}</span>
            <button type="button" data-action="inc" data-id="${escapeHtml(e.key)}" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" class="cart-item__remove" data-action="remove" data-id="${escapeHtml(e.key)}">${escapeHtml(ui('btn_remove'))}</button>
        </div>
      </div>
    `).join('');

    updateWhatsAppCartLink();
  }

  function updateWhatsAppCartLink() {
    const waBtn = document.getElementById('cart-whatsapp-btn');
    if (!waBtn) return;
    const entries = getCartEntries();
    const subtotal = entries.reduce((sum, e) => sum + e.unitPrice * e.qty, 0);
    const custName = (document.getElementById('cart-cust-name')?.value || '').trim();
    const mode = document.getElementById('cart-mode')?.value || 'Dine-In (Self Service)';
    const eta = document.getElementById('cart-eta')?.value || 'Arriving in 25 mins';

    const lines = [
      `Hello *${cfg.business.name} / SABAN Café*,`,
      'I would like to check availability / pre-order:',
      ''
    ];
    entries.forEach((e) => lines.push(`• ${e.qty} × ${e.labelEn} — ${formatCurrency(e.unitPrice * e.qty)}`));
    lines.push('', `*Total (Printed Menu):* ${formatCurrency(subtotal)}`, `*Order Type:* ${mode}`, `*ETA:* ${eta}`);
    if (custName) lines.push(`*Name:* ${custName}`);
    lines.push('', 'Please confirm Food Court / Café counter availability. Thank you!');

    waBtn.href = `https://wa.me/${cleanWaDigits(cfg.business.whatsappRaw)}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  function mutateCart(key, delta) {
    const resolved = resolveCartKey(key);
    if (!resolved) return;
    const prev = cart[key] || 0;
    const next = prev + delta;
    if (next <= 0) delete cart[key];
    else cart[key] = next;
    saveCart();
    renderBestsellers();
    renderMenuGrid();
    renderMenuBoard();
    updateCartUI();
    if (delta > 0 && prev === 0) showToast(`${resolved.label} — ${ui('toast_added')}`);
  }

  function openMobileDrawer() {
    document.getElementById('mobile-drawer')?.classList.add('is-open');
    document.getElementById('mobile-drawer-backdrop')?.classList.add('is-open');
    document.getElementById('mobile-drawer')?.setAttribute('aria-hidden', 'false');
    document.getElementById('menu-toggle')?.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
  }
  function closeMobileDrawer() {
    document.getElementById('mobile-drawer')?.classList.remove('is-open');
    document.getElementById('mobile-drawer-backdrop')?.classList.remove('is-open');
    document.getElementById('mobile-drawer')?.setAttribute('aria-hidden', 'true');
    document.getElementById('menu-toggle')?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
  }
  function openCartDrawer() {
    closeMobileDrawer();
    document.getElementById('cart-drawer')?.classList.add('is-open');
    document.getElementById('cart-backdrop')?.classList.add('is-open');
    document.getElementById('cart-drawer')?.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    updateWhatsAppCartLink();
  }
  function closeCartDrawer() {
    document.getElementById('cart-drawer')?.classList.remove('is-open');
    document.getElementById('cart-backdrop')?.classList.remove('is-open');
    document.getElementById('cart-drawer')?.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }
  function openLightbox(index) {
    if (!cfg.gallery.length) return;
    lightboxIndex = (index + cfg.gallery.length) % cfg.gallery.length;
    const item = cfg.gallery[lightboxIndex];
    const lb = document.getElementById('lightbox');
    document.getElementById('lightbox-img').src = item.src;
    document.getElementById('lightbox-img').alt = t(item.alt);
    document.getElementById('lightbox-title').textContent = t(item.title);
    document.getElementById('lightbox-desc').textContent = t(item.sub);
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }
  function closeLightbox() {
    const lb = document.getElementById('lightbox');
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  function bindEvents() {
    const navbar = document.getElementById('navbar');
    const onScroll = () => navbar.classList.toggle('is-scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    document.addEventListener('click', (e) => {
      const langBtn = e.target.closest('.lang-toggle__btn');
      if (langBtn) {
        const nextLang = langBtn.dataset.lang;
        if (nextLang === 'en' || nextLang === 'ta') {
          currentLang = nextLang;
          safeSetStorage(LANG_KEY, currentLang);
          applyTranslations();
        }
        return;
      }

      const viewBtn = e.target.closest('.menu-view-btn');
      if (viewBtn) {
        const nextView = viewBtn.dataset.menuView;
        if (nextView === 'cards' || nextView === 'board') {
          activeMenuView = nextView;
          applyMenuView();
        }
        return;
      }

      const sizeBtn = e.target.closest('[data-size-item][data-size-id]');
      if (sizeBtn) {
        selectedSize[sizeBtn.dataset.sizeItem] = sizeBtn.dataset.sizeId;
        renderMenuGrid();
        renderMenuBoard();
        return;
      }

      const menuZoom = e.target.closest('[data-menu-zoom]');
      if (menuZoom) {
        const item = getMenuById(menuZoom.dataset.menuZoom);
        if (item) {
          const lb = document.getElementById('lightbox');
          document.getElementById('lightbox-img').src = item.image;
          document.getElementById('lightbox-img').alt = t(item.name);
          document.getElementById('lightbox-title').textContent = t(item.name);
          const priceStr = item.sizes && item.sizes.length
            ? item.sizes.map((s) => `${t(s.label)} ${formatCurrency(s.price)}`).join(' · ')
            : formatCurrency(item.price);
          document.getElementById('lightbox-desc').textContent = `${priceStr} — ${t(item.desc)}`;
          lb.classList.add('is-open');
          lb.setAttribute('aria-hidden', 'false');
          document.body.classList.add('no-scroll');
        }
        return;
      }

      const actBtn = e.target.closest('[data-action][data-id]');
      if (actBtn) {
        const { action, id } = actBtn.dataset;
        if (action === 'add' || action === 'inc') mutateCart(id, 1);
        else if (action === 'dec') mutateCart(id, -1);
        else if (action === 'remove') {
          delete cart[id];
          saveCart();
          renderBestsellers();
          renderMenuGrid();
          renderMenuBoard();
          updateCartUI();
        }
      }
    });

    document.getElementById('menu-toggle').addEventListener('click', openMobileDrawer);
    document.getElementById('drawer-close').addEventListener('click', closeMobileDrawer);
    document.getElementById('mobile-drawer-backdrop').addEventListener('click', closeMobileDrawer);
    document.querySelectorAll('[data-drawer-link]').forEach((a) => a.addEventListener('click', closeMobileDrawer));

    ['open-cart-nav', 'open-cart-banner', 'drawer-open-cart'].forEach((id) => {
      document.getElementById(id).addEventListener('click', openCartDrawer);
    });
    document.getElementById('mobile-bar-cart').addEventListener('click', () => {
      if (getCartEntries().length > 0) openCartDrawer();
      else document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    });
    document.getElementById('cart-close').addEventListener('click', closeCartDrawer);
    document.getElementById('cart-backdrop').addEventListener('click', closeCartDrawer);
    document.getElementById('cart-browse-btn').addEventListener('click', () => {
      closeCartDrawer();
      document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    });

    ['cart-cust-name', 'cart-mode', 'cart-eta'].forEach((id) => {
      const el = document.getElementById(id);
      el.addEventListener('input', updateWhatsAppCartLink);
      el.addEventListener('change', updateWhatsAppCartLink);
    });

    document.getElementById('menu-tabs').addEventListener('click', (e) => {
      const tab = e.target.closest('.menu-tab');
      if (!tab) return;
      activeCategory = tab.dataset.cat;
      renderMenuTabs();
      renderMenuGrid();
    });

    document.getElementById('veg-only-toggle').addEventListener('click', (e) => {
      const btn = e.currentTarget;
      vegOnly = !vegOnly;
      btn.classList.toggle('is-active', vegOnly);
      btn.setAttribute('aria-pressed', String(vegOnly));
      renderMenuGrid();
      renderMenuBoard();
    });

    document.getElementById('print-menu-btn').addEventListener('click', () => {
      renderMenuBoard();
      window.print();
    });

    document.getElementById('gallery-grid').addEventListener('click', (e) => {
      const item = e.target.closest('[data-lightbox-idx]');
      if (item) openLightbox(Number(item.dataset.lightboxIdx));
    });
    document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
    document.getElementById('lightbox-prev').addEventListener('click', () => openLightbox(lightboxIndex - 1));
    document.getElementById('lightbox-next').addEventListener('click', () => openLightbox(lightboxIndex + 1));
    document.getElementById('lightbox').addEventListener('click', (e) => {
      if (e.target.id === 'lightbox') closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeLightbox();
        closeCartDrawer();
        closeMobileDrawer();
      } else if (document.getElementById('lightbox').classList.contains('is-open')) {
        if (e.key === 'ArrowLeft') openLightbox(lightboxIndex - 1);
        if (e.key === 'ArrowRight') openLightbox(lightboxIndex + 1);
      }
    });

    document.getElementById('faq-list').addEventListener('click', (e) => {
      const trigger = e.target.closest('.faq-trigger');
      if (!trigger) return;
      const item = trigger.closest('.faq-item');
      const isOpen = item.classList.contains('is-open');
      document.querySelectorAll('#faq-list .faq-item').forEach((row) => {
        row.classList.remove('is-open');
        row.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
        row.querySelector('.faq-sign').textContent = '+';
      });
      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        item.querySelector('.faq-sign').textContent = '−';
      }
    });

    document.getElementById('copy-coords-btn').addEventListener('click', () => {
      const coordsText = `${cfg.business.coords.lat}, ${cfg.business.coords.lng}`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(coordsText)
          .then(() => showToast(ui('toast_copied')))
          .catch(() => showToast(coordsText));
      } else {
        showToast(coordsText);
      }
    });

    document.getElementById('group-inquiry-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('grp-name').value.trim();
      const phone = document.getElementById('grp-phone').value.trim();
      const size = document.getElementById('grp-size').value;
      const eta = document.getElementById('grp-eta').value.trim();
      const pref = document.getElementById('grp-pref').value;
      const notes = document.getElementById('grp-notes').value.trim();

      if (!name || !phone || !eta) {
        showToast(ui('toast_fill_required'));
        return;
      }

      const lines = [
        `Hello *${cfg.business.name}*,`,
        'Group / Coach Stop Inquiry:',
        '',
        `*Name:* ${name}`,
        `*Contact:* ${phone}`,
        `*Group Size:* ${size}`,
        `*ETA:* ${eta}`,
        `*Preference:* ${pref}`
      ];
      if (notes) lines.push(`*Notes:* ${notes}`);
      lines.push('', 'Please confirm seating, parking & Sleeping Pod availability if needed. Thank you!');

      window.open(`https://wa.me/${cleanWaDigits(cfg.business.whatsappRaw)}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
      showToast(ui('toast_wa_opening'));
    });

    // Subtle IntersectionObserver reveal (safe progressive enhancement)
    if ('IntersectionObserver' in window) {
      document.documentElement.classList.add('js-anim');
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
      document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    }

    const navAnchors = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
    const sections = navAnchors.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    if ('IntersectionObserver' in window && sections.length) {
      const secIo = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = '#' + entry.target.id;
            navAnchors.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === id));
          }
        });
      }, { rootMargin: '-38% 0px -55% 0px' });
      sections.forEach((sec) => secIo.observe(sec));
    }
  }

  document.getElementById('footer-year').textContent = String(new Date().getFullYear());
  applyTranslations();
  bindEvents();
})();
