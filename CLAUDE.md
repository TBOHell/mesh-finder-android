# Mesh Tracker (Android) - read this first

Mesh Finder (briefly renamed Mesh Tracker on 2026-12-01, then the owner kept Mesh Finder; some design docs say Mesh Tracker, same app) is a lightweight, offline Android app for tracking Meshtastic nodes: friends' radios and a dog's collar tracker. It is a compass/radar instrument plus a notebook (planner tabs, pages, pull-out sheets). It is used outdoors, off-grid, sometimes in high-stakes moments (finding a lost dog in a state forest). Reliability beats features.

The owner is an industrial designer who is new to Android Studio. Walk him through every step plainly. He works on a Steam Deck (SteamOS, Desktop Mode) with Android Studio installed from the tarball, and tests on an Android phone over USB.

## How this project is worked on (two Claudes, one repo)

- **claude.ai chat ("the design studio")**: research, interactive prototypes, design principles, specs, reviews. It cannot build Android apps.
- **Claude Code in Android Studio ("the workshop", you)**: builds, runs on the phone, tests with the real radio, writes the Android code.
- **Pace (owner's rule, 2026-12-01):** the big picture is set in the design studio first; step-by-step building and testing happen here after. Work only on items in `TODO.md` that belong to a defined milestone. When those run out, stop and say so plainly ("The list is done; next step is defining M_ in the design studio") instead of inventing new work. A fast, open-ended pace feels frantic to the owner.
- **This repo is the shared source of truth.** Specs and prototypes arrive in `docs/` and `prototypes/`. `TODO.md` is the single shared to-do list. Keep it current: tick items off, add new ones, never silently delete; move dropped ideas to the Parked section.

## Reply rules (the owner's standing preferences)

1. **No emojis**, anywhere: replies, commit messages, code comments, UI text.
2. **End every reply with a to-do list**, set off by a divider line and a larger heading, exactly like this:

   ```
   ---

   ### Still to do

   1. ...
   ```
   Keep it in sync with `TODO.md`.
3. **Include a simple sketch** when explaining an idea (ASCII diagrams are fine in the terminal): layouts, zones, flows, options side by side.
4. **Compare old vs new** after changes (a short before/after table).
5. **Prototype before committing** to any big UI change; offer options side by side.
6. **Park ideas, don't delete them** (`TODO.md` Parked section, or keep the code behind a flag).
7. **Test extreme values** on every new input (huge, negative, zero, blank, non-numeric, emoji) and **every screen size** (360x640, 390x844, 412x915), light and dark.
8. **Number versions and keep backups** of the web UI before big edits (`web/index.html` -> note the version in the commit message, e.g. `v31: ...`).

## Design rules the app must keep

Full version: `docs/design-principles.md`. The short version:

- Physical analogs that behave like the real thing (tabs, sheets, dials with detents, a bezel). Mechanical and visible over hidden logic.
- Safeguards built into the gesture (slide to release, grab to turn, 8 s Undo), never "Are you sure?" popups.
- Every input gets unobtrusive but obvious feedback (filling rings, press-in, ripples).
- **One signal = one meaning: vibration means tracking only.** Never buzz for UI.
- **Visible means armed:** anything that can buzz must be visible on screen and something the user chose.
- Weighted, continuous motion instead of layout jumps; always respect reduce-motion.
- Hold-to-activate only on large targets; controls in the one-hand thumb zone; gestures never collide.
- Safest option is the default. Remove before adding.
- Offline only. No analytics, no network calls, no accounts.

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
| `docs/design-principles.md` | The owner's design principles, full version |
| `prototypes/` | Interactive prototypes, some parked (open in Chrome) |
| `TODO.md` | The shared to-do list |
