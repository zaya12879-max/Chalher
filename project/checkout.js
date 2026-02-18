import {
  buildCartItems,
  clearCart,
  formatPrice,
  getCart,
  initStorefrontUI
} from './store.js';

document.addEventListener('DOMContentLoaded', () => {
  initStorefrontUI();
  renderOrderSummary();
  setupPaymentTabs();
  setupCheckoutForm();
});

const renderOrderSummary = () => {
  const orderItems = document.getElementById('orderItems');
  const subtotalEl = document.getElementById('subtotal');
  const totalEl = document.getElementById('total');

  if (!orderItems || !subtotalEl || !totalEl) return;

  const cart = buildCartItems(getCart());
  if (cart.length === 0) {
    orderItems.innerHTML = '<p class="empty-state">Votre panier est vide.</p>';
    subtotalEl.textContent = formatPrice(0);
    totalEl.textContent = formatPrice(0);
    return;
  }

  let subtotal = 0;
  orderItems.innerHTML = cart
    .map((item) => {
      subtotal += item.lineTotal;
      return `
        <div class="summary-item">
          <div>
            <p class="summary-title">${item.product.name}</p>
            <p class="summary-meta">Quantité: ${item.quantity}</p>
          </div>
          <span>${formatPrice(item.lineTotal)}</span>
        </div>
      `;
    })
    .join('');

  subtotalEl.textContent = formatPrice(subtotal);
  totalEl.textContent = formatPrice(subtotal);
};

const setupPaymentTabs = () => {
  const tabs = document.querySelectorAll('[data-payment]');
  const panels = document.querySelectorAll('.payment-panel');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((btn) => btn.classList.remove('active'));
      panels.forEach((panel) => panel.classList.remove('active'));

      tab.classList.add('active');
      const target = document.getElementById(tab.dataset.payment);
      if (target) target.classList.add('active');
    });
  });
};

const setupCheckoutForm = () => {
  const form = document.getElementById('checkoutForm');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const cart = getCart();
    if (cart.length === 0) {
      alert('Votre panier est vide.');
      return;
    }

    clearCart();
    alert('Merci, votre commande a été confirmée.');
    window.location.href = 'index.html';
  });
};
