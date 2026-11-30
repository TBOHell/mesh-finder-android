# Still to do

Shared by the claude.ai chat and Claude Code in Android Studio. Tick items off, add new ones, and move dropped ideas to Parked instead of deleting them.

## Now

- [x] Commit this starter kit to the `mesh-finder-android` repo and push.
- [ ] Clone the repo on the Steam Deck and open it in Android Studio.
- [ ] Install the Claude Code plugin in Android Studio and test it (select lines, ask about them).
- [ ] Phone: turn on USB debugging; get a USB-C hub for the Steam Deck.
- [ ] Confirm the approach: hybrid Capacitor (recommended), full native, or a quick wrapper first.
- [ ] Milestone 1 (see `docs/milestone-1.md`).

## Hardware bench tests (MeshTracker X1)

- [ ] Fixed interval under 15 s with smart position off: allowed?
- [ ] GPS wander over 5 minutes, tag still.
- [ ] Battery drop after 1 hour in Hunt.
- [ ] Buzzer sounds when a message arrives?
- [ ] Altitude comes through in position packets?
- [ ] Bluetooth with nRF Connect: advertises when unpaired? Signal at 5, 20, 50, 80, 125 m.

## Decisions

- [ ] Option A (main mesh, recommended) vs Option B (separate dog lane).
- [ ] Sketch a collar mount that covers or shields the X1's button.

## Next milestones

- [ ] M2: tracking while the phone is locked (foreground service).
- [ ] M3: Calm / Follow / Hunt presets, Ping now, "still in Hunt" warning.
- [ ] M4: Fog circle, breadcrumbs, altitude line.
- [ ] M5: Bluetooth hot/cold.

## Parked

- Claude as a model inside Android Studio's built-in chat (needs a pay-per-use API key).
- Separate dog lane; LR2021 FLRC fast mode; custom firmware with self-expiring fast mode.
- Dog-compass handheld; tape-measure antenna direction finding; UWB.
- Lock-screen radar overlay; leash anchored to a spot.
- Always-watch leash (`prototypes/watch-leash.html`); drag handle on the leash ring; the fun spring on the bezel unroll (`prototypes/unroll.html`); by-distance gate.
