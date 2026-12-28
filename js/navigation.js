const header = document.querySelector('.header');
const burger = document.querySelector('.burger');
const dropdown = document.querySelector('.dropdown');
const toggle = dropdown?.querySelector('.dropdown-toggle');

function setDropdown(open) {
  if (!dropdown || !toggle) return;
  dropdown.classList.toggle('show', open);
  toggle.setAttribute('aria-expanded', String(open));
}

function setMenu(open) {
  if (!header || !burger) return;
  header.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
  if (!open) setDropdown(false);
}

function onScroll() {
  if (!header) return;
  header.classList.toggle('solid', window.scrollY > 36);
}

burger?.addEventListener('click', () => {
  setMenu(!header.classList.contains('open'));
});

toggle?.addEventListener('click', (e) => {
  e.stopPropagation();
  setDropdown(!dropdown.classList.contains('show'));
});

document.addEventListener('click', (e) => {
  if (e.target.closest('#menu a')) {
    setMenu(false);
  } else if (dropdown && !dropdown.contains(e.target) && !burger?.contains(e.target)) {
    setDropdown(false);
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const wasOpen = header?.classList.contains('open');
    const wasDropdown = dropdown?.classList.contains('show');
    setMenu(false);
    if (wasOpen) burger?.focus();
    else if (wasDropdown) toggle?.focus();
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth >= 1024 && header?.classList.contains('open')) {
    setMenu(false);
  }
});

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
