import { collection, entriesById, entrySource, fileSource, mountPreview, setPreviewActive } from '../registry.js';
import { bindElementNav, renderElementNav } from './element-nav.js';

const escape = text => text.replace(/[&<>"']/g, ch => `&#${ch.charCodeAt(0)};`);
const byteSize = text => new TextEncoder().encode(text).length.toLocaleString('en');

const hintFor = entry => {
  if (entry.kind === 'react') {
    return entry.files.length > 1
      ? 'Interact with the preview. Copy all listed files.'
      : 'Interact with the preview.';
  }
  return 'Hover or focus the word.';
};

export async function renderDetail(app, entry, isCurrent, addCleanup) {
  document.title = `${entry.title} — Taste Library`;
  const family = collection.families.find(item => item.id === entry.family);
  const index = collection.entries.indexOf(entry);
  const prev = collection.entries.at(index - 1);
  const next = collection.entries[(index + 1) % collection.entries.length];
  let selectedFile = entry.files[0];
  let code = await entrySource(entry.id);
  if (!isCurrent()) return;

  app.classList.add('has-detail');
  app.innerHTML = `
    <div class="detail-layout">
      ${renderElementNav(entry)}
      <article class="detail">
        <a class="back" href="#/">← All details</a>
        <header class="detail-head">
          <p class="kicker">${family.title}</p>
          <h1>${entry.title}</h1>
          <p>${entry.description}</p>
        </header>
        <section class="workbench${entry.playground ? ' has-playground' : ''}" aria-label="Preview and code">
          <div class="toolbar">
            <div role="tablist" aria-label="View">
              <button type="button" role="tab" id="tab-preview" aria-controls="panel-preview" aria-selected="true">Preview</button>
              <button type="button" role="tab" id="tab-code" aria-controls="panel-code" aria-selected="false" tabindex="-1">Code</button>
            </div>
            <div class="toolbar-actions">
              <button type="button" id="hold" aria-pressed="false">Hold active</button>
              <button type="button" id="copy">Copy</button>
            </div>
          </div>
          <div role="tabpanel" id="panel-preview" aria-labelledby="tab-preview">
            <div class="stage stage-large"><span class="preview"></span></div>
            ${entry.playground ? '<div data-playground-controls></div>' : ''}
          </div>
          <div role="tabpanel" id="panel-code" aria-labelledby="tab-code" hidden>
            ${entry.files.length > 1 ? `<label class="source-file">Code file <select id="source-file">${entry.files.map(file => `<option value="${file}">${file.split('/').at(-1)}</option>`).join('')}</select></label>` : ''}
            <pre tabindex="0"><code id="source">${escape(code)}</code></pre>
          </div>
          <p class="workbench-foot"><span id="hint">${hintFor(entry)}</span><span><span id="source-size">${byteSize(code)}</span> bytes · ${collection.kinds.find(kind => kind.id === entry.kind).title}</span></p>
        </section>
        <p id="copy-status" class="status" role="status"></p>
        <footer class="detail-foot">
          ${entry.related.length ? `<p>Related: ${entry.related.map(id => `<a href="#/${id}">${entriesById.get(id).title}</a>`).join(' · ')}</p>` : ''}
          <nav aria-label="Browse details"><a href="#/${prev.id}">← ${prev.title}</a><a href="#/${next.id}">${next.title} →</a></nav>
        </footer>
      </article>
    </div>`;

  addCleanup(bindElementNav(app));

  const host = app.querySelector('.preview');
  host.dataset.renderEntry = entry.id;
  await mountPreview(host, entry.id);
  if (!isCurrent()) return;

  const fileSelect = app.querySelector('#source-file');
  fileSelect?.addEventListener('change', async () => {
    const file = fileSelect.value;
    const text = await fileSource(file);
    if (!isCurrent() || fileSelect.value !== file) return;
    selectedFile = file;
    code = text;
    app.querySelector('#source').textContent = code;
    app.querySelector('#source-size').textContent = byteSize(code);
    app.querySelector('#copy-status').textContent = '';
  });

  const tabs = [...app.querySelectorAll('[role="tab"]')];
  const hint = app.querySelector('#hint');
  const select = tab => {
    for (const item of tabs) {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      app.querySelector(`#${item.getAttribute('aria-controls')}`).hidden = !selected;
    }
    const preview = tab.id === 'tab-preview';
    app.querySelector('#hold').hidden = !preview;
    hint.hidden = !preview;
  };
  for (const tab of tabs) {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      const other = tabs[(tabs.indexOf(tab) + 1) % tabs.length];
      select(other);
      other.focus();
    });
  }

  const hold = app.querySelector('#hold');
  hold.addEventListener('click', () => {
    const on = hold.getAttribute('aria-pressed') !== 'true';
    hold.setAttribute('aria-pressed', String(on));
    setPreviewActive(host, entry.id, on);
  });

  app.querySelector('#copy').addEventListener('click', async () => {
    const status = app.querySelector('#copy-status');
    const file = fileSelect?.value ?? selectedFile;
    try {
      await navigator.clipboard.writeText(await fileSource(file));
      status.textContent = entry.files.length > 1 ? `Copied ${file.split('/').at(-1)} to clipboard.` : 'Copied to clipboard.';
    } catch {
      status.textContent = 'Clipboard unavailable. Select the code above to copy it.';
    }
  });
}
