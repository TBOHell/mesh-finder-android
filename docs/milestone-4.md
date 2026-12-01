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
| Old | more than 10 min since heard (the same point the age text turns gray: one cue, one meaning) |
| Too far | outside the current view: past the radar ring on the dial, off the map when unrolled |
| What shows for them | the bezel bead only (faded to 0.4 if old, as today). No radar dot, no trail, no edge pin |
| Auto range | fits fresh nodes only (an old node can never zoom you out), with a **ceiling of 3 mi** (an existing auto step, about 5 km). Fresh nodes past it are bezel-only too. The leash still stays in view: the range is never smaller than leash x 1.08 |
| Changing over | the radar dot fades out with the existing visibility easing while the bead stays; no jumps. Reduce motion: no fade |
| Followed node | old but in range: stays inside as the hollow "gone quiet" / Last spot dot (M3 part 6). Out of range: bead plus gate, like everyone else |
| Edge pins with chevrons | removed; code kept behind a flag (parked). The bead already shows the direction |
| Unrolled map | far nodes ride the heading tape as beads; outside the tape's span they wait at its ends, as today |

## How much could the direction be off

```
drift   = min(fix age x speed, 0.98 x distance)
spread  = atan(drift / distance)          (degrees each side, capped at 85)
speed   = 3 m/s for your own trackers (the dog), 1.5 m/s (walking) for other nodes
```

- Only for the followed node.
- Nothing is drawn while the spread is 1 degree or less (a fresh fix).
- The same old fix matters more when the node is close; that is intended.

## The band

- Just outside the bezel ring; node color about 40% opacity, 6 px thick, round ends, about 7 px outside the ring.
- Only inside 200 m: opacity = clamp((250 - distance) / 50, 0, 1), eased over about 0.8 s, so it never blinks at the edge.
- Information only. The gate and every buzz stay exactly as set.
- Damped (owner, 2026-12-01): the band's direction ignores small changes (dead zone max(3 deg, a quarter of the band)) and glides (about 1.2 s, at most 25 deg/s); its width widens in about 1.5 s and tightens in about 3 s. See `docs/milestone-5.md` for the shared damping table.
- Map view (unrolled heading tape): the same spread as a faint band on the tape, or dial only if it clutters; show the owner both.

## Setting

None (one style). The earlier Band/Overflow setting is dropped.

## Acceptance tests (Pixel 8a)

- [ ] Part 0: a node not heard for 11 min leaves the radar (fades) and keeps a faded bezel bead; heard again: back on the radar with no jump.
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
