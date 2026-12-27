import collection from '../collection.json';
import * as html from './render/html.js';
import * as react from './render/react.jsx';

const renderers = { html, react };
// Raw text of every element file, keyed by repository path, loaded on first use.
const rawFiles = import.meta.glob('/elements/*/*', { query: '?raw', import: 'default' });
const sources = new Map();

export { collection };
export const entriesById = new Map(collection.entries.map(entry => [entry.id, entry]));

const rendererFor = id => {
  const { kind } = entriesById.get(id);
  if (!renderers[kind]) throw new Error(`No gallery renderer for ${kind} entries yet: ${id}`);
  return renderers[kind];
};

export function fileSource(file) {
  if (!sources.has(file)) sources.set(file, rawFiles[`/${file}`]());
  return sources.get(file);
}

export const entrySource = id => fileSource(entriesById.get(id).files[0]);

export async function mountPreview(host, id) {
  const code = await entrySource(id);
  if (host.isConnected) await rendererFor(id).mount(host, code, entriesById.get(id));
}

export const setPreviewActive = (host, id, on) => rendererFor(id).setOn(host, on);
export const unmountPreview = host => rendererFor(host.dataset.renderEntry).unmount?.(host);
