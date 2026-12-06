# Mesh Finder (Android) - read this first

Mesh Finder (briefly renamed Mesh Tracker on 2026-12-01, then the owner kept Mesh Finder; some design docs say Mesh Tracker, same app) is a lightweight, offline Android app for tracking Meshtastic nodes: friends' radios and a dog's collar tracker. It is a compass/radar instrument plus a notebook (planner tabs, pages, pull-out sheets). It is used outdoors, off-grid, sometimes in high-stakes moments (finding a lost dog in a state forest). Reliability beats features.

## Design Brain (read at session start)

The owner's working agreement, reply rules, and the end-of-reply Still to do list live in Design Brain, linked into this repo at `design-brain/`. The link is local to each machine and ignored by git; `scripts/link-design-brain.sh` creates it, cloning Design Brain to `~/repos/design-brain` first if needed.

1. The active project is `projects/mesh-finder/`. If a `DESIGN BRAIN START` block is already in context (the session-start hook), do only what it says. Otherwise read `design-brain/CLAUDE.md` and follow its session start: run `design-brain/scripts/session-start.sh mesh-finder`, read the start card it names, and read more only through its routes. Its rules for every reply (R1–R8, workshop column) apply here.
2. Where Design Brain and this repo disagree about this app, this repo wins: `docs/design-principles.md` stays the full, authoritative design source, and architecture, milestones, and `TODO.md` live here.
3. If `design-brain/` is missing or the link is broken, say so and offer to run `scripts/link-design-brain.sh`. Until it is fixed, use `docs/design-principles.md` and the rules below, use no emojis, and end every reply with a `---` divider and a `### Still to do` bullet list kept in sync with `TODO.md`.

## How this project is worked on (two Claudes, one repo)

- **claude.ai chat ("the design studio")**: research, interactive prototypes, design principles, specs, reviews. It cannot build Android apps.
- **Claude Code in Android Studio ("the workshop", you)**: builds, runs on the phone, tests with the real radio, writes the Android code.
- **Pace (owner's rule, 2026-12-01):** the big picture is set in the design studio first; step-by-step building and testing happen here after. Work only on items in `TODO.md` that belong to a defined milestone. When those run out, stop and say so plainly ("The list is done; next step is defining M_ in the design studio") instead of inventing new work. A fast, open-ended pace feels frantic to the owner.
- **This repo is the shared source of truth.** Specs and prototypes arrive in `docs/` and `prototypes/`. `TODO.md` is the single shared to-do list. Keep it current: tick items off, add new ones, never silently delete; move dropped ideas to `docs/parked.md`. Milestones not being built yet live in `docs/roadmap.md`; move a block back to `TODO.md` unchanged when it becomes next. At each checkpoint, move ticked items to `docs/done-log.md` (wording unchanged, under the section and item they came from) and leave a "Done so far" pointer, so `TODO.md` stays short.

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

## Project checks

- Test every screen size (360x640, 390x844, 412x915), light and dark.
- Before big edits to `web/index.html`, note the version in the commit message (e.g. `v31: ...`).

## Workshop build

Before building, installing, driving the phone, taking screenshots or releasing, read `docs/workshop-build.md`. Commit as Claude <noreply@anthropic.com> only when the owner says; push after each commit without asking (standing permission, owner 2026-12-05). Force pushes and deleting branches on GitHub still need asking.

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
