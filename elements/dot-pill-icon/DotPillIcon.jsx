import * as React from 'react';
import './DotPillIcon.css';

const GRID = 9;
const PITCH = 5;
const VIEWBOX = GRID * PITCH;
const WEIGHTS = { S: 1.9, M: 3.1, L: 4.4 };
const gx = c => c * PITCH + PITCH / 2;
const gy = r => r * PITCH + PITCH / 2;

const Dot = (c, r, w = 'M', accent = false) => ({ kind: 'dot', c1: c, r1: r, c2: c, r2: r, w, accent });
const Pill = (c1, r1, c2, r2, w = 'M', accent = false) => ({ kind: 'pill', c1, r1, c2, r2, w, accent });
const Ring = (c, r, w = 'M', accent = false) => ({ kind: 'ring', c1: c, r1: r, c2: c, r2: r, w, accent });
const Diamond = (c, r, w = 'M', accent = true) => ({ kind: 'diamond', c1: c, r1: r, c2: c, r2: r, w, accent });

function beadArc(cx, cy, radius, startDeg, endDeg, count, weight = () => 'M', accent = () => false) {
  const specs = [];
  for (let i = 0; i < count; i++) {
    const f = count === 1 ? 0.5 : i / (count - 1);
    const rad = ((startDeg + (endDeg - startDeg) * f) * Math.PI) / 180;
    const w = typeof weight === 'function' ? weight(i, f) : weight;
    const a = typeof accent === 'function' ? accent(i, f) : accent;
    specs.push(Dot(cx + Math.cos(rad) * radius, cy + Math.sin(rad) * radius, w, a));
  }
  return specs;
}

const SPEAKER_CONE = [
  Pill(0.5, 3, 0.5, 5, 'M'),
  Pill(0.5, 3, 2, 3, 'M'),
  Pill(0.5, 5, 2, 5, 'M'),
  Pill(2, 3, 4, 1.5, 'M'),
  Pill(2, 5, 4, 6.5, 'M'),
  Pill(4, 1.5, 4, 6.5, 'M'),
];

const LOCK_BODY = [
  Pill(1, 4, 7, 4, 'M'),
  Pill(1, 4, 1, 7.5, 'M'),
  Pill(7, 4, 7, 7.5, 'M'),
  Pill(1.5, 7.5, 6.5, 7.5, 'L'),
];

const heartOutline = accent => [
  ...beadArc(2.25, 2.8, 1.65, 145, 340, 6, 'M', accent),
  ...beadArc(5.75, 2.8, 1.65, 200, 395, 6, 'M', accent),
  Dot(4, 2.75, 'M', accent),
  Pill(0.95, 3.75, 4, 7.4, 'M', accent),
  Pill(7.05, 3.75, 4, 7.4, 'M', accent),
];

export const DOT_PILL_ICONS = {
  play: {
    label: 'Play',
    activeLabel: 'Pause',
    idle: [
      Pill(2, 1, 2, 7, 'M'),
      Pill(2, 1, 7, 4, 'M'),
      Pill(2, 7, 7, 4, 'M'),
      Dot(3.8, 4, 'L', true),
    ],
    active: [
      Pill(2.5, 1.5, 2.5, 6.5, 'L'),
      Pill(5.5, 1.5, 5.5, 6.5, 'L', true),
    ],
  },
  sound: {
    label: 'Sound',
    activeLabel: 'Muted',
    idle: [
      ...SPEAKER_CONE,
      ...beadArc(4.2, 4, 1.85, -42, 42, 3, 'M', true),
      ...beadArc(4.2, 4, 3.45, -46, 46, 5, i => (i === 0 || i === 4 ? 'S' : 'M'), true),
    ],
    active: [
      ...SPEAKER_CONE,
      Pill(5.5, 3, 7.5, 5, 'M', true),
      Pill(7.5, 3, 5.5, 5, 'M', true),
    ],
  },
  theme: {
    label: 'Sun',
    activeLabel: 'Moon',
    idle: [
      Dot(4, 4, 'L', true),
      Pill(4, 0.8, 4, 2.0, 'M'), Pill(4, 6.0, 4, 7.2, 'M'),
      Pill(0.8, 4, 2.0, 4, 'M'), Pill(6.0, 4, 7.2, 4, 'M'),
      Pill(1.6, 1.6, 2.3, 2.3, 'S'), Pill(6.4, 1.6, 5.7, 2.3, 'S'),
      Pill(1.6, 6.4, 2.3, 5.7, 'S'), Pill(6.4, 6.4, 5.7, 5.7, 'S'),
    ],
    active: [
      ...beadArc(4.4, 4, 2.9, 108, 252, 9, i => (i === 0 || i === 8 ? 'S' : i >= 3 && i <= 5 ? 'L' : 'M')),
      Pill(6.4, 1.6, 6.4, 3.2, 'S', true),
      Pill(5.6, 2.4, 7.2, 2.4, 'S', true),
      Dot(6.0, 5.8, 'S', true),
    ],
  },
  search: {
    label: 'Search',
    activeLabel: 'Target',
    idle: [
      ...beadArc(3.3, 3.3, 2.35, -90, 240, 12, 'M'),
      Pill(5.3, 5.3, 7.6, 7.6, 'L', true),
    ],
    active: [
      ...beadArc(3.3, 3.3, 2.35, -90, 240, 12, 'M'),
      Dot(3.3, 1.9, 'S', true), Dot(3.3, 4.7, 'S', true),
      Dot(1.9, 3.3, 'S', true), Dot(4.7, 3.3, 'S', true),
      Diamond(3.3, 3.3, 'M', true),
      Pill(5.3, 5.3, 7.6, 7.6, 'L'),
    ],
  },
  menu: {
    label: 'Menu',
    activeLabel: 'Close',
    idle: [
      Dot(1, 2, 'M'), Pill(3, 2, 7, 2, 'M'),
      Dot(1, 4, 'M', true), Pill(3, 4, 7, 4, 'M', true),
      Dot(1, 6, 'M'), Pill(3, 6, 7, 6, 'M'),
    ],
    active: [
      Pill(1.5, 1.5, 3, 3, 'M'), Pill(6.5, 1.5, 5, 3, 'M'),
      Diamond(4, 4, 'M', true),
      Pill(1.5, 6.5, 3, 5, 'M'), Pill(6.5, 6.5, 5, 5, 'M'),
    ],
  },
  lock: {
    label: 'Locked',
    activeLabel: 'Open',
    idle: [
      ...beadArc(4, 2.5, 1.5, 180, 360, 6, 'M'),
      Pill(2.5, 2.5, 2.5, 4, 'M'),
      Pill(5.5, 2.5, 5.5, 4, 'M'),
      ...LOCK_BODY,
      Dot(4, 5.4, 'M', true),
      Pill(4, 6.1, 4, 6.7, 'S', true),
    ],
    active: [
      ...beadArc(6.75, 2.0, 1.25, 180, 345, 6, 'M', true),
      Pill(5.5, 2.0, 5.5, 4, 'M', true),
      ...LOCK_BODY,
      Ring(4, 5.6, 'M', true),
    ],
  },
  sliders: {
    label: 'Sliders',
    activeLabel: 'Tuned',
    idle: [
      Pill(1.5, 1, 1.5, 7, 'S'), Pill(4, 1, 4, 7, 'S'), Pill(6.5, 1, 6.5, 7, 'S'),
      Pill(1.0, 2.5, 2.0, 2.5, 'L'),
      Pill(3.5, 5.5, 4.5, 5.5, 'L', true),
      Pill(6.0, 2.0, 7.0, 2.0, 'L'),
    ],
    active: [
      Pill(1.5, 1, 1.5, 7, 'S'), Pill(4, 1, 4, 7, 'S'), Pill(6.5, 1, 6.5, 7, 'S'),
      Pill(1.0, 6.0, 2.0, 6.0, 'L'),
      Pill(3.5, 2.0, 4.5, 2.0, 'L', true),
      Pill(6.0, 5.0, 7.0, 5.0, 'L'),
    ],
  },
  cloud: {
    label: 'Clear',
    activeLabel: 'Rain',
    idle: [
      Pill(1.5, 6, 6.5, 6, 'M'),
      ...beadArc(2.0, 4.9, 1.25, 145, 260, 4, 'M'),
      ...beadArc(4.1, 3.7, 1.85, 195, 345, 6, i => (i === 2 || i === 3 ? 'L' : 'M')),
      ...beadArc(6.3, 4.9, 1.25, 280, 395, 4, 'M'),
      Dot(7.0, 1.5, 'L', true),
      Dot(8.0, 0.7, 'S', true),
    ],
    active: [
      Pill(1.5, 5, 6.5, 5, 'M'),
      ...beadArc(2.0, 3.9, 1.25, 145, 260, 4, 'M'),
      ...beadArc(4.1, 2.7, 1.85, 195, 345, 6, i => (i === 2 || i === 3 ? 'L' : 'M')),
      ...beadArc(6.3, 3.9, 1.25, 280, 395, 4, 'M'),
      Pill(2.4, 6.5, 1.8, 7.8, 'S'),
      Pill(4.3, 6.5, 3.7, 8.0, 'S', true),
      Pill(6.2, 6.5, 5.6, 7.8, 'S'),
    ],
  },
  heart: {
    label: 'Like',
    activeLabel: 'Liked',
    idle: heartOutline(false),
    active: [
      ...heartOutline(true),
      Dot(2.25, 2.9, 'L', true),
      Dot(5.75, 2.9, 'L', true),
      Pill(2.4, 4.1, 5.6, 4.1, 'L', true),
      Pill(3.3, 5.2, 4.7, 5.2, 'L', true),
      Dot(4, 6.2, 'M', true),
    ],
  },
  bell: {
    label: 'Alert',
    activeLabel: 'Quiet',
    idle: [
      Dot(4, 1.1, 'S'),
      ...beadArc(4, 4.8, 2.45, 185, 355, 9, i => (i === 4 ? 'L' : 'M')),
      Pill(1.1, 5.8, 6.9, 5.8, 'M'),
      Dot(4, 7.3, 'M', true),
      Diamond(7.2, 1.6, 'M', true),
    ],
    active: [
      Dot(4, 1.1, 'S'),
      ...beadArc(4, 4.8, 2.45, 185, 355, 9, 'M'),
      Pill(1.1, 5.8, 6.9, 5.8, 'M'),
      Ring(4, 7.3, 'M'),
      Pill(1.2, 1.2, 6.8, 6.8, 'M', true),
    ],
  },
  check: {
    label: 'Check',
    activeLabel: 'Done',
    idle: [
      Pill(2, 1, 6, 1, 'M'),
      Pill(2, 7, 6, 7, 'M'),
      Pill(1, 2, 1, 6, 'M'),
      Pill(7, 2, 7, 6, 'M'),
    ],
    active: [
      Pill(2, 1, 6, 1, 'S'),
      Pill(2, 7, 6, 7, 'S'),
      Pill(1, 2, 1, 6, 'S'),
      Pill(7, 2, 7, 6, 'S'),
      Pill(2.5, 4.3, 3.8, 5.6, 'M', true),
      Pill(3.8, 5.6, 6.3, 2.6, 'M', true),
    ],
  },
  copy: {
    label: 'Copy',
    activeLabel: 'Copied',
    idle: [
      Pill(1, 1, 5, 1, 'S'), Pill(1, 1, 1, 5, 'S'),
      Pill(3, 3, 7, 3, 'M'), Pill(3, 3, 3, 7, 'M'),
      Pill(7, 3, 7, 7, 'M'), Pill(3, 7, 7, 7, 'M'),
      Diamond(5, 5, 'M', true),
    ],
    active: [
      Pill(1, 1, 5, 1, 'S', true), Pill(1, 1, 1, 5, 'S', true),
      Pill(3, 3, 7, 3, 'M'), Pill(3, 3, 3, 7, 'M'),
      Pill(7, 3, 7, 7, 'M'), Pill(3, 7, 7, 7, 'M'),
      Pill(4.1, 5.1, 4.8, 5.8, 'S', true),
      Pill(4.8, 5.8, 6.1, 4.2, 'S', true),
    ],
  },
  arrow: {
    label: 'Arrow',
    activeLabel: 'Go',
    idle: [
      Pill(1, 4, 6.5, 4, 'M'),
      Pill(4.5, 1.5, 7, 4, 'M', true),
      Pill(4.5, 6.5, 7, 4, 'M', true),
    ],
    active: [
      Dot(0.5, 4, 'S', true),
      Pill(2, 4, 7.5, 4, 'M', true),
      Pill(5.5, 1.5, 8, 4, 'M', true),
      Pill(5.5, 6.5, 8, 4, 'M', true),
    ],
  },
  eye: {
    label: 'Show',
    activeLabel: 'Hide',
    idle: [
      ...beadArc(4, 7.1, 4.7, -134, -46, 9, i => (i === 0 || i === 8 ? 'S' : 'M')),
      ...beadArc(4, 0.9, 4.7, 50, 130, 7, i => (i === 0 || i === 6 ? 'S' : 'M')),
      Dot(4, 4, 'L', true),
    ],
    active: [
      ...beadArc(4, 0.9, 4.7, 46, 134, 9, i => (i === 0 || i === 8 ? 'S' : 'M')),
      Ring(4, 4, 'M'),
      Pill(1.2, 6.8, 6.8, 1.2, 'M', true),
    ],
  },
  refresh: {
    label: 'Sync',
    activeLabel: 'Synced',
    idle: [
      ...beadArc(4, 4, 2.9, -160, -35, 7, i => (i < 2 ? 'S' : 'M'), i => i === 6),
      Pill(5.8, 2.4, 6.8, 2.6, 'S', true),
      Pill(6.6, 1.4, 6.8, 2.6, 'S', true),
      ...beadArc(4, 4, 2.9, 20, 145, 7, i => (i < 2 ? 'S' : 'M'), i => i === 6),
      Pill(2.2, 5.6, 1.2, 5.4, 'S', true),
      Pill(1.4, 6.6, 1.2, 5.4, 'S', true),
      Ring(4, 4, 'M'),
    ],
    active: [
      ...beadArc(4, 4, 2.9, -90, 240, 12, 'S'),
      Pill(2.4, 4.2, 3.6, 5.4, 'M', true),
      Pill(3.6, 5.4, 5.8, 2.8, 'M', true),
    ],
  },
  pin: {
    label: 'Pin',
    activeLabel: 'Pinned',
    idle: [
      ...beadArc(4, 3.0, 2.25, 165, 375, 9, i => (i === 4 ? 'L' : i === 0 || i === 8 ? 'S' : 'M')),
      Pill(1.9, 3.9, 4, 6.9, 'M'),
      Pill(6.1, 3.9, 4, 6.9, 'M'),
      Ring(4, 3.0, 'M', true),
      Pill(2.5, 7.8, 5.5, 7.8, 'S'),
    ],
    active: [
      ...beadArc(4, 3.3, 2.25, 165, 375, 9, i => (i === 4 ? 'L' : i === 0 || i === 8 ? 'S' : 'M'), () => true),
      Pill(1.9, 4.2, 4, 7.2, 'M', true),
      Pill(6.1, 4.2, 4, 7.2, 'M', true),
      Dot(4, 3.3, 'L', true),
      Diamond(4, 7.3, 'M', true),
      Dot(1.6, 7.6, 'S', true), Dot(6.4, 7.6, 'S', true),
    ],
  },
};

export const DOT_PILL_ICON_NAMES = Object.keys(DOT_PILL_ICONS);

const MATRIX_POINTS = [];
for (let r = 0; r < GRID; r++) {
  for (let c = 0; c < GRID; c++) MATRIX_POINTS.push([gx(c), gy(r)]);
}

function renderPrimitive(sp, index) {
  const x1 = gx(sp.c1);
  const y1 = gy(sp.r1);
  const x2 = gx(sp.c2);
  const y2 = gy(sp.r2);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const len = Math.hypot(x2 - x1, y2 - y1);
  const rot = len > 0.01 ? (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI : 0;
  const th = WEIGHTS[sp.w] ?? WEIGHTS.M;
  const accentClass = sp.accent ? ' dot-pill-icon-accent' : '';
  const fineClass = sp.w === 'S' ? ' dot-pill-icon-fine' : '';

  let shape;
  if (sp.kind === 'pill') {
    const w = len + th;
    shape = (
      <rect
        className={`dot-pill-icon-shape${accentClass}${fineClass}`}
        x={-w / 2}
        y={-th / 2}
        width={w}
        height={th}
        rx={th / 2}
        transform={`rotate(${rot.toFixed(1)})`}
      />
    );
  } else if (sp.kind === 'ring') {
    shape = (
      <circle
        className={`dot-pill-icon-ring${accentClass}`}
        cx={0}
        cy={0}
        r={Math.max(0.85, (th - 1.25) / 2)}
      />
    );
  } else if (sp.kind === 'diamond') {
    const s = sp.w === 'L' ? 3.25 : sp.w === 'S' ? 1.65 : 2.45;
    shape = (
      <rect
        className={`dot-pill-icon-shape dot-pill-icon-diamond${accentClass}`}
        x={-s / 2}
        y={-s / 2}
        width={s}
        height={s}
        rx={s * 0.2}
        transform="rotate(45)"
      />
    );
  } else {
    shape = (
      <circle
        className={`dot-pill-icon-shape${accentClass}${fineClass}`}
        cx={0}
        cy={0}
        r={th / 2}
      />
    );
  }

  return (
    <g key={index} transform={`translate(${mx.toFixed(2)} ${my.toFixed(2)})`}>
      <g
        className={`dot-pill-icon-pop${sp.accent ? ' dot-pill-icon-focal' : ''}`}
        style={{ '--dot-pill-icon-i': index }}
      >
        {shape}
      </g>
    </g>
  );
}

export default function DotPillIcon({
  name = 'play',
  active: controlled,
  defaultActive = false,
  onChange,
  size = 48,
  showMatrix = true,
  duration = 260,
  interactive = true,
  ariaLabel,
  className = '',
  style,
}) {
  const [inner, setInner] = React.useState(defaultActive);
  const isActive = controlled ?? inner;
  const def = DOT_PILL_ICONS[name] ?? DOT_PILL_ICONS.play;

  const toggle = () => {
    const next = !isActive;
    if (controlled === undefined) setInner(next);
    onChange?.(next);
  };

  const svg = (
    <svg
      className="dot-pill-icon-svg"
      viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}
      width={size}
      height={size}
      aria-hidden="true"
    >
      {showMatrix && (
        <g className="dot-pill-icon-matrix">
          {MATRIX_POINTS.map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="0.54" />
          ))}
        </g>
      )}
      <g className={`dot-pill-icon-layer ${isActive ? 'dot-pill-icon-layer-out' : 'dot-pill-icon-layer-in'}`}>
        {def.idle.map(renderPrimitive)}
      </g>
      <g className={`dot-pill-icon-layer ${isActive ? 'dot-pill-icon-layer-in' : 'dot-pill-icon-layer-out'}`}>
        {def.active.map(renderPrimitive)}
      </g>
    </svg>
  );

  const vars = {
    '--dot-pill-icon-size': `${size}px`,
    '--dot-pill-icon-duration': `${duration}ms`,
    ...style,
  };

  if (!interactive) {
    return (
      <span
        className={`dot-pill-icon dot-pill-icon-static ${isActive ? 'dot-pill-icon-active' : ''} ${className}`.trim()}
        style={vars}
        aria-label={ariaLabel}
        role={ariaLabel ? 'img' : undefined}
      >
        {svg}
      </span>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={isActive}
      aria-label={ariaLabel ?? (isActive ? def.activeLabel : def.label)}
      onClick={toggle}
      className={`dot-pill-icon ${isActive ? 'dot-pill-icon-active' : ''} ${className}`.trim()}
      style={vars}
    >
      {svg}
    </button>
  );
}
