# Lead snap: stopping following by breaking the lead

Defined with the owner in the design studio, 2026-12-01. Build after M2.
Feel reference: `prototypes/lead-snap.html` (open in Chrome on the phone and compare side by side).

## The idea

Stopping following should feel like physically breaking the lead. Today the slide fills with a faint node-colored band and releases past 88%. Instead, the node-colored band becomes a lead: it stretches thinner as you slide, you can hold the strain at the end, and when you let go past the breaking point it snaps.

```
rest        (o)                                          >>>
sliding     ====================(o)                      >>>   lead in the node's color
near end    ----------------------------------------(o)  >>>   thin, pale streak where it will break
let go      ---------------       -----------------   (o)>    snap: ends recoil, knob lurches forward
```

It is the default and the only way to stop following.

## Owner decisions (2026-12-01)

1. Stretch-and-snap (one lead) is the only way to stop following. The "Pull the bead" option is removed from the menu.
   Keep the bead code behind a flag (parked, not deleted); a saved `releaseMode: 'bead'` now behaves as the slide.
2. Snaps only when you let go past the breaking point (88%, unchanged). Holding at the end is allowed: you feel the strain first.
3. Snap style: kickback, strength 0.75.
4. No strain wobble while holding (no quiver, no wave).
5. Resistance near the end: on.
6. Lead starts thicker so the thinning is obvious.
7. "Let go now" indicator: stress whitening only (no notch, no label).

## Behavior, in numbers (from the prototype; these become tuned constants)

| Part | Value |
|---|---|
| Lead | From the knob's rest center to the knob's center, round caps, the node's color at full opacity (replaces the `.fill` band). |
| Thickness | `1.5 + 20.5 * (1 - p^1.8)` px, where p = knob position 0..1. About 22 px at rest, 1.5 px at the end. |
| Resistance | Knob follows the finger 1:1 up to 60%. Past that, finger travel from 0.60 to 1.15 of the track maps to 0.60..1.00 with an easing curve `0.6 + 0.4 * (1 - e^(-1.6 t)) / (1 - e^(-1.6))`, t = (u - 0.6) / 0.55. The knob lags behind the finger, like the lead pulling back. |
| Breaking point | 88% (unchanged `slideEnd` threshold). |
| Stress whitening | A pale core inside the lead, 55% of the lead's thickness, brightest at 62% of the lead's length (where it will break), fading to nothing at both ends. Fades in from p = 0.78 (opacity 0) to p = 0.88 (opacity 0.6), then 0.95 once past the breaking point. Only while the finger is down. |
| Let go below 88% | Knob springs back to the start with a small elastic settle (about 380 ms); the lead thickens back. Nothing else happens (log "Slide let go early: still following", as today). |
| Let go at or past 88% | Snap (below), then the existing `stopFollowing('slide')`: gate folds on the bezel, 8 s Undo. |
| Snap: break | The lead breaks at 62% of its length. Left piece recoils to the anchor, right piece into the knob, back-out easing with overshoot 1.7 x 0.75, both fade out. |
| Snap: kickback | The knob lurches past the end by 14 x 0.75 px and settles back with an elastic ease (about 260 ms). The whole slide jolts sideways, amplitude 3 x 0.75 px, 1.5 cycles, decaying. Total about 445 ms. |
| Keyboard | Arrow keys still step 25%; reaching 100% snaps. Escape / ArrowLeft springs back. |
| Reduce motion | No recoil, no jolt, no elastic: the lead disappears, the knob sits at the end, then stop following. Whitening still shows (it is a color change, not motion). |
| Sound and vibration | None. The snap is a UI action, so it never buzzes (buzz = tracking only). |

## Things to check on the phone

- Light node colors: the stress whitening must stay visible on the yellow node color (`#f2c12e`) and the green one. If the pale core disappears, use a slightly darker tint of the node color for the core instead of white on light colors only, and show the owner both.
- 360 / 390 / 412 widths, light and dark.
- Resistance feels like pulling, not like the slider is broken: the knob must still reach the end comfortably with one thumb at 360 px.
- The text (name, distance) still fades as today.
- Undo works after a snap; a second follow starts with a fresh, thick lead.
- Releasing exactly at the breaking point and just under it.
- A fast fling to the end and release snaps (no accidental spring back) and a slow drag works the same.

## Not in this change

- The bead mode with a thinning thread (parked; owner loves it, for later).
- Fraying strands: reserved for warnings about risky actions (design rule 2.6).
