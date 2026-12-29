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
const Ring = (c, r, w = 'M', accent = false, radius = null) => ({ kind: 'ring', c1: c, r1: r, c2: c, r2: r, w, accent, radius });
const Arc = (cx, cy, radius, startDeg, endDeg, w = 'M', accent = false) => ({ kind: 'arc', cx, cy, radius, startDeg, endDeg, w, accent });
const Diamond = (c, r, w = 'M', accent = true) => ({ kind: 'diamond', c1: c, r1: r, c2: c, r2: r, w, accent });

function beadArc(cx, cy, radius, startDeg, endDeg, count, weight = 'M', accent = false) {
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

function smoothHeart(accent = false, w = 'M') {
  return [
    Arc(2.35, 2.8, 1.65, 142, 354, w, accent),
    Arc(5.65, 2.8, 1.65, 186, 398, w, accent),
    Pill(1.05, 3.82, 4.0, 7.25, w, accent),
    Pill(6.95, 3.82, 4.0, 7.25, w, accent),
  ];
}

function starShell(accent = false, w = 'M') {
  const cx = 4;
  const cy = 4.2;
  const R = 3.5;
  const r = 1.5;
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const rad = ((-90 + i * 36) * Math.PI) / 180;
    const radLen = i % 2 === 0 ? R : r;
    pts.push([cx + Math.cos(rad) * radLen, cy + Math.sin(rad) * radLen]);
  }
  const pills = [];
  for (let i = 0; i < 10; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[(i + 1) % 10];
    pills.push(Pill(x1, y1, x2, y2, w, accent));
  }
  return pills;
}

function gearTeeth(rotOffsetDeg, accent = false) {
  const specs = [];
  for (let i = 0; i < 8; i++) {
    const rad = ((rotOffsetDeg + i * 45) * Math.PI) / 180;
    specs.push(
      Pill(4 + Math.cos(rad) * 2.25, 4 + Math.sin(rad) * 2.25, 4 + Math.cos(rad) * 3.15, 4 + Math.sin(rad) * 3.15, 'M', accent),
    );
  }
  return specs;
}

export const DOT_PILL_ICONS = {
  home: {
    label: 'Home',
    activeLabel: 'Here',
    idle: [
      Pill(0.7, 4.1, 4.0, 1.1, 'M'),
      Pill(7.3, 4.1, 4.0, 1.1, 'M'),
      Pill(1.7, 4.2, 1.7, 7.3, 'M'),
      Pill(6.3, 4.2, 6.3, 7.3, 'M'),
      Pill(1.0, 7.4, 7.0, 7.4, 'S'),
      Ring(4.0, 3.3, 'M'),
      Pill(4.0, 5.4, 4.0, 7.2, 'M', true),
    ],
    active: [
      Pill(0.7, 4.1, 4.0, 1.1, 'M', true),
      Pill(7.3, 4.1, 4.0, 1.1, 'M', true),
      Pill(1.7, 4.2, 1.7, 7.3, 'M'),
      Pill(6.3, 4.2, 6.3, 7.3, 'M'),
      Pill(1.0, 7.4, 7.0, 7.4, 'S'),
      Diamond(4.0, 3.3, 'M', true),
      Pill(4.0, 5.4, 4.0, 7.2, 'L', true),
    ],
  },
  search: {
    label: 'Search',
    activeLabel: 'Target',
    idle: [
      Ring(3.3, 3.3, 'M', false, 2.15),
      Dot(2.2, 2.3, 'S'),
      Pill(5.05, 5.05, 7.35, 7.35, 'L', true),
    ],
    active: [
      Ring(3.3, 3.3, 'M', false, 2.15),
      Dot(3.3, 1.85, 'S', true),
      Dot(3.3, 4.75, 'S', true),
      Dot(1.85, 3.3, 'S', true),
      Dot(4.75, 3.3, 'S', true),
      Diamond(3.3, 3.3, 'M', true),
      Pill(5.05, 5.05, 7.35, 7.35, 'L'),
    ],
  },
  folder: {
    label: 'Folder',
    activeLabel: 'Open',
    idle: [
      Pill(0.8, 1.6, 3.3, 1.6, 'S'),
      Pill(3.3, 1.6, 4.2, 2.6, 'S'),
      Pill(4.2, 2.6, 7.2, 2.6, 'S'),
      Pill(0.8, 1.8, 0.8, 6.9, 'M'),
      Pill(7.2, 2.8, 7.2, 6.9, 'M'),
      Pill(1.0, 7.0, 7.0, 7.0, 'L'),
      Dot(2.2, 4.6, 'S', true),
      Pill(3.2, 4.6, 5.4, 4.6, 'S'),
    ],
    active: [
      Pill(0.8, 1.6, 3.3, 1.6, 'S'),
      Pill(3.3, 1.6, 4.2, 2.6, 'S'),
      Pill(0.8, 1.8, 0.8, 6.9, 'S'),
      Diamond(5.4, 2.3, 'M', true),
      Pill(0.9, 7.0, 6.8, 7.0, 'L', true),
      Pill(0.9, 7.0, 1.9, 4.1, 'M', true),
      Pill(1.9, 4.1, 7.6, 4.1, 'M', true),
      Pill(7.6, 4.1, 6.8, 7.0, 'M', true),
    ],
  },
  mail: {
    label: 'Mail',
    activeLabel: 'Unread',
    idle: [
      Pill(0.7, 1.8, 7.3, 1.8, 'M'),
      Pill(0.7, 1.8, 0.7, 6.7, 'M'),
      Pill(7.3, 1.8, 7.3, 6.7, 'M'),
      Pill(0.9, 6.7, 7.1, 6.7, 'L'),
      Pill(1.1, 2.2, 3.5, 4.2, 'S'),
      Pill(6.9, 2.2, 4.5, 4.2, 'S'),
      Ring(4.0, 4.6, 'M'),
    ],
    active: [
      Pill(0.7, 1.8, 5.2, 1.8, 'M'),
      Pill(0.7, 1.8, 0.7, 6.7, 'M'),
      Pill(7.3, 3.7, 7.3, 6.7, 'M'),
      Pill(0.9, 6.7, 7.1, 6.7, 'L'),
      Pill(1.1, 2.2, 3.5, 4.2, 'S'),
      Pill(5.8, 3.1, 4.5, 4.2, 'S'),
      Diamond(4.0, 4.6, 'M', true),
      Dot(7.0, 1.7, 'L', true),
    ],
  },
  camera: {
    label: 'Camera',
    activeLabel: 'Flash',
    idle: [
      Pill(3.0, 1.5, 5.0, 1.5, 'L'),
      Pill(0.8, 2.6, 7.2, 2.6, 'M'),
      Pill(0.8, 2.6, 0.8, 7.0, 'M'),
      Pill(7.2, 2.6, 7.2, 7.0, 'M'),
      Pill(1.0, 7.1, 7.0, 7.1, 'L'),
      Ring(4.0, 4.85, 'M', false, 1.45),
      Dot(4.0, 4.85, 'S', true),
      Dot(6.1, 3.55, 'S'),
    ],
    active: [
      Pill(3.0, 1.5, 5.0, 1.5, 'L', true),
      Pill(0.8, 2.6, 7.2, 2.6, 'M'),
      Pill(0.8, 2.6, 0.8, 7.0, 'M'),
      Pill(7.2, 2.6, 7.2, 7.0, 'M'),
      Pill(1.0, 7.1, 7.0, 7.1, 'L'),
      Ring(4.0, 4.85, 'M', true, 1.45),
      Dot(4.0, 4.85, 'M', true),
      Diamond(7.1, 1.1, 'M', true),
      Dot(6.1, 3.55, 'S', true),
    ],
  },
  user: {
    label: 'User',
    activeLabel: 'Online',
    idle: [
      Ring(4.0, 2.4, 'M', false, 1.35),
      Arc(4.0, 7.8, 2.95, 200, 340, 'M', false),
      Pill(1.3, 7.4, 6.7, 7.4, 'S'),
    ],
    active: [
      Ring(4.0, 2.4, 'M', false, 1.35),
      Dot(4.0, 2.4, 'M', true),
      Arc(4.0, 7.8, 2.95, 200, 340, 'M', false),
      Pill(1.3, 7.4, 6.7, 7.4, 'M', true),
      Diamond(7.1, 1.4, 'M', true),
    ],
  },
  play: {
    label: 'Play',
    activeLabel: 'Pause',
    idle: [
      Pill(1.8, 1.3, 1.8, 6.7, 'L'),
      Pill(1.9, 1.3, 7.0, 4.0, 'M'),
      Pill(1.9, 6.7, 7.0, 4.0, 'M'),
      Dot(3.7, 4.0, 'M', true),
    ],
    active: [
      Pill(2.5, 1.4, 2.5, 6.6, 'L'),
      Pill(5.5, 1.4, 5.5, 6.6, 'L', true),
    ],
  },
  sound: {
    label: 'Sound',
    activeLabel: 'Muted',
    idle: [
      Pill(0.6, 3.1, 0.6, 4.9, 'S'),
      Pill(0.6, 3.0, 2.0, 3.0, 'M'),
      Pill(0.6, 5.0, 2.0, 5.0, 'M'),
      Pill(2.0, 3.0, 3.9, 1.5, 'M'),
      Pill(2.0, 5.0, 3.9, 6.5, 'M'),
      Pill(4.0, 1.6, 4.0, 6.4, 'L'),
      ...beadArc(4.2, 4.0, 1.85, -42, 42, 3, 'M', true),
      Dot(6.7, 1.7, 'S', true),
      Dot(7.35, 2.8, 'S', true),
      Diamond(7.6, 4.0, 'M', true),
      Dot(7.35, 5.2, 'S', true),
      Dot(6.7, 6.3, 'S', true),
    ],
    active: [
      Pill(0.6, 3.1, 0.6, 4.9, 'S'),
      Pill(0.6, 3.0, 2.0, 3.0, 'M'),
      Pill(0.6, 5.0, 2.0, 5.0, 'M'),
      Pill(2.0, 3.0, 3.9, 1.5, 'M'),
      Pill(2.0, 5.0, 3.9, 6.5, 'M'),
      Pill(4.0, 1.6, 4.0, 6.4, 'M'),
      Pill(5.5, 3.0, 7.5, 5.0, 'M', true),
      Pill(7.5, 3.0, 5.5, 5.0, 'M', true),
    ],
  },
  sliders: {
    label: 'Sliders',
    activeLabel: 'Tuned',
    idle: [
      Pill(1.5, 1.0, 1.5, 7.0, 'S'),
      Pill(4.0, 1.0, 4.0, 7.0, 'S'),
      Pill(6.5, 1.0, 6.5, 7.0, 'S'),
      Pill(1.0, 2.5, 2.0, 2.5, 'L'),
      Pill(3.5, 5.5, 4.5, 5.5, 'L', true),
      Pill(6.0, 2.0, 7.0, 2.0, 'L'),
    ],
    active: [
      Pill(1.5, 1.0, 1.5, 7.0, 'S'),
      Pill(4.0, 1.0, 4.0, 7.0, 'S'),
      Pill(6.5, 1.0, 6.5, 7.0, 'S'),
      Pill(1.0, 5.8, 2.0, 5.8, 'L'),
      Pill(3.5, 2.2, 4.5, 2.2, 'L', true),
      Pill(6.0, 4.8, 7.0, 4.8, 'L'),
    ],
  },
  lock: {
    label: 'Locked',
    activeLabel: 'Open',
    idle: [
      Arc(4.0, 2.4, 1.5, 180, 360, 'M', false),
      Pill(2.5, 2.4, 2.5, 4.0, 'S'),
      Pill(5.5, 2.4, 5.5, 4.0, 'S'),
      Pill(1.2, 4.0, 6.8, 4.0, 'M'),
      Pill(1.2, 4.0, 1.2, 7.4, 'M'),
      Pill(6.8, 4.0, 6.8, 7.4, 'M'),
      Pill(1.5, 7.5, 6.5, 7.5, 'L'),
      Dot(2.2, 5.1, 'S'),
      Diamond(4.0, 5.4, 'M', true),
      Pill(4.0, 6.2, 4.0, 6.7, 'S', true),
    ],
    active: [
      Arc(6.7, 2.0, 1.3, 180, 345, 'M', true),
      Pill(5.4, 2.0, 5.4, 4.0, 'M', true),
      Dot(2.5, 3.1, 'S', true),
      Pill(1.2, 4.0, 6.8, 4.0, 'M'),
      Pill(1.2, 4.0, 1.2, 7.4, 'M'),
      Pill(6.8, 4.0, 6.8, 7.4, 'M'),
      Pill(1.5, 7.5, 6.5, 7.5, 'L'),
      Dot(2.2, 5.1, 'S'),
      Ring(4.0, 5.6, 'M', true),
    ],
  },
  settings: {
    label: 'Settings',
    activeLabel: 'Active',
    idle: [
      Ring(4.0, 4.0, 'M', false, 2.0),
      ...gearTeeth(0, false),
      Ring(4.0, 4.0, 'S', false, 0.72),
    ],
    active: [
      Ring(4.0, 4.0, 'M', true, 2.0),
      ...gearTeeth(22.5, true),
      Diamond(4.0, 4.0, 'M', true),
    ],
  },
  trash: {
    label: 'Trash',
    activeLabel: 'Open',
    idle: [
      Pill(3.2, 1.0, 4.8, 1.0, 'S'),
      Pill(1.0, 2.1, 7.0, 2.1, 'M'),
      Pill(1.8, 2.5, 2.2, 7.4, 'M'),
      Pill(6.2, 2.5, 5.8, 7.4, 'M'),
      Pill(2.3, 7.4, 5.7, 7.4, 'L'),
      Dot(3.3, 3.8, 'S'),
      Dot(3.3, 5.0, 'S'),
      Dot(3.3, 6.1, 'S'),
      Dot(4.7, 3.8, 'S'),
      Dot(4.7, 5.0, 'S'),
      Dot(4.7, 6.1, 'S'),
    ],
    active: [
      Pill(3.0, 0.9, 4.7, 0.5, 'S', true),
      Pill(1.2, 2.2, 7.0, 1.0, 'M', true),
      Pill(1.8, 3.1, 2.2, 7.4, 'M'),
      Pill(6.2, 3.1, 5.8, 7.4, 'M'),
      Pill(2.3, 7.4, 5.7, 7.4, 'L'),
      Diamond(4.0, 3.2, 'M', true),
      Dot(3.3, 4.8, 'S', true),
      Dot(3.3, 6.0, 'S', true),
      Dot(4.7, 4.8, 'S', true),
      Dot(4.7, 6.0, 'S', true),
    ],
  },
  heart: {
    label: 'Like',
    activeLabel: 'Liked',
    idle: [
      ...smoothHeart(false, 'M'),
      Dot(2.2, 2.75, 'S'),
      Ring(4.0, 4.4, 'M'),
    ],
    active: [
      ...smoothHeart(true, 'M'),
      Dot(2.2, 2.75, 'S', true),
      Diamond(4.0, 4.3, 'L', true),
      Dot(7.4, 1.1, 'S', true),
    ],
  },
  star: {
    label: 'Star',
    activeLabel: 'Starred',
    idle: [
      ...starShell(false, 'S'),
      Ring(4.0, 4.3, 'M'),
    ],
    active: [
      ...starShell(true, 'M'),
      Diamond(4.0, 4.3, 'L', true),
      Dot(7.4, 1.2, 'S', true),
      Dot(0.9, 7.2, 'S', true),
    ],
  },
  bookmark: {
    label: 'Bookmark',
    activeLabel: 'Saved',
    idle: [
      Pill(2.0, 1.0, 6.0, 1.0, 'L'),
      Pill(2.0, 1.2, 2.0, 7.3, 'M'),
      Pill(6.0, 1.2, 6.0, 7.3, 'M'),
      Pill(2.0, 7.3, 4.0, 5.5, 'M'),
      Pill(6.0, 7.3, 4.0, 5.5, 'M'),
      Ring(4.0, 3.3, 'M'),
    ],
    active: [
      Pill(2.0, 1.0, 6.0, 1.0, 'L', true),
      Pill(2.0, 1.2, 2.0, 7.3, 'M', true),
      Pill(6.0, 1.2, 6.0, 7.3, 'M', true),
      Pill(2.0, 7.3, 4.0, 5.5, 'M', true),
      Pill(6.0, 7.3, 4.0, 5.5, 'M', true),
      Diamond(4.0, 3.2, 'M', true),
      Dot(4.0, 4.5, 'S', true),
    ],
  },
  check: {
    label: 'Check',
    activeLabel: 'Done',
    idle: [
      Pill(2.0, 1.0, 6.0, 1.0, 'M'),
      Pill(1.0, 2.0, 1.0, 6.0, 'M'),
      Pill(2.0, 7.0, 6.0, 7.0, 'M'),
      Pill(7.0, 2.0, 7.0, 6.0, 'M'),
    ],
    active: [
      Pill(2.0, 1.0, 6.0, 1.0, 'S'),
      Pill(1.0, 2.0, 1.0, 6.0, 'S'),
      Pill(2.0, 7.0, 6.0, 7.0, 'S'),
      Pill(7.0, 2.0, 7.0, 6.0, 'S'),
      Pill(2.4, 4.3, 3.7, 5.6, 'M', true),
      Pill(3.7, 5.6, 6.2, 2.6, 'M', true),
    ],
  },
  arrow: {
    label: 'Arrow',
    activeLabel: 'Go',
    idle: [
      Dot(0.8, 4.0, 'S'),
      Pill(2.1, 4.0, 6.6, 4.0, 'M'),
      Pill(4.6, 1.6, 7.0, 4.0, 'M', true),
      Pill(4.6, 6.4, 7.0, 4.0, 'M', true),
    ],
    active: [
      Dot(0.5, 4.0, 'S', true),
      Dot(1.7, 4.0, 'M', true),
      Pill(3.0, 4.0, 7.5, 4.0, 'L', true),
      Pill(5.5, 1.6, 7.9, 4.0, 'M', true),
      Pill(5.5, 6.4, 7.9, 4.0, 'M', true),
    ],
  },
  send: {
    label: 'Send',
    activeLabel: 'Sent',
    idle: [
      Pill(0.9, 3.6, 7.3, 1.1, 'M'),
      Pill(7.3, 1.1, 4.8, 7.5, 'M'),
      Pill(0.9, 3.6, 3.8, 4.6, 'M'),
      Pill(4.8, 7.5, 3.8, 4.6, 'M'),
      Pill(3.8, 4.6, 6.6, 1.8, 'S', true),
    ],
    active: [
      Pill(1.7, 3.0, 7.6, 0.8, 'M', true),
      Pill(7.6, 0.8, 5.3, 6.7, 'M', true),
      Pill(1.7, 3.0, 4.3, 3.9, 'M', true),
      Pill(5.3, 6.7, 4.3, 3.9, 'M', true),
      Pill(4.3, 3.9, 6.9, 1.4, 'S', true),
      Dot(0.7, 7.4, 'S', true),
      Dot(1.8, 6.3, 'M', true),
      Diamond(3.0, 5.1, 'S', true),
    ],
  },
};

export const DOT_PILL_ICON_NAMES = Object.keys(DOT_PILL_ICONS);

const MATRIX_POINTS = [];
for (let r = 0; r < GRID; r++) {
  for (let c = 0; c < GRID; c++) MATRIX_POINTS.push([gx(c), gy(r)]);
}

function renderPrimitive(sp, index) {
  const th = WEIGHTS[sp.w] ?? WEIGHTS.M;
  const accentClass = sp.accent ? ' dot-pill-icon-accent' : '';
  const fineClass = sp.w === 'S' ? ' dot-pill-icon-fine' : '';

  if (sp.kind === 'arc') {
    const cx = gx(sp.cx);
    const cy = gy(sp.cy);
    const r = sp.radius * PITCH;
    const sRad = (sp.startDeg * Math.PI) / 180;
    const eRad = (sp.endDeg * Math.PI) / 180;
    const x1 = Math.cos(sRad) * r;
    const y1 = Math.sin(sRad) * r;
    const x2 = Math.cos(eRad) * r;
    const y2 = Math.sin(eRad) * r;
    const sweep = sp.endDeg - sp.startDeg;
    const largeArc = Math.abs(sweep) > 180 ? 1 : 0;
    const sweepFlag = sweep >= 0 ? 1 : 0;
    const d = `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 ${largeArc} ${sweepFlag} ${x2.toFixed(2)} ${y2.toFixed(2)}`;
    return (
      <g key={index} transform={`translate(${cx.toFixed(2)} ${cy.toFixed(2)})`}>
        <g
          className={`dot-pill-icon-pop${sp.accent ? ' dot-pill-icon-focal' : ''}`}
          style={{ '--dot-pill-icon-i': index }}
        >
          <path
            className={`dot-pill-icon-arc${accentClass}${fineClass}`}
            d={d}
            strokeWidth={th}
          />
        </g>
      </g>
    );
  }

  const x1 = gx(sp.c1);
  const y1 = gy(sp.r1);
  const x2 = gx(sp.c2);
  const y2 = gy(sp.r2);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const len = Math.hypot(x2 - x1, y2 - y1);
  const rot = len > 0.01 ? (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI : 0;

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
    const sized = sp.radius != null;
    shape = (
      <circle
        className={`dot-pill-icon-ring${accentClass}${fineClass}`}
        cx={0}
        cy={0}
        r={sized ? sp.radius * PITCH : Math.max(0.85, (th - 1.25) / 2)}
        style={sized ? { strokeWidth: th } : undefined}
      />
    );
  } else if (sp.kind === 'diamond') {
    const s = sp.w === 'L' ? 3.3 : sp.w === 'S' ? 1.8 : 2.55;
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
