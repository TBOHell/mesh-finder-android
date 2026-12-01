# Still to do

Shared by the claude.ai chat and Claude Code in Android Studio. Tick items off, add new ones, and move dropped ideas to Parked instead of deleting them.

## Now

- [x] Commit this starter kit to the `mesh-finder-android` repo and push.
- [x] Clone the repo on the Steam Deck (2026-11-30, at ~/AndroidStudioProjects/mesh-finder-android). Opening in Android Studio is milestone 1 step 1.
- [ ] Install the Claude Code plugin in Android Studio and test it (select lines, ask about them).
- [ ] Phone: turn on USB debugging; get a USB-C hub for the Steam Deck.
- [x] Confirm the approach: hybrid Capacitor chosen (2026-11-30). App id `io.github.tbohell.meshfinder`, app name `Mesh Finder`.
- [ ] Milestone 1 (see `docs/milestone-1.md`).
  - [x] Install Node.js 26 LTS on the Deck (in ~/.local, no system changes).
  - [x] Scaffold Capacitor 9 (`webDir: web`), add Android platform; debug APK builds from the command line.
  - [x] Plugins: bluetooth-le 8.4.0, geolocation 8.2.6, keep-awake 8.0.1. Haptics held back until `navigator.vibrate` is tested.
  - [x] Manifest: VIBRATE added; Bluetooth scan/connect and location come from the plugins.
  - [ ] Open `android/` in Android Studio once and let Gradle sync.
  - [x] Bluetooth adapter in `web/index.html` as v31: one radio link, Web Bluetooth in Chrome, BLE plugin in the app. Passes a fake-radio test (connect, sync, reconnect, disconnect) for both. v30 tagged as backup.
  - [ ] Test the v31 Bluetooth adapter on the phone with the X1 (not yet tried on real hardware).
  - [ ] Check v31 still connects in Chrome on Android (Web Bluetooth path).
  - [ ] GPS through the plugin when native; keep-awake through the plugin.
  - [ ] On the phone: test `navigator.vibrate` patterns and the compass inside the WebView.
  - [ ] Install on the phone over USB and run the acceptance checklist.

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
