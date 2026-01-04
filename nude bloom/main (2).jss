document.addEventListener('DOMContentLoaded', () => {
  initGreetingAndDate();
  initThemeToggle();
  initShoppingCart();
  initFormValidation();
});

// Greeting + Date
function initGreetingAndDate() {
  const greetingEl = document.getElementById('greeting');
  const dateEl = document.getElementById('today-date');

  const now = new Date();
  const hour = now.getHours();
  let greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  if (greetingEl) greetingEl.textContent = greeting;
  if (dateEl) {
    dateEl.textContent = now.toLocaleDateString(undefined, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }
}

// Theme Toggle (White/Nude)
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  const root = document.documentElement;

  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) root.setAttribute('data-theme', savedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') || 'white';
      const next = current === 'white' ? 'nude' : 'white';
      root.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    });
  }
}

// Shopping Cart
function initShoppingCart() {
  const cartCountEl = document.getElementById('cart-count');
  const addButtons = document.querySelectorAll('.add-to-cart');

  let count = parseInt(localStorage.getItem('cartCount') || '0', 10);
  if (cartCountEl) cartCountEl.textContent = count;

  addButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      count++;
      localStorage.setItem('cartCount', count);
      if (cartCountEl) cartCountEl.textContent = count;
    });
  });
}

// Contact Form Validation
function initFormValidation() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    const name = form.querySelector('[name="name"]');
    const email = form.querySelector('[name="email"]');
    const message = form.querySelector('[name="message"]');
    const errors = [];

    if (!name.value.trim()) errors.push('Name is required.');
    if (!email.value.includes('@')) errors.push('Email must contain "@"');
    if (!message.value.trim()) errors.push('Message is required.');

    if (errors.length > 0) {
      e.preventDefault();
      alert(errors.join('\n'));
    }
  });
}