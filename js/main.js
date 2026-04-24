document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.site-nav__toggle');
  const navList = document.querySelector('.site-nav__list');

  if (navToggle && navList) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !isExpanded);
      navList.classList.toggle('site-nav__list--open');
      navToggle.classList.toggle('site-nav__toggle--active');
    });
  }
});
