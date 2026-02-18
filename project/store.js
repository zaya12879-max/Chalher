import { products } from './products.js';

const CART_KEY = 'chalher_cart';

const formatPrice = (value) => `${value.toFixed(2)} €`;

const getCart = () => {
  const raw = localStorage.getItem(CART_KEY);
  return raw ? JSON.parse(raw) : [];
};

const saveCart = (cart) => {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
};

const addToCart = (productId, quantity = 1) => {
  const cart = getCart();
  const existing = cart.find((item) => item.productId === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ id: `item-${Date.now()}`, productId, quantity });
  }
  saveCart(cart);
  return cart;
};

const removeFromCart = (itemId) => {
  const cart = getCart().filter((item) => item.id !== itemId);
  saveCart(cart);
  return cart;
};

const clearCart = () => {
  localStorage.removeItem(CART_KEY);
};

const buildCartItems = (cart) =>
  cart
    .map((item) => {
      const product = products.find((entry) => entry.id === item.productId);
      return product
        ? { ...item, product, lineTotal: product.price * item.quantity }
        : null;
    })
    .filter(Boolean);

const renderCartDrawer = () => {
  const cartDrawer = document.getElementById('cartDrawer');
  if (!cartDrawer) return;

  const cartCount = document.getElementById('cartCount');
  const cartItemsEl = document.getElementById('cartItems');
  const cartTotalEl = document.getElementById('cartTotal');
  const cart = buildCartItems(getCart());

  if (cartCount) {
    cartCount.textContent = cart.reduce((acc, item) => acc + item.quantity, 0);
  }

  if (!cartItemsEl || !cartTotalEl) return;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p class="empty-state">Votre panier est vide.</p>';
    cartTotalEl.textContent = formatPrice(0);
    return;
  }

  let total = 0;
  cartItemsEl.innerHTML = cart
    .map((item) => {
      total += item.lineTotal;
      return `
        <div class="cart-item">
          <img src="${item.product.image}" alt="${item.product.name}">
          <div>
            <p class="cart-item-title">${item.product.name}</p>
            <p class="cart-item-meta">Quantité: ${item.quantity}</p>
            <p class="cart-item-price">${formatPrice(item.lineTotal)}</p>
            <button class="text-link" data-remove-id="${item.id}">Retirer</button>
          </div>
        </div>
      `;
    })
    .join('');

  cartTotalEl.textContent = formatPrice(total);

  cartItemsEl.querySelectorAll('[data-remove-id]').forEach((button) => {
    button.addEventListener('click', () => {
      removeFromCart(button.dataset.removeId);
      renderCartDrawer();
    });
  });
};

const setupCartDrawer = () => {
  const openButton = document.getElementById('cartButton');
  const cartDrawer = document.getElementById('cartDrawer');
  const closeButton = document.getElementById('cartClose');

  if (!openButton || !cartDrawer) return;

  openButton.addEventListener('click', () => {
    cartDrawer.classList.add('open');
  });

  if (closeButton) {
    closeButton.addEventListener('click', () => {
      cartDrawer.classList.remove('open');
    });
  }

  cartDrawer.addEventListener('click', (event) => {
    if (event.target.classList.contains('cart-drawer')) {
      cartDrawer.classList.remove('open');
    }
  });
};

const setupMenuDrawer = () => {
  const menuButton = document.getElementById('menuButton');
  const menuDrawer = document.getElementById('menuDrawer');
  const menuClose = document.getElementById('menuClose');

  if (!menuButton || !menuDrawer) return;

  menuButton.addEventListener('click', () => {
    menuDrawer.classList.add('open');
  });

  if (menuClose) {
    menuClose.addEventListener('click', () => {
      menuDrawer.classList.remove('open');
    });
  }

  menuDrawer.addEventListener('click', (event) => {
    if (event.target.classList.contains('menu-drawer')) {
      menuDrawer.classList.remove('open');
    }
  });
};

const setupSearch = () => {
  const searchInput = document.getElementById('siteSearch');
  const searchResults = document.getElementById('searchResults');

  if (!searchInput || !searchResults) return;

  const renderResults = (items) => {
    if (items.length === 0) {
      searchResults.innerHTML = '<p class="empty-state">Aucun résultat.</p>';
      return;
    }

    searchResults.innerHTML = items
      .map(
        (product) => `
          <a class="search-result" href="product.html?id=${product.id}">
            <img src="${product.image}" alt="${product.name}">
            <div>
              <p>${product.name}</p>
              <span>${formatPrice(product.price)}</span>
            </div>
          </a>
        `
      )
      .join('');
  };

  searchInput.addEventListener('input', (event) => {
    const query = event.target.value.trim().toLowerCase();
    if (!query) {
      searchResults.innerHTML = '';
      searchResults.classList.remove('open');
      return;
    }

    const filtered = products.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.color.toLowerCase().includes(query)
    );
    renderResults(filtered);
    searchResults.classList.add('open');
  });

  document.addEventListener('click', (event) => {
    if (!searchResults.contains(event.target) && event.target !== searchInput) {
      searchResults.classList.remove('open');
    }
  });
};

const initStorefrontUI = () => {
  setupMenuDrawer();
  setupCartDrawer();
  setupSearch();
  renderCartDrawer();
};

export {
  addToCart,
  removeFromCart,
  clearCart,
  getCart,
  buildCartItems,
  formatPrice,
  renderCartDrawer,
  initStorefrontUI
};
