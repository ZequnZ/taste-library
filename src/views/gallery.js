import { collection, mountPreview, setPreviewActive } from '../registry.js';
import { mountLanguageCardPreview } from './design-language.jsx';

export function renderGallery(app, addCleanup) {
  document.title = 'Taste Library';
  app.classList.remove('has-detail');
  app.innerHTML = `
    <header class="intro">
      <h1>Taste Library</h1>
      <p>Small details worth keeping. Copy an HTML + CSS snippet or a reusable React component.</p>
    </header>
    <section class="languages" aria-labelledby="section-design-languages">
      <h2 id="section-design-languages">Design languages <span>1</span></h2>
      <ul class="language-grid">
        <li>
          <a class="language-card" href="#/styles/dot-pill" data-language="dot-pill">
            <span class="language-stage" inert></span>
            <span class="language-meta">
              <span class="language-title-row">
                <span class="card-title">Dot &amp; Pill</span>
                <span class="language-badge">v0.3 · Ceramic Pop</span>
              </span>
              <span class="card-text">Layered 9×9 visual grammar built from S/M/L dots, pills, rings and diamonds — starting with an 18-icon pack.</span>
            </span>
          </a>
        </li>
      </ul>
    </section>
    ${collection.families.map(family => {
      const entries = collection.entries.filter(entry => entry.family === family.id);
      return `<section class="family" aria-labelledby="family-${family.id}">
        <h2 id="family-${family.id}">${family.title} <span>${entries.length}</span></h2>
        <ul class="grid">${entries.map(entry => `
          <li><a class="card" href="#/${entry.id}" data-entry="${entry.id}">
            <span class="stage"><span class="preview" inert></span></span>
            <span class="card-title">${entry.title}</span>
            <span class="card-text">${entry.description}</span>
          </a></li>`).join('')}
        </ul>
      </section>`;
    }).join('')}`;

  const langCard = app.querySelector('.language-card[data-language="dot-pill"]');
  if (langCard) {
    const stage = langCard.querySelector('.language-stage');
    const preview = mountLanguageCardPreview(stage);
    addCleanup?.(preview.unmount);
    for (const [type, on] of [['pointerenter', true], ['pointerleave', false], ['focus', true], ['blur', false]]) {
      langCard.addEventListener(type, () => preview.setActive(on));
    }
  }

  for (const card of app.querySelectorAll('.card')) {
    const host = card.querySelector('.preview');
    const id = card.dataset.entry;
    host.dataset.renderEntry = id;
    mountPreview(host, id);
    for (const [type, on] of [['pointerenter', true], ['pointerleave', false], ['focus', true], ['blur', false]]) {
      card.addEventListener(type, () => setPreviewActive(host, id, on));
    }
  }
}
