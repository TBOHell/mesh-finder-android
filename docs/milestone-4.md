# Milestone 4: the direction arc

Defined with the owner in the design studio, 2026-12-01. Build 4th, after M3. Part 0 (far and old nodes) added 2026-12-01; build it first.

## Goal

When the followed node's last fix is getting old, show on the bezel how far off its direction could be, in a way you can read on a shaking phone while moving.

## Owner decisions (2026-12-01)

1. **Keep today's fading trail and fading dot.** They read better on a small, shaking screen. Fog circle, breadcrumb dots, heading chevron and the ping hint are shelved (they return in the Lab build).
2. **One style: the Band** (outside the bezel). Band reads easiest while the screen shakes.
3. **Updated 2026-12-01 (with M5): the band only appears inside 200 m**, fading in between 250 and 200 m. Farther out an old fix barely changes your heading. The Overflow style is parked (with the gate's width meaning distance in M5, comparing the band to the gate no longer means much). M5 later upgrades this same band with Bluetooth and the bead.

## Part 0: only fresh, nearby nodes inside the dial (added 2026-12-01, build first)

Owner: old nodes and nodes that are too far away show only their bead on the bezel, not on the edges of the radar or the map.

**Decided 2026-12-02 (owner): an old node still in view keeps a faded dot (no name) until 1 hour, as built in v49.** The request was about removing edge pins, not the dot. Rows below that say an old node has "no radar dot" are replaced by this. Two steps (design rule 2.8): at 10 min the dot fades to 40% and loses its name; at 1 hour the bezel bead goes too. Too-far nodes stay bead-only. The followed node always keeps its bead.

```
  Today (fixed 1 mi)                After
     .----- N -----.                   .----- N -----.
   o/  bezel beads  \o               o/  bezel beads  \o
   |  >o  edge pins  |               |                 |
   |       you  *    |               |       you  *    |
   |   o(old, 40%)   |               |                 |
    \          o<   /                 \               /
     '-------------'                   '-------------'
```

| Part | Rule |
|---|---|
| Old | more than 10 min since heard (the same point the age text turns gray: one cue, one meaning). One clock for everyone: your tracker does not gray sooner (owner, 2026-12-09) |
| Too far | outside the current view: past the radar ring on the dial, off the map when unrolled |
| What shows for them | too far: the bezel bead only. Old but in view (10 min to 1 h): faded dot with no name (0.4) plus the faded bezel bead; past 1 h: nothing, except the followed node. No trail and no edge pin for either |
| Auto range | fits fresh nodes only (an old node can never zoom you out), with a **ceiling of 3 mi** (an existing auto step, about 5 km). Fresh nodes past it are bezel-only too. The leash still stays in view: the range is never smaller than leash x 1.08 |
| Changing over | the radar dot fades out with the existing visibility easing while the bead stays; no jumps. Reduce motion: no fade |
| Followed node | old but in range: stays inside as the hollow "gone quiet" / Last spot dot (M3 part 6). Out of range: bead plus gate, like everyone else |
| Edge pins with chevrons | removed; code kept behind a flag (parked). The bead already shows the direction |
| Unrolled map | far nodes ride the heading tape as beads; outside the tape's span they wait at its ends, as today |

## Part 0b: All nodes moves into the menu (added 2026-12-01, owner picked the proposed version)

Feel reference: `prototypes/all-nodes-menu.html` (today and proposed side by side; match the proposed side).

| | Today | Proposed (build this) |
|---|---|---|
| Notebook tabs | All nodes, then your groups | only your groups, then a "+" tab for a new group |
| Every node heard | the All nodes tab | Menu > **All nodes** (first row), a tall sheet |
| Menu row | none | "All nodes" with "12 heard · 2 new" on the right |
| Radar | the open tab's group; All = everyone | the open tab's group; **everyone while the All nodes sheet is open** |
| Finding a node to add | scroll the group editor's checklist | **search** at the top of the group editor |
| New nodes | appear somewhere in the All list | top of the group editor under "New since you last looked", and a "new" mark in All nodes |
| No groups yet | All nodes is the only tab | one "Start" tab: "No groups yet", a big **New group** plate; the radar shows everyone |

Details:

- **All nodes sheet:** search field, one hint line ("Tap to follow. The radar shows everyone while this is open."), then the list: fresh nodes by distance, nodes not heard for an hour greyed at the bottom (design rule 2.8). Tap a row to follow. Hold a row for the node sheet, as today. Closing it marks everyone in it as seen.
- **"New"** means heard for the first time since you last opened All nodes or a group editor. Saved between sessions.
- **Search** (All nodes and the group editor): filters as you type, case-insensitive, on long name, short name and node ID (`!959fee2`); spaces trimmed; emoji fine. Nothing matches: "No nodes match "xyz"."
- **Group editor:** name field (new groups), search, "New since you last looked" (if any), then "Everyone else" (fresh by distance, old greyed at the bottom), checkboxes as today. Delete group stays as it is.
- **Following someone outside the open group** works as today: faded and dashed on the radar, with the "not in this group, shown faded" note on the page.
- **Saved state:** a saved active tab of 'all' opens the first group instead (or Start when there are none).
- Remove before adding: the All nodes tab and its "+ Group" button go away; nothing else is added to the notebook.

## How much could the direction be off

```
drift   = min(fix age x speed, 0.98 x distance)
spread  = asin(drift / distance)          (degrees each side, capped at 85)
speed   = 3 m/s for your own trackers (the dog), 1.5 m/s (walking) for other nodes
```

- Only for the followed node.
- Nothing is drawn while the spread is 1 degree or less (a fresh fix).
- The same old fix matters more when the node is close; that is intended.
- **asin, not atan (owner, 2026-12-09, studio round B):** asin is the true half angle of the circle the node may be in; atan stopped at 44 degrees at the 98% cap (78 true). The 85 degree cap is reached near 99.6%.
- Close-range arc for friends (no Bluetooth), decided 2026-12-12 (studio round 2, pick 3A): **fade by spread** — full at 45 deg, gone at 60 deg each side, eased; the bead and distance stay. Once Bluetooth is heard, near mode (M5) hands over from fix age to Bluetooth distance; near mode does not take this fade: its gate is smoothed and never fades (owner, 2026-12-12, studio board 3, pick 1C; `docs/milestone-5.md`). The fade stays on friends' arcs; the compass needle was parked.

## The band

- Just outside the bezel ring; node color about 40% opacity, 6 px thick, round ends, about 7 px outside the ring.
- Only inside 200 m: opacity = clamp((250 - distance) / 50, 0, 1), eased over about 0.8 s, so it never blinks at the edge.
- Information only. The gate and every buzz stay exactly as set.
- Damped (owner, 2026-12-01): the band's direction ignores small changes (dead zone max(3 deg, a quarter of the band)) and glides (about 1.2 s, at most 25 deg/s); its width widens in about 1.5 s and tightens in about 3 s. See `docs/milestone-5.md` for the shared damping table.
- Map view (unrolled heading tape): **decided 2026-12-02 (owner): option A, the same spread as a faint band under the node's bead on the tape.** Same fade (inside 200 m only) and same damping as the dial. Option B (dial only) is parked; keep the tape band behind a single flag so it can be switched off if it clutters on the phone.

## Setting

None (one style). The earlier Band/Overflow setting is dropped.

## Acceptance tests (Pixel 8a)

- [ ] Part 0b: no All nodes tab; Menu > All nodes lists everyone with search; the radar shows everyone while it is open and the group again when closed; tap to follow works.
- [ ] Part 0b: hear a new node: "1 new" on the menu row, and it sits under "New since you last looked" in the group editor; after opening All nodes it is no longer new (also after a restart).
- [ ] Part 0b: search with blank, spaces, emoji, a node ID, no match; 60+ nodes stays smooth.
- [ ] Part 0b: delete every group: the Start tab appears, the radar shows everyone; create a group from it.
- [ ] Part 0: a node not heard for 11 min stays as a faded dot with no name and a faded bezel bead; at 61 min the bead goes (not for the followed node); heard again: back to full with no jump.
- [ ] Part 0: fixed range 0.5 mi with a node at 1 mi: no edge pin, bead only. Unrolled map: no edge pins; far nodes on the tape.
- [ ] Part 0: auto range with an old node 20 mi away does not zoom out; a fresh node at 10 mi is bead-only, radar stays at 3 mi or less; a 5 mi leash keeps the range at least 5.4 mi.
- [ ] Part 0: followed node old and in range stays as the hollow dot; followed node out of range shows bead plus gate.
- [ ] Fresh fix: nothing drawn. Age it (Demo, or the T1000-E in Calm): the arc grows smoothly.
- [ ] Walk in from 400 m: the band fades in between 250 and 200 m and never blinks at the edge.
- [ ] Very close node (under 30 m) and very far node (several km): sensible spreads, capped, no flicker.
- [ ] Gate buzzes unchanged with either style (same buzz count over the same walk).
- [ ] Readable while walking fast with the phone held normally (owner judges).
- [ ] Light and dark, 360/390/412 widths, every node color (the faint band must stay visible on yellow).

## Parked

- Edge pins with chevrons for off-view nodes (removed by Part 0, code kept behind a flag).

- An "Off" choice for the arc.
- The Overflow style (parked 2026-12-01).
- Using GPS accuracy (yours and the node's) in the spread.
- Fog circle, breadcrumbs, heading chevron, ping hint (Lab build).
