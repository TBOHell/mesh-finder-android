# Milestone 7: offline terrain (topo lines and heights, inside the install)

Defined with the owner in the design studio, 2026-12-01. Build order: 7th, after M6 (owner, 2026-12-01: "Dog first: M4, M5, M6, M7").

## Goal

Real topo lines on the map view and honest heights ("Dog +40 m"), from elevation data packed inside the app install. Never a separate download: you need terrain most when you can't download anything. Elevation only; roads and buildings are left out (they change, and cost storage).

## Owner decisions (2026-12-01)

1. **Detail and area: one height every 30 m, for Wisconsin** (where the owner is now). Other states (CO/UT/MT for trips) come later as new versions of the app, not downloads.
2. **Lines show in the map view only** to start. The radar stays clean. Faint lines behind the radar are parked.
3. **Elevation readouts: yes.** Your elevation, and each node's height relative to you. This replaces the M4 altitude line that was waiting for the X1's barometer.

## The data

- A height grid (one value about every 30 m, i.e. 1 arc-second), from free public-domain US elevation data (USGS 3DEP or equivalent).
- Packed as a **region pack** inside the app: one folder per region with the grid tiles, a coverage outline, a version/date and checksums. Wisconsin is the first pack; more packs are added by shipping a new app version.
- **Measure first.** Build the Wisconsin pack and report the real size (raw estimate about 380 MB; compressed likely around 100-200 MB because Wisconsin is gentle terrain). Tell the owner the number before wiring it into the app.

## Map view

```
+------------------------------------+
|  ~~~ thin line every N m ~~~        |  N adapts to the zoom and the terrain:
|  === thick index line (every 5th) = |  Wisconsin is gentle, so expect small steps
|        (o) Dog  +40 m               |  (for example 5 m lines, 25 m index lines)
|                         ////////////|
|   ^ you  ~263 m         // no      /|  past the coverage edge: hatched,
|                         // terrain //|  "no terrain data"
+------------------------------------+
```

- Contours are drawn from the grid for the visible area, on the fly, and cached. Index lines are thicker with a few small height labels.
- Calm color on the neutral base (vibrant colors stay for nodes and the gate); light and dark.

### Decided 2026-12-02 (owner, after `prototypes/terrain-lines.html`)

- **Line spacing: Adaptive, the default and only mode.** Pick the smallest of 2, 5, 10, 20, 50 m whose lines sit at least **12 px apart on screen** (from the average slope of what is in view). Owner checked: 2 m reads well at 800 m wide and 5 m at 1.5 km, even shaking; the muted lines let it carry this much detail. Never finer than 2 m (the grid is 30 m; finer lines would be invented). Index line every 5th line.
- **Line color: three choices, one warm, one neutral, one cool:** Earth, Stone, Slate. They tint only the map base and lines, not the rest of the UI. Earth is the default. **Replaced 2026-12-09 (owner, studio round A): one picker; the map follows the app theme (Earth, Stone, Slate, Navy).** Navy map palette on #00263a (check on the phone): thin #254c60 (1.70:1), index #3b6377 (2.42:1), labels #456d81 (2.81:1). Values (light / dark):

| | Background | Thin lines | Index lines | Height labels |
|---|---|---|---|---|
| Earth light | #f4f1ea | #d2c5b5 | #b6a18a | #ab9378 |
| Stone light | #f2f2f1 | #c8c8c7 | #a5a5a4 | #979797 |
| Slate light | #f1f3f5 | #bdcad7 | #92a8bf | #819bb5 |
| Earth, Stone, Slate dark | see the prototype's `PAL` | 1.7:1 | 2.4:1 | 2.8:1 |

- **Contrast hierarchy (design rule 2.9):** light-mode targets against the map background: thin lines 1.5:1, index 2.2, labels 2.6; the trail and dots stay highest (trail 3.5 with a dark edge in light mode). Old nodes keep 40% (owner). You and the dog stay the same brightness on purpose: equal weight, told apart by color.
- **Trail above the lines**, with a background-colored casing so lines never cut through it.
- **Height labels on index lines: on**, spaced apart, kept clear of the corner chips.
- Draw from the grid on the phone and cache per view; spacing changes cost no storage.
- Past the covered area: hatched and labelled "no terrain data", so blank ground never looks flat.

## Heights

- You sheet: "Elevation about 263 m".
- Node rows and sheets: relative height, "+40 m" / "-12 m" (and the absolute height on the sheet).
- Rounded and marked approximate (about 5 m steps; the data is good to roughly +-15 m). App units.
- Outside the covered area: no height shown (never a zero, never a guess).

## Safeguards

- The coverage edge is always visible (hatching).
- Heights are approximate and say so; they are for reading the land, not surveying.
- Terrain never causes a buzz (buzz = tracking only).
- Checksums are checked on first start; a damaged pack is flagged plainly and the map draws no lines instead of wrong hills.
- The finder works fully without the pack.

## Acceptance tests (Pixel 8a)

- [ ] Report the real Wisconsin pack size before integrating.
- [ ] Spot check: Timms Hill (Wisconsin's highest point, about 595 m) and a few known heights near the owner match within about 15 m.
- [ ] Contours look right at every map zoom; index lines and labels readable; no clutter on flat ground.
- [ ] Coverage edge hatched (test near the state border and over Lake Michigan / Lake Superior).
- [ ] Heights on the You sheet and node rows; no height outside coverage.
- [ ] Map view still smooth (hold-to-unroll feel unchanged) with lines on.
- [ ] Corrupt one tile on purpose: flagged, no lines drawn, app otherwise fine.
- [ ] Light and dark, 360/390/412 widths.
- [ ] App install size before and after (report).

## Parked

- Faint topo lines behind the radar.
- Roads and buildings.
- Hillshading.
- More region packs (CO, UT, MT) in later app versions.

## Note (2026-12-01)

The smoothed trail (thin + average + round, in `TODO.md`) is drawn over the contour lines in the map view, so a dog's route can be read against the land: a trail following a valley or a creek line. Keep the trail above the contours, and keep contour colours calm so the node-coloured trail stays the brightest thing.
