import { collection } from '../registry.js';

export function revealCurrentElement(app) {
  const list = app.querySelector('.element-nav-scroll');
  if (!list) return;
  const current = list.querySelector('[aria-current="page"]');
  if (!current) return;
  const listRect = list.getBoundingClientRect();
  const currentRect = current.getBoundingClientRect();
  if (currentRect.bottom > listRect.bottom || currentRect.top < listRect.top) {
    list.scrollTop += currentRect.top - listRect.top - (list.clientHeight - currentRect.height) / 2;
  }
}

export function renderElementNav(entry) {
  return `
    <button class="element-nav-toggle" type="button" aria-label="Show all elements" aria-expanded="false" aria-controls="element-nav"><span class="element-nav-toggle-icon" aria-hidden="true"></span></button>
    <span class="element-nav-divider" aria-hidden="true"></span>
    <nav class="element-nav" id="element-nav" aria-labelledby="element-nav-title">
      <p class="element-nav-title" id="element-nav-title">All elements <span>${collection.entries.length}</span></p>
      <div class="element-nav-scroll" tabindex="0" role="region" aria-label="Element list">
        <ul class="element-groups">${collection.families.map(group => {
          const entries = collection.entries.filter(item => item.family === group.id);
          const current = entries.find(item => item.id === entry.id);
          return `<li class="element-group">
            <button class="element-group-toggle" type="button" id="nav-group-${group.id}" aria-expanded="true" aria-controls="nav-items-${group.id}">
              <span>${group.title}</span><span class="element-group-count">${entries.length}</span><svg class="element-group-chevron" aria-hidden="true" viewBox="0 0 8 8" fill="none"><path d="M2.5 1.5 5.5 4 2.5 6.5"/></svg>
            </button>
            <div class="element-group-items" id="nav-items-${group.id}"><div>
              <ul aria-labelledby="nav-group-${group.id}">${entries.map(item => `
                <li><a href="#/${item.id}"${item.id === entry.id ? ' aria-current="page"' : ''}>${item.title}</a></li>`).join('')}
              </ul>
            </div></div>
            <p class="element-group-current"${current ? '' : ' hidden'}>${current?.title ?? ''}</p>
          </li>`;
        }).join('')}</ul>
      </div>
    </nav>`;
}

export function bindElementNav(app) {
  const nav = app.querySelector('.element-nav');
  const navToggle = app.querySelector('.element-nav-toggle');
  const narrowNav = matchMedia('(max-width: 1527px)');
  const setNavOpen = open => {
    const expanded = narrowNav.matches && open;
    nav.hidden = narrowNav.matches && !expanded;
    navToggle.setAttribute('aria-expanded', String(expanded));
    navToggle.setAttribute('aria-label', expanded ? 'Hide all elements' : 'Show all elements');
    if (!nav.hidden) setTimeout(() => revealCurrentElement(app));
  };
  const syncNav = () => setNavOpen(false);
  syncNav();
  narrowNav.addEventListener('change', syncNav);
  navToggle.addEventListener('click', () => setNavOpen(navToggle.getAttribute('aria-expanded') !== 'true'));
  for (const toggle of app.querySelectorAll('.element-group-toggle')) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
    });
  }
  app.onkeydown = event => {
    if (event.key !== 'Escape' || !narrowNav.matches) return;
    setNavOpen(false);
    navToggle.focus();
  };
  requestAnimationFrame(() => revealCurrentElement(app));
  return () => {
    narrowNav.removeEventListener('change', syncNav);
    app.onkeydown = null;
  };
}
