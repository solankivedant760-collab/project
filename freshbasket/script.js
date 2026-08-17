/* ============================================================
   FreshBasket - Main Script
   Owned & Developed by Vedant Solanki © 2026
   ============================================================ */

'use strict';

/* ---------- Product Data ---------- */
const products = [
  {
    id: 1,
    name: 'Tomato',
    price: 40,
    unit: '/kg',
    img: `<svg viewBox="0 0 100 100" role="img" aria-label="Fresh Tomato">
      <circle cx="50" cy="55" r="31" fill="#e63946"/>
      <circle cx="41" cy="52" r="6" fill="#d62828" opacity=".5"/>
      <circle cx="60" cy="64" r="7" fill="#d62828" opacity=".5"/>
      <path d="M50 28C44 18 26 16 20 26c8 2 16 6 20 13" fill="#d62828"/>
      <path d="M50 28c6-10 24-12 30-2-8 2-16 6-20 13" fill="#d62828"/>
      <path d="M50 28l-5-13h10z" fill="#2d6a4f"/>
    </svg>`
  },
  {
    id: 2,
    name: 'Potato',
    price: 30,
    unit: '/kg',
    img: `<svg viewBox="0 0 100 100" role="img" aria-label="Fresh Potato">
      <ellipse cx="50" cy="55" rx="31" ry="24" fill="#c8a165"/>
      <ellipse cx="50" cy="55" rx="31" ry="24" fill="none" stroke="#a97c4b" stroke-width="2"/>
      <circle cx="38" cy="47" r="3" fill="#8b5e2b"/>
      <circle cx="58" cy="40" r="2.4" fill="#8b5e2b"/>
      <circle cx="63" cy="60" r="3" fill="#8b5e2b"/>
      <circle cx="45" cy="68" r="2" fill="#8b5e2b"/>
    </svg>`
  },
  {
    id: 3,
    name: 'Onion',
    price: 35,
    unit: '/kg',
    img: `<svg viewBox="0 0 100 100" role="img" aria-label="Fresh Onion">
      <ellipse cx="50" cy="56" rx="26" ry="31" fill="#b96aa0"/>
      <ellipse cx="50" cy="56" rx="26" ry="31" fill="none" stroke="#98487e" stroke-width="2"/>
      <path d="M50 28c-3-8-12-10-16-6 5 1 9 3 12 7" fill="#98487e"/>
      <path d="M50 28c3-8 12-10 16-6-5 1-9 3-12 7" fill="#98487e"/>
      <path d="M50 27l-3-11h6z" fill="#2d6a4f"/>
      <path d="M42 50c-3 4 1 8 4 4-1-2-2-3-4-4" fill="#8d3b76"/>
    </svg>`
  },
  {
    id: 4,
    name: 'Carrot',
    price: 60,
    unit: '/kg',
    img: `<svg viewBox="0 0 100 100" role="img" aria-label="Fresh Carrot">
      <path d="M50 24l-17 55c-1 5 4 8 8 5l8-7 9 7c4 3 9 0 8-5z" fill="#f77f00"/>
      <path d="M50 24l-17 55c-1 5 4 8 8 5l9-8z" fill="#fb8500"/>
      <path d="M47 25C45 15 37 12 31 12c3 4 4 8 3 13" stroke="#2d6a4f" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M50 25C50 14 50 10 50 8" stroke="#40916c" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M53 25C55 15 63 12 69 12c-3 4-4 8-3 13" stroke="#2d6a4f" stroke-width="4" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 5,
    name: 'Broccoli',
    price: 80,
    unit: '/kg',
    img: `<svg viewBox="0 0 100 100" role="img" aria-label="Fresh Broccoli">
      <path d="M43 62l-2 23M57 62l2 23" stroke="#386641" stroke-width="6" stroke-linecap="round"/>
      <circle cx="37" cy="52" r="10" fill="#2d6a4f"/>
      <circle cx="50" cy="45" r="11" fill="#40916c"/>
      <circle cx="63" cy="52" r="10" fill="#2d6a4f"/>
      <circle cx="43" cy="38" r="9" fill="#52b788"/>
      <circle cx="57" cy="37" r="9" fill="#74c69d"/>
    </svg>`
  },
  {
    id: 6,
    name: 'Spinach',
    price: 25,
    unit: '/bunch',
    img: `<svg viewBox="0 0 100 100" role="img" aria-label="Fresh Spinach bunch">
      <path d="M50 80C28 68 25 40 32 26c11 8 18 22 18 32 0-16 8-30 20-34-4 14-8 28-20 32 10-4 16-10 22-18-2 16-12 30-22 42z" fill="#40916c"/>
      <path d="M50 80C28 68 25 40 32 26c11 8 18 22 18 32z" fill="#52b788"/>
      <path d="M50 80L50 22" stroke="#2d6a4f" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 7,
    name: 'Capsicum',
    price: 70,
    unit: '/kg',
    img: `<svg viewBox="0 0 100 100" role="img" aria-label="Fresh Capsicum">
      <path d="M50 30C36 30 28 43 30 58c2 15 11 23 20 23s18-8 20-23c2-15-6-28-20-28z" fill="#38b000"/>
      <path d="M30 58c-2 15 7 23 20 23-9 0-18-8-20-23z" fill="#2f9e00"/>
      <path d="M50 30c-5-4-9-6-12-6M50 30c5-4 9-6 12-6" stroke="#2d6a4f" stroke-width="4" stroke-linecap="round" fill="none"/>
    </svg>`
  },
  {
    id: 8,
    name: 'Cauliflower',
    price: 50,
    unit: '/piece',
    img: `<svg viewBox="0 0 100 100" role="img" aria-label="Fresh Cauliflower">
      <path d="M43 60l-2 22M57 60l2 22" stroke="#386641" stroke-width="6" stroke-linecap="round"/>
      <path d="M36 56c-4 6 2 11 8 8 3 6 10 6 13 0 4 4 10 3 12-2" fill="#95d5b2"/>
      <circle cx="36" cy="50" r="10" fill="#e9edc9"/>
      <circle cx="50" cy="43" r="11" fill="#fdfbf7"/>
      <circle cx="64" cy="50" r="10" fill="#e9edc9"/>
      <circle cx="42" cy="36" r="9" fill="#fdfbf7"/>
      <circle cx="58" cy="35" r="9" fill="#fefdfa"/>
    </svg>`
  }
];

/* ---------- DOM Elements ---------- */
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const cartBtn = document.getElementById('cartBtn');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartFooter = document.getElementById('cartFooter');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const checkoutModal = document.getElementById('checkoutModal');
const modalClose = document.getElementById('modalClose');
const modalOk = document.getElementById('modalOk');
const modalTotal = document.getElementById('modalTotal');
const toast = document.getElementById('toast');
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

/* ---------- Cart State (localStorage) ---------- */
let cart = loadCart();

function loadCart() {
  try {
    const saved = localStorage.getItem('freshbasket_cart');
    return saved ? JSON.parse(saved) : {};
  } catch (e) {
    return {};
  }
}

function saveCart() {
  localStorage.setItem('freshbasket_cart', JSON.stringify(cart));
}

/* ---------- Render Products ---------- */
function renderProducts(filter = '') {
  const query = filter.trim().toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(query));

  if (filtered.length === 0) {
    productsGrid.innerHTML = `<div class="no-results">😕 No vegetables found for "${filter.trim()}".</div>`;
    return;
  }

  productsGrid.innerHTML = filtered.map(p => `
    <div class="product-card">
      <div class="product-img">${p.img}</div>
      <div class="product-body">
        <h3 class="product-name">${p.name}</h3>
        <p class="product-price">₹${p.price} <small>${p.unit}</small></p>
        <button class="add-btn" data-id="${p.id}">Add to Cart 🛒</button>
      </div>
    </div>
  `).join('');
}

renderProducts();

/* ---------- Search / Filter ---------- */
searchInput.addEventListener('input', () => renderProducts(searchInput.value));

document.getElementById('searchBtn').addEventListener('click', () => {
  renderProducts(searchInput.value);
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
});

searchInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    e.preventDefault();
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  }
});

/* ---------- Add to Cart ---------- */
productsGrid.addEventListener('click', e => {
  const btn = e.target.closest('.add-btn');
  if (!btn) return;
  addToCart(Number(btn.dataset.id));
});

function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  updateCartUI();
  showToast(`${product.name} added to cart!`);
  bumpBadge();
}

/* ---------- Update Cart UI ---------- */
function updateCartUI() {
  const ids = Object.keys(cart);
  const totalItems = ids.reduce((sum, id) => sum + cart[id], 0);
  cartCount.textContent = totalItems;

  const totalPrice = ids.reduce((sum, id) => {
    const product = products.find(p => p.id === Number(id));
    return product ? sum + product.price * cart[id] : sum;
  }, 0);
  cartTotal.textContent = `₹${totalPrice}`;

  renderCartItems(ids);
  toggleCartViews(totalItems > 0);
}

function renderCartItems(ids) {
  if (ids.length === 0) {
    cartItems.innerHTML = '';
    return;
  }

  cartItems.innerHTML = ids.map(id => {
    const product = products.find(p => p.id === Number(id));
    const qty = cart[id];
    return `
      <div class="cart-item">
        <div class="cart-item-img">${product.img.replace('<svg', '<svg width="44" height="44"')}</div>
        <div class="cart-item-info">
          <h4>${product.name}</h4>
          <p class="cart-item-price">₹${product.price} × ${qty} = <strong>₹${product.price * qty}</strong></p>
          <div class="qty-control">
            <button class="qty-minus" data-id="${product.id}" aria-label="Decrease quantity">−</button>
            <span>${qty}</span>
            <button class="qty-plus" data-id="${product.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button class="remove-item" data-id="${product.id}" aria-label="Remove ${product.name}">🗑️</button>
      </div>
    `;
  }).join('');
}

function toggleCartViews(hasItems) {
  cartItems.style.display = hasItems ? 'flex' : 'none';
  cartEmpty.classList.toggle('hidden', hasItems);
  cartFooter.style.display = hasItems ? 'block' : 'none';
}

/* ---------- Cart Quantity Controls ---------- */
cartItems.addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn) return;
  const id = btn.dataset.id;

  if (btn.classList.contains('qty-plus')) {
    cart[id] = (cart[id] || 0) + 1;
  } else if (btn.classList.contains('qty-minus')) {
    cart[id]--;
    if (cart[id] <= 0) delete cart[id];
  } else if (btn.classList.contains('remove-item')) {
    delete cart[id];
  }

  saveCart();
  updateCartUI();
});

/* ---------- Cart Drawer ---------- */
cartBtn.addEventListener('click', openCart);
closeCart.addEventListener('click', closeCartDrawer);
cartOverlay.addEventListener('click', closeCartDrawer);

function openCart() {
  cartDrawer.classList.add('open');
  cartOverlay.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
  cartDrawer.classList.remove('open');
  cartOverlay.classList.remove('show');
  document.body.style.overflow = '';
}

/* ---------- Checkout ---------- */
checkoutBtn.addEventListener('click', () => {
  const ids = Object.keys(cart);
  if (ids.length === 0) {
    showToast('Your cart is empty!');
    return;
  }

  const totalPrice = ids.reduce((sum, id) => {
    const product = products.find(p => p.id === Number(id));
    return product ? sum + product.price * cart[id] : sum;
  }, 0);

  modalTotal.textContent = `₹${totalPrice}`;
  checkoutModal.classList.add('show');
  cartDrawer.classList.remove('open');
  cartOverlay.classList.remove('show');

  cart = {};
  saveCart();
  updateCartUI();
});

function closeModal() {
  checkoutModal.classList.remove('show');
}

modalClose.addEventListener('click', closeModal);
modalOk.addEventListener('click', closeModal);
checkoutModal.addEventListener('click', e => {
  if (e.target === checkoutModal) closeModal();
});

/* ---------- Toast ---------- */
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

function bumpBadge() {
  cartCount.classList.remove('bump');
  void cartCount.offsetWidth;
  cartCount.classList.add('bump');
}

/* ---------- Mobile Menu ---------- */
menuBtn.addEventListener('click', () => {
  nav.classList.toggle('open');
  menuBtn.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', nav.classList.contains('open'));
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn.classList.remove('open');
  });
});

/* ---------- Active Nav on Scroll ---------- */
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  sections.forEach(section => {
    const top = section.offsetTop - 120;
    const bottom = top + section.offsetHeight;
    if (scrollY >= top && scrollY < bottom) {
      document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${section.id}`);
      });
    }
  });
});

/* ---------- Contact Form ---------- */
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('contactName').value.trim();
  const email = document.getElementById('contactEmail').value.trim();
  const subject = document.getElementById('contactSubject').value.trim();
  const message = document.getElementById('contactMessage').value.trim();

  if (!name || !email || !subject || !message) {
    showToast('Please fill in all fields.');
    return;
  }

  const success = document.getElementById('contactSuccess');
  success.classList.add('show');
  showToast('Message sent successfully!');
  e.target.reset();
  setTimeout(() => success.classList.remove('show'), 4000);
});

/* ---------- Newsletter Form ---------- */
document.getElementById('newsletterForm').addEventListener('submit', e => {
  e.preventDefault();
  const email = document.getElementById('newsletterEmail').value.trim();

  if (!email || !email.includes('@')) {
    showToast('Please enter a valid email.');
    return;
  }

  const success = document.getElementById('newsletterSuccess');
  success.classList.add('show');
  showToast('Subscribed successfully! 🎉');
  e.target.reset();
  setTimeout(() => success.classList.remove('show'), 4000);
});

/* ---------- Initialize ---------- */
updateCartUI();
