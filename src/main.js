import * as React from 'react';
import { createRoot } from 'react-dom/client';
import OrbitThemeToggle from '../elements/orbit-theme-toggle/OrbitThemeToggle.jsx';
import { entriesById, unmountPreview } from './registry.js';
import { renderDetail } from './views/detail.js';
import { revealCurrentElement } from './views/element-nav.js';
import { renderGallery } from './views/gallery.js';

const app = document.querySelector('#app');
let routeVersion = 0;
let cleanups = [];

function route() {
  const version = ++routeVersion;
  for (const cleanup of cleanups) cleanup();
  cleanups = [];
  for (const host of app.querySelectorAll('.preview[data-render-entry]')) unmountPreview(host);
  app.innerHTML = '';
  const entry = entriesById.get(location.hash.replace(/^#\/?/, ''));
  if (entry) renderDetail(app, entry, () => version === routeVersion, fn => cleanups.push(fn));
  else renderGallery(app);
  scrollTo(0, 0);
}

const themeRoot = createRoot(document.querySelector('#theme'));
const applyTheme = (dark, persist = true) => {
  document.documentElement.classList.toggle('dark', dark);
  themeRoot.render(React.createElement(OrbitThemeToggle, {
    isDark: dark,
    onChange: applyTheme,
    size: 44,
    iconSize: 20,
    orbitRadius: 28,
    orbitAngle: 75,
    duration: 600,
    ariaLabel: 'Toggle site theme',
  }));
  if (persist) localStorage.setItem('theme', dark ? 'dark' : 'light');
};
applyTheme(localStorage.getItem('theme') === 'dark', false);

addEventListener('hashchange', route);
addEventListener('resize', () => revealCurrentElement(app));
route();
