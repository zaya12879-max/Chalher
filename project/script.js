import { featuredProducts } from './products.js';
import { addToCart, initStorefrontUI, formatPrice, renderCartDrawer } from './store.js';

document.addEventListener('DOMContentLoaded', () => {
  initStorefrontUI();
  renderFeatured();
});

const renderFeatured = () => {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;

  grid.innerHTML = featuredProducts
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
