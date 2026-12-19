const PRODUCTS = [
  {
    id: 'w-ribbed-top',
    title: 'Blush Ribbed Knit Top',
    category: 'womenswear',
    categoryLabel: 'Womenswear',
    price: 399,
    tag: "AW'26 Drop",
    image: 'assets/images/prod-women-top.jpg',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'Soft-stretch ribbed knit top in blush rose, paired effortlessly with high-rise wide-leg denim. Available now at Fortune Tower, Sambalpur.'
  },
  {
    id: 'w-denim-edit',
    title: 'Wide-Leg Vintage Wash Jeans',
    category: 'womenswear',
    categoryLabel: 'Womenswear',
    price: 899,
    tag: 'Bestseller',
    image: 'assets/images/store-6.jpg',
    sizes: ['26', '28', '30', '32', '34'],
    description: 'From The Denim Edit at Zudio Sambalpur — relaxed wide-leg silhouette in breathable mid-weight cotton denim.'
  },
  {
    id: 'm-linen-shirt',
    title: 'Sage Linen Blend Casual Shirt',
    category: 'menswear',
    categoryLabel: 'Menswear',
    price: 599,
    tag: "AW'26 Drop",
    image: 'assets/images/prod-men-shirt.jpg',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'Breathable linen-cotton button-down in sage olive. Tailored for everyday comfort in Sambalpur weather.'
  },
  {
    id: 'm-graphic-tee',
    title: 'Essential Cotton Crew Tee',
    category: 'menswear',
    categoryLabel: 'Menswear',
    price: 199,
    tag: 'Value Pick',
    image: 'assets/images/store-7.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    description: '100% combed cotton everyday crew neck t-shirt with clean minimal fit.'
  },
  {
    id: 'e-ivory-kurta',
    title: 'Ivory & Indigo Printed Kurta Set',
    category: 'ethnic',
    categoryLabel: 'Ethnic Wear',
    price: 799,
    tag: 'Festive Edit',
    image: 'assets/images/prod-ethnic-kurta.jpg',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'Lightweight cotton ethnic kurta set with subtle block-inspired indigo motifs. Ideal for daily elegance and festive gatherings.'
  },
  {
    id: 'e-daily-kurti',
    title: 'Everyday Printed Straight Kurta',
    category: 'ethnic',
    categoryLabel: 'Ethnic Wear',
    price: 299,
    tag: 'Under ₹299',
    image: 'assets/images/store-4.jpg',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'Easy-breezy straight-cut cotton kurta at Zudio’s signature ₹299 everyday price.'
  },
  {
    id: 'k-casual-set',
    title: 'Kids Graphic Tee & Denim Shorts',
    category: 'kids',
    categoryLabel: 'Kids Wear',
    price: 399,
    tag: 'Kids Favourite',
    image: 'assets/images/prod-kids-wear.jpg',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y', '10-11Y'],
    description: 'Play-ready pure cotton graphic tee paired with soft-waist denim shorts for all-day comfort.'
  },
  {
    id: 'k-cotton-tee',
    title: 'Kids Pastel Everyday Tee',
    category: 'kids',
    categoryLabel: 'Kids Wear',
    price: 199,
    tag: 'Value Pick',
    image: 'assets/images/prod-kids-wear.jpg',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y'],
    description: 'Gentle on skin, easy-wash cotton t-shirt in cheerful seasonal colors.'
  },
  {
    id: 'f-chunky-sneakers',
    title: 'Chunky Ivory & Sand Sneakers',
    category: 'footwear',
    categoryLabel: 'Footwear',
    price: 799,
    tag: 'Trending',
    image: 'assets/images/prod-footwear.jpg',
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
    description: 'Cushioned EVA sole with minimal tonal panels — versatile streetwear sneakers for men & women.'
  },
  {
    id: 'f-everyday-slides',
    title: 'Minimal Cushioned Slides',
    category: 'footwear',
    categoryLabel: 'Footwear',
    price: 299,
    tag: 'Under ₹299',
    image: 'assets/images/prod-footwear.jpg',
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
    description: 'Lightweight moulded comfort slides for effortless daily wear.'
  },
  {
    id: 'b-matte-kit',
    title: 'Zudio Beauty Matte Lip & Eye Kit',
    category: 'beauty',
    categoryLabel: 'Beauty',
    price: 299,
    tag: 'Bestseller',
    image: 'assets/images/prod-beauty.jpg',
    sizes: ['Standard'],
    description: 'Curated Zudio Beauty essentials featuring velvet matte lip color, smudge-proof eyeliner & glossy nail tint.'
  },
  {
    id: 'b-eyeliner',
    title: 'Intense Black Liquid Eyeliner',
    category: 'beauty',
    categoryLabel: 'Beauty',
    price: 99,
    tag: '₹99 Classic',
    image: 'assets/images/store-3.jpg',
    sizes: ['4.5 ml'],
    description: 'Precision felt-tip liquid eyeliner from the Zudio Sambalpur Beauty Bar — rich pigment, quick-dry finish.'
  }
];

const state = {
  filter: 'all',
  sort: 'featured',
  search: '',
  bag: JSON.parse(localStorage.getItem('zudio_sambalpur_bag') || '[]'),
  activeProduct: null,
  selectedSize: null
};

const els = {
  productGrid: document.getElementById('productGrid'),
  resultsCount: document.getElementById('resultsCount'),
  clearFiltersBtn: document.getElementById('clearFiltersBtn'),
  filterPills: document.getElementById('filterPills'),
  sortSelect: document.getElementById('sortSelect'),
  searchInput: document.getElementById('searchInput'),
  bagCount: document.getElementById('bagCount'),
  bagDrawer: document.getElementById('bagDrawer'),
  bagOverlay: document.getElementById('bagOverlay'),
  bagItems: document.getElementById('bagItems'),
  bagSubtotal: document.getElementById('bagSubtotal'),
  bagFooter: document.getElementById('bagFooter'),
  openBagBtn: document.getElementById('openBagBtn'),
  closeBagBtn: document.getElementById('closeBagBtn'),
  proceedCheckoutBtn: document.getElementById('proceedCheckoutBtn'),
  quickViewOverlay: document.getElementById('quickViewOverlay'),
  closeQvBtn: document.getElementById('closeQvBtn'),
  qvImg: document.getElementById('qvImg'),
  qvCat: document.getElementById('qvCat'),
  qvTitle: document.getElementById('qvTitle'),
  qvPrice: document.getElementById('qvPrice'),
  qvDesc: document.getElementById('qvDesc'),
  qvSizes: document.getElementById('qvSizes'),
  qvAddBtn: document.getElementById('qvAddBtn'),
  checkoutOverlay: document.getElementById('checkoutOverlay'),
  closeCheckoutBtn: document.getElementById('closeCheckoutBtn'),
  checkoutForm: document.getElementById('checkoutForm'),
  checkoutFormWrap: document.getElementById('checkoutFormWrap'),
  orderSuccessWrap: document.getElementById('orderSuccessWrap'),
  orderSuccessMsg: document.getElementById('orderSuccessMsg'),
  doneOrderBtn: document.getElementById('doneOrderBtn'),
  addressGroup: document.getElementById('addressGroup'),
  custAddress: document.getElementById('custAddress'),
  checkoutTotal: document.getElementById('checkoutTotal'),
  lightboxOverlay: document.getElementById('lightboxOverlay'),
  closeLightboxBtn: document.getElementById('closeLightboxBtn'),
  lightboxImg: document.getElementById('lightboxImg'),
  lightboxCaption: document.getElementById('lightboxCaption'),
  mobileMenuBtn: document.getElementById('mobileMenuBtn'),
  mobileNav: document.getElementById('mobileNav'),
  toast: document.getElementById('toast')
};

function updateLiveStoreStatus() {
  const now = new Date();
  const hour = now.getHours();
  const isOpen = hour >= 11 && hour < 21;
  const dot = document.querySelector('#liveStoreStatus .status-dot');
  const text = document.getElementById('statusText');
  if (!dot || !text) return;
  if (isOpen) {
    dot.classList.remove('closed');
    text.textContent = 'Open Now · Closes 9:00 PM';
  } else {
    dot.classList.add('closed');
    text.textContent = 'Closed Now · Opens 11:00 AM';
  }
}

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    els.toast.classList.remove('show');
  }, 2400);
}

function saveBag() {
  localStorage.setItem('zudio_sambalpur_bag', JSON.stringify(state.bag));
  renderBag();
}

function getFilteredProducts() {
  let list = PRODUCTS.filter((p) => {
    const matchesCat = state.filter === 'all' || p.category === state.filter;
    const q = state.search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q) ||
      String(p.price).includes(q);
    return matchesCat && matchesSearch;
  });

  if (state.sort === 'low-high') {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === 'high-low') {
    list = [...list].sort((a, b) => b.price - a.price);
  }
  return list;
}

function renderProducts() {
  const items = getFilteredProducts();
  els.resultsCount.textContent = `Showing ${items.length} ${items.length === 1 ? 'item' : 'items'}`;
  els.clearFiltersBtn.hidden = state.filter === 'all' && !state.search.trim() && state.sort === 'featured';

  if (items.length === 0) {
    els.productGrid.innerHTML = `
      <div class="empty-state">
        <p>No matching products found. Try clearing your search or switching categories.</p>
      </div>
    `;
    return;
  }

  els.productGrid.innerHTML = items
    .map(
      (p) => `
      <article class="product-card">
        <div class="product-img-wrap">
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
          <span class="product-tag">${p.tag}</span>
          <button class="qv-trigger" data-qv="${p.id}">Quick View</button>
        </div>
        <div class="product-body">
          <span class="product-cat">${p.categoryLabel}</span>
          <h3 class="product-title">${p.title}</h3>
          <div class="product-price-row">
            <span class="product-price">₹${p.price}</span>
            <button class="add-btn" data-add="${p.id}">+ Add to Bag</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

function setFilter(cat) {
  state.filter = cat;
  document.querySelectorAll('#filterPills .pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.filter === cat);
  });
  renderProducts();
}

function addToBag(productId, size) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const chosenSize = size || product.sizes[0];
  const existing = state.bag.find((item) => item.id === productId && item.size === chosenSize);
  if (existing) {
    existing.qty += 1;
  } else {
    state.bag.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      size: chosenSize,
      qty: 1
    });
  }
  saveBag();
  showToast(`Added "${product.title}" (${chosenSize}) to bag`);
}

function getBagSubtotal() {
  return state.bag.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function renderBag() {
  const totalQty = state.bag.reduce((sum, item) => sum + item.qty, 0);
  els.bagCount.textContent = totalQty;
  const subtotal = getBagSubtotal();
  els.bagSubtotal.textContent = `₹${subtotal}`;

  if (state.bag.length === 0) {
    els.bagItems.innerHTML = `
      <div class="empty-state">
        <p>Your shopping bag is empty.</p>
        <p style="font-size:0.82rem;">Explore our ₹99–₹899 collection at Fortune Tower, Sambalpur.</p>
      </div>
    `;
    els.proceedCheckoutBtn.disabled = true;
    els.proceedCheckoutBtn.style.opacity = '0.5';
    return;
  }

  els.proceedCheckoutBtn.disabled = false;
  els.proceedCheckoutBtn.style.opacity = '1';

  els.bagItems.innerHTML = state.bag
    .map(
      (item, idx) => `
      <div class="bag-item">
        <img src="${item.image}" alt="${item.title}" />
        <div class="bag-item-info">
          <h4>${item.title}</h4>
          <div class="bag-item-meta">Size: ${item.size} · ₹${item.price} each</div>
          <div class="bag-item-controls">
            <div class="qty-box">
              <button type="button" data-qty-dec="${idx}" aria-label="Decrease quantity">−</button>
              <span>${item.qty}</span>
              <button type="button" data-qty-inc="${idx}" aria-label="Increase quantity">+</button>
            </div>
            <strong>₹${item.price * item.qty}</strong>
          </div>
        </div>
      </div>
    `
    )
    .join('');
}

function openBag() {
  els.bagOverlay.hidden = false;
  els.bagDrawer.hidden = false;
}

function closeBag() {
  els.bagOverlay.hidden = true;
  els.bagDrawer.hidden = true;
}

function openQuickView(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;
  state.activeProduct = p;
  state.selectedSize = p.sizes[0];

  els.qvImg.src = p.image;
  els.qvImg.alt = p.title;
  els.qvCat.textContent = p.categoryLabel;
  els.qvTitle.textContent = p.title;
  els.qvPrice.textContent = `₹${p.price}`;
  els.qvDesc.textContent = p.description;

  els.qvSizes.innerHTML = p.sizes
    .map(
      (sz, i) =>
        `<button type="button" class="size-pill ${i === 0 ? 'active' : ''}" data-size="${sz}">${sz}</button>`
    )
    .join('');

  els.quickViewOverlay.hidden = false;
}

function closeQuickView() {
  els.quickViewOverlay.hidden = true;
}

function updateCheckoutTotal() {
  const method = document.querySelector('input[name="fulfillment"]:checked')?.value || 'pickup';
  const deliveryFee = method === 'delivery' ? 49 : 0;
  const total = getBagSubtotal() + deliveryFee;
  els.checkoutTotal.textContent = `₹${total}`;
  els.addressGroup.hidden = method !== 'delivery';
  els.custAddress.required = method === 'delivery';
}

function openCheckout() {
  closeBag();
  els.checkoutFormWrap.hidden = false;
  els.orderSuccessWrap.hidden = true;
  updateCheckoutTotal();
  els.checkoutOverlay.hidden = false;
}

function closeCheckout() {
  els.checkoutOverlay.hidden = true;
}

// Event Listeners
els.filterPills.addEventListener('click', (e) => {
  const btn = e.target.closest('.pill');
  if (!btn) return;
  setFilter(btn.dataset.filter);
});

document.querySelectorAll('[data-nav-cat]').forEach((link) => {
  link.addEventListener('click', () => {
    setFilter(link.dataset.navCat);
    els.mobileNav.classList.remove('open');
  });
});

document.querySelectorAll('[data-cat-jump]').forEach((card) => {
  card.addEventListener('click', () => {
    setFilter(card.dataset.catJump);
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });
});

els.sortSelect.addEventListener('change', (e) => {
  state.sort = e.target.value;
  renderProducts();
});

els.searchInput.addEventListener('input', (e) => {
  state.search = e.target.value;
  renderProducts();
});

els.clearFiltersBtn.addEventListener('click', () => {
  state.search = '';
  state.sort = 'featured';
  els.searchInput.value = '';
  els.sortSelect.value = 'featured';
  setFilter('all');
});

els.productGrid.addEventListener('click', (e) => {
  const addBtn = e.target.closest('[data-add]');
  if (addBtn) {
    addToBag(addBtn.dataset.add);
    return;
  }
  const qvBtn = e.target.closest('[data-qv]');
  if (qvBtn) {
    openQuickView(qvBtn.dataset.qv);
  }
});

els.qvSizes.addEventListener('click', (e) => {
  const pill = e.target.closest('.size-pill');
  if (!pill) return;
  state.selectedSize = pill.dataset.size;
  els.qvSizes.querySelectorAll('.size-pill').forEach((b) => b.classList.remove('active'));
  pill.classList.add('active');
});

els.qvAddBtn.addEventListener('click', () => {
  if (!state.activeProduct) return;
  addToBag(state.activeProduct.id, state.selectedSize);
  closeQuickView();
});

els.openBagBtn.addEventListener('click', openBag);
els.closeBagBtn.addEventListener('click', closeBag);
els.bagOverlay.addEventListener('click', closeBag);

els.bagItems.addEventListener('click', (e) => {
  const inc = e.target.closest('[data-qty-inc]');
  const dec = e.target.closest('[data-qty-dec]');
  if (inc) {
    const idx = Number(inc.dataset.qtyInc);
    state.bag[idx].qty += 1;
    saveBag();
  } else if (dec) {
    const idx = Number(dec.dataset.qtyDec);
    if (state.bag[idx].qty > 1) {
      state.bag[idx].qty -= 1;
    } else {
      state.bag.splice(idx, 1);
    }
    saveBag();
  }
});

els.proceedCheckoutBtn.addEventListener('click', openCheckout);
els.closeCheckoutBtn.addEventListener('click', closeCheckout);
els.closeQvBtn.addEventListener('click', closeQuickView);
els.quickViewOverlay.addEventListener('click', (e) => {
  if (e.target === els.quickViewOverlay) closeQuickView();
});
els.checkoutOverlay.addEventListener('click', (e) => {
  if (e.target === els.checkoutOverlay) closeCheckout();
});

document.querySelectorAll('input[name="fulfillment"]').forEach((radio) => {
  radio.addEventListener('change', updateCheckoutTotal);
});

els.checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('custName').value.trim();
  const method = document.querySelector('input[name="fulfillment"]:checked').value;
  const orderId = 'ZUD-' + Math.floor(100000 + Math.random() * 900000);

  els.orderSuccessMsg.textContent =
    method === 'pickup'
      ? `Thank you, ${name}! Order ${orderId} is reserved for Store Pickup at Zudio — Fortune Tower, Modipara Square, Sambalpur (Ready in 2 hours).`
      : `Thank you, ${name}! Order ${orderId} is confirmed for same-day delivery in Sambalpur. Our Fortune Tower team will call you shortly.`;

  state.bag = [];
  saveBag();
  els.checkoutFormWrap.hidden = true;
  els.orderSuccessWrap.hidden = false;
  els.checkoutForm.reset();
});

els.doneOrderBtn.addEventListener('click', closeCheckout);

// Lightbox for Google Maps Store Photos
document.querySelectorAll('[data-lightbox]').forEach((el) => {
  el.addEventListener('click', () => {
    els.lightboxImg.src = el.dataset.lightbox;
    els.lightboxCaption.textContent = el.dataset.caption || '';
    els.lightboxOverlay.hidden = false;
  });
});

els.closeLightboxBtn.addEventListener('click', () => {
  els.lightboxOverlay.hidden = true;
});

els.lightboxOverlay.addEventListener('click', (e) => {
  if (e.target === els.lightboxOverlay) els.lightboxOverlay.hidden = true;
});

els.mobileMenuBtn.addEventListener('click', () => {
  const isOpen = els.mobileNav.classList.toggle('open');
  els.mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
});

// Init
updateLiveStoreStatus();
renderProducts();
renderBag();
