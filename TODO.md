# Still to do

Shared by the claude.ai chat (design studio) and Claude Code (workshop). Tick items off and add new ones; never delete: dropped ideas go to `docs/parked.md`.

**Kept short (owner, 2026-12-05):** milestones not being built yet live in `docs/roadmap.md` (move a block back unchanged when it becomes next); ticked items and long status notes move to `docs/done-log.md` at each checkpoint.

**How we work (owner, 2026-12-01):** milestones are defined in the design studio, then built here step by step. When the items below run out, stop and say so; never invent work or start an undefined milestone.

## Now: define the next milestones (design studio)

- [ ] Rewrite-from-scratch review of v31-v36.

- [ ] Optional: is about 80 s from losing your own radio to the knock acceptable? (5 tries, each waits for a connect timeout; retry count and gaps unchanged.)

## Hardware and decisions (T1000-E is the dog tag for now)

- Second-radio test batch (near the end, in one go): moved unchanged to `docs/roadmap.md` on 2026-12-05.

- [ ] Bench-test the T1000-E: fixed interval under 15 s with smart position off; GPS wander over 5 min; battery drop after 1 h at the fastest rate; buzzer sounds when a message arrives; Bluetooth signal with nRF Connect at 5, 20, 50, 80, 125 m.
- [ ] Sketch a collar mount that covers or shields the T1000-E's button.

## Small stuff

- [ ] App icon (owner OK, 2026-12-01). Files in `assets/logo/`. Spec: `docs/small-specs.md` (App icon).
  - Done so far: 2 items, in `docs/done-log.md`.
- [ ] Owner request (2026-12-05): theme picker in the menu (Earth, Stone, Slate, Navy; Navy = #00263A, always dark); each recolours the whole app, widening M7's "tint only the map" (owner chose one picker). Built; owner to try on the phone, then the design studio fits M7's map tints to it.
- [ ] Owner request (2026-12-01, out on a walk with the dog): impossible jumps reset the trail. Seen: after the tag loses and regains GPS, the first fix can land far off and the trail draws a long straight line to it. Spec: `docs/small-specs.md` (Impossible jumps reset the trail).
  - Done so far: 1 item, in `docs/done-log.md`.
- [ ] Owner request (2026-12-01, on a walk): trail smoothing. **Decided: Thin + avg + round.** Spec: `docs/small-specs.md` (Trail smoothing).
  - Done so far: 1 item, in `docs/done-log.md`.
- [ ] Owner screenshot (2026-12-01): a long press on the Edit button selected its text and opened Android's Copy / Share bar. No UI text should be selectable: `user-select: none` (and `-webkit-touch-callout: none`) on everything except text fields. Check buttons, tabs, rows, the node line under the radar.
  - Done so far: 1 item, in `docs/done-log.md`.
- [ ] Owner request (2026-12-05): You and Your radio move into the menu; tapping the radar centre no longer opens You (nearby nodes still select and follow). v59, committed b008201, checked on the Pixel.
- [ ] Found 2026-12-05: after Disconnect, a second leftover Bluetooth connection kept 7498 connected (not advertising, so Connect found nothing). v59 closes any earlier connection before connecting. Check: Disconnect, then Connect finds 7498 again.
- [ ] Owner request (2026-12-05): notebook tabs rounded to match the other UI. Built v74 (top corners about 8 px, slant and square bottom kept), committed; seen on the Pixel in Navy dark. Owner to look.
- [ ] Owner report (2026-12-05): the key bubble opened partly under the tab row. v75 keeps it whole in view as it opens and grows (3 sizes checked). Committed. Owner to look.
- [ ] Found 2026-12-05 (moved from the Design Brain card's open questions): search for a zero-width space shows `No nodes match “”`.
- [ ] Found 2026-12-05: changing reduce motion needs an app restart to take effect.
- [ ] Found 2026-12-05: the rubber band past full shows only 8 px; ripples queue for every newly shown node, but only in-range dots draw them.
- [ ] Test 2026-12-05: Undo after a partly failed Replace all (it rewrites the saved list); needs a test hook for an early adopt failure.
- [ ] Owner request (2026-12-05): drop the bearing and heard line under the follow plate (kept only in Last spot) and sit the plate low by the tabs. v63, committed.

- [ ] Light-theme orange: words and filled buttons #b25000, shapes keep #d2691e (owner, 2026-12-07). Spec: `docs/small-specs.md` (Light-theme orange).

## Milestones

- [ ] M2: tracking while the phone is in your pocket. Spec: `docs/milestone-2.md` (defined 2026-12-01). Ready for Claude Code.
  - Done so far: 17 items, in `docs/done-log.md`.
  - [ ] Lock screen: the Pixel shows notifications there as small icons only (phone setting, not the app). Owner to decide whether to change it: Settings > Notifications > Notifications on lock screen.
  - [ ] Run the M2 acceptance tests (in the spec).
    - Done so far: 18 items, in `docs/done-log.md`.
    - [ ] B3 as written (tag off during rows 5-7) takes about a second, too fast to time by hand; covered by the late-failure run; a forced early failure needs a test hook (owner's call).
    - Moved to the second-radio batch (owner, 2026-12-01): leash walk (H), dog gone silent (G), 1 h battery drop (I).
- [ ] M3: your tracker, fast when it counts. Spec: `docs/milestone-3.md` (defined 2026-12-01). Build after M2 and the lead snap.
  - Done so far: 8 items, in `docs/done-log.md`.
  - [ ] Adopt a tracker: firmware and speed checks, find, pair, set up (save original settings first) including the private tracker channel on your radio and the tag, handshake with an exact Ping; "your tracker" mark only after the handshake; Release tracker restores.
    - Done so far: 4 items, in `docs/done-log.md`.
    - [ ] Found: indoors the tag sent about every 20 s, not 60 s: GPS drift over Hunt's 10 m minimum distance triggers smart position (about 130 to 180 sends an hour against the spec's 60). Design studio: fine, or raise Hunt's minimum distance?
  - [ ] The way back to Calm: line plus notification until confirmed; after a swipe-away, notification hint and Calm first thing on next start.
    - Done so far: 3 items, in `docs/done-log.md`.
  - [ ] Run the M3 acceptance tests (in the spec).
- [ ] M4: the direction arc. Spec: `docs/milestone-4.md` (defined 2026-12-01). Build 4th: after M3.
  - Done so far: 5 items, in `docs/done-log.md`.
  - [ ] Part 0b (v61, committed; owner to try; Start tab untried, needs zero groups): All nodes in the menu; tabs only groups plus "+"; search and "New since you last looked" in the group editor; Start tab. Reference: `prototypes/all-nodes-menu.html` (proposed).
  - [ ] Found 2026-12-05 (design studio): the All nodes sheet covers the radar on the phone, so "the radar shows everyone while this is open" can't be seen. Shorter sheet, see-through like the menu settings, or drop the line?
  - [ ] Part 0c (defined 2026-12-05, design studio; Part 0b committed; ready to build): notebook depth, menu tab, index tab, two-stop All nodes sheet. Spec: `docs/notebook-depth.md`, feel reference `prototypes/notebook-depth.html` (After phone, B. Index tab, Menu tab) and `prototypes/all-nodes-two-stops.html`.
    - Done so far: 1 item (the acceptance tests), in `docs/done-log.md`.
    - [ ] Tabs (v65, committed, checked on the Pixel at 360 and 412 wide in all themes; owner to try and to confirm solid inactive tabs; --cover picks for Stone, Slate, Navy for the owner): menu tab pinned left replaces the square; index tab "All" pinned right opens All nodes; menu plate removed.
    - [ ] Sheets (v66, committed, checked at 412 wide; not yet at 360x640 or in Earth dark; owner to try): notebook sinks (stops above the Pixel's 48 px button bar); sheet runs behind the tab row with the tabs' shadow; text fades above the tabs; page stack on both sides.
    - [ ] All nodes two stops (v67, committed, checked by simulated touches; ripples and row pulse not yet watched by eye; owner to feel it): half under the radar, full at the top, mini radar hand-over, ripples, row pulse, search filters both radars.
  - [ ] Direction arc: outlined capsule on the bezel's outer lip, fixing the arc cut off by the screen edge (v64, committed; B = 4, outline in the background colour; checked at 360, 390, 412 wide, all themes, light and dark; owner to try). Spec: `docs/small-specs.md` (Direction arc capsule).
  - [ ] Run the M4 acceptance tests (in the spec).
- [ ] M6: your radio (field-kit settings and first setup). Spec: `docs/milestone-6.md` (final 2026-12-02), feel reference `prototypes/radio-sheet-v4.html`. Build next (owner, 2026-12-05: ahead of M4's remaining items and M5; reuses M3's encoder and adopted trackers).
  - Done so far: 3 items, in `docs/done-log.md`.
  - [ ] Encoder additions: set_owner, set_config (LoRa), set_channel, begin/commit edit, factory_reset_config (never factory_reset_device), ChannelSet for the QR link, with round-trip tests.
    - Done so far: 2 items, in `docs/done-log.md`.
  - [ ] (step 1 v56: read-only sheet, name Save/Undo, checked with 7498) "Your radio" sheet: Share plates first, name (byte bars), channel list with "only here" names, read-only info, folded Advanced with plain explanations.
  - [ ] Speed pin slider (sticky pick-up, accelerating drop; numbers in the spec) and region picker, each opening the change bubble. v57, committed d71b86d; owner to feel it.
  - [ ] Change bubble (rule 3.8): Now vs New, friends-left-behind line, the key; touching elsewhere snaps back. No vibration. Built v57 to v59, key felt on the phone, committed.
  - [ ] Safeguard and hold, confirm, commit (owner, 2026-12-05): the tag's LoRa change is held, read back on the old settings, then committed; "may be on <new>" remembered until heard, Look plate in Advanced. v59, committed; the owner's key test worked, tag and radio both moved.
  - [ ] Channel removal with the lead snap (the follow slide's constants); primary and MF Trackers refuse with a reason; the slot stays empty while Undo shows, then the channels below move up (owner). v60, committed; owner to try: hold, pull, early let-go returns, snap with Undo, steel lead on primary, scrolling never starts a hold.
  - [ ] Moving together: trackers first (stop if no answer), one-restart batch, 2 min listen, automatic switch-back, "Look for Rex on new settings"; no-tracker "Go back" plate for 10 min; save last working settings (region and speed; channels come with Back) before every key turn. v59, committed; owner ran it 2026-12-05.
  - [ ] QR: Show and Scan (camera plus paste); Add by default, a different speed or Replace all through the bubble. v71, v72 committed; v73 (Match, Replace all) committed; Match passed on 7498 with Doggie 2026-12-05. Not tried: the camera on a real code, Replace all's key. Owner to try.
  - [ ] Found 2026-12-05: 7498 lost "MF Trackers" (slot 3) with Doggie adopted; put back 17:09, exact Ping works. Likely cause (not proven): Adopt's failure cleanup on a re-adopt; v77 (`b7fec3f`) removes only a channel the attempt added; failure path not run (it would move the tag). Offering "Put the tracker channel back" is a studio call.
  - [x] Advanced: Check my radio (read only), Back to last working settings, Reset radio to new (config reset, then setup, tracker channel added back).
    - [ ] Check my radio (v76 `ccbc7a3`; checked on the Pixel with 7498 and Doggie; not yet at 360x640 or light). Owner to try.
    - [ ] Back to last working settings (v76 `ccbc7a3`; bubbles checked on the Pixel, key not turned). Owner to turn the key.
  - [ ] First setup for a new radio: pair, check (firmware 2.7.1+, battery), region from the phone, name, join by QR / I'm the first / skip, done with your QR.
    - v78 works on 7498 (2026-12-06); untried: Pair, a speed change.
    - Done so far: 1 item, in `docs/done-log.md`.
  - [ ] Guest pass. Spec: `docs/guest-pass.md` (owner answered G1 to G3, 2026-12-07). Bench test passed 2026-12-07; ready to build.
  - [ ] Found 2026-12-07 (studio, from the code): friends on the same speed may not hear each other when their primary channels' names differ, "I'm the first" groups included. Confirmed on the bench 2026-12-07 (7498 and Doggie: different names deaf, same slot number hears); the fix is the guest pass's slot: `docs/guest-pass.md`.
  - [ ] Found 2026-12-07 (studio, from the code): with two trackers, if the second refuses a move the first has already moved, but the app says "Nothing was changed". `docs/guest-pass.md` (Safety). Decided (owner, 2026-12-07): nobody moves until every tracker is ready.
  - [ ] Studio picks (owner, 2026-12-07): five small radio changes. Spec: `docs/small-specs.md` (Studio picks).
  - [ ] Run the M6 acceptance tests (in the spec).

Later milestones (M5, M7, M8) and the MeshTracker X1 tests: `docs/roadmap.md`. Parked ideas: `docs/parked.md`.
