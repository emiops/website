const nav = document.querySelector('.nav');
const toggle = nav.querySelector('.nav-toggle');
const menu = document.getElementById(toggle.getAttribute('aria-controls'));
const mobile = window.matchMedia('(max-width: 720px)');
const logo = nav.querySelector('.logo');
const logoImage = logo.querySelector('img');

function showLogoFallback() {
  logo.classList.add('image-failed');
}

logoImage.addEventListener('error', showLogoFallback);
if (logoImage.complete && logoImage.naturalWidth === 0) {
  showLogoFallback();
}

function setMenuOpen(isOpen) {
  nav.classList.toggle('open', isOpen);
  toggle.setAttribute('aria-expanded', String(isOpen));
  toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
}

toggle.addEventListener('click', () => {
  setMenuOpen(toggle.getAttribute('aria-expanded') === 'false');
});

nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    setMenuOpen(false);
  }
});

document.addEventListener('click', (event) => {
  if (!nav.contains(event.target)) {
    setMenuOpen(false);
  }
});

document.addEventListener('focusin', (event) => {
  if (!menu.contains(event.target) && event.target !== toggle) {
    setMenuOpen(false);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenuOpen(false);
    toggle.focus();
  }
});

mobile.addEventListener('change', () => {
  if (mobile.matches && menu.contains(document.activeElement)) {
    toggle.focus();
  } else if (!mobile.matches && document.activeElement === toggle) {
    menu.querySelector('a').focus();
  }
  setMenuOpen(false);
});

nav.closest('.header').classList.add('menu-ready');
