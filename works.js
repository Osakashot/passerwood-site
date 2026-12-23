document.addEventListener('DOMContentLoaded', () => {
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const grid = document.querySelector('.report-grid');
  const cards = [...document.querySelectorAll('[data-category]')];
  const moreButton = document.querySelector('#works-more-button');
  const PAGE_SIZE = 8;
  let currentFilter = 'all';
  let shownCount = PAGE_SIZE;
  const applyFilter = (filter) => {
    const sorted = [...cards].sort((a, b) => (b.dataset.updated || '').localeCompare(a.dataset.updated || ''));
    sorted.forEach((card) => grid?.appendChild(card));
    const visible = sorted.filter((card) => filter === 'all' || card.dataset.category === filter);
    cards.forEach((card) => {
      const idx = visible.indexOf(card);
      card.hidden = idx === -1 || idx >= shownCount;
      card.classList.remove('report-card-wide');
    });
    const firstShown = visible.slice(0, shownCount)[0];
    firstShown?.classList.add('report-card-wide');
    if (moreButton) {
      const remaining = visible.length - shownCount;
      moreButton.hidden = remaining <= 0;
      moreButton.textContent = remaining > 0 ? `もっと見る（残り${remaining}件）` : 'もっと見る';
    }
  };
  buttons.forEach((button) => button.addEventListener('click', () => {
    currentFilter = button.dataset.filter;
    shownCount = PAGE_SIZE;
    buttons.forEach((item) => item.classList.toggle('is-active', item === button));
    applyFilter(currentFilter);
  }));
  moreButton?.addEventListener('click', () => {
    shownCount += PAGE_SIZE;
    applyFilter(currentFilter);
  });
  applyFilter('all');
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  menu?.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') === 'true'; menu.setAttribute('aria-expanded', String(!open)); nav?.classList.toggle('is-open', !open); });
});
