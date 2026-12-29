# Dot & Pill Design Guideline (v0.3)

> Status: v0.3 settled core grammar. The four-element vocabulary (`Dot`, `Pill` straight/curved `Arc`, `Ring`, `Diamond`), `9×9` grid, `S / M / L` weight ladder, and layered icon grammar are settled; mood, container styling, and motion curves remain open to tune per product.

## 1. Core Thesis

**Dot & Pill** is a layered, tactile graphic language built on a **`9×9` grid** (`1u = 5`, `45×45` viewBox, primary optical sizes **`24px`** UI and **`48px`** display) using four cohesive elements that share one three-step weight scale (`S / M / L`):

- **Reading surfaces stay quiet.** Body text and content areas use clean, calm surfaces.
- **The dot/pill grammar lives on hardware & signals:** icons, switches, sliders, meters, dividers, active indicators, and subtle corner registration marks.

---

## 2. Settled Elements & Weight Ladder (v0.3)

| Element | Geometry | Weight | Role |
| :--- | :--- | :--- | :--- |
| **Pill** *(straight or curved `Arc`)* | Connected rounded-cap stroke (`2+` cells or smooth circular arc) | `S / M / L` | Solid housings, rigid frames, tangible curved contours, rails, fader caps, stems |
| **Ring** *(node or sized circle)* | Hollow circle (`1×1` cell cavity or sized radius at `S/M/L` stroke) | `S / M / L` | Solid circular barrels/hubs (lens, head, gear) or hollow inactive cavities (seal, punch-hole, keyhole, core) |
| **Dot** | `1×1` filled circle | `S / M / L` | Abstract signals, motion trails, specular highlights, perforations, badges, sparks, LED cores |
| **Diamond** | `1×1` 45° soft-cornered square | `S / M / L` | Fresh active focal jewel, sealed/starred core, alert/online badge, flash, peeking item |

All four elements share one unified thickness scale tuned for `9×9` clarity down to `24px`:

| Weight | Ratio of `1u` | `1u = 5` value | Primary Job |
| :--- | :--- | :--- | :--- |
| **`S` (Fine)** | `~38%` | `1.90` | Back planes, inner folds/creases, recessed frames, slider tracks, perforated ribs, glints, motion trails |
| **`M` (Structural)** | `~62%` | `3.10` | Primary icon contours, active paths, lenses, arches, equal-peer frames and marks |
| **`L` (Focal)** | `~88%` | `4.40` | Grounded bases, hero spines, graspable handles/fader caps, Pause bars, active focal cores |

### Geometric Guardrails
1. **Stay inside the cell.** Even `L` (`88%`) preserves breathing room (`12%`) between adjacent cells so neighboring marks stay crisp.
2. **Use `L` purposefully.** Reserve `L` for 1–2 genuine mass anchors per icon (grounded base, hero spine, fader cap, focal jewel) so hierarchy feels physical rather than uneven.
3. **Snap structural anchors cleanly.** Align primary frames and centers to the `9×9` grid (or clean `0.5u` steps); center symmetric marks around `(4, 4)`.

---

## 3. Icon Construction Grammar (v0.3)

### 3.1 Honest Layering (`S / M / L`)
Use weight differences **only** when they represent real spatial depth, physical mass, or active/recessed hierarchy—never mix weights arbitrarily for decoration:
- **Good depth layers:** `Folder` (`S` back tab · `M` front pocket · `L` grounded base), `Mail` (`S` inner fold · `M` body · `L` base), `Sound` (`S` rear → `M` cone → `L` front baffle), `Send` (`S` inner crease vs. `M` wings), `Check` (idle uniform `M` box receding uniformly to `S` behind the active `M` tick).
- **Equal peers stay uniform:** All four sides of an empty checkbox (`Check`), both legs of a checkmark or mute `X`, and equal gear teeth always share one weight.

### 3.2 Solid Curves (`Ring` & `Arc`) vs. Abstract Rhythm (`Dot`)
- **Tangible physical curves stay smooth.** Lenses (`Camera`), heads & shoulders (`User`), gear hubs (`Settings`), metal shackles (`Lock`), and heart lobes (`Heart`) use smooth `Ring`s and curved `Arc` pills—never scattered dot outlines that make solid objects look fragile.
- **Abstract, rhythmic, or discrete elements use `Dot`s.** Sound waves (`Sound`), perforated bin ribs (`Trash`), motion trails (`Arrow`, `Send`, `Lock` open), ceramic glints (`Heart`, `Search`), sparks (`Star`), and LED/unread dots (`Play`, `Mail`) naturally read as discrete dots.

### 3.3 Vertex Integrity & Silhouette Clarity (24px Monochrome Test)
- Every icon must read instantly at **`24px` in pure monochrome** (no accent color, no label).
- **Never replace a primary geometric apex with a `Diamond`.** Directional tips and peaks (`Arrow` chevron, `Play` triangle, `Send` nose, `Home` roof) stay crisp and pointed.
- **No forced fills or primitive quotas.** Never stuff patchy stripes/dots inside an outline to simulate a solid vector fill (`Heart`, `Star`, `Bookmark`), and never add extra flanker bars to minimal symbols (`Pause` stays strictly two `L` bars).

### 3.4 Meaningful `Ring ↔ Diamond` Details & State Pairs
Place `Ring` (open / empty / unlit) and `Diamond` (sealed / active / spark) where a real micro-detail belongs so toggling rewards attention without fighting the silhouette:
- **Wax seal / punch-hole / core jewel (`Ring ↔ Diamond`):** `Mail`, `Bookmark`, `Heart`, `Star`, `Settings`, `Home`, `Lock` (keyhole flips `Diamond → Ring` when unlocked).
- **Active event (`Diamond`):** `Camera` flash, `User` online badge, `Folder` peeking file, `Trash` dropping item, `Search` target core, `Send` spark trail.
- **State-pair archetypes:**
  1. *Anchored detail shift* (`Mail`, `Heart`, `Star`, `Bookmark`, `Home`, `Camera`, `User`, `Settings`)
  2. *Anchored mechanical shift* (`Lock`, `Folder`, `Trash`, `Sliders`, `Arrow`, `Send`)
  3. *Container-receded mark* (`Check`, `Search`)
  4. *Signal / symbol swap* (`Sound`, `Play` ↔ `Pause`)

---

## 4. Open Axes to Iterate

- **Matrix Backdrop:** Faint unlit `9×9` grid dots (`opacity: 0.12–0.22`) can be shown for a hardware/pegboard feel or hidden for cleaner floating marks.
- **Vibe / Theme Direction:** See [`moods.json`](./moods.json) and [`tokens.css`](./tokens.css) for ten directions (`ceramic-pop` is the active showcase mood).
- **Typography, Container Radii & Motion:** Tuned per mood; state changes use damped springs (or crisp ease-out) and snap immediately under `prefers-reduced-motion: reduce`.

---

## 5. Folder & Code Architecture

```text
styles/
  dot-pill/
    GUIDELINE.md     # v0.3 rules: 9×9 grid, primitives, layered icon grammar & open axes
    tokens.css       # shared S/M/L geometric tokens + [data-dp-mood] presets
    moods.json       # structured metadata for inspiration directions
    primitives.js    # zero-dependency SVG/grid math helper (Dot, Pill, Arc, Ring, Diamond, beadArc)
```

### How Pieces Graduate to `elements/`
1. Explore and iterate icons, controls, and blocks using `styles/dot-pill/` as the design & token reference.
2. Once approved for the gallery, extract into a self-contained `elements/<id>/` folder (plain React + prefixed CSS, or HTML + CSS) with zero runtime imports from `styles/`.
3. Register entries in `collection.json` and `llm.txt`, then verify with `npm run validate`, `npm test`, and `npm run build`.
