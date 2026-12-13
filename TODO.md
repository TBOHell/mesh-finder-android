# Still to do

Shared by the claude.ai chat (design studio) and Claude Code (workshop). Tick items off and add new ones; never delete: dropped ideas go to `docs/parked.md`.

**Kept short (owner, 2026-12-05):** milestones not being built yet live in `docs/roadmap.md` (move a block back unchanged when it becomes next); ticked items and long status notes move to `docs/done-log.md` at each checkpoint.

**How we work (owner, 2026-12-01):** milestones are defined in the design studio, then built here step by step. When the items below run out, stop and say so; never invent work or start an undefined milestone.

## Now: define the next milestones (design studio)

- [ ] Rewrite-from-scratch review of v31-v36.

- [ ] Optional: is about 80 s from losing your own radio to the knock acceptable? (5 tries, each waits for a connect timeout; retry count and gaps unchanged.)

## Hardware and decisions (T1000-E is the dog tag for now)

- Second-radio test batch (near the end, in one go): moved unchanged to `docs/roadmap.md` on 2026-12-05.

- [ ] Bench-test the T1000-E: fixed interval under 15 s with smart position off; GPS wander over 5 min; battery drop after 1 h at the fastest rate; buzzer sounds when a message arrives; Bluetooth signal with nRF Connect at 5, 20, 50, 80, 125 m. (nRF part deferred until M5 is built, owner 2026-12-12; the T1000-E does advertise with nothing connected.)
- [ ] Sketch a collar mount that covers or shields the T1000-E's button.

## Small stuff

- [ ] App icon (owner OK, 2026-12-01). Files in `assets/logo/`. Spec: `docs/small-specs.md` (App icon).
  - Done so far: 2 items, in `docs/done-log.md`.
- [ ] Owner request (2026-12-05): theme picker in the menu (Earth, Stone, Slate, Navy; Navy = #00263A, always dark); each recolours the whole app, widening M7's "tint only the map" (owner chose one picker). Built; owner to try, then the studio fits M7's map tints to it.
- [ ] Owner request (2026-12-01, out on a walk with the dog): impossible jumps reset the trail. Seen: after the tag loses and regains GPS, the first fix can land far off and the trail draws a long straight line to it. Spec: `docs/small-specs.md` (Impossible jumps reset the trail).
  - Done so far: 1 item, in `docs/done-log.md`.
- [ ] Owner request (2026-12-01, on a walk): trail smoothing. **Decided: Thin + avg + round.** Spec: `docs/small-specs.md` (Trail smoothing).
  - Done so far: 1 item, in `docs/done-log.md`.
  - Done so far: 1 item, in `docs/done-log.md`.
- [ ] Owner request (2026-12-05): You and Your radio move into the menu; tapping the radar centre no longer opens You (nearby nodes still select and follow). v59, committed b008201, checked on the Pixel.
- [ ] Found 2026-12-05: after Disconnect, a second leftover Bluetooth connection kept 7498 connected (not advertising, so Connect found nothing). v59 closes any earlier connection before connecting. Check: Disconnect, then Connect finds 7498 again.
- [ ] Owner request (2026-12-05): notebook tabs rounded to match the other UI. Built v74 (top corners about 8 px, slant and square bottom kept), committed; seen on the Pixel in Navy dark. Owner to look.
- [ ] Owner report (2026-12-05): the key bubble opened partly under the tab row. v75 keeps it whole in view as it opens and grows (3 sizes checked). Committed. Owner to look.
- [ ] Found 2026-12-05: the rubber band past full shows only 8 px (the full stop sits 8 px under the clip top; owner to choose a fix). Ripple half fixed in v90: queued ripples past their 900 ms are dropped each frame, drawn or not.
- [ ] Test 2026-12-05: Undo after a partly failed Replace all (it rewrites the saved list); needs a test hook for an early adopt failure.
- [ ] Owner request (2026-12-05): drop the bearing and heard line under the follow plate (kept only in Last spot) and sit the plate low by the tabs. v63, committed.

- [ ] Light-theme orange: words and filled buttons #b25000, shapes keep #d2691e (owner, 2026-12-07). Spec: `docs/small-specs.md` (Light-theme orange). v84 built, read on the phone; owner to look.

- [ ] Studio round 2026-12-09 small builds (`prototypes/studio-round-2026-12-09/meta.md` lists each spec): four passed in v85 (`f650a83`, 2026-12-09). Left: Check's plain line (signal undefined). Map palette waits for M7.

- [ ] Studio round 2026-12-12: tab gray, stretch band, arc fade, Check asks once (specs: `prototypes/studio-round-2026-12-12/meta.md`). All four written in v93 (`9acc54f`; installed 2026-12-12 with v94). Left: then look at each light theme, pull All nodes past full, watch a friend's arc fade, run Check on a tag heard in the last 10 min (and the Neo's error 34).

- [ ] Studio board 3 (owner, 2026-12-12): grip ridges on the All nodes handle, and the PIN line above Connect radio. Spec: `docs/small-specs.md` (Studio round 3). Built v94: ridges seen held on the Pixel (light); PIN line headless only (this phone already knows a radio). The spec's `--blue` rule does not exist in the app; it falls back to `--mute` until the studio names a blue. Left: feel the squeeze past full, every theme and size, the PIN line on a fresh install. Pick 1C (near mode's gate smoothed) waits for M5.

## Milestones

- [ ] M2: tracking while the phone is in your pocket. Spec: `docs/milestone-2.md` (defined 2026-12-01). Ready for Claude Code.
  - Done so far: 18 items, in `docs/done-log.md`.
  - [ ] Run the M2 acceptance tests (in the spec).
    - Done so far: 18 items, in `docs/done-log.md`.
    - [ ] B3 (tag off during rows 5-7) is too fast to time by hand; the late-failure run covers it; a forced early failure needs a test hook (owner's call).
    - Moved to the second-radio batch (owner, 2026-12-01): leash walk (H), dog gone silent (G), 1 h battery drop (I).
- [ ] M3: your tracker, fast when it counts. Spec: `docs/milestone-3.md` (defined 2026-12-01). Build after M2 and the lead snap.
  - Done so far: 8 items, in `docs/done-log.md`.
  - [ ] Adopt a tracker: firmware and speed checks, find, pair, set up (save original settings first) including the private tracker channel on your radio and the tag, handshake with an exact Ping; "your tracker" mark only after the handshake; Release tracker restores.
    - Done so far: 4 items, in `docs/done-log.md`.
    - [ ] Found: indoors the tag sent about every 20 s, not 60 s. Decided 2026-12-09: Hunt's minimum distance 25 m (`docs/milestone-3.md`). Built v86, installed; not yet sent to a tag.
  - [ ] The way back to Calm: line plus notification until confirmed; after a swipe-away, notification hint and Calm first thing on next start.
    - Done so far: 3 items, in `docs/done-log.md`.
  - [ ] Run the M3 acceptance tests (in the spec).
- [ ] M4: the direction arc. Spec: `docs/milestone-4.md` (defined 2026-12-01). Build 4th: after M3.
  - Done so far: 5 items, in `docs/done-log.md`.
  - [ ] Part 0b (v61, committed; owner to try; Start tab untried, needs zero groups): All nodes in the menu; tabs only groups plus "+"; search and "New since you last looked" in the group editor; Start tab. Reference: `prototypes/all-nodes-menu.html` (proposed).
  - [ ] Found 2026-12-05 (design studio): the All nodes sheet covers the radar on the phone, so "the radar shows everyone while this is open" can't be seen. Shorter sheet, see-through like the menu settings, or drop the line?
  - [ ] Part 0c (defined 2026-12-05, design studio; Part 0b committed; ready to build): notebook depth, menu tab, index tab, two-stop All nodes sheet. Spec: `docs/notebook-depth.md`, feel reference `prototypes/notebook-depth.html` (After phone, B. Index tab, Menu tab) and `prototypes/all-nodes-two-stops.html`.
    - Done so far: 1 item (the acceptance tests), in `docs/done-log.md`.
    - [ ] Tabs (v65; owner to try, confirm solid inactive tabs, pick --cover for Stone, Slate, Navy): menu tab left, index tab "All" right, menu plate removed.
    - [ ] Sheets (v66, checked at 412 wide only, not 360x640 or Earth dark; owner to try): notebook sinks, sheet behind the tab row, text fades above the tabs, page stack.
    - [ ] All nodes two stops (v67, simulated touches only; owner to feel it): half and full stops, mini radar hand-over, ripples, row pulse, search filters both radars.
  - [ ] Direction arc: outlined capsule on the bezel's outer lip, fixing the arc cut off by the screen edge (v64, committed; B = 4, outline in the background colour; checked at 360, 390, 412 wide, all themes, light and dark; owner to try). Spec: `docs/small-specs.md` (Direction arc capsule).
  - [ ] Run the M4 acceptance tests (in the spec).
- [ ] M6: your radio (field-kit settings and first setup). Spec: `docs/milestone-6.md` (final 2026-12-02), feel reference `prototypes/radio-sheet-v4.html`. Build next (owner, 2026-12-05: ahead of M4's remaining items and M5; reuses M3's encoder and adopted trackers).
  - Done so far: 4 items, in `docs/done-log.md`.
  - [ ] Encoder additions: set_owner, set_config (LoRa), set_channel, begin/commit edit, factory_reset_config (never factory_reset_device), ChannelSet for the QR link, with round-trip tests.
    - Done so far: 2 items, in `docs/done-log.md`.
  - [ ] (step 1 v56: read-only sheet, name Save/Undo, checked with 7498) "Your radio" sheet: Share plates first, name (byte bars), channel list with "only here" names, read-only info, folded Advanced with plain explanations.
  - [ ] Speed pin slider (sticky pick-up, accelerating drop; numbers in the spec) and region picker, each opening the change bubble. v57, committed d71b86d; owner to feel it.
  - [ ] Change bubble (rule 3.8): Now vs New, friends-left-behind line, the key; touching elsewhere snaps back. No vibration. Built v57 to v59, key felt on the phone, committed.
  - [ ] Safeguard and hold, confirm, commit (owner, 2026-12-05): the tag's LoRa change is held, read back on the old settings, then committed; "may be on <new>" remembered until heard, Look plate in Advanced. v59, committed; the owner's key test worked, tag and radio both moved.
  - [ ] Channel removal with the lead snap (the follow slide's constants); primary and MF Trackers refuse with a reason; the slot stays empty while Undo shows, then the channels below move up (owner). v60, committed; owner to try: hold, pull, early let-go returns, snap with Undo, steel lead on primary, scrolling never starts a hold.
  - [ ] Moving together: trackers first (stop if no answer), one-restart batch, 2 min listen, automatic switch-back, "Look for Rex on new settings"; no-tracker "Go back" plate for 10 min; save last working settings (region and speed; channels come with Back) before every key turn. v59, committed; owner ran it 2026-12-05.
  - [ ] QR: Show and Scan (camera plus paste); Add by default, a different speed or Replace all through the bubble. v73; Match passed 2026-12-05. Not tried: the camera on a real code, Replace all's key.
  - [ ] 7498 lost "MF Trackers" with Doggie adopted (2026-12-05; put back). Likely Adopt's failure cleanup; v77 (`b7fec3f`) removes only its own channel; untested. Check's Put it back (v87) is the way back.
  - [ ] Adopt on another speed: v88 matches speed and slot over Bluetooth, says so on the row; region waits for a button. Untried. v89: Release of a speed-matched tag asks for it near the phone (Bluetooth, one checked edit), mesh fallback on the sheet. Passed with a tag 2026-12-12: the R1 Neo (settings not put back, so near the phone since the Release fix build) released over Bluetooth. v91: add_contact both ways (your radio's key on the tag inside the edit, the tag's key on your radio before Hunt and before a mesh Release), so a speed-matched tag no longer fails at Hunt with Radio error 34 (the R1 Neo, 2026-12-12); 103/103, installed, untried with a tag.
  - [ ] Owner to try Check my radio and turn Back's key (v76 `ccbc7a3`; Check not yet at 360x640 or light).
  - [ ] First setup for a new radio: pair, check (firmware 2.7.1+, battery), region from the phone, name, join by QR / I'm the first / skip, done with your QR.
    - v78 works on 7498 (2026-12-06); untried: Pair, a speed change.
    - Done so far: 1 item, in `docs/done-log.md`.
  - [ ] Guest pass. Spec: `docs/guest-pass.md` (settled; bench passed 2026-12-07). It also fixes two finds of 2026-12-07: same-speed friends deaf when primary names differ (the slot), and a second tracker's refusal after the first moved.
    - v81 speed move passed on radios (`docs/done-log.md`).
    - v82: a scan makes or updates a pass (`meshfinder.passes.v1`), tried on the phone. Match stays until joining is built.
    - v83: home record (`meshfinder.home.v1`, homeFrom, homeWhere, homeSettled) and the connect-time check, tried on the phone; writes nothing to the radio.
    - [ ] Friends' passes plate and sheet (Rolodex, key, cover); acceptance tests. Two builds (owner OK, 2026-12-12): v95 look and feel, no radio writes; the moves build next (after the Release fix build).
  - [ ] Studio picks (owner, 2026-12-07): five small radio changes. Spec: `docs/small-specs.md` (Studio picks). v87 three, v88 Adopt; untried. PIN hint: decided on board 3 (see Studio board 3 above).
  - [ ] Run the M6 acceptance tests (in the spec).
- [ ] M5: the last stretch (combined guess and near mode). Spec: `docs/milestone-5.md` (defined 2026-12-01). Build 5th: after M4. Do not start until the owner has done the nRF Connect test; if it is not done, stop and ask.
  - Owner, 2026-12-12: the nRF Connect test is waived for now: build on the spec's starting numbers, test later (the gate above no longer stops M5). Build order kept: after M6 and M4. The workshop builds it.
  - Done so far: 1 item, in `docs/done-log.md`.
  - [ ] Combined guess (particle filter: GPS + Bluetooth + your steps and heading), offline, tunable numbers.
  - [ ] Gate by distance as the default (full ring within 10 m with hold; buzz rests when wide); Fixed stays as a setting.
  - [ ] Outer band from 200 m with damping; bead with hold times; GPS dot and ripple; full ring hides the bezel dot and swells the band on fixes; radar dot always.
  - [ ] Near mode on/off automatically by Bluetooth.
  - [ ] Run the M5 acceptance tests (in the spec), then the deferred nRF Connect test to tune the starting numbers.

Later milestones (M7, M8) and the MeshTracker X1 tests: `docs/roadmap.md`. Parked ideas: `docs/parked.md`.
