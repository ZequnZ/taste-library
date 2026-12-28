import * as React from 'react';
import './DotPillIcon.css';

const PITCH = 5;
const WEIGHTS = { S: 1.55, M: 2.95, L: 4.35 };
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

export const DOT_PILL_ICONS = {
  play: {
    label: 'Play',
    activeLabel: 'Pause',
    idle: [
      Pill(1, 1, 1, 5, 'L'),
      Dot(2, 1, 'S'), Dot(2, 5, 'S'),
      Pill(3, 2, 3, 4, 'M'),
      Dot(4, 2, 'S'), Dot(4, 4, 'S'),
      Diamond(5, 3, 'L', true),
    ],
    active: [
      Pill(2, 1.2, 2, 4.8, 'L'),
      Pill(4, 1.2, 4, 4.8, 'L', true),
      Pill(0.5, 2, 0.5, 4, 'S'),
      Pill(5.5, 2, 5.5, 4, 'S'),
    ],
  },
  sound: {
    label: 'Sound',
    activeLabel: 'Muted',
    idle: [
      Pill(0.2, 2, 0.2, 4, 'M'),
      Pill(1.8, 1.2, 1.8, 4.8, 'L'),
      Pill(4.0, 2.1, 4.0, 3.9, 'S'),
      Pill(5.8, 1.6, 5.8, 4.4, 'M', true),
      Dot(5.0, 0.9, 'S', true), Dot(5.0, 5.1, 'S', true),
    ],
    active: [
      Ring(0.2, 2.2), Ring(0.2, 3.8),
      Ring(1.8, 1.4), Ring(1.8, 3), Ring(1.8, 4.6),
      Pill(4.0, 2.0, 6.0, 4.0, 'M', true),
      Pill(6.0, 2.0, 4.0, 4.0, 'S', true),
    ],
  },
  theme: {
    label: 'Sun',
    activeLabel: 'Moon',
    idle: [
      Dot(3, 3, 'L', true),
      Pill(3, 0, 3, 1.1, 'M'), Pill(3, 4.9, 3, 6, 'M'),
      Pill(0, 3, 1.1, 3, 'M'), Pill(4.9, 3, 6, 3, 'M'),
      Pill(0.9, 0.9, 1.6, 1.6, 'S'), Pill(5.1, 0.9, 4.4, 1.6, 'S'),
      Pill(0.9, 5.1, 1.6, 4.4, 'S'), Pill(5.1, 5.1, 4.4, 4.4, 'S'),
    ],
    active: [
      ...beadArc(3.3, 3, 2.24, 106, 254, 9, i => (i === 0 || i === 8 ? 'S' : i >= 3 && i <= 5 ? 'L' : 'M')),
      Pill(5, 1.3, 5, 2.7, 'S', true),
      Pill(4.3, 2, 5.7, 2, 'S', true),
      Dot(4.5, 4.4, 'S', true),
    ],
  },
  search: {
    label: 'Search',
    activeLabel: 'Target',
    idle: [
      ...beadArc(2, 2, 1.96, -90, 234, 10, i => (i % 2 === 0 ? 'M' : 'S')),
      Diamond(2, 2, 'M', true),
      Pill(3.7, 3.7, 4.4, 4.4, 'S'),
      Pill(4.8, 4.8, 5.9, 5.9, 'L', true),
    ],
    active: [
      ...beadArc(2, 2, 1.96, -90, 234, 10, i => (i % 2 === 0 ? 'M' : 'S')),
      Pill(2, 0.8, 2, 1.3, 'S', true), Pill(2, 2.7, 2, 3.2, 'S', true),
      Pill(0.8, 2, 1.3, 2, 'S', true), Pill(2.7, 2, 3.2, 2, 'S', true),
      Diamond(2, 2, 'L', true),
      Pill(3.7, 3.7, 4.4, 4.4, 'S'),
      Pill(4.8, 4.8, 5.9, 5.9, 'L'),
    ],
  },
  menu: {
    label: 'Menu',
    activeLabel: 'Close',
    idle: [
      Dot(1, 1, 'M'), Pill(3, 1, 5, 1, 'M'),
      Dot(1, 3, 'L', true), Pill(3, 3, 5, 3, 'L', true),
      Dot(1, 5, 'S'), Pill(3, 5, 5, 5, 'S'),
    ],
    active: [
      Pill(1, 1, 2, 2, 'M'), Pill(5, 1, 4, 2, 'M'),
      Diamond(3, 3, 'L', true),
      Pill(1, 5, 2, 4, 'M'), Pill(5, 5, 4, 4, 'M'),
      Dot(3, 1, 'S'), Dot(3, 5, 'S'),
    ],
  },
  lock: {
    label: 'Locked',
    activeLabel: 'Open',
    idle: [
      Pill(2, 0, 4, 0, 'M'), Pill(2, 1, 2, 2, 'M'), Pill(4, 1, 4, 2, 'M'),
      Pill(1, 3, 5, 3, 'M'), Pill(1, 4, 1, 6, 'M'), Pill(5, 4, 5, 6, 'M'), Pill(2, 6, 4, 6, 'M'),
      Dot(3, 4, 'L', true), Dot(3, 5, 'S', true),
    ],
    active: [
      Pill(3, 0, 5, 0, 'M', true), Dot(3, 1, 'M', true), Pill(5, 1, 5, 2, 'M', true),
      Pill(1, 3, 5, 3, 'M'), Pill(1, 4, 1, 6, 'M'), Pill(5, 4, 5, 6, 'M'), Pill(2, 6, 4, 6, 'M'),
      Ring(3, 4, 'M', true), Dot(1, 1, 'S', true),
    ],
  },
  sliders: {
    label: 'Sliders',
    activeLabel: 'Tuned',
    idle: [
      Pill(1, 0, 1, 6, 'S'), Pill(3, 0, 3, 6, 'S'), Pill(5, 0, 5, 6, 'S'),
      Pill(0.6, 2, 1.4, 2, 'L'),
      Pill(2.6, 5, 3.4, 5, 'L', true),
      Pill(4.6, 1.2, 5.4, 1.2, 'L'),
    ],
    active: [
      Pill(1, 0, 1, 6, 'S'), Pill(3, 0, 3, 6, 'S'), Pill(5, 0, 5, 6, 'S'),
      Pill(0.6, 5, 1.4, 5, 'L'),
      Pill(2.6, 1.2, 3.4, 1.2, 'L', true),
      Pill(4.6, 4, 5.4, 4, 'L'),
    ],
  },
  cloud: {
    label: 'Clear',
    activeLabel: 'Rain',
    idle: [
      Pill(1.2, 5, 4.8, 5, 'L'),
      ...beadArc(1.35, 4.0, 1.0, 145, 258, 3, i => (i === 1 ? 'M' : 'S')),
      ...beadArc(3.05, 3.0, 1.44, 200, 340, 5, i => (i === 2 ? 'L' : 'M')),
      ...beadArc(4.75, 4.0, 1.0, 282, 395, 3, i => (i === 1 ? 'M' : 'S')),
      Dot(5.3, 1.1, 'L', true),
      Dot(6.1, 0.4, 'S', true),
    ],
    active: [
      Pill(1.2, 4.1, 4.8, 4.1, 'L'),
      ...beadArc(1.35, 3.1, 1.0, 145, 258, 3, i => (i === 1 ? 'M' : 'S')),
      ...beadArc(3.05, 2.1, 1.44, 200, 340, 5, i => (i === 2 ? 'L' : 'M')),
      ...beadArc(4.75, 3.1, 1.0, 282, 395, 3, i => (i === 1 ? 'M' : 'S')),
      Pill(1.5, 5.1, 1.0, 6.0, 'S'),
      Pill(3.2, 5.1, 2.7, 6.2, 'S', true),
      Pill(4.9, 5.1, 4.4, 6.0, 'S'),
    ],
  },
  heart: {
    label: 'Like',
    activeLabel: 'Liked',
    idle: [
      Dot(3, 2.0, 'S', true),
      Ring(1.9, 1.1), Ring(0.7, 1.6), Ring(0.6, 2.8),
      Ring(1.3, 4.0), Ring(2.1, 5.0),
      Diamond(3, 5.8, 'M', true),
      Ring(3.9, 5.0), Ring(4.7, 4.0),
      Ring(5.4, 2.8), Ring(5.3, 1.6), Ring(4.1, 1.1),
    ],
    active: [
      Dot(3, 2.0, 'S', true),
      Dot(1.9, 1.1, 'M', true), Dot(0.7, 1.6, 'L', true), Dot(0.6, 2.8, 'M', true),
      Dot(1.3, 4.0, 'M', true), Dot(2.1, 5.0, 'M', true),
      Diamond(3, 5.8, 'M', true),
      Dot(3.9, 5.0, 'M', true), Dot(4.7, 4.0, 'M', true),
      Dot(5.4, 2.8, 'M', true), Dot(5.3, 1.6, 'L', true), Dot(4.1, 1.1, 'M', true),
      Dot(3, 3.4, 'L', true),
      Dot(3, 0.4, 'S', true),
    ],
  },
  bell: {
    label: 'Alert',
    activeLabel: 'Quiet',
    idle: [
      Dot(3, 0.4, 'S'),
      ...beadArc(3, 3.4, 1.85, 198, 342, 7, i => (i === 3 ? 'L' : i === 0 || i === 6 ? 'S' : 'M')),
      Pill(0.9, 4.6, 5.1, 4.6, 'M'),
      Dot(3, 5.9, 'M', true),
      Diamond(5.4, 1.0, 'M', true),
    ],
    active: [
      Dot(3, 0.4, 'S'),
      ...beadArc(3, 3.4, 1.85, 198, 342, 7, i => (i === 0 || i === 6 ? 'S' : 'M')),
      Pill(0.9, 4.6, 5.1, 4.6, 'M'),
      Ring(3, 5.9, 'M'),
      Ring(5.4, 1.0, 'M'),
      Pill(0.9, 1.0, 5.1, 5.2, 'S', true),
    ],
  },
  check: {
    label: 'Check',
    activeLabel: 'Done',
    idle: [
      ...beadArc(3, 3, 2.35, -90, 234, 10, i => (i % 2 === 0 ? 'M' : 'S')),
      Ring(3, 3, 'M'),
    ],
    active: [
      Pill(0.9, 3.3, 2.4, 4.8, 'M', true),
      Pill(2.4, 4.8, 5.3, 1.4, 'L', true),
      Dot(2.4, 4.8, 'L', true),
      Dot(1.3, 1.3, 'S', true),
      Dot(5.4, 4.8, 'S', true),
    ],
  },
  copy: {
    label: 'Copy',
    activeLabel: 'Copied',
    idle: [
      Pill(0.6, 0.6, 3.8, 0.6, 'S'), Pill(0.6, 0.6, 0.6, 3.8, 'S'),
      Pill(2.1, 2.1, 5.5, 2.1, 'M'), Pill(2.1, 2.1, 2.1, 5.5, 'M'),
      Pill(5.5, 2.1, 5.5, 5.5, 'M'), Pill(2.1, 5.5, 5.5, 5.5, 'M'),
      Diamond(3.8, 3.8, 'M', true),
    ],
    active: [
      Pill(0.6, 0.6, 3.8, 0.6, 'S', true), Pill(0.6, 0.6, 0.6, 3.8, 'S', true),
      Pill(2.1, 2.1, 5.5, 2.1, 'M'), Pill(2.1, 2.1, 2.1, 5.5, 'M'),
      Pill(5.5, 2.1, 5.5, 5.5, 'M'), Pill(2.1, 5.5, 5.5, 5.5, 'M'),
      Pill(3.0, 3.9, 3.7, 4.6, 'S', true),
      Pill(3.7, 4.6, 4.8, 3.2, 'M', true),
    ],
  },
  arrow: {
    label: 'Arrow',
    activeLabel: 'Go',
    idle: [
      Pill(0.8, 3, 4.1, 3, 'M'),
      Diamond(5.4, 3, 'L', true),
      Dot(4.0, 1.6, 'S'), Dot(4.0, 4.4, 'S'),
    ],
    active: [
      Dot(0.2, 3, 'S', true),
      Pill(1.4, 3, 4.6, 3, 'L', true),
      Diamond(5.8, 3, 'L', true),
      Dot(4.4, 1.6, 'M', true), Dot(4.4, 4.4, 'M', true),
    ],
  },
  eye: {
    label: 'Show',
    activeLabel: 'Hide',
    idle: [
      ...beadArc(3, 5.2, 3.6, -136, -44, 7, i => (i === 0 || i === 6 ? 'S' : 'M')),
      ...beadArc(3, 0.8, 3.6, 56, 124, 5, i => (i === 0 || i === 4 ? 'S' : 'M')),
      Dot(3, 3, 'L', true),
    ],
    active: [
      ...beadArc(3, 0.8, 3.6, 48, 132, 7, i => (i === 0 || i === 6 ? 'S' : 'M')),
      Ring(3, 3, 'M'),
      Pill(1.0, 5.0, 5.0, 1.0, 'S', true),
    ],
  },
  refresh: {
    label: 'Sync',
    activeLabel: 'Synced',
    idle: [
      ...beadArc(3, 3, 2.24, -165, -35, 6, i => (i < 2 ? 'S' : i < 4 ? 'M' : 'L'), i => i === 5),
      Diamond(5.1, 2.3, 'M', true),
      ...beadArc(3, 3, 2.24, 15, 145, 6, i => (i < 2 ? 'S' : i < 4 ? 'M' : 'L'), i => i === 5),
      Diamond(0.9, 3.7, 'M', true),
      Ring(3, 3, 'M'),
    ],
    active: [
      ...beadArc(3, 3, 2.35, -90, 234, 10, 'S'),
      Pill(1.8, 3.2, 2.8, 4.2, 'M', true),
      Pill(2.8, 4.2, 4.6, 2.0, 'M', true),
    ],
  },
  pin: {
    label: 'Pin',
    activeLabel: 'Pinned',
    idle: [
      ...beadArc(3, 2.3, 1.75, 165, 375, 7, i => (i === 3 ? 'L' : i === 0 || i === 6 ? 'S' : 'M')),
      Pill(1.4, 3.1, 3.0, 5.2, 'M'),
      Pill(4.6, 3.1, 3.0, 5.2, 'M'),
      Ring(3, 2.3, 'M', true),
      Pill(2.0, 6.0, 4.0, 6.0, 'S'),
    ],
    active: [
      ...beadArc(3, 2.5, 1.75, 165, 375, 7, i => (i === 3 ? 'L' : i === 0 || i === 6 ? 'S' : 'M'), () => true),
      Pill(1.4, 3.3, 3.0, 5.4, 'M', true),
      Pill(4.6, 3.3, 3.0, 5.4, 'M', true),
      Dot(3, 2.5, 'L', true),
      Diamond(3, 5.5, 'M', true),
      Dot(1.0, 5.9, 'S', true), Dot(5.0, 5.9, 'S', true),
    ],
  },
};

export const DOT_PILL_ICON_NAMES = Object.keys(DOT_PILL_ICONS);

const MATRIX_POINTS = [];
for (let r = 0; r < 7; r++) {
  for (let c = 0; c < 7; c++) MATRIX_POINTS.push([gx(c), gy(r)]);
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
        r={th * 0.48}
      />
    );
  } else if (sp.kind === 'diamond') {
    const s = sp.w === 'L' ? 3.45 : th * 0.86;
    shape = (
      <rect
        className={`dot-pill-icon-shape dot-pill-icon-diamond${accentClass}`}
        x={-s / 2}
        y={-s / 2}
        width={s}
        height={s}
        rx={s * 0.19}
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
  size = 40,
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
      viewBox="0 0 35 35"
      width={size}
      height={size}
      aria-hidden="true"
    >
      {showMatrix && (
        <g className="dot-pill-icon-matrix">
          {MATRIX_POINTS.map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="0.52" />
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
