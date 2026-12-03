// Interactive behavior for the How-To Guides accordion and the Directory
// filter is added in later steps of this build.

function initGuides() {
  const guides = document.querySelectorAll('[data-guide]');
  guides.forEach((guide) => {
    const toggle = guide.querySelector('.guide-toggle');
    toggle.addEventListener('click', () => {
      guide.classList.toggle('is-open');
      const label = toggle.querySelector('.guide-toggle-label');
      const d = document.documentElement.dataset;
      label.textContent = guide.classList.contains('is-open') ? (d.hideSteps || 'Hide steps') : (d.showSteps || 'Show steps');
    });
  });
}

document.addEventListener('DOMContentLoaded', initGuides);

function initDirectoryFilter() {
  const buttons = document.querySelectorAll('.filter-btn');
  const areaButtons = document.querySelectorAll('.area-btn');
  const cards = document.querySelectorAll('[data-org]');
  let category = 'All';
  let area = 'all';

  function apply() {
    cards.forEach((card) => {
      const okCat = category === 'All' || card.dataset.category === category;
      const a = card.dataset.area || 'both';
      const okArea = area === 'all' || a === area || a === 'both' || a === 'state';
      card.classList.toggle('is-hidden', !(okCat && okArea));
    });
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('is-active'));
      button.classList.add('is-active');
      category = button.dataset.filter;
      apply();
    });
  });

  window.setAreaFilter = function (value) {
    area = value;
    areaButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.areaFilter === value));
    apply();
  };
  areaButtons.forEach((b) => b.addEventListener('click', () => window.setAreaFilter(b.dataset.areaFilter)));
}

document.addEventListener('DOMContentLoaded', initDirectoryFilter);

function initThemeToggle() {
  const toggle = document.getElementById('theme-toggle');
  const root = document.documentElement;

  function syncLabel() {
    const isDark = root.getAttribute('data-theme') === 'dark';
    const d = root.dataset;
    toggle.textContent = isDark ? (d.lightLabel || 'Light mode') : (d.darkLabel || 'Dark mode');
    toggle.setAttribute('aria-pressed', String(isDark));
  }

  syncLabel();

  toggle.addEventListener('click', () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    if (isDark) {
      root.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    } else {
      root.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    }
    syncLabel();
  });
}

document.addEventListener('DOMContentLoaded', initThemeToggle);
