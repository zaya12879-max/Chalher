import { products } from './products.js';
import { addToCart, initStorefrontUI, formatPrice, renderCartDrawer } from './store.js';

document.addEventListener('DOMContentLoaded', () => {
  initStorefrontUI();
  renderCollection('all');
  setupFilters();
});

const renderCollection = (category) => {
  const grid = document.getElementById('collectionGrid');
  if (!grid) return;

  const items =
    category === 'all'
      ? products
      : products.filter((product) => product.category === category);

  grid.innerHTML = items
    .map(
      (product) => `
        <article class="product-card">
          <a href="product.html?id=${product.id}" class="product-image">
            <img src="${product.image}" alt="${product.name}">
          </a>
          <div class="product-info">
            <div>
              <p class="product-name">${product.name}</p>
              <p class="product-meta">${product.color} · ${product.pattern}</p>
            </div>
            <div class="product-footer">
              <span class="product-price">${formatPrice(product.price)}</span>
              <button class="btn-ghost" data-add="${product.id}">Ajouter</button>
            </div>
          </div>
        </article>
      `
    )
    .join('');

  grid.querySelectorAll('[data-add]').forEach((button) => {
    button.addEventListener('click', () => {
      addToCart(button.dataset.add, 1);
      renderCartDrawer();
      button.textContent = 'Ajouté';
      button.classList.add('added');
      setTimeout(() => {
        button.textContent = 'Ajouter';
        button.classList.remove('added');
      }, 1200);
    });
  });
};

const setupFilters = () => {
  const filters = document.querySelectorAll('[data-filter]');
  filters.forEach((filter) => {
    filter.addEventListener('click', () => {
      filters.forEach((btn) => btn.classList.remove('active'));
      filter.classList.add('active');
      renderCollection(filter.dataset.filter);
    });
  });
};
