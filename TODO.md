# Still to do

Shared by the claude.ai chat (design studio) and Claude Code (workshop). Tick items off and add new ones; never delete: dropped ideas go to `docs/parked.md`.

**Kept short (owner, 2026-12-05):** milestones not being built yet live in `docs/roadmap.md` (move a block back unchanged when it becomes next); ticked items and long status notes move to `docs/done-log.md` at each checkpoint (full wording under "Status notes trimmed from TODO.md").

**How we work (owner, 2026-12-01):** milestones are defined in the design studio, then built here step by step. When the items below run out, stop and say so; never invent work or start an undefined milestone.

## Now: define the next milestones (design studio)

- [ ] Rewrite-from-scratch review of v31-v36.

- [ ] Optional: is about 80 s from losing your own radio to the knock acceptable? (5 tries, each waits for a connect timeout; retry count and gaps unchanged.)

## Hardware and decisions (T1000-E is the dog tag for now)

- Second-radio test batch (near the end, in one go): moved unchanged to `docs/roadmap.md` on 2026-12-05.

- [ ] Bench-test the T1000-E: fixed interval under 15 s (smart position off); GPS wander over 5 min; battery drop after 1 h at the fastest rate; buzzer on a message; Bluetooth with nRF Connect at 5, 20, 50, 80, 125 m (deferred until M5 is built, owner 2026-12-12).
- [ ] Sketch a collar mount that covers or shields the T1000-E's button.

## Small stuff

- [ ] App icon (owner OK, 2026-12-01). Files in `assets/logo/`. Spec: `docs/small-specs.md` (App icon).
  - Done so far: 2 items, in `docs/done-log.md`.
- [ ] Owner request (2026-12-05): theme picker in the menu (Earth, Stone, Slate, Navy). Built; owner to try, then the studio fits M7's map tints to it.
- [ ] Owner request (2026-12-01, on a walk): impossible jumps reset the trail. Spec: `docs/small-specs.md` (Impossible jumps reset the trail).
  - Done so far: 1 item, in `docs/done-log.md`.
- [ ] Owner request (2026-12-01, on a walk): trail smoothing, Thin + avg + round. Spec: `docs/small-specs.md` (Trail smoothing).
  - Done so far: 1 item, in `docs/done-log.md`.
- [ ] Owner request (2026-12-05): You and Your radio move into the menu. v59, checked on the Pixel.
- [ ] Found 2026-12-05: a leftover Bluetooth connection kept 7498 connected after Disconnect. v59 fix; check: Disconnect, then Connect finds 7498 again.
- [ ] Owner request (2026-12-05): notebook tabs rounded. v74, seen on the Pixel; owner to look.
- [ ] Owner report (2026-12-05): the key bubble opened partly under the tab row. v75; owner to look.
- [ ] Found 2026-12-05: the rubber band past full shows only 8 px; owner to choose a fix. (Ripple half fixed in v90.)
- [ ] Test 2026-12-05: Undo after a partly failed Replace all; needs a test hook for an early adopt failure.
- [ ] Owner request (2026-12-05): follow plate without the bearing line, sat low by the tabs. v63.

- [ ] Light-theme orange (owner, 2026-12-07). Spec: `docs/small-specs.md` (Light-theme orange). v84; owner to look.

- [ ] Studio round 2026-12-09 (`prototypes/studio-round-2026-12-09/meta.md`): four passed in v85. Left: Check's plain line (signal undefined). Map palette waits for M7.

- [ ] Studio round 2026-12-12 (`prototypes/studio-round-2026-12-12/meta.md`): tab gray, stretch band, arc fade, Check asks once; all in v93. Left: each light theme, All nodes past full, a friend's arc fade, Check on a recently heard tag (and the Neo's error 34).

- [ ] Studio board 3 (owner, 2026-12-12): grip ridges and the PIN line. Spec: `docs/small-specs.md` (Studio round 3). v94. The PIN line uses `--mute` until the studio names a blue (open question). Left: the squeeze past full, every theme and size, the PIN line on a fresh install. 1C waits for M5.

## Milestones

- [ ] M2: tracking while the phone is in your pocket. Spec: `docs/milestone-2.md`.
  - Done so far: 18 items, in `docs/done-log.md`.
  - [ ] Run the M2 acceptance tests (in the spec).
    - Done so far: 18 items, in `docs/done-log.md`.
    - [ ] B3: covered by the late-failure run; a forced early failure needs a test hook (owner's call).
    - Leash walk (H), dog gone silent (G), 1 h battery drop (I): in the second-radio batch.
- [ ] M3: your tracker, fast when it counts. Spec: `docs/milestone-3.md`.
  - Done so far: 8 items, in `docs/done-log.md`.
  - [ ] Adopt a tracker: checks, find, pair, set up with the private tracker channel, exact-Ping handshake, Release restores.
    - Done so far: 4 items, in `docs/done-log.md`.
    - [ ] Hunt's minimum distance 25 m (decided 2026-12-09). v86; not yet sent to a tag.
  - [ ] The way back to Calm: line plus notification until confirmed; after a swipe-away, hint and Calm on next start.
    - Done so far: 3 items, in `docs/done-log.md`.
  - [ ] Run the M3 acceptance tests (in the spec).
- [ ] M4: the direction arc. Spec: `docs/milestone-4.md`. Build after M6.
  - Done so far: 5 items, in `docs/done-log.md`.
  - [ ] Part 0b (v61; owner to try; Start tab needs zero groups): All nodes in the menu, group tabs plus "+", search in the group editor, Start tab.
  - [ ] Found 2026-12-05 (studio): the All nodes sheet covers the radar, so "the radar shows everyone" can't be seen. Shorter sheet, see-through, or drop the line?
  - [ ] Part 0c: notebook depth, menu tab, index tab, two-stop All nodes. Spec: `docs/notebook-depth.md`.
    - Done so far: 1 item (the acceptance tests), in `docs/done-log.md`.
    - [ ] Tabs (v65; owner to try, confirm solid tabs, pick --cover for Stone, Slate, Navy).
    - [ ] Sheets (v66; not checked at 360x640 or Earth dark; owner to try).
    - [ ] All nodes two stops (v67, simulated touches only; owner to feel it).
  - [ ] Direction arc capsule on the bezel's outer lip (v64; owner to try). Spec: `docs/small-specs.md` (Direction arc capsule).
  - [ ] Run the M4 acceptance tests (in the spec).
- [ ] M6: your radio (field-kit settings and first setup). Spec: `docs/milestone-6.md`, feel reference `prototypes/radio-sheet-v4.html`. Build next (owner, 2026-12-05).
  - Done so far: 4 items, in `docs/done-log.md`.
  - [ ] Encoder additions with round-trip tests (factory_reset_config, never factory_reset_device).
    - Done so far: 2 items, in `docs/done-log.md`.
  - [ ] "Your radio" sheet: Share plates, name, channel list, info, folded Advanced. v56 read-only step, checked with 7498.
  - [ ] Speed pin slider and region picker. v57; owner to feel it.
  - [ ] Change bubble (rule 3.8), no vibration. v57-v59, key felt on the phone.
  - [ ] Safeguard and hold, confirm, commit. v59; the owner's key test moved tag and radio.
  - [ ] Channel removal with the lead snap. v60; owner to try.
  - [ ] Moving together. v59; owner ran it 2026-12-05.
  - [ ] QR Show and Scan. v73; Match passed. Not tried: the camera on a real code, Replace all's key.
  - [ ] 7498 lost "MF Trackers" (2026-12-05; put back). v77 (`b7fec3f`) fix untested; Check's Put it back (v87) recovers it.
  - [ ] Adopt on another speed: v88 speed match (untried); v89 Release near the phone (passed with the R1 Neo 2026-12-12); v91 add_contact both ways, untried with a tag.
  - [ ] Owner to try Check my radio and turn Back's key (v76; Check not yet at 360x640 or light).
  - [ ] First setup for a new radio. v78 works on 7498; untried: Pair, a speed change.
    - Done so far: 1 item, in `docs/done-log.md`.
  - [ ] Guest pass. Spec: `docs/guest-pass.md`. v81 speed move passed; v82 passes; v83 home record and connect check.
    - [ ] Friends' passes plate and sheet. v95 look, v98 moves. Left: the acceptance tests in `docs/guest-pass.md` with 7498 and Doggie.
  - [ ] Studio picks (owner, 2026-12-07). Spec: `docs/small-specs.md` (Studio picks). v87, v88; untried.
  - [ ] Run the M6 acceptance tests (in the spec).
- [ ] M5: the last stretch (combined guess and near mode). Spec: `docs/milestone-5.md`. Build after M6 and M4; the nRF Connect gate is waived (owner, 2026-12-12): build on the starting numbers, test later.
  - Done so far: 1 item, in `docs/done-log.md`.
  - [ ] Combined guess (particle filter: GPS + Bluetooth + steps and heading), offline, tunable numbers.
  - [ ] Gate by distance by default (full ring within 10 m with hold); Fixed stays as a setting.
  - [ ] Outer band from 200 m; bead with hold times; GPS dot and ripple; radar dot always.
  - [ ] Near mode on/off automatically by Bluetooth.
  - [ ] Run the M5 acceptance tests, then the deferred nRF Connect test to tune the numbers.

Later milestones (M7, M8) and the MeshTracker X1 tests: `docs/roadmap.md`. Parked ideas: `docs/parked.md`.
