const nav = document.querySelector('.nav');
const toggle = nav.querySelector('.nav-toggle');
const menu = document.getElementById(toggle.getAttribute('aria-controls'));
const mobile = window.matchMedia('(max-width: 720px)');
let focusedMenuControl = null;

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
    focusedMenuControl = null;
    setMenuOpen(false);
  }
});

document.addEventListener('focusin', (event) => {
  const isMenuControl = menu.contains(event.target) || event.target === toggle;
  focusedMenuControl = isMenuControl ? event.target : null;
  if (!isMenuControl) {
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
  // A control hidden by the new breakpoint may already have lost browser focus.
  if (mobile.matches && menu.contains(focusedMenuControl)) {
    toggle.focus();
  } else if (!mobile.matches && focusedMenuControl === toggle) {
    menu.querySelector('a').focus();
  }
  setMenuOpen(false);
});

nav.closest('.header').classList.add('menu-ready');
