# Milestone 4: the direction arc

Defined with the owner in the design studio, 2026-12-01. Place in the build order: to decide.

## Goal

When the followed node's last fix is getting old, show on the bezel how far off its direction could be, in a way you can read on a shaking phone while moving.

## Owner decisions (2026-12-01)

1. **Keep today's fading trail and fading dot.** They read better on a small, shaking screen. Fog circle, breadcrumb dots, heading chevron and the ping hint are shelved (they return in the Lab build).
2. **Two arc styles, selectable: Band (default) and Overflow.** Band reads easiest while the screen shakes.
3. Feel reference: the A and B options in the design-studio prototype (outer band; overflow past the gate).

## How much could the direction be off

```
drift   = min(fix age x speed, 0.98 x distance)
spread  = atan(drift / distance)          (degrees each side, capped at 85)
speed   = 3 m/s for your own trackers (the dog), 1.5 m/s (walking) for other nodes
```

- Only for the followed node.
- Nothing is drawn while the spread is 1 degree or less (a fresh fix).
- The same old fix matters more when the node is close; that is intended.

## The two styles

```
BAND (default)                         OVERFLOW
      .-~~~~~~~-.   faint band just         gate  ___
   .-'  [gate]   '-.  outside the bezel   ....[gate]....  faint dashed extension
  (       (o)       )  from -spread to   only past the gate's edges,
   '-.           .-'   +spread           only when spread > gate half-width
```

| | Band | Overflow |
|---|---|---|
| Where | Just outside the bezel ring | On the bezel ring, continuing the gate |
| When | Whenever spread > 1 degree | Only when the spread is wider than the gate |
| Look | Node color, about 40% opacity, 6 px thick, round ends, about 7 px outside the ring | Node color about 22% plus a dashed overlay about 35%, same thickness as the gate |

- Information only. The gate's real width and every buzz stay exactly as the owner set them.
- Grows smoothly with age (no jumps); nothing animates on its own, so reduce motion needs nothing special.
- Map view (unrolled heading tape): show the same spread as a faint band on the tape. If it clutters the tape, dial only; show the owner both.

## Setting

Menu: **Direction arc: Band (default) | Overflow**, as a segmented control like the others. Saved with the other settings; unknown saved values fall back to Band.

## Acceptance tests (Pixel 8a)

- [ ] Fresh fix: nothing drawn. Age it (Demo, or the T1000-E in Calm): the arc grows smoothly.
- [ ] Overflow: nothing while the spread fits inside the gate; appears exactly at the gate edges and grows from there. Try gate 4 and 40 degrees.
- [ ] Very close node (under 30 m) and very far node (several km): sensible spreads, capped, no flicker.
- [ ] Gate buzzes unchanged with either style (same buzz count over the same walk).
- [ ] Readable while walking fast with the phone held normally (owner judges).
- [ ] Light and dark, 360/390/412 widths, both styles, every node color (the faint band must stay visible on yellow).
- [ ] Setting survives a restart; a bad saved value falls back to Band.

## Parked

- An "Off" choice for the arc.
- Using GPS accuracy (yours and the node's) in the spread.
- Fog circle, breadcrumbs, heading chevron, ping hint (Lab build).
