import * as React from 'react';
import { createRoot } from 'react-dom/client';
import DotPillIcon, { DOT_PILL_ICONS, DOT_PILL_ICON_NAMES } from '../../elements/dot-pill-icon/DotPillIcon.jsx';

const SIZES = [24, 48];

const PALETTE = [
  { label: 'Porcelain', hex: '#ecf0f6' },
  { label: 'Surface', hex: '#ffffff' },
  { label: 'Enamel', hex: '#ccd4e6' },
  { label: 'Navy', hex: '#1e2340' },
  { label: 'Coral', hex: '#f0556c' },
];

const ELEMENTS = [
  {
    label: 'Dot (S · M · L)',
    render: () => (
      <svg viewBox="0 0 36 14" width="36" height="14" aria-hidden="true">
        <circle cx="5" cy="7" r="1.6" fill="currentColor" opacity="0.82" />
        <circle cx="15" cy="7" r="2.8" fill="currentColor" />
        <circle cx="28" cy="7" r="4.2" fill="var(--accent)" />
      </svg>
    ),
  },
  {
    label: 'Pill (S · M · L)',
    render: () => (
      <svg viewBox="0 0 46 14" width="46" height="14" aria-hidden="true">
        <rect x="2" y="5.8" width="10" height="2.4" rx="1.2" fill="currentColor" opacity="0.82" />
        <rect x="15" y="4.8" width="12" height="4.4" rx="2.2" fill="currentColor" />
        <rect x="30" y="3.5" width="14" height="7" rx="3.5" fill="var(--accent)" />
      </svg>
    ),
  },
  {
    label: 'Ring',
    render: () => (
      <svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true">
        <circle cx="7" cy="7" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    label: 'Diamond',
    render: () => (
      <svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true">
        <rect x="4" y="4" width="6" height="6" rx="1.2" transform="rotate(45 7 7)" fill="var(--accent)" />
      </svg>
    ),
  },
];

function DotPillLanguagePage() {
  const [size, setSize] = React.useState(48);
  const [showMatrix, setShowMatrix] = React.useState(true);
  const [selected, setSelected] = React.useState('play');
  const [activeMap, setActiveMap] = React.useState({});
  const [copyStatus, setCopyStatus] = React.useState('');

  const toggleOne = name => {
    setSelected(name);
    setActiveMap(prev => ({ ...prev, [name]: !prev[name] }));
    setCopyStatus('');
  };

  const toggleAll = () => {
    const anyOff = DOT_PILL_ICON_NAMES.some(name => !activeMap[name]);
    const next = {};
    for (const name of DOT_PILL_ICON_NAMES) next[name] = anyOff;
    setActiveMap(next);
  };

  const usageParts = [`name="${selected}"`];
  if (size !== 48) usageParts.push(`size={${size}}`);
  if (!showMatrix) usageParts.push('showMatrix={false}');
  if (activeMap[selected]) usageParts.push('defaultActive');
  const usageSnippet = `<DotPillIcon ${usageParts.join(' ')} />`;

  const copyUsage = async () => {
    try {
      await navigator.clipboard.writeText(usageSnippet);
      setCopyStatus(`Copied JSX for ${DOT_PILL_ICONS[selected].label}.`);
    } catch {
      setCopyStatus('Clipboard unavailable. Select the usage line to copy it.');
    }
  };

  return (
    <article className="dl-page">
      <a className="back" href="#/">← All details</a>

      <section className="dl-ceramic" aria-labelledby="dl-title">
        <header className="dl-hero">
          <div className="dl-hero-copy">
            <p className="dl-eyebrow">Design language · v0.3 · Palette #5 Ceramic Pop</p>
            <h1 id="dl-title">Dot &amp; Pill</h1>
            <p className="dl-lead">
              A 9×9 layered graphic language built from four elements — S/M/L dots, straight &amp; curved pills, smooth rings, and accent diamonds. Weight layers encode real depth; smooth rings and arcs draw solid objects while dots mark abstract signals and trails.
            </p>
          </div>
          <div className="dl-hero-actions">
            <a className="dl-cta" href="#/dot-pill-icon">Copyable React icon →</a>
          </div>
        </header>

        <div className="dl-meta-grid">
          <div className="dl-panel">
            <h2 className="dl-panel-title">Settled elements</h2>
            <div className="dl-elements-row">
              {ELEMENTS.map(el => (
                <span key={el.label} className="dl-chip">
                  {el.render()}
                  <span>{el.label}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="dl-panel">
            <h2 className="dl-panel-title">Ceramic Pop palette</h2>
            <div className="dl-palette-row">
              {PALETTE.map(swatch => (
                <span key={swatch.hex} className="dl-swatch">
                  <span className="dl-swatch-dot" style={{ background: swatch.hex }} aria-hidden="true" />
                  <span>{swatch.label}</span>
                  <code>{swatch.hex}</code>
                </span>
              ))}
            </div>
          </div>
        </div>

        <section className="dl-section" aria-labelledby="dl-icons-heading">
          <div className="dl-section-head">
            <div>
              <h2 id="dl-icons-heading">18-icon core pack</h2>
              <p className="dl-section-sub">Click any icon to toggle its idle and active states, or compare UI (24px) and showcase (48px) scale.</p>
            </div>
            <div className="dl-controls">
              <div className="dl-size-group" role="group" aria-label="Icon size">
                {SIZES.map(px => (
                  <button
                    key={px}
                    type="button"
                    aria-pressed={size === px}
                    className={`dl-pill-btn${size === px ? ' is-selected' : ''}`}
                    onClick={() => setSize(px)}
                  >
                    {px}
                  </button>
                ))}
              </div>
              <button
                type="button"
                aria-pressed={showMatrix}
                className={`dl-pill-btn${showMatrix ? ' is-selected' : ''}`}
                onClick={() => setShowMatrix(v => !v)}
              >
                9×9 matrix
              </button>
              <button type="button" className="dl-pill-btn" onClick={toggleAll}>
                Toggle all
              </button>
            </div>
          </div>

          <div className="dl-icon-grid">
            {DOT_PILL_ICON_NAMES.map(name => {
              const def = DOT_PILL_ICONS[name];
              const isOn = Boolean(activeMap[name]);
              const isSelected = selected === name;
              return (
                <div key={name} className={`dl-icon-tile${isSelected ? ' is-selected' : ''}`}>
                  <div className="dl-icon-stage">
                    <DotPillIcon
                      name={name}
                      active={isOn}
                      onChange={() => toggleOne(name)}
                      size={size}
                      showMatrix={showMatrix}
                      ariaLabel={`${def.label} icon (${isOn ? def.activeLabel : def.label})`}
                    />
                  </div>
                  <div className="dl-icon-foot">
                    <span className="dl-icon-name">{def.label}</span>
                    <span className={`dl-icon-state${isOn ? ' is-on' : ''}`}>
                      {isOn ? def.activeLabel : def.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="dl-usage-bar">
            <code className="dl-usage-code">{usageSnippet}</code>
            <div className="dl-usage-actions">
              <button type="button" className="dl-pill-btn is-selected" onClick={copyUsage}>
                Copy JSX
              </button>
              <a className="dl-pill-btn" href="#/dot-pill-icon">Full source</a>
            </div>
          </div>
          <p className="dl-copy-status" role="status">{copyStatus}</p>
        </section>

        <footer className="dl-roadmap" aria-label="Language roadmap">
          <span className="dl-roadmap-item is-done">01 · Icons (18)</span>
          <span className="dl-roadmap-item">02 · Controls (Switches &amp; Faders)</span>
          <span className="dl-roadmap-item">03 · UI Blocks &amp; States</span>
        </footer>
      </section>
    </article>
  );
}

export function renderDesignLanguage(app, id, addCleanup) {
  if (id !== 'dot-pill') return false;
  document.title = 'Dot & Pill — Design language — Taste Library';
  app.classList.remove('has-detail');
  const host = document.createElement('div');
  app.appendChild(host);
  const root = createRoot(host);
  root.render(<DotPillLanguagePage />);
  addCleanup(() => root.unmount());
  return true;
}

export function mountLanguageCardPreview(host) {
  const root = createRoot(host);
  let mounted = true;
  const render = active => {
    if (!mounted) return;
    root.render(
      <div className="language-preview-grid">
        {['folder', 'mail', 'play', 'search'].map(name => (
          <span key={name} className="language-preview-chip">
            <DotPillIcon name={name} active={active} size={24} showMatrix interactive={false} />
          </span>
        ))}
      </div>
    );
  };
  render(false);
  return {
    setActive: render,
    unmount: () => {
      mounted = false;
      root.unmount();
    },
  };
}
