import { collection, mountPreview, setPreviewActive } from '../registry.js';

export function renderGallery(app) {
  document.title = 'Taste Library';
  app.classList.remove('has-detail');
  app.innerHTML = `
    <header class="intro">
      <h1>Taste Library</h1>
      <p>Small details worth keeping. Copy an HTML + CSS snippet or a reusable React component.</p>
    </header>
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
