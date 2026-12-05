# Still to do

Shared by the claude.ai chat and Claude Code in Android Studio. Tick items off, add new ones, and move dropped ideas to `docs/parked.md` instead of deleting them.

**Kept short so it is cheap to read at every session start (owner, 2026-12-05).** Parked ideas live in `docs/parked.md`; milestones not being built yet (M5, M7, M8, the X1 tests, Milestone 1 history) in `docs/roadmap.md`. When a roadmap milestone becomes next, move its block back here unchanged.

**How we work (owner, 2026-12-01):** big-picture design happens in the claude.ai chat (the design studio). Once a milestone is defined there, Claude Code works through it here step by step. When the items below run out, stop and tell the owner to come back to the design studio. Do not invent new work or start an undefined milestone.

## Now: define the next milestones (design studio)

- [ ] Rewrite-from-scratch review of v31-v36.

- [ ] Optional: is about 80 s from losing your own radio to the knock acceptable? (5 tries, each waits for a connect timeout; retry count and gaps unchanged.)

## Hardware and decisions (T1000-E is the dog tag for now)

- [ ] Second-radio test batch (owner's plan, 2026-12-01: run near the end, in one go). First the owner finds the other node and puts it on the same channel as the T1000-E. Then run M2's leash walk (H), dog gone silent (G) and 1 h battery drop (I), plus any later second-radio tests. Also M3 group C (owner, 2026-12-02: later): all 8 channel slots full, a tag on another speed preset, a second tracker, adopting the same tag twice, emoji and very long names in Adopt.

- [ ] Bench-test the T1000-E: fixed interval under 15 s with smart position off; GPS wander over 5 min; battery drop after 1 h at the fastest rate; buzzer sounds when a message arrives; Bluetooth signal with nRF Connect at 5, 20, 50, 80, 125 m.
- [ ] Sketch a collar mount that covers or shields the T1000-E's button.

## Small stuff

- [ ] App icon (owner OK, 2026-12-01). Files in `assets/logo/`. Spec: `docs/small-specs.md` (App icon).
  - Done so far: 2 items, in `docs/done-log.md`.
- [ ] Owner request (2026-12-05): Theme picker in the menu (Earth, Stone, Slate, Navy). Each recolours the whole app; this widens M7's "tint only the map" (owner chose one picker for all four). Navy = #00263A, always dark. Built, not committed; owner to try on the phone, then the design studio fits M7's map tints to it.
- [ ] Owner request (2026-12-01, out on a walk with the dog): impossible jumps reset the trail. Seen: after the tag loses and regains GPS, the first fix can land far off and the trail draws a long straight line to it. Spec: `docs/small-specs.md` (Impossible jumps reset the trail).
  - Done so far: 1 item, in `docs/done-log.md`.
- [ ] Owner request (2026-12-01, on a walk): trail smoothing. **Decided: Thin + avg + round.** Spec: `docs/small-specs.md` (Trail smoothing).
  - Done so far: 1 item, in `docs/done-log.md`.
- [ ] Owner screenshot (2026-12-01): a long press on the Edit button selected its text and opened Android's Copy / Share bar. No UI text should be selectable: `user-select: none` (and `-webkit-touch-callout: none`) on everything except text fields. Check buttons, tabs, rows, the node line under the radar.
  - Done so far: 1 item, in `docs/done-log.md`.
- [ ] Owner request (2026-12-05): You and Your radio move into the menu; tapping the radar centre no longer opens You (with nodes close by it kept selecting and following them). Built in v59, checked on the Pixel (both plates open their sheets), committed b008201.
- [ ] Found 2026-12-05: after Disconnect, a second leftover Bluetooth connection kept 7498 connected (not advertising, so Connect found nothing). v59 closes any earlier connection before connecting. Check: Disconnect, then Connect finds 7498 again.
- [ ] Owner request (2026-12-05): notebook tabs rounded to match the other UI. Built v74 (top corners about 8 px, slant and square bottom kept), installed, not committed; seen on the Pixel in Navy dark. Owner to look.
- [ ] Owner request (2026-12-05): drop the bearing and heard line under the follow plate (kept only in Last spot, no radio) and sit the plate low by the tabs so the radar has room. Built v63, committed.

## Milestones

- [ ] M2: tracking while the phone is in your pocket. Spec: `docs/milestone-2.md` (defined 2026-12-01). Ready for Claude Code.
  - Done so far: 17 items, in `docs/done-log.md`.
  - [ ] Lock screen: the Pixel shows notifications there as small icons only (phone setting, not the app). Owner to decide whether to change it: Settings > Notifications > Notifications on lock screen.
  - [ ] Run the M2 acceptance tests (in the spec).
    - Done so far: 18 items, in `docs/done-log.md`.
    - [ ] B3 as written (tag off during the changes on the tag, rows 5-7) is too fast to time by hand: about a second. Covered instead by the late-failure run above; a forced early failure needs a test hook (owner's call).
    - Moved to the second-radio batch (owner, 2026-12-01): leash walk (H), dog gone silent (G), 1 h battery drop (I).
- [ ] M3: your tracker, fast when it counts. Spec: `docs/milestone-3.md` (defined 2026-12-01). Build after M2 and the lead snap.
  - Done so far: 7 items, in `docs/done-log.md`.
  - [ ] Adopt a tracker: firmware and speed checks, find, pair, set up (save original settings first) including the private tracker channel on your radio and the tag, handshake with an exact Ping; "your tracker" mark only after the handshake; Release tracker restores.
    - Done so far: 4 items, in `docs/done-log.md`.
  - [x] Two speeds: Hunt on follow, Calm on unfollow, each confirmed by reading back, retry every 30 s.
    - Done so far: 5 items, in `docs/done-log.md`.
    - [ ] Found: indoors the tag sent about every 20 s, not every 60 s: GPS drift over Hunt's 10 m minimum distance triggers smart position. About 180 sends an hour instead of the spec's 60 (exact re-run: 33 in 15 min, about 130 an hour; gaps mostly 15-20 s). Design studio: fine, or raise Hunt's minimum distance?
  - [ ] The way back to Calm: line plus notification until confirmed; after a swipe-away, notification hint and Calm first thing on next start.
    - Done so far: 3 items, in `docs/done-log.md`.
  - [ ] Run the M3 acceptance tests (in the spec).
- [ ] M4: the direction arc. Spec: `docs/milestone-4.md` (defined 2026-12-01). Build 4th: after M3.
  - Done so far: 5 items, in `docs/done-log.md`.
  - [ ] (built v61, 2026-12-05, installed, committed with v61 (owner said commit 2026-12-05); checked on the Pixel: menu row count and "new", All nodes sheet, search edge cases, new-since-you-looked clears on close. Owner to try; Start tab not tried on the phone, it needs zero groups) Part 0b, next (owner, 2026-12-05: build now; favorites in All nodes = nodes in any of your groups, shown apart from nodes only heard): All nodes moves into the menu (tall sheet with search; radar shows everyone while open); tabs are only groups plus "+"; search and "New since you last looked" in the group editor; Start tab when there are no groups. Match the proposed side of `prototypes/all-nodes-menu.html`.
  - [ ] Found 2026-12-05 (design studio): the All nodes sheet covers the radar on the phone, so "the radar shows everyone while this is open" can't be seen. Shorter sheet, see-through like the menu settings, or drop the line?
  - [ ] Part 0c (defined 2026-12-05, design studio; Part 0b committed; ready to build): notebook depth, menu tab, index tab, two-stop All nodes sheet. Spec: `docs/notebook-depth.md`, feel reference `prototypes/notebook-depth.html` (After phone, B. Index tab, Menu tab) and `prototypes/all-nodes-two-stops.html`.
    - Done so far: 1 item (the acceptance tests), in `docs/done-log.md`.
    - [ ] (built v65, 2026-12-05, installed, committed with v65; checked on the Pixel at 360x640 and 412 wide: closed, Menu out and All out each light their own tab; Earth light/dark, Navy, Stone, Slate dark read; "163 · 12 new" fits at 360 (index tab 107 px, groups scroll). Owner to try. Menu tab pinned left rather than scrolling with the groups, so it is always in reach with 10 groups. --cover picks for Stone, Slate, Navy for the owner) Tabs: inactive tabs solid (owner to confirm); menu tab replaces the square; index tab "All" pinned right opens All nodes; menu plate removed.
    - [ ] (built v66, 2026-12-05, installed, not committed; checked on the Pixel at 412 wide in Slate light and Navy: Menu and All nodes sink the notebook, paper runs behind the tab row, words fade above it, stack peeks both sides; rapid open/close never leaves it half sunk. The Pixel's 3-button bar covers 48 px, so the notebook stops above it and the sunk page shows blank paper there. Not checked yet at 360x640 or in Earth dark. Owner to try) Sheets: notebook sinks; sheet runs behind the tab row to the pages with the tabs' shadow; text fades above the tabs; page stack on both sides.
    - [ ] (built v67, 2026-12-05, installed, not committed; checked on the Pixel at 412 wide by simulated touches: opens at half with the whole radar shown, slow drags land on the nearer stop, flicks up/down, handle tap toggles, slow release below 70% closes, search focus goes full and filters both radars, close restores the radar. Ripples and the row pulse built, not yet watched by eye. Owner to feel it) All nodes: two stops (half under the radar, full at the top), radar rides along (mini radar hand-over), ripples, row pulse, search filters both radars.
  - [ ] (built v64, 2026-12-05, B = 4, outline in the background colour in every theme (owner); checked on the Pixel at 360, 390, 412 wide in Earth, Stone, Slate, Navy, light and dark, normal and full-ring gate, narrow (about 2 deg) and widest (44 deg, the drift cap) arcs. Owner to try) Direction arc: outlined capsule on the bezel's outer lip (design studio, 2026-12-05). Fixes the arc being cut off by the screen edge on the Pixel. Spec: `docs/small-specs.md` (Direction arc capsule).
  - [ ] Run the M4 acceptance tests (in the spec).
- [ ] M6: your radio (field-kit settings and first setup). Spec: `docs/milestone-6.md` (final 2026-12-02), feel reference `prototypes/radio-sheet-v4.html`. Build next (owner, 2026-12-05: ahead of M4's remaining items and M5; reuses M3's encoder and adopted trackers).
  - Done so far: 2 items, in `docs/done-log.md`.
  - [ ] Encoder additions: set_owner, set_config (LoRa), set_channel, begin/commit edit, factory_reset_config (never factory_reset_device), ChannelSet for the QR link, with round-trip tests.
    - Done so far: 2 items, in `docs/done-log.md`.
  - [ ] (step 1 built v56, 2026-12-05: read-only sheet plus name Save/Undo, checked on the Pixel 8a with 7498; Share plates greyed until QR) "Your radio" sheet: Share plates first, name (byte bars), channel list with "only here" names, read-only info, folded Advanced with plain explanations.
  - [ ] (built v57, 2026-12-05, committed d71b86d: checked on the Pixel 8a with 7498 by driven touches; owner to feel it) Speed pin slider (sticky pick-up, accelerating drop; numbers in the spec) and region picker, each opening the change bubble.
  - [ ] (v57: closed state, Now vs New, friends-left-behind line and snap-back built; v58, 2026-12-05: the key built and felt on the phone, committed 3937f44; v59: turning it runs move-together) Change bubble (rule 3.8): Now vs New, friends-left-behind line, the key; touching elsewhere snaps back. No vibration.
  - [ ] Safeguard and hold, confirm, commit (owner, 2026-12-05; spec step 1 updated): the tag's LoRa change is held, read back on the old settings, then committed; "may be on <new>" remembered until heard, Look plate in Advanced. Built v59 (committed b008201). Run by the owner 2026-12-05: the key test worked, tag and radio both moved.
  - [ ] (built v60, 2026-12-05, installed, not committed; owner to try. Owner, 2026-12-05: the slot stays empty while Undo shows, then the channels below move up) Channel removal with the lead snap (reuse the follow slide's constants); primary and MF Trackers refuse with a reason. Check on the Pixel: hold, pull, early let-go returns; snap removes with Undo (read back); steel lead on primary and locked; scrolling the list never starts a hold.
  - [ ] (v59, 2026-12-05, committed b008201; owner ran it 2026-12-05: tag and radio both moved; last working settings saved as region and speed only, channels come with Back) Moving together: trackers first (stop if no answer), one-restart batch, 2 min listen, automatic switch-back, "Look for Rex on new settings"; no-tracker "Go back" plate for 10 min; save "last working settings" before every key turn.
  - [ ] (Show built v71, 2026-12-05, installed, not committed: offline QR encoder matches the npm qrcode reference module for module and the Pixel's BarcodeDetector reads it back exactly; Copy link; Back to Your radio. Owner to try. Scan Add built v72, installed, not committed: camera asked for only when Scan opens (1280 px stream), paste link, plain lines for blank / not Meshtastic / broken / cut short, already-have and no-room lines, Add into free slots read back with an 8 s Undo; Add and Undo run on 7498 with a test channel. Camera reading a real printed or on-screen code not tried yet. v73 built 2026-12-05, installed, not committed: a different speed is offered after Add (or at once when nothing is new) as "Match their speed" through the bubble and key; a different region only gets a plain line (owner: speed only); "Replace all my channels instead" through the key, refused while a tracker is adopted if the primary would change (owner), MF Trackers always kept, one Undo for channels and speed, old channels saved as a link. Checked on the Pixel with a pasted link: lines and the refusal for Doggie. Key turns not run on the radio yet) QR: Show (pick channels, standard Meshtastic link) and Scan (camera plus paste); Add by default, a different speed or Replace all goes through the bubble. Check BarcodeDetector in the Pixel 8a WebView first. Checked 2026-12-05: present, qr_code supported (WebView Chrome 158); no decoder needed.
  - [ ] Advanced: Check my radio (read only), Back to last working settings, Reset radio to new (config reset, then setup, tracker channel added back).
  - [ ] First setup for a new radio: pair, check (firmware 2.7.1+, battery), region from the phone, name, join by QR / I'm the first / skip, done with your QR.
  - [ ] Hunting lock: key greyed with "Finish the search first"; recovery plate still allowed.
  - [ ] Run the M6 acceptance tests (in the spec).

Later milestones (M5, M7, M8) and the MeshTracker X1 tests: `docs/roadmap.md`. Parked ideas: `docs/parked.md`.
