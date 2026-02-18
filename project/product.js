import { getProductById, getRelatedProducts } from './products.js';
import { addToCart, initStorefrontUI, formatPrice, renderCartDrawer } from './store.js';

document.addEventListener('DOMContentLoaded', () => {
  initStorefrontUI();
  renderProduct();
});

const renderProduct = () => {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');
  const product = getProductById(productId);

  const container = document.getElementById('productDetail');
  if (!container) return;

  if (!product) {
    container.innerHTML = '<p class="empty-state">Produit introuvable.</p>';
    return;
  }

  container.innerHTML = `
    <div class="product-detail">
      <div class="product-visual">
        <img src="${product.image}" alt="${product.name}">
        <div class="product-tags">
          <span>${product.category}</span>
          <span>${product.pattern}</span>
        </div>
      </div>
      <div class="product-content">
        <p class="eyebrow">CHALHER PARIS</p>
        <h1>${product.name}</h1>
        <p class="product-description">${product.description}</p>
        <div class="product-meta-grid">
          <div>
            <span>Couleur</span>
            <strong>${product.color}</strong>
          </div>
          <div>
            <span>Matière</span>
            <strong>${product.pattern}</strong>
          </div>
          <div>
            <span>Finition</span>
            <strong>Atelier parisien</strong>
          </div>
        </div>
        <div class="product-cta">
          <span class="product-price">${formatPrice(product.price)}</span>
          <button class="btn-primary" id="addToCart">Ajouter au panier</button>
        </div>
        <div class="product-details">
          <h3>Détails</h3>
          <ul>
            <li>Finition main, tombé fluide et structuré.</li>
            <li>Livré dans un coffret signature CHALHER PARIS.</li>
            <li>Entretien délicat recommandé.</li>
          </ul>
        </div>
      </div>
    </div>
  `;

  const addButton = document.getElementById('addToCart');
  if (addButton) {
    addButton.addEventListener('click', () => {
      addToCart(product.id, 1);
      renderCartDrawer();
      addButton.textContent = 'Ajouté';
      addButton.classList.add('added');
      setTimeout(() => {
        addButton.textContent = 'Ajouter au panier';
        addButton.classList.remove('added');
      }, 1200);
    });
  }

  const related = getRelatedProducts(product, 10);
  const relatedGrid = document.getElementById('relatedGrid');
  if (relatedGrid) {
    relatedGrid.innerHTML = related
      .map(
        (item) => `
          <article class="product-card">
            <a href="product.html?id=${item.id}" class="product-image">
              <img src="${item.image}" alt="${item.name}">
            </a>
            <div class="product-info">
              <div>
                <p class="product-name">${item.name}</p>
                <p class="product-meta">${item.color} · ${item.pattern}</p>
              </div>
              <div class="product-footer">
                <span class="product-price">${formatPrice(item.price)}</span>
                <button class="btn-ghost" data-add="${item.id}">Ajouter</button>
              </div>
            </div>
          </article>
        `
      )
      .join('');

    relatedGrid.querySelectorAll('[data-add]').forEach((button) => {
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
  }
};
