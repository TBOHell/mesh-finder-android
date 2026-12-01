# Milestone 4: the direction arc

Defined with the owner in the design studio, 2026-12-01. Place in the build order: to decide.

## Goal

When the followed node's last fix is getting old, show on the bezel how far off its direction could be, in a way you can read on a shaking phone while moving.

## Owner decisions (2026-12-01)

1. **Keep today's fading trail and fading dot.** They read better on a small, shaking screen. Fog circle, breadcrumb dots, heading chevron and the ping hint are shelved (they return in the Lab build).
2. **One style: the Band** (outside the bezel). Band reads easiest while the screen shakes.
3. **Updated 2026-12-01 (with M5): the band only appears inside 200 m**, fading in between 250 and 200 m. Farther out an old fix barely changes your heading. The Overflow style is parked (with the gate's width meaning distance in M5, comparing the band to the gate no longer means much). M5 later upgrades this same band with Bluetooth and the bead.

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

- [ ] Fresh fix: nothing drawn. Age it (Demo, or the T1000-E in Calm): the arc grows smoothly.
- [ ] Walk in from 400 m: the band fades in between 250 and 200 m and never blinks at the edge.
- [ ] Very close node (under 30 m) and very far node (several km): sensible spreads, capped, no flicker.
- [ ] Gate buzzes unchanged with either style (same buzz count over the same walk).
- [ ] Readable while walking fast with the phone held normally (owner judges).
- [ ] Light and dark, 360/390/412 widths, every node color (the faint band must stay visible on yellow).

## Parked

- An "Off" choice for the arc.
- The Overflow style (parked 2026-12-01).
- Using GPS accuracy (yours and the node's) in the spread.
- Fog circle, breadcrumbs, heading chevron, ping hint (Lab build).
