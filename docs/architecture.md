# Mesh Finder - architecture and file map

Moved out of `AGENTS.md` (2026-12-06) to cut startup reads. Read before implementation work.

## Architecture (status: confirmed by the owner 2026-11-30; Capacitor 9 shell in place since v31)

Hybrid: the existing web UI runs inside a Capacitor shell; small native pieces do what a WebView can't.

```
+--------------------------------------------+
|  web/index.html  (the whole UI, one file)   |  <- source of truth for the UI;
|  radar, notebook, gestures, settings        |     keep it a single file
+---------------------+----------------------+
                      | platform adapter (inside index.html)
       Chrome: Web Bluetooth, navigator.*    |   App: Capacitor plugins
+---------------------+----------------------+
|  Capacitor Android shell (android/)        |
|  BLE plugin | haptics | geolocation | keep-awake | later: foreground service
+--------------------------------------------+
```

- The same `index.html` must keep working in Chrome on Android (Web Bluetooth) AND in the app. Do this with a small adapter: `if (window.Capacitor?.isNativePlatform()) { ...plugin... } else { ...web API... }`.
- The Bluetooth block to swap is marked in `web/index.html`: search for `Swap this block for a Capacitor plugin`. It uses the Meshtastic BLE service and the ToRadio / FromRadio / FromNum characteristics (UUIDs are in that block). Android's WebView has no Web Bluetooth, so this swap is required.
- **Do not** rewrite the UI in Kotlin/Compose, and **do not** change tuned constants (gesture thresholds, hold times, spring values, buzz patterns, leash delay) without asking. They were tuned by feel over 30 versions.

## Where things are

| Path | What |
|---|---|
| `web/index.html` | The app UI (single file; see the latest `vNN` tag for the version) |
| `docs/milestone-1.md` | The current milestone: spec and acceptance checklist |
| `docs/dog-tracker-plan.md` | Hardware decisions and the dog-tracker plan (MeshTracker X1, presets) |
| `docs/design-principles.md` | The owner's design principles, full version (authoritative) |
| `prototypes/` | Interactive prototypes, some parked (open in Chrome) |
| `TODO.md` | The shared to-do list |
| `docs/done-log.md` | Ticked TODO items, moved out at each checkpoint |
| `docs/roadmap.md` | Milestones not being built yet (M5, M7, M8, X1 tests), moved out of `TODO.md` |
| `docs/parked.md` | Parked ideas, moved out of `TODO.md` |
| `docs/workshop-build.md` | Build, install, drive the phone, screenshots, releases |
| `docs/small-specs.md` | Detail for the "Small stuff" items in `TODO.md` (app icon, impossible jumps, trail smoothing) |
| `design-brain/` | Local link to Design Brain (not in git) |
| `scripts/link-design-brain.sh` | Creates or repairs the `design-brain/` link on this machine |
