# Milestone 1: Mesh Finder installs on the phone and talks to a real radio

## Goal

The app installs on the owner's Android phone, runs the v30 UI unchanged, and connects to one Meshtastic radio over Bluetooth so real nodes show up. Buzzing, compass, GPS, and keep-screen-on all work like they do in Chrome.

Nothing about the look or feel changes in this milestone. If the owner holds the Chrome version and the app side by side, they should feel identical.

## Before writing any code

1. Confirm the approach with the owner (hybrid Capacitor is recommended; see `CLAUDE.md`).
2. Ask for the app id (for example `com.<name>.meshfinder`). App name: `Mesh Finder`.
3. Check the current versions and names of the Capacitor packages below before installing. They change; do not trust this list blindly.

## Steps

1. **Scaffold Capacitor** in the repo root with `webDir` set to `web`. Add the Android platform. Open `android/` in Android Studio once to let Gradle sync.
2. **Add plugins** (verify current names first):
   - Bluetooth LE (community plugin) for the radio link.
   - Geolocation for phone GPS.
   - Keep-awake for the screen.
   - Haptics only if the WebView's `navigator.vibrate` does not work (see step 4).
3. **Platform adapter for Bluetooth** in `web/index.html`:
   - Find the block marked `Swap this block for a Capacitor plugin`.
   - Keep the Web Bluetooth path for Chrome. Add a native path: scan for the Meshtastic service, connect, start notifications on FromNum, read FromRadio until empty (the existing `drain()` loop), write ToRadio (the existing `wantConfig` first).
   - Keep the existing reconnect behavior (5 retries) and the status pill text.
4. **Vibration**: the buzz patterns matter (exit pattern is 1500 ms buzzes with 400 ms gaps, repeated; gone-silent is a knock pattern). First test whether `navigator.vibrate(pattern)` works inside the app's WebView. If it does, change nothing. If not, add a tiny native method that plays a waveform (`VibrationEffect.createWaveform`), because a single-duration haptic call cannot play these patterns.
5. **Geolocation and compass**: GPS through the plugin when native. Test that `DeviceOrientationEvent` (compass) still works inside the WebView.
6. **Permissions** (AndroidManifest): Bluetooth scan and connect, fine location, vibrate. Ask for them at the moment of use, with plain wording.
7. **Build and install** on the phone over USB. Walk the owner through enabling USB debugging and choosing the device in Android Studio.

## Acceptance checklist (test on the phone, then tick in TODO.md)

- [ ] App installs and opens to the v30 notebook; nothing looks different from Chrome.
- [ ] Demo mode works.
- [ ] Connect to the MeshTracker X1 (Meshtastic app disconnected first); real nodes appear.
- [ ] Following a node: entering the gate buzzes; the leash exit pattern feels the same as in Chrome; coming back gives the tick.
- [ ] Compass turns the instrument; phone GPS position works.
- [ ] Screen stays awake while tracking.
- [ ] Radio off then on: the app reconnects by itself (up to 5 tries).
- [ ] Light and dark; 360x640, 390x844, 412x915 (Android Studio emulator for sizes, phone for the real feel).
- [ ] No buzz for any UI action (buzz = tracking only).
- [ ] The same `web/index.html` still works when opened in Chrome on Android.

## Out of scope (later milestones)

- M2: tracking while the phone is locked (foreground service with a notification; buzzes keep working when locked).
- M3: dog tracker presets Calm / Follow / Hunt, set remotely; Ping now with ring and cooldown; "Dog tag still in Hunt" warning until the tag confirms.
- M4: Fog circle, breadcrumbs, altitude line (barometer).
- M5: Bluetooth hot/cold for the last ~80 m.
- Later: two radios at once (only if the separate dog lane is chosen).
