import { initStorefrontUI } from './store.js';

document.addEventListener('DOMContentLoaded', () => {
  initStorefrontUI();
  const tabs = document.querySelectorAll('[data-auth-tab]');
  const panels = document.querySelectorAll('.auth-panel');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((item) => item.classList.remove('active'));
      panels.forEach((panel) => panel.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById(tab.dataset.authTab);
      if (target) target.classList.add('active');
    });
  });

  const forms = document.querySelectorAll('.auth-panel form');
  forms.forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      alert('Merci ! Le service de compte arrive bientôt.');
    });
  });
});
