# Roadmap: milestones not being built yet

Moved out of `TODO.md` on 2026-12-05 (owner: keep TODO.md short for token savings), wording unchanged. When one of these becomes next, move its block back to `TODO.md` unchanged.

## Milestones

- [ ] M5: the last stretch (combined guess and near mode). Spec: `docs/milestone-5.md` (defined 2026-12-01). Build 5th: after M4. Do not start until the owner has done the nRF Connect test; if it is not done, stop and ask.
  - [ ] Bench: does the T1000-E advertise Bluetooth while nothing is connected? (decides near mode; GPS-only otherwise)
  - [ ] Combined guess (particle filter: GPS + Bluetooth + your steps and heading), offline, tunable numbers.
  - [ ] Gate by distance as the default (full ring within 10 m with hold; buzz rests when wide); Fixed stays as a setting.
  - [ ] Outer band from 200 m with damping; bead with hold times; GPS dot and ripple; full ring hides the bezel dot and swells the band on fixes; radar dot always.
  - [ ] Near mode on/off automatically by Bluetooth.
  - [ ] Run the M5 acceptance tests (in the spec).
- [ ] M7: offline terrain. Spec: `docs/milestone-7.md` (defined 2026-12-01). Build 7th, last.
  - [ ] Build the Wisconsin region pack (30 m heights) and report its real size to the owner before integrating.
  - [ ] Topo lines in the map view (adaptive interval, index lines, a few labels), coverage edge hatched "no terrain data".
  - [ ] Heights: your elevation on the You sheet; "+40 m" relative heights on node rows and sheets; approximate, none outside coverage.
  - [ ] Safeguards: checksums on first start, finder works without the pack, never buzzes.
  - [ ] Run the M7 acceptance tests (in the spec).

## Near the end, in one go (moved from `TODO.md` 2026-12-05)

- [ ] Second-radio test batch (owner, 2026-12-01: near the end, in one go). First put the other node on the T1000-E's channel. Then M2's leash walk (H), dog gone silent (G), 1 h battery drop (I), later second-radio tests, and M3 group C (owner, 2026-12-02): all 8 slots full, a tag on another speed, a second tracker, adopting the same tag twice, emoji and very long names in Adopt.

## When the MeshTracker X1 arrives (later, owner 2026-12-01)

- [ ] Radio test: connect, gate and leash buzzes.
- [ ] Bench tests: fixed interval under 15 s; GPS wander; battery in Hunt; buzzer on message; barometer altitude in position packets; Bluetooth signal at distance.

- [ ] M8 (final milestone, added by the owner 2026-12-02): first-time app welcome: setup, test and walk-through, once. Placeholder spec: `docs/milestone-8.md`. Define in the design studio after M7.

## Done

### Milestone 1 history (2026-11-30)

- [ ] Milestone 1 (see `docs/milestone-1.md`).
  - Done so far: 27 items, in `docs/done-log.md`.
  - [ ] Repeat the radio tests with the MeshTracker X1.
  - Acceptance results:
    - Done so far: 6 items, in `docs/done-log.md`.
    - [ ] MeshTracker X1: connect, gate/leash buzzes (needs the X1).
