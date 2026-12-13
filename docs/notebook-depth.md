# M4 Part 0c: notebook depth, the menu tab, the index tab, and the two-stop All nodes sheet

Defined in the design studio, 2026-12-05. Feel references: `prototypes/notebook-depth.html` (latest, After phone with "B. Index tab" and "Menu tab"), `prototypes/all-nodes-two-stops.html` (the hand-over), `prototypes/all-nodes-sheet-height.html` (the five options it came from, kept as history). Builds on v61 (M4 Part 0b). Do not change tuned constants not named here; ask.

## Why

- v61's All nodes sheet covers the radar, so "the radar shows everyone while this is open" can't be seen.
- Sheets are hard-cut at the top of the tab row (reads as a black or flat line), and the floating menu square overlaps sheets and looks janky.
- The page fits too few rows; the line under each name costs 8 px a row.
- Children's museum lens (owner, 2026-12-05): cause and effect in reach, visible mechanism, no signs needed, layered depth, can't break it, everything visible responds.

## Sketch

```
 All nodes, half stop         All nodes, full stop          Menu (one stop)
+------------------+        +-+----------------+-+        +-+----------------+-+
|   radar (star)   |        |||(o) All nodes [x]|||        |||  Menu       [x] |||
|  everyone shown, |        |||search          |||        |||  radio card      |||
|  new dots ripple |        |||Rex     590 ft NE|||        |||  plates...       |||
|+------==-------+ |        |||Camp   0.30 mi SE|||        |||  settings...     |||
||All nodes   [x]| |        |||...  (fades)     |||        |||  ...  (fades)    |||
||search         | |        |||/=\ Dog|Crew|+ [All]|       |||/=\ Dog|Crew|+ [All]|
|/=\ Dog|Crew|+ [All]|      +-+----------------+-+        +-+----------------+-+
+------------------+         big radar dims behind;       notebook sunk; tabs
 notebook sunk to the        mini radar in the header     shade the sheet; page
 bottom edge                                              stack peeks both sides
```

## 1. Rows

- Node rows drop the line under the name (the "heard ... ago" line). Min-height 44 px (was 52). Applies to group pages, the All nodes sheet and the group editor.
- Age still shows by graduated gray (rule 10) and the hollow dot. The exact age stays on the follow line and on the node's own sheet.

## 2. Tabs

- Inactive tabs drawn solid (opacity 1, was .72). Measured, Earth: light 2.5:1 -> 4.0:1, dark 3.7:1 -> 6.0:1 (target 4.5:1). Owner to confirm on the phone. Light mode still misses 4.5:1: **decided 2026-12-12 (studio round 2, pick 1B) — darken `--mute` everywhere, not a tab-only colour**; see `docs/small-specs.md` (Tab gray).
- **Menu tab** replaces the floating menu square: the leftmost tab, same trapezoid as the group tabs, menu icon only, fill `--cover` (new token: Earth light `#cdc5b1`, Earth dark `#34352f`; for Stone, Slate and Navy pick a step darker than `--tab` and show the owner). While its sheet is out it turns "on" (paper fill, accent stripe). Tapping it again closes the sheet (opener closes it).
- **Index tab** opens All nodes: pinned to the right end of the tab row (does not scroll with the group tabs), label "All" plus the heard count in mute, `--card` fill with a line border, rounded top, 38 px tall. "On" while All nodes is out (paper fill, accent stripe); tapping it again closes. Carry over the "new" count from the v61 menu plate if it fits at 360 px; otherwise the count only.
- The All nodes menu plate goes away (the index tab replaces it; remove before adding). If the owner wants both, keep the plate; ask if unsure.
- Tapping a group tab while any sheet is out closes the sheet first.

## 3. Sheets from behind the tabs (all of them: Menu, All nodes, You, Your radio, Adopt, group editor)

- When a sheet opens, the notebook sinks so only the tab row (44 px) shows at the bottom edge; the page goes below the screen. Same spring as the sheet. Closing raises it back.
- The sheet comes out from behind the tab row and **runs down behind the whole tab row to the top of the pages** (with the notebook sunk, that is the bottom of the screen). No gap or background bar beside the tabs.
- The tab row casts a shadow onto the sheet: `filter: drop-shadow(0 -3px 5px rgba(0,0,0,.22))` on the tab row (box-shadow is clipped by the tabs' clip-path).
- The sheet's content fades out above the tabs: mask from solid at 64 px above the bottom to clear at 44 px; bottom padding 60 px so the last item can scroll clear.
- **Page stack on both sides:** the sheet is inset 13 px each side; one page peeks out left (offset -8 px, down 6 px) and another right (+8 px, down 12 px), each `--cover` with a 1 px `--edge` hairline. Check it still reads in dark mode and Navy.
- Today's `placeSheet()` ends the clip box at the top of the tab row: it has to end at the bottom of the tab row instead, with the notebook above the clip box (it already is: `.nb.lifted` z 31 over the clip at 30).

## 4. All nodes: two stops and the radar that rides along

- **Short screens skip the half stop (owner, 2026-12-09, studio round C):** when the half stop would leave less than 300 px between the sheet top and the tab row (360x640 leaves about 234; 390x844 about 408), All nodes opens at full with the mini radar; flick down from full closes, and the handle tap does nothing. Small screens drop a step rather than squeeze. 300 px is Claude's pick.
- Stops: **half** = sheet top 8 px below the radar (`6 + radar width + 8` from the top); **full** = 8 px from the top. Opens at half. Radar width is unchanged: `max(200, min(width - 12, 560, height - 286))`.
- At half the radar is fully visible, not dimmed, and shows everyone. Nodes that weren't shown before ripple in once (ring from 0.4x to 3.2x, fading, 0.9 s). No hint line: the ripples replace "the radar shows everyone".
- Hand-over, driven continuously by t = 0 at half to 1 at full, following the finger: big radar scale 1 -> 0.94 and brightness 1 -> 0.75; scrim (`--bg`) 0 -> 0.5; mini radar (56 px, in the sheet header left of the title) width 0 -> 56, scale 0.4 -> 1, opacity 0 -> 1. Mini radar: bezel line, a north dot, the same dots and selection ring.
- Drag on the handle and the header only (never the list: gestures don't collide). Rubber band past full (x0.2): **stretch the contents (owner, 2026-12-12, studio round 2, pick 2C over the agent's B)** — the sheet keeps covering the whole page at full and the give shows that grabbing the handle works the page; the handle is **grip ridges** that press in when held and squeeze past full (owner, 2026-12-12, studio board 3, pick 2B; `docs/small-specs.md`, Studio round 3). Note: the stretch shows under the header, away from the finger, so the handle answering the pull is what puts the feedback back at the finger. Below half: rubber band x0.6. Release: flick down (> 0.5 px/ms) from half closes, from full goes to half; flick up goes to full; a slow release below 70% of the half height closes; otherwise the nearer stop. Tapping the handle toggles the stops. Held, the ridges' recess presses in and the ridges turn accent (this replaced the pill that widened 44 -> 58 px and turned accent; owner kept the orange, 2026-12-12).
- Focusing search moves to full. Typing filters the list and both radars together.
- Tapping a row follows the node as today, and its dot pulses once on whichever radar is visible (0.7 s).
- All springs and durations: reuse the app's sheet spring; respect reduce motion (no ripple, pulse or spring; stops jump).

## Not in this part (open, design studio)

- Menu as plates only, with settings moved to a Settings plate; long explanations (Map view) moved to M8's walk-through.
- Tapping a dot on the big radar to jump to its row (collides with the ring's hold gestures; parked).
- Bezel count window as the way into All nodes (considered, not chosen).

## Acceptance tests

1. 360x640, 390x844, 412x915, light and dark, all four themes: tab names readable, menu and index tabs reachable with one thumb, no gap beside the tabs with a sheet out, page stack visible on both sides.
2. Open and close every sheet: the notebook sinks and returns with no layout jump; the opener tab closes its own sheet; a group tab closes any sheet.
3. All nodes: half stop leaves the whole radar visible; new dots ripple once; slow drag shows the hand-over following the finger; flicks and slow releases land as specified; search pulls to full and filters both radars.
4. Extremes: 0 nodes heard (index tab shows 0, sheet says so), 200 nodes, very long names (ellipsis, distance never wraps), 10 groups (group tabs scroll, the index tab stays pinned), search with emoji, blank and spaces; rapid open/close taps never leave the notebook half sunk.
5. Reduce motion on: no ripples or pulses, stops jump, nothing animates.
6. Nothing in this part vibrates.
