// ==========================================================================
// VERDANT MARKET — Interactive Storefront Logic
// ==========================================================================

const FREE_DELIVERY_THRESHOLD = 45.0;
const DELIVERY_FEE = 4.95;

const state = {
  category: 'all',
  dietary: 'all',
  sort: 'featured',
  search: '',
  cart: JSON.parse(localStorage.getItem('verdant_cart') || '{}'),
  wishlist: new Set(JSON.parse(localStorage.getItem('verdant_wishlist') || '[]')),
  promoApplied: false,
  deliverySlot: 'Express 45 min'
};

// Seed a thoughtful starter item only if first visit? Better to keep cart clean (0) or let user add freely!
// Let's keep cart clean so the user experiences adding items, plus one-click "Add Harvest Box" from Hero/Spotlight.

const els = {
  header: document.getElementById('site-header'),
  searchInput: document.getElementById('search-input'),
  searchClear: document.getElementById('search-clear'),
  categoryGrid: document.getElementById('category-grid'),
  filterPills: document.querySelectorAll('.filter-pill'),
  sortSelect: document.getElementById('sort-select'),
  resultsCount: document.getElementById('results-count'),
  productGrid: document.getElementById('product-grid'),
  wishlistNavBtn: document.getElementById('wishlist-nav-btn'),
  wishlistNavCount: document.getElementById('wishlist-nav-count'),
  cartTrigger: document.getElementById('cart-trigger'),
  cartBadgeCount: document.getElementById('cart-badge-count'),
  cartHeaderSubtotal: document.getElementById('cart-header-subtotal'),
  backdrop: document.getElementById('backdrop'),
  cartDrawer: document.getElementById('cart-drawer'),
  cartClose: document.getElementById('cart-close'),
  cartItems: document.getElementById('cart-items'),
  deliveryProgressText: document.getElementById('delivery-progress-text'),
  deliveryProgressFill: document.getElementById('delivery-progress-fill'),
  slotPills: document.querySelectorAll('.slot-pill'),
  promoInput: document.getElementById('promo-input'),
  promoApply: document.getElementById('promo-apply'),
  summarySubtotal: document.getElementById('summary-subtotal'),
  summaryDiscountRow: document.getElementById('summary-discount-row'),
  summaryDiscount: document.getElementById('summary-discount'),
  summaryDelivery: document.getElementById('summary-delivery'),
  summaryTotal: document.getElementById('summary-total'),
  checkoutBtn: document.getElementById('checkout-btn'),
  quickviewModal: document.getElementById('quickview-modal'),
  quickviewContent: document.getElementById('quickview-content'),
  checkoutModal: document.getElementById('checkout-modal'),
  checkoutContent: document.getElementById('checkout-content'),
  toastContainer: document.getElementById('toast-container'),
  newsletterForm: document.getElementById('newsletter-form'),
  newsletterEmail: document.getElementById('newsletter-email')
};

// Utilities
const formatMoney = (n) => `$${n.toFixed(2)}`;

function saveState() {
  localStorage.setItem('verdant_cart', JSON.stringify(state.cart));
  localStorage.setItem('verdant_wishlist', JSON.stringify([...state.wishlist]));
}

function showToast(message, icon = '🌿') {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
  els.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'all 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 2500);
}

function getProductMediaHTML(product) {
  if (product.image) {
    return `<img class="product-card__img" src="${product.image}" alt="${product.name}" loading="lazy">`;
  }
  const svg = SVG_ART[product.artKey] || SVG_ART.avocado;
  return `<div class="product-card__art" style="background: ${product.artBg || '#f6f3ec'}">${svg}</div>`;
}

function getThumbnailHTML(product) {
  if (product.image) {
    return `<img class="cart-item__img" src="${product.image}" alt="${product.name}">`;
  }
  const svg = SVG_ART[product.artKey] || SVG_ART.avocado;
  return `<div class="cart-item__img" style="background:${product.artBg || '#f6f3ec'};display:grid;place-items:center;padding:6px;">${svg}</div>`;
}

// ==========================================================================
// Rendering Categories
// ==========================================================================
function renderCategories() {
  els.categoryGrid.innerHTML = CATEGORIES.map((cat) => {
    const count =
      cat.id === 'all'
        ? PRODUCTS.length
        : PRODUCTS.filter((p) => p.category === cat.id).length;
    const activeClass = state.category === cat.id ? 'is-active' : '';
    return `
      <button class="category-card ${activeClass}" data-category="${cat.id}" type="button">
        <span class="category-card__icon" style="${activeClass ? '' : `background:${cat.bg}`}">${cat.icon}</span>
        <span class="category-card__name">${cat.name}</span>
        <span class="category-card__count">${count} items</span>
      </button>
    `;
  }).join('');

  els.categoryGrid.querySelectorAll('.category-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.category = btn.dataset.category;
      renderCategories();
      renderProducts();
    });
  });
}

// ==========================================================================
// Filtering & Rendering Products
// ==========================================================================
function getFilteredProducts() {
  let list = PRODUCTS.filter((p) => {
    if (state.category !== 'all' && p.category !== state.category) return false;
    if (state.dietary === 'sale' && !p.oldPrice) return false;
    if (state.dietary === 'saved' && !state.wishlist.has(p.id)) return false;
    if (['organic', 'vegan', 'local'].includes(state.dietary) && !p.dietary.includes(state.dietary)) {
      return false;
    }
    if (state.search.trim()) {
      const q = state.search.toLowerCase();
      const hay = `${p.name} ${p.origin} ${p.category} ${p.description}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (state.sort === 'price-asc') {
    list.sort((a, b) => a.price - b.price);
  } else if (state.sort === 'price-desc') {
    list.sort((a, b) => b.price - a.price);
  } else if (state.sort === 'rating') {
    list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
  }
  return list;
}

function renderProducts() {
  const items = getFilteredProducts();
  els.resultsCount.textContent = `Showing ${items.length} fresh ${items.length === 1 ? 'item' : 'items'}`;

  if (!items.length) {
    els.productGrid.innerHTML = `
      <div class="empty-state">
        <div class="empty-state__icon">🧺</div>
        <h3 class="empty-state__title">No matching groceries found</h3>
        <p class="empty-state__text">Try clearing your search or switching back to all aisles.</p>
        <button class="btn btn--primary" type="button" id="reset-filters-btn">Show All Aisles</button>
      </div>
    `;
    document.getElementById('reset-filters-btn').addEventListener('click', resetAllFilters);
    return;
  }

  els.productGrid.innerHTML = items
    .map((p) => {
      const qty = state.cart[p.id] || 0;
      const isLiked = state.wishlist.has(p.id);
      const badgeClass = p.oldPrice
        ? 'pill-tag--sale'
        : p.dietary.includes('organic')
        ? 'pill-tag--organic'
        : 'pill-tag--local';

      return `
        <article class="product-card" data-id="${p.id}">
          <div class="product-card__media" data-action="quickview" data-id="${p.id}">
            ${getProductMediaHTML(p)}
            <div class="product-card__badge-row">
              <div class="product-badges">
                <span class="pill-tag ${badgeClass}">${p.badge}</span>
              </div>
              <button
                class="wishlist-btn ${isLiked ? 'is-liked' : ''}"
                type="button"
                aria-label="Save ${p.name}"
                data-action="wishlist"
                data-id="${p.id}"
              >
                ${isLiked ? '♥' : '♡'}
              </button>
            </div>
            <span class="quick-view-chip">Quick View</span>
          </div>

          <div class="product-card__body">
            <div class="product-card__meta">
              <span>${p.origin}</span>
              <span class="product-card__rating">
                <span class="star-icon">★</span> ${p.rating.toFixed(1)}
                <span style="color:var(--text-muted);font-weight:500;">(${p.reviews})</span>
              </span>
            </div>

            <h3 class="product-card__title" data-action="quickview" data-id="${p.id}">${p.name}</h3>
            <p class="product-card__unit">${p.unit}</p>

            <div class="product-card__footer">
              <div class="product-price">
                <span class="product-price__current">${formatMoney(p.price)}</span>
                ${p.oldPrice ? `<span class="product-price__old">${formatMoney(p.oldPrice)}</span>` : ''}
              </div>

              ${
                qty > 0
                  ? `
                <div class="qty-stepper">
                  <button type="button" aria-label="Decrease quantity" data-action="dec" data-id="${p.id}">−</button>
                  <span>${qty}</span>
                  <button type="button" aria-label="Increase quantity" data-action="inc" data-id="${p.id}">+</button>
                </div>`
                  : `
                <button class="add-btn" type="button" data-action="inc" data-id="${p.id}">
                  <span>+</span> Add
                </button>`
              }
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function resetAllFilters() {
  state.category = 'all';
  state.dietary = 'all';
  state.sort = 'featured';
  state.search = '';
  els.searchInput.value = '';
  els.searchClear.classList.remove('is-visible');
  els.sortSelect.value = 'featured';
  els.wishlistNavBtn.classList.remove('is-active');
  syncFilterPills();
  renderCategories();
  renderProducts();
}

function syncFilterPills() {
  els.filterPills.forEach((pill) => {
    pill.classList.toggle('is-active', pill.dataset.filter === state.dietary);
  });
}

// ==========================================================================
// Cart & Wishlist Operations
// ==========================================================================
function addToCart(id, delta = 1) {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return;
  const current = state.cart[id] || 0;
  const next = current + delta;

  if (next <= 0) {
    delete state.cart[id];
  } else {
    state.cart[id] = next;
    if (current === 0 && delta > 0) {
      showToast(`Added ${product.name} to basket`, '🧺');
    }
  }
  saveState();
  renderProducts();
  renderCart();
}

function toggleWishlist(id) {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return;
  if (state.wishlist.has(id)) {
    state.wishlist.delete(id);
    showToast(`Removed ${product.name} from saved`, '♡');
  } else {
    state.wishlist.add(id);
    showToast(`Saved ${product.name} to favorites`, '♥');
  }
  saveState();
  updateWishlistBadge();
  renderProducts();
}

function updateWishlistBadge() {
  els.wishlistNavCount.textContent = state.wishlist.size;
}

function getCartTotals() {
  let count = 0;
  let subtotal = 0;
  for (const [id, qty] of Object.entries(state.cart)) {
    const product = PRODUCTS.find((p) => p.id === id);
    if (product && qty > 0) {
      count += qty;
      subtotal += product.price * qty;
    }
  }
  const discount = state.promoApplied ? subtotal * 0.15 : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const delivery = count === 0 || afterDiscount >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = afterDiscount + delivery;
  return { count, subtotal, discount, afterDiscount, delivery, total };
}

function renderCart() {
  const { count, subtotal, discount, afterDiscount, delivery, total } = getCartTotals();

  els.cartBadgeCount.textContent = count;
  els.cartHeaderSubtotal.textContent = formatMoney(total);

  // Free delivery progress bar
  const pct = Math.min(100, (afterDiscount / FREE_DELIVERY_THRESHOLD) * 100);
  els.deliveryProgressFill.style.width = `${pct}%`;
  if (count === 0) {
    els.deliveryProgressText.innerHTML = `Add <strong>${formatMoney(FREE_DELIVERY_THRESHOLD)}</strong> for free 45-min chilled delivery`;
  } else if (afterDiscount >= FREE_DELIVERY_THRESHOLD) {
    els.deliveryProgressText.innerHTML = `🎉 You unlocked <strong>FREE chilled delivery</strong>!`;
  } else {
    const remaining = FREE_DELIVERY_THRESHOLD - afterDiscount;
    els.deliveryProgressText.innerHTML = `Only <strong>${formatMoney(remaining)}</strong> away from free delivery`;
  }

  // Cart items
  const entries = Object.entries(state.cart).filter(([, qty]) => qty > 0);
  if (!entries.length) {
    els.cartItems.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty__emoji">🥬</div>
        <h4 style="font-family:var(--font-display);font-size:1.2rem;margin-bottom:0.35rem;color:var(--forest-900);">Your market basket is empty</h4>
        <p style="font-size:0.88rem;">Add crisp greens, artisan bread, or our Morning Harvest Box to get started.</p>
      </div>
    `;
  } else {
    els.cartItems.innerHTML = entries
      .map(([id, qty]) => {
        const p = PRODUCTS.find((item) => item.id === id);
        if (!p) return '';
        return `
          <div class="cart-item">
            ${getThumbnailHTML(p)}
            <div>
              <div class="cart-item__top">
                <span class="cart-item__name">${p.name}</span>
                <button class="cart-item__remove" type="button" data-cart-remove="${p.id}" aria-label="Remove item">✕</button>
              </div>
              <div class="cart-item__unit">${p.unit}</div>
              <div class="cart-item__bottom">
                <div class="qty-stepper" style="height:30px;">
                  <button type="button" style="width:24px;height:24px;" data-cart-dec="${p.id}">−</button>
                  <span style="font-size:0.8rem;">${qty}</span>
                  <button type="button" style="width:24px;height:24px;" data-cart-inc="${p.id}">+</button>
                </div>
                <span class="cart-item__price">${formatMoney(p.price * qty)}</span>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  els.summarySubtotal.textContent = formatMoney(subtotal);
  els.summaryDiscountRow.style.display = state.promoApplied && discount > 0 ? 'flex' : 'none';
  els.summaryDiscount.textContent = `−${formatMoney(discount)}`;
  els.summaryDelivery.textContent = count === 0 ? '$0.00' : delivery === 0 ? 'FREE' : formatMoney(delivery);
  els.summaryTotal.textContent = formatMoney(total);
  els.checkoutBtn.disabled = count === 0;
  els.checkoutBtn.style.opacity = count === 0 ? '0.55' : '1';
}

// ==========================================================================
// Modals & Drawers
// ==========================================================================
function openCart() {
  els.backdrop.classList.add('is-open');
  els.cartDrawer.classList.add('is-open');
  els.cartDrawer.setAttribute('aria-hidden', 'false');
}

function closeOverlays() {
  els.backdrop.classList.remove('is-open');
  els.cartDrawer.classList.remove('is-open');
  els.cartDrawer.setAttribute('aria-hidden', 'true');
  els.quickviewModal.classList.remove('is-open');
  els.checkoutModal.classList.remove('is-open');
}

function openQuickView(id) {
  const p = PRODUCTS.find((item) => item.id === id);
  if (!p) return;
  const qty = state.cart[p.id] || 0;
  const isLiked = state.wishlist.has(p.id);

  els.quickviewContent.innerHTML = `
    <div class="quickview-grid">
      <div class="quickview-media">
        ${getProductMediaHTML(p)}
      </div>
      <div class="quickview-body">
        <div class="quickview-meta">
          <span class="pill-tag pill-tag--organic">${p.origin}</span>
          ${p.dietary.map((d) => `<span class="pill-tag pill-tag--local" style="border:1px solid var(--border-subtle);">${d}</span>`).join('')}
        </div>
        <h2 class="quickview-title">${p.name}</h2>
        <div style="display:flex;align-items:center;gap:0.75rem;font-size:0.86rem;color:var(--text-secondary);">
          <span><strong style="color:var(--honey);">★</strong> ${p.rating.toFixed(1)} (${p.reviews} reviews)</span>
          <span>•</span>
          <span>${p.unit}</span>
        </div>
        <p class="quickview-desc">${p.description}</p>
        <div class="nutrition-box">
          <strong>Origin & Nutrition Highlights</strong>
          ${p.nutrition}
        </div>
        <div style="margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:1rem;padding-top:0.5rem;">
          <div class="product-price">
            <span class="product-price__current" style="font-size:1.45rem;">${formatMoney(p.price)}</span>
            ${p.oldPrice ? `<span class="product-price__old">${formatMoney(p.oldPrice)}</span>` : ''}
          </div>
          <div style="display:flex;gap:0.55rem;align-items:center;">
            <button class="icon-btn ${isLiked ? 'is-active' : ''}" type="button" id="qv-like-btn" aria-label="Save item">
              ${isLiked ? '♥' : '♡'}
            </button>
            <button class="btn btn--primary" type="button" id="qv-add-btn">
              ${qty > 0 ? `Add Another (${qty} in basket)` : 'Add to Basket'}
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  document.getElementById('qv-add-btn').addEventListener('click', () => {
    addToCart(p.id, 1);
    openQuickView(p.id);
  });
  document.getElementById('qv-like-btn').addEventListener('click', () => {
    toggleWishlist(p.id);
    openQuickView(p.id);
  });

  els.backdrop.classList.add('is-open');
  els.quickviewModal.classList.add('is-open');
}

function openCheckoutModal() {
  const { count, total } = getCartTotals();
  if (count === 0) return;

  els.cartDrawer.classList.remove('is-open');
  els.checkoutContent.innerHTML = `
    <span class="section-kicker">Chilled Courier Checkout</span>
    <h2 class="section-title" style="font-size:1.65rem;">Confirm Delivery Details</h2>
    <p style="font-size:0.88rem;color:var(--text-secondary);margin-top:0.25rem;">
      ${count} fresh ${count === 1 ? 'item' : 'items'} · Slot: <strong>${state.deliverySlot}</strong> · Total: <strong>${formatMoney(total)}</strong>
    </p>
    <form class="checkout-form" id="checkout-form">
      <div class="form-field">
        <label for="co-name">Recipient Full Name</label>
        <input id="co-name" type="text" value="Elena Vance" required>
      </div>
      <div class="form-field">
        <label for="co-address">Delivery Street Address</label>
        <input id="co-address" type="text" value="742 Evergreen Terrace, Apt 4B" required>
      </div>
      <div class="form-row">
        <div class="form-field">
          <label for="co-phone">Mobile Phone</label>
          <input id="co-phone" type="tel" value="(415) 555-0194" required>
        </div>
        <div class="form-field">
          <label for="co-note">Courier Note</label>
          <input id="co-note" type="text" placeholder="Leave at front porch">
        </div>
      </div>
      <button class="btn btn--primary" type="submit" style="width:100%;margin-top:0.5rem;">
        Place Fresh Order · ${formatMoney(total)}
      </button>
    </form>
  `;

  document.getElementById('checkout-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const orderNum = `VM-${Math.floor(100000 + Math.random() * 900000)}`;
    const slot = state.deliverySlot;
    state.cart = {};
    state.promoApplied = false;
    els.promoInput.value = '';
    saveState();
    renderProducts();
    renderCart();

    els.checkoutContent.innerHTML = `
      <div class="order-success">
        <div class="order-success__badge">✓</div>
        <span class="section-kicker">Order Confirmed · ${orderNum}</span>
        <h2 class="section-title" style="font-size:1.75rem;margin-bottom:0.5rem;">Your Harvest Is Being Packed!</h2>
        <p style="font-size:0.94rem;color:var(--text-secondary);max-width:38ch;margin:0 auto 1.4rem;">
          Our cold-chain courier will arrive in your <strong>${slot}</strong> window with insulated eco-crates.
        </p>
        <button class="btn btn--primary" type="button" id="co-done-btn">Continue Shopping</button>
      </div>
    `;
    document.getElementById('co-done-btn').addEventListener('click', closeOverlays);
  });

  els.backdrop.classList.add('is-open');
  els.checkoutModal.classList.add('is-open');
}

// ==========================================================================
// Spotlight Countdown Timer
// ==========================================================================
function startCountdown() {
  let secondsRemaining = 4 * 3600 + 27 * 60 + 48;
  const hEl = document.getElementById('cd-hours');
  const mEl = document.getElementById('cd-mins');
  const sEl = document.getElementById('cd-secs');

  const tick = () => {
    const h = Math.floor(secondsRemaining / 3600);
    const m = Math.floor((secondsRemaining % 3600) / 60);
    const s = secondsRemaining % 60;
    hEl.textContent = String(h).padStart(2, '0');
    mEl.textContent = String(m).padStart(2, '0');
    sEl.textContent = String(s).padStart(2, '0');
    secondsRemaining = secondsRemaining > 0 ? secondsRemaining - 1 : 4 * 3600 + 27 * 60 + 48;
  };
  tick();
  setInterval(tick, 1000);
}

// ==========================================================================
// Event Listeners & Initialization
// ==========================================================================
function bindEvents() {
  window.addEventListener('scroll', () => {
    els.header.classList.toggle('is-scrolled', window.scrollY > 12);
  });

  els.searchInput.addEventListener('input', (e) => {
    state.search = e.target.value;
    els.searchClear.classList.toggle('is-visible', state.search.length > 0);
    renderProducts();
  });

  els.searchClear.addEventListener('click', () => {
    state.search = '';
    els.searchInput.value = '';
    els.searchClear.classList.remove('is-visible');
    renderProducts();
    els.searchInput.focus();
  });

  els.filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      state.dietary = pill.dataset.filter;
      els.wishlistNavBtn.classList.toggle('is-active', state.dietary === 'saved');
      syncFilterPills();
      renderProducts();
    });
  });

  els.sortSelect.addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  els.wishlistNavBtn.addEventListener('click', () => {
    state.dietary = state.dietary === 'saved' ? 'all' : 'saved';
    els.wishlistNavBtn.classList.toggle('is-active', state.dietary === 'saved');
    syncFilterPills();
    renderProducts();
    document.getElementById('aisle-section').scrollIntoView({ behavior: 'smooth' });
  });

  // Delegated product grid clicks
  els.productGrid.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    const { action, id } = target.dataset;
    if (action === 'inc') addToCart(id, 1);
    else if (action === 'dec') addToCart(id, -1);
    else if (action === 'wishlist') {
      e.stopPropagation();
      toggleWishlist(id);
    } else if (action === 'quickview') {
      openQuickView(id);
    }
  });

  // Delegated cart clicks
  els.cartItems.addEventListener('click', (e) => {
    const inc = e.target.closest('[data-cart-inc]');
    const dec = e.target.closest('[data-cart-dec]');
    const rem = e.target.closest('[data-cart-remove]');
    if (inc) addToCart(inc.dataset.cartInc, 1);
    else if (dec) addToCart(dec.dataset.cartDec, -1);
    else if (rem) {
      delete state.cart[rem.dataset.cartRemove];
      saveState();
      renderProducts();
      renderCart();
    }
  });

  // Cart drawer & modal controls
  els.cartTrigger.addEventListener('click', openCart);
  els.cartClose.addEventListener('click', closeOverlays);
  els.backdrop.addEventListener('click', closeOverlays);
  document.getElementById('qv-close').addEventListener('click', closeOverlays);
  document.getElementById('co-close').addEventListener('click', closeOverlays);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeOverlays();
  });

  els.slotPills.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.deliverySlot = btn.dataset.slot;
      els.slotPills.forEach((b) => b.classList.toggle('is-active', b === btn));
    });
  });

  els.promoApply.addEventListener('click', () => {
    const code = els.promoInput.value.trim().toUpperCase();
    if (code === 'FRESH15') {
      state.promoApplied = true;
      renderCart();
      showToast('Promo FRESH15 applied — 15% off!', '🎉');
    } else {
      showToast('Try promo code FRESH15 for 15% off', '💡');
    }
  });

  els.checkoutBtn.addEventListener('click', openCheckoutModal);

  // Hero & Spotlight quick box actions
  document.querySelectorAll('[data-add-box]').forEach((btn) => {
    btn.addEventListener('click', () => {
      addToCart('harvest-box', 1);
      openCart();
    });
  });

  // Newsletter
  els.newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = els.newsletterEmail.value.trim();
    if (email) {
      showToast(`Welcome to Verdant! Code FRESH15 sent to ${email}`, '✉️');
      els.newsletterEmail.value = '';
    }
  });
}

function init() {
  renderCategories();
  renderProducts();
  renderCart();
  updateWishlistBadge();
  startCountdown();
  bindEvents();
}

init();
