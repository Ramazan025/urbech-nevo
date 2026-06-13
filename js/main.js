// ===== Шапка: фон при скролле =====
const header = document.querySelector('[data-header]');
const onScroll = () => {
  header.classList.toggle('is-solid', window.scrollY > 40);
};
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// ===== Бургер-меню =====
const burger = document.querySelector('[data-burger]');
const mobileMenu = document.querySelector('[data-mobile-menu]');

const closeMenu = () => {
  mobileMenu.hidden = true;
  burger.setAttribute('aria-expanded', 'false');
  burger.classList.remove('is-open');
};

burger.addEventListener('click', () => {
  const isOpen = !mobileMenu.hidden;
  if (isOpen) {
    closeMenu();
  } else {
    mobileMenu.hidden = false;
    burger.setAttribute('aria-expanded', 'true');
    burger.classList.add('is-open');
  }
});

document.querySelectorAll('[data-navlink]').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

// ===== Появление блоков при скролле =====
const revealElements = document.querySelectorAll('[data-reveal]');
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

revealElements.forEach((el) => revealObserver.observe(el));
