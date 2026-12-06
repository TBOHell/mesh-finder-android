# Mesh Finder (Android) - read this first

Mesh Finder (briefly renamed Mesh Tracker on 2026-12-01, then the owner kept Mesh Finder; some design docs say Mesh Tracker, same app) is a lightweight, offline Android app for tracking Meshtastic nodes: friends' radios and a dog's collar tracker. It is a compass/radar instrument plus a notebook (planner tabs, pages, pull-out sheets). It is used outdoors, off-grid, sometimes in high-stakes moments (finding a lost dog in a state forest). Reliability beats features.

## Design Brain (read at session start)

For every agent (Claude, Copilot, Codex, Gemini, ...): this file is the rules; `CLAUDE.md` only points here.

The reply rules (R1–R8, for your rung) and the start card live in Design Brain, project `projects/mesh-finder/`, linked here at `design-brain/` (local to each machine, ignored by git; `scripts/link-design-brain.sh` creates it). Do what the session-start hook's `DESIGN BRAIN START` block says; without the block, read `design-brain/AGENTS.md` and follow its session start. Where Design Brain and this repo disagree about this app, this repo wins (`docs/design-principles.md` is the full design source).

If `design-brain/` is missing or broken, say so and offer to run `scripts/link-design-brain.sh`. Until then use `docs/design-principles.md` and the rules below, use no emojis, and end every reply with `---`, then the line `To do (say "todo")`, and no list; "todo" lists `TODO.md`.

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

## Architecture and files

Read `docs/architecture.md` before implementation: the Capacitor shell, the platform adapter, the Bluetooth swap block, and the file map. Two rules from it stay here: **do not** rewrite the UI in Kotlin/Compose or split `web/index.html`, and **do not** change tuned constants (gesture thresholds, hold times, spring values, buzz patterns, leash delay) without asking.
