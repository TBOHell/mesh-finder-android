# Milestone 5: the last stretch (combined guess and near mode)

Defined with the owner in the design studio, 2026-12-01. Build after M3 (needs adopted trackers) and M4 (the outer band).
Feel reference: `prototypes/near-mode-dial.html` (owner-approved; open it in Chrome next to the app).

## Goal

From far away to standing next to the dog, one dial that stays calm and readable on the move: the gate grows as you get closer, an outer band shows where the dog most likely is, and when you are close enough it tightens into a bead. Close up it uses Bluetooth from the tag as well as GPS.

## Owner decisions (2026-12-01)

1. **Near mode starts automatically** when the phone hears your followed tracker over Bluetooth (adopted trackers only; the Bluetooth identity comes from Adopt in M3). It ends after about 10 s without hearing it.
2. **The gate's width means distance, by default, everywhere**: narrow far away, wider as you close in, a **full ring within 10 m**. (This revives the parked "by distance" gate mode with a new curve.)
3. **No buzz for warmer/colder.** The gate's buzz **rests** once the gate is too wide to point with.
4. **Combined best guess drives the dial**: GPS fixes + Bluetooth signal + your own steps and turns.
5. **Outer band + bead** show the direction: the band narrows as the guess firms up; a bead locks on when it is tight.
6. **The band only appears inside 200 m** (fades in between 250 and 200 m). Farther out, an old fix barely changes your heading.
7. **Damped, not jumpy**: everything moves like a compass needle in oil. The data is inexact; the display must not twitch with every reading.
8. **Full ring: the bezel dot is tucked away**; GPS fixes are shown as a gentle swell of the outer band. **The node's dot inside the radar always stays.**
9. **Hold to beep the tag: later** (parked). Painted ring, settling bead, pie fill: parked.

## The dial, from far to near

```
far (> 200 m)     gate narrow, GPS dot on the bezel ring
200 m             outer band fades in (from 250 m)
~80 m             Bluetooth heard: near mode, band tightens faster
~50 m             gate wider than +-60 deg: gate buzz rests
10 m              full ring; bezel dot fades out; bead can lock
```

## The combined guess (for Claude Code)

A small particle filter (about 500 guesses), updated a few times a second, all on the phone, offline. Numbers are starting values from the prototype; tune them with the nRF Connect bench test.

| Part | Starting value |
|---|---|
| Dog motion between updates | random walk, up to about 3.2 m/s |
| GPS fix | weight by distance to the fix, sigma about 9 m |
| Bluetooth signal model | about -50 dBm at 1 m, path-loss exponent 2.2; your body blocks up to about 10 dB when you face away |
| Bluetooth update | average 5 readings, apply every 0.5 s, sigma about 6 dB |
| Not heard | guesses within about 50 m are made less likely |
| Resample | when the effective count drops below half; small jitter |
| Your heading | from the phone compass (for the body-shadow term) |

Output: best-guess position, spread (meters). Distance = you to best guess. Band half-width = atan(spread / distance), capped at 85 deg.

GPS-only (no Bluetooth heard, or not your tracker): the same filter with GPS updates only.

Note (design studio, 2026-12-05): the outer band and the bead are drawn with M4's direction arc capsule (`docs/small-specs.md`, Direction arc capsule): on the bezel's outer lip, outlined, bumped out past the rim, 100% fill in near mode, so they stay readable when the gate fills the bezel.

## Display rules and damping (owner-approved feel)

| Element | Rule |
|---|---|
| Best guess | averaged over about 2 s before it reaches the display |
| Direction (gate and band) | dead zone: ignore changes smaller than max(3 deg, a quarter of the band); then glide, time constant about 1.2 s, top speed about 25 deg/s |
| Gate width | `half = 180 * ((20/(20+d)) / (20/30))^1.3` deg, clamped 6..170; eased over about 2 s |
| Gate under Bluetooth jitter | smoothed, never faded (owner, 2026-12-12, studio board 3, pick 1C over the agent's A): the gate stays solid and its width moves only through the 2 s best-guess average and the 2 s width ease above. The friends' arc fade (M4) does not apply here |
| Full ring | after the distance reads <= 10 m for 1.5 s; holds until > 14 m for 3 s |
| Gate buzz | rests while the gate half-width is over 60 deg (existing tuned buzz timing unchanged otherwise) |
| Band width | widens with a 1.5 s time constant, tightens with 3 s |
| Band visibility | opacity = clamp((250 - distance) / 50, 0, 1), eased over about 0.8 s |
| Bead | appears after the band is under 8 deg for 2 s; leaves after over 12 deg for 2 s; fades over about 0.6 s |
| GPS dot on the bezel | ripple when a fix arrives, fades with age until the next one; fades out over 0.5 s when the full ring is on |
| Full ring + new fix | the outer band swells gently (thicker and brighter, about 1.6 s) instead of a dot |
| Radar | the node's dot inside the radar always shows, fading with fix age as today |
| Distance number | eased; rounded to 1 m under 20 m, 5 m to 100 m, 10 m beyond |
| Reduce motion | no ripples or swells; damping stays (it already removes motion) |

Settings: **Gate: By distance (default) | Fixed (drag the edges, as today)**. The parked `gateMode: 'dist'` code path and setting already exist; replace its curve with the one above and make it the default.

## Acceptance tests (Pixel 8a, T1000-E as the dog)

- [x] Bench first: does the T1000-E advertise Bluetooth while nothing is connected? If not, M5 runs GPS-only (gate by distance, band, damping) and near mode waits; tell the owner. Yes (owner, 2026-12-12).
- [ ] Deferred (owner, 2026-12-12): the nRF Connect signal test at 5, 20, 50, 80, 125 m. Build on the starting values above; afterwards, tune the Bluetooth signal model from the test and ask before changing the display's tuned numbers.
- [ ] Walk in from 400 m: band fades in at 250-200 m; no blink at the edge (walk back and forth across 200 m).
- [ ] Near mode starts on its own when the tag is heard; ends after about 10 s out of range.
- [ ] Band tightens while walking and during a slow turn; the bead appears and stays steady with the tag sitting still.
- [ ] Tag carried by a walking helper: the display stays calm (no twitching); bead comes and goes smoothly.
- [ ] Full ring within 10 m, no flicker while the helper moves around you; bezel dot hides; band swells on each fix; radar dot stays.
- [ ] Gate buzz rests while wide; normal gate buzzes far away unchanged.
- [ ] Gate smoothing (pick 1C): tag still on the ground, the gate doesn't breathe; walk toward it at a normal pace from 15 m and the gate visibly widens within about 3 s. If it lags more, the smoothing is too heavy: say so before changing the 2 s numbers (tuned constants; the agent's worry was that C lags and looks sure when it isn't).
- [ ] Fixed gate setting still works exactly as before.
- [ ] Battery: phone drain over 30 min in near mode (report).
- [ ] Light and dark, 360/390/412 widths, reduce motion.

## Parked

- Hold to beep the tag; opt-in Geiger ticks.
- Noticing a dog sitting still to tighten faster.
- Painted ring and settling bead displays; pie-style gate fill.
