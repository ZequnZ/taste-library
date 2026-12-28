# Dot & Pill Design Guideline (v0.1 Draft)

> Status: exploratory draft. The primitive set (`Dot`, `Pill`, `Ring`, `Diamond`) and `S / M / L` weight ladder are settled as the starting base; mood, typography, curve treatment, container styling, and motion curves remain open to iterate.

## 1. Core Thesis

Everything in this visual language—icons, controls, meters, dividers, and micro-badges—is assembled from **discrete grid-aligned dots and uniform-thickness pill bridges** sharing one three-step weight scale (`S / M / L`).

- **Reading surfaces stay quiet.** Body text and content areas use clean, calm surfaces.
- **The dot/pill grammar lives on hardware & signals:** icons, switches, sliders, meters, dividers, active indicators, and subtle corner registration marks.

---

## 2. Settled Elements (v0.1)

Every mark derives from a single cell pitch `1u` (default `5` viewBox units on a `7×7` icon grid, i.e., `35×35` viewBox).

| Element | Span | Weight | Role |
| :--- | :--- | :--- | :--- |
| **Dot** | `1×1` cell | `S / M / L` | Base pixel mass, ticks, curves/beads, focal cores |
| **Pill** | `2+` cells (straight bridge) | `S / M / L` | Connected strokes, rails, active fills, fader caps, stems |
| **Ring** | `1×1` cell (hollow circle) | `M` (default) | Inactive / off / empty / cavity / landmark notch |
| **Diamond** | `1×1` cell (45° soft square) | `M / L` | Accent focal point, active tip, live state, sparkle |

A **Dot** is geometrically a 1-cell **Pill** at the exact same thickness—so both share one unified weight ladder:

| Weight | Ratio of `1u` | `1u = 5` value | Primary Job |
| :--- | :--- | :--- | :--- |
| **`S` (Fine)** | `~31%` | `1.55` | Background rails, unfilled ticks, rain/sparks, secondary stems, inactive tabs |
| **`M` (Structural)** | `~59%` | `2.95` | Default icon strokes, active slider fills, normal data bars, hover states |
| **`L` (Focal)** | `~87%` | `4.35` | Graspable thumbs/fader caps, hero spines, handle grips, selected emphasis |

### Guardrails
1. **Stay inside the cell.** Even `L` (`87%`) leaves breathing room (`13%`) between adjacent cells so neighboring pixels never blur into a blob.
2. **Use `L` sparingly inside small icons.** Limit `L` to 1–2 focal anchors per icon (e.g., sun core, handle grip, keyhole, heavy spine) so weight contrast reads as intentional rather than uneven.
3. **One thickness per job.** Don't mix `S`, `M`, and `L` arbitrarily across equal peers; let weight encode hierarchy (quiet → default → active/focal).

---

## 3. Open Axes to Iterate

These choices are intentionally unlocked in v0.1 and meant to be tested across prototypes:

- **Curves:** Straight strokes use `Pill`, while curved contours can be tuned between:
  1. *Bead Arcs* (`S/M/L` dots placed evenly along true circular arcs — clearest curves while staying dot-first), or
  2. *Strict Grid Dots* (100% integer coordinates, optionally bumping icons from `7×7` to `9×9`).
- **Matrix Backdrop:** Faint unlit grid dots (`opacity: 0.12–0.22`) can be shown for a hardware/pegboard readout or hidden for cleaner floating marks.
- **Vibe / Theme Direction:** See [`moods.json`](./moods.json) and [`tokens.css`](./tokens.css) for ten distinct starting directions (`atelier-paper`, `braun-field`, `phosphor-mono`, `swiss-editorial`, `ceramic-pop`, `cyanotype-blueprint`, `matcha-kyoto`, `eink-pocket`, `cassette-amber`, `glass-pastel`).
- **Typography & Container Radii:** Paired per mood; containers should either echo pill softness or create deliberate contrast with crisp editorial corners.
- **Motion Curves & Reduced Motion:** State changes use damped springs (or crisp ease-out per mood); hover uses grid-staggered wave pulses; `prefers-reduced-motion: reduce` snaps state changes immediately and stops continuous loops.

---

## 4. Folder & Code Architecture

This repository separates **copyable standalone gallery entries** (`elements/<id>/`) from **reusable style systems** (`styles/<style-id>/`):

```text
styles/
  dot-pill/
    GUIDELINE.md     # v0.1 rules: settled primitives vs. open axes
    tokens.css       # shared S/M/L geometric tokens + [data-dp-mood] presets
    moods.json       # structured metadata for inspiration directions
    primitives.js    # zero-dependency SVG/grid math helper (Dot, Pill, Ring, Diamond, beadArc)
```

### How Pieces Graduate to `elements/`
1. Explore and iterate icons, controls, and blocks using `styles/dot-pill/` as the design & token reference.
2. Once a specific component (e.g., a pixel-pill toggle, mixing fader, or morphing icon) is approved for the gallery, extract it into its own self-contained `elements/<id>/` folder (plain React + prefixed CSS, or HTML + CSS) with zero runtime imports from `styles/`, so copied element sources stay completely standalone.
3. Register approved entries in `collection.json` and `llm.txt`, then verify with `npm run validate`, `npm test`, and `npm run build`.
