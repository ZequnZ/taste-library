# Dot & Pill Design Guideline (v0.2 Draft)

> Status: exploratory draft. The primitive set (`Dot`, `Pill`, `Ring`, `Diamond`), `9×9` icon grid, `S / M / L` weight ladder, and core icon grammar are settled as the v0.2 base; mood, typography, container styling, and motion curves remain open to iterate.

## 1. Core Thesis

Everything in this visual language—icons, controls, meters, dividers, and micro-badges—is assembled from **grid-aligned dots and uniform-thickness pill bridges** sharing one three-step weight scale (`S / M / L`).

- **Reading surfaces stay quiet.** Body text and content areas use clean, calm surfaces.
- **The dot/pill grammar lives on hardware & signals:** icons, switches, sliders, meters, dividers, active indicators, and subtle corner registration marks.

---

## 2. Settled Elements & `9×9` Grid (v0.2)

Icons live on an odd-centered **`9×9` grid** (columns/rows `0..8`, true center at `(4, 4)`), with cell pitch `1u = 5` (`45×45` viewBox). Primary optical render sizes are **`24px`** (UI) and **`48px`** (display/showcase).

| Element | Span | Weight | Role |
| :--- | :--- | :--- | :--- |
| **Dot** | `1×1` cell | `S / M / L` | Base pixel mass, curves/beads, focal cores, motion trails |
| **Pill** | `2+` cells (straight or angled bridge) | `S / M / L` | Connected straight & diagonal strokes, rails, fader caps, stems |
| **Ring** | `1×1` cell (hollow circle) | `M / L` | Single hollow cavity, open keyhole, pupil, unlit indicator |
| **Diamond** | `1×1` cell (45° soft square) | `M / L` | Focal jewel, active node, alert badge, crosshair center |

A **Dot** is geometrically a 1-cell **Pill** at the exact same thickness—so both share one unified weight ladder tuned for `9×9` clarity down to `24px`:

| Weight | Ratio of `1u` | `1u = 5` value | Primary Job |
| :--- | :--- | :--- | :--- |
| **`S` (Fine)** | `~38%` | `1.90` | Quiet rails, secondary frames, raindrops, sparks, subtle motion trails |
| **`M` (Structural)** | `~62%` | `3.10` | Primary icon contours, active strokes, chevrons, arcs, equal-peer bars |
| **`L` (Focal)** | `~88%` | `4.40` | Graspable thumbs/fader caps, chunky cores, Pause bars, heavy grounded bases |

### Geometric Guardrails
1. **Stay inside the cell.** Even `L` (`88%`) leaves breathing room (`12%`) between adjacent cells so neighboring dots never blur into a blob.
2. **Use `L` sparingly inside icons.** Limit `L` to 1–2 focal anchors per icon (e.g., sun core, handle grip, grounded lock base, Pause bars) so weight contrast reads as intentional rather than uneven.
3. **One thickness per job.** Don't mix `S`, `M`, and `L` across equal peers (e.g., both legs of a checkmark or X, or all three rows of a menu).
4. **Snap anchors to the grid (or `0.5u` half-steps).** Straight strokes and structural anchors sit on integer or `0.5u` coordinates; circular curves use `beadArc` dots distributed evenly along true arcs.

---

## 3. Icon Construction Grammar (v0.2)

### 3.1 Silhouette First (24px Monochrome Test)
- Every icon must be recognizable in silhouette at **`24px` in pure monochrome** (no accent color, no label).
- **No primitive quota.** Never add decorative `S` flankers or swap in a `Diamond` just to showcase the kit (Pause is strictly 2 bars, not 4; Check has no stray corner sparkles).
- **Protect defining negative space.** Never place sparks, dots, or accents inside an icon's identifying notch or opening (heart's top V-cleft, lock's shackle hole, arrow's inner chevron angle).

### 3.2 Contour & Mass Rules
- **Triangles, arrows, speaker cones, checkmarks:** Build along their **true outer contour** using connected straight/angled `Pill`s at uniform structural weight (`M`). Never approximate a triangle or speaker cone as parallel vertical equalizer slices, and never shrink arrowhead wings into disconnected `S` specks.
- **Curved hardware & radiating signals:** Arches (padlock shackle, bell dome, pin head), lobes (heart), and radiating waves (sound) use smooth **`beadArc`** curves rather than flat orthogonal boxes or straight bars.
- **Body vs. wire contrast:** In compound objects (like a padlock), separate the lighter curved shackle from a wider, grounded body so the icon never flattens into symmetric stacked boxes.

### 3.3 Primitive Discipline
- **`Ring`:** Max 1–3 hollow cavity/status marks per icon (open keyhole, unlit center, closed-eye pupil). **Never** chain `Ring`s into an outer contour (breaks Gestalt closure).
- **`Diamond`:** Use as a focal jewel, alert dot, or center node—**never** as a substitute for a directional arrowhead or triangle tip without full structural chevron wings.
- **`S` (Fine):** Use for genuine secondary structure (slider tracks, inactive frames, rain, back sheet), never as confetti around an already-complete glyph.

### 3.4 State-Pair Continuity (Idle ↔ Active)
Every stateful icon follows one of four clear transformation archetypes so both states read unmistakably before and after toggling:
1. **Container-preserved fill/mark** (`check`, `heart`, `copy`): The outer silhouette stays visible in both states; idle clearly reads as empty/unmarked (empty checkbox, crisp outline heart), and active fills or marks inside it.
2. **Anchored mechanical shift** (`lock`, `sliders`, `eye`): The main body stays grounded while the moving mechanism shifts (shackle lifts & swings open, fader caps slide, lid closes).
3. **Anchored signal toggle** (`sound`, `bell`): The emitter silhouette stays intact (speaker cone, bell body) while emitted signals switch to a mute X or slash.
4. **Canonical symbol swap** (`play` ↔ `pause`, `menu` ↔ `close`): Both states are independently universal symbols (`▶` ↔ `||`, `≡` ↔ `×`).

---

## 4. Open Axes to Iterate

These choices remain unlocked for exploration across prototypes:

- **Matrix Backdrop:** Faint unlit `9×9` grid dots (`opacity: 0.12–0.22`) can be shown for a hardware/pegboard readout or hidden for cleaner floating marks.
- **Vibe / Theme Direction:** See [`moods.json`](./moods.json) and [`tokens.css`](./tokens.css) for ten starting directions (`ceramic-pop` is the current active showcase mood).
- **Typography & Container Radii:** Paired per mood; containers should either echo pill softness or create deliberate contrast with crisp editorial corners.
- **Motion Curves & Reduced Motion:** State changes use damped springs (or crisp ease-out per mood); hover uses grid-staggered wave pulses; `prefers-reduced-motion: reduce` snaps state changes immediately and stops continuous loops.

---

## 5. Folder & Code Architecture

This repository separates **copyable standalone gallery entries** (`elements/<id>/`) from **reusable style systems** (`styles/<style-id>/`):

```text
styles/
  dot-pill/
    GUIDELINE.md     # v0.2 rules: 9×9 grid, primitives, icon grammar & open axes
    tokens.css       # shared S/M/L geometric tokens + [data-dp-mood] presets
    moods.json       # structured metadata for inspiration directions
    primitives.js    # zero-dependency SVG/grid math helper (Dot, Pill, Ring, Diamond, beadArc)
```

### How Pieces Graduate to `elements/`
1. Explore and iterate icons, controls, and blocks using `styles/dot-pill/` as the design & token reference.
2. Once a specific component is approved for the gallery, extract it into its own self-contained `elements/<id>/` folder (plain React + prefixed CSS, or HTML + CSS) with zero runtime imports from `styles/`, so copied element sources stay completely standalone.
3. Register approved entries in `collection.json` and `llm.txt`, then verify with `npm run validate`, `npm test`, and `npm run build`.
