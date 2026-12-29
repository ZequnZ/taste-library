// Zero-dependency grid & primitive math for the Dot & Pill v0.3 system (9x9 default grid).
// Keeps every Dot, Pill (straight or curved Arc), Ring, and Diamond aligned to one pitch.

export const DEFAULT_GRID = 9;
export const DEFAULT_PITCH = 5;

export const WEIGHT_RATIOS = Object.freeze({
  S: 0.38,
  M: 0.62,
  L: 0.88,
});

export function cellCenter(index, pitch = DEFAULT_PITCH) {
  return index * pitch + pitch / 2;
}

export function weightSize(weight = 'M', pitch = DEFAULT_PITCH) {
  const ratio = WEIGHT_RATIOS[weight] ?? WEIGHT_RATIOS.M;
  return Number((pitch * ratio).toFixed(3));
}

export const Dot = (c, r, weight = 'M', accent = false) => ({
  kind: 'dot',
  c1: c,
  r1: r,
  c2: c,
  r2: r,
  weight,
  accent: Boolean(accent),
});

export const Pill = (c1, r1, c2, r2, weight = 'M', accent = false) => ({
  kind: 'pill',
  c1,
  r1,
  c2,
  r2,
  weight,
  accent: Boolean(accent),
});

export const Ring = (c, r, weight = 'M', accent = false, radius = null) => ({
  kind: 'ring',
  c1: c,
  r1: r,
  c2: c,
  r2: r,
  weight,
  accent: Boolean(accent),
  radius,
});

export const Arc = (cx, cy, radius, startDeg, endDeg, weight = 'M', accent = false) => ({
  kind: 'arc',
  cx,
  cy,
  radius,
  startDeg,
  endDeg,
  weight,
  accent: Boolean(accent),
});

export const Diamond = (c, r, weight = 'M', accent = true) => ({
  kind: 'diamond',
  c1: c,
  r1: r,
  c2: c,
  r2: r,
  weight,
  accent: Boolean(accent),
});

export function arcPath(spec, pitch = DEFAULT_PITCH) {
  const cx = cellCenter(spec.cx, pitch);
  const cy = cellCenter(spec.cy, pitch);
  const r = spec.radius * pitch;
  const sRad = (spec.startDeg * Math.PI) / 180;
  const eRad = (spec.endDeg * Math.PI) / 180;
  const x1 = cx + Math.cos(sRad) * r;
  const y1 = cy + Math.sin(sRad) * r;
  const x2 = cx + Math.cos(eRad) * r;
  const y2 = cy + Math.sin(eRad) * r;
  const sweep = spec.endDeg - spec.startDeg;
  const largeArc = Math.abs(sweep) > 180 ? 1 : 0;
  const sweepFlag = sweep >= 0 ? 1 : 0;
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 ${largeArc} ${sweepFlag} ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

/**
 * Generates Dot specs distributed evenly along a circular arc (in grid-cell units)
 * for abstract radiating signals (such as sound waves).
 */
export function beadArc({
  cx,
  cy,
  radius,
  startDeg,
  endDeg,
  count,
  weight = () => 'M',
  accent = () => false,
}) {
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

/**
 * Normalizes any Dot, Pill, Ring, or Diamond spec into centered SVG <rect> geometry,
 * enabling smooth spring morphing across shapes and weights.
 */
export function toRect(spec, pitch = DEFAULT_PITCH) {
  const x1 = cellCenter(spec.c1, pitch);
  const y1 = cellCenter(spec.r1, pitch);
  const x2 = cellCenter(spec.c2, pitch);
  const y2 = cellCenter(spec.r2, pitch);
  const x = (x1 + x2) / 2;
  const y = (y1 + y2) / 2;
  const len = Math.hypot(x2 - x1, y2 - y1);
  const rot = len > 0.01 ? (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI : 0;
  const thickness = weightSize(spec.weight, pitch);

  if (spec.kind === 'pill') {
    return {
      x,
      y,
      w: len + thickness,
      h: thickness,
      rx: thickness / 2,
      rot,
      hollow: 0,
      accent: spec.accent ? 1 : 0,
      opacity: spec.weight === 'S' ? 0.78 : 1,
    };
  }

  if (spec.kind === 'ring') {
    const d = thickness * 0.96;
    return {
      x,
      y,
      w: d,
      h: d,
      rx: d / 2,
      rot: 0,
      hollow: 1,
      accent: spec.accent ? 1 : 0,
      opacity: 1,
    };
  }

  if (spec.kind === 'diamond') {
    // Keep diamond diagonal cleanly inside a 1x1 cell
    const s = spec.weight === 'L' ? pitch * 0.65 : spec.weight === 'S' ? pitch * 0.33 : pitch * 0.49;
    return {
      x,
      y,
      w: s,
      h: s,
      rx: s * 0.19,
      rot: 45,
      hollow: 0,
      accent: spec.accent ? 1 : 0,
      opacity: 1,
    };
  }

  return {
    x,
    y,
    w: thickness,
    h: thickness,
    rx: thickness / 2,
    rot: 0,
    hollow: 0,
    accent: spec.accent ? 1 : 0,
    opacity: spec.weight === 'S' ? 0.84 : 1,
  };
}
