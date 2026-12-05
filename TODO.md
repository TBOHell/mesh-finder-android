# Still to do

Shared by the claude.ai chat and Claude Code in Android Studio. Tick items off, add new ones, and move dropped ideas to Parked instead of deleting them.

**How we work (owner, 2026-12-01):** big-picture design happens in the claude.ai chat (the design studio). Once a milestone is defined there, Claude Code works through it here step by step. When the items below run out, stop and tell the owner to come back to the design studio. Do not invent new work or start an undefined milestone.

## Now: define the next milestones (design studio)

- [x] Lead snap direction decided (2026-12-01): stretch-and-snap (B) becomes the default and only way to stop following; snaps only when you let go past the threshold, so you can hold the strain. The bead mode is removed as an option (parked).
- [x] Lead snap feel picked (2026-12-01): kickback snap (B3) at 0.75x strength, strain wobble off, resistance on past 60%, lead starts thicker (about 22 px) so the thinning is obvious.
- [x] Lead snap indicator picked (2026-12-01): stress whitening only. Spec written: `docs/lead-snap.md`, feel reference `prototypes/lead-snap.html`.

- [x] Define M2: tracking while the phone is locked (2026-12-01, `docs/milestone-2.md`).
- [x] Define M3: your tracker, fast when it counts (2026-12-01, `docs/milestone-3.md`).
- [x] Define M4: the direction arc (2026-12-01, `docs/milestone-4.md`). One outer band, only inside 200 m (updated with M5).
- [x] Define M5: the last stretch (2026-12-01, `docs/milestone-5.md`, feel reference `prototypes/near-mode-dial.html`).
- [x] Define M6: your radio (2026-12-01, `docs/milestone-6.md`, feel reference `prototypes/radio-key.html`).
- [x] Build order picked (2026-12-01): M2, lead snap, M3, then M4, M5, M6, M7 (dog-finding first). The nRF Connect Bluetooth test must be done before M5 starts. Changed by the owner 2026-12-05: M6 next, then the rest of M4, then M5, then M7.
- [x] Prototype (design studio, 2026-12-01): All nodes moved into the menu, search in the group editor: `prototypes/all-nodes-menu.html`. Owner picked the proposed version; spec in `docs/milestone-4.md` part 0b.
- [ ] Rewrite-from-scratch review of v31-v36.

- [ ] Optional: is about 80 s from losing your own radio to the knock acceptable? (5 tries, each waits for a connect timeout; retry count and gaps unchanged.)

## Hardware and decisions (T1000-E is the dog tag for now)

- [ ] Second-radio test batch (owner's plan, 2026-12-01: run near the end, in one go). First the owner finds the other node and puts it on the same channel as the T1000-E. Then run M2's leash walk (H), dog gone silent (G) and 1 h battery drop (I), plus any later second-radio tests. Also M3 group C (owner, 2026-12-02: later): all 8 channel slots full, a tag on another speed preset, a second tracker, adopting the same tag twice, emoji and very long names in Adopt.

- [x] Option A (main mesh) vs Option B (separate dog lane): Option A, with the private "MF Trackers" channel from Adopt (2026-12-01). Option B stays parked.
- [ ] Bench-test the T1000-E: fixed interval under 15 s with smart position off; GPS wander over 5 min; battery drop after 1 h at the fastest rate; buzzer sounds when a message arrives; Bluetooth signal with nRF Connect at 5, 20, 50, 80, 125 m.
- [ ] Sketch a collar mount that covers or shields the T1000-E's button.

## Small stuff

- [x] Owner request (2026-12-01): the hold ring on a node row was drawn on the signal bars too (same element); now only on the node's color dot, over any breathing. Built in v49.
- [x] Owner request (2026-12-01): nicknames. Node sheet has a Nickname field (only on this phone; empty = the radio's own name); the nickname is used everywhere the name shows (rows, radar, sheet, notification). Built in v49.

- [x] Found 2026-12-01 19:43: the T1000-E's regular positions go out on LIAG70B (slot 1, precision 14 bits, rough), not on MF Trackers: the firmware sends live position on the first channel with position on, and Adopt only turned LongFast off. The exact ping was only exact because answers go back on the asked channel. Owner picked option 1: position off on every channel but MF Trackers. Done on the T1000-E (LIAG70B was 14 bits, test 32; both off, confirmed; old values saved for Release) and in Adopt/Release (v49). Capture 19:51-19:54: positions on MF Trackers, 32 bits, about once a minute. Re-run 19:58-20:13 (tag lying indoors, followed, Hunt 60 s): 33 positions, all on MF Trackers at 32 bits, longest gap 64 s, no knock, no buzz. Pass.

- [x] Owner request (2026-12-01): old nodes on the radar are only a faded dot with no name (from 10 min, where the dot already fades to 40%); the followed node keeps its name. Built in v49. Note for the design studio: M4 part 0 takes nodes off the radar at 10 min; the owner now asked to keep them as a faded dot.

- [x] Owner request (2026-12-01): nodes not heard for an hour leave the bezel (no bead); the followed node always keeps its bead. Fits design rule 2.8 (old in two steps): M4 part 0 takes them off the radar at 10 min. Built in v49.

- [x] Owner request (2026-12-01): nodes not heard for an hour (or never) are greyed in the node lists and always sorted to the bottom; each half stays sorted by distance (rows do not jump while tapping). Built in v46.

- [x] Owner request (2026-12-01): signal strength in the node lists. Picked A (bars): 4 bars from the SNR of the last packet heard (steps -17, -10, -2, +5 dB; 1 bar = LongFast only just decodes), exact dB on the node sheet. For relayed nodes it is the last relay's signal. Built in v45.

- [x] v43: rough positions (channel position precision, grid-exact numbers) no longer replace an exact fix younger than 30 min and never join the trail; saved trails cleaned on load (fixed the green lines jumping from the centre, seen with the second radio 2026-12-01). 30 min is a number Claude picked; tell the owner before changing.

- [x] Get a USB-C hub for the Steam Deck (charge while the phone is plugged in). Done 2026-12-01.
- [-] Rename to Mesh Tracker: done in code, then reversed by the owner the same day (2026-12-01): the app stays **Mesh Finder**. Kept from that work: the new logo icon files (the status icon file is still named `ic_stat_mesh_tracker.png`). ~~Rename the app to **Mesh Tracker** (owner, 2026-12-01). Change what people see: `capacitor.config.json` appName, `strings.xml` app_name and title_activity_main, the 3 "Mesh Finder" strings in `web/index.html` (title, texts), notification and service texts in `TrackingService.java` / `TrackingPlugin.java`, the Adopt and "Tracking stopped" lines. Keep: the app id `io.github.tbohell.meshfinder` (changing it installs a second app and loses saved nodes, groups and trackers), the repo name, Java package names, and the private channel name "MF Trackers" (already on the T1000-E; renaming means changing radio settings for no gain). Docs keep their history; CLAUDE.md is updated.~~
- [ ] App icon (owner OK, 2026-12-01). Files in `assets/logo/`:
  - Launcher (adaptive): foreground = the logo (see the v2 note below) scaled so the whole mark sits inside the 72 dp visible circle (it already fits; see `logo-size-check.png`); background = solid navy #0C2A3C (sampled from the logo). Regenerate all mipmap densities (Android Studio: Image Asset).
  - **New logo (owner, 2026-12-02): `assets/logo/mesh-finder-logo-v2-1024.png` replaces v1** (v1 parked in `assets/logo/parked/mesh-tracker-logo-1024-v1.png`). Use it for the launcher icon in place of v1: textured navy background with a green M and a blue swoosh. The swoosh reaches near the left and right edges, so scale the foreground until the whole mark sits inside the 72 dp visible circle (check with a preview like `logo-size-check.png`), and take the background colour from the new image. Smaller icons still use the traced M until the owner redraws them.
  - [x] Logo v2 in the launcher icon (2026-12-02, v52): foreground 66 dp of 108 (preview showed the swoosh touching the circle at 72), background #092F44 sampled from the image border; legacy square/round icons the same. Generator kept in `assets/logo/MakeIcons.java`. Owner to check on the home screen.
  - [x] Logo v3 in the launcher icon (2026-12-05): owner's `mesh-finder-logo-v3-1024.png` (green M, white swoosh, orange squiggles; v2 parked), same 66 dp sizing, background #0A3044 (average of the logo's edge navy, owner's pick over #00263A, #0F384E and #092F44). Installed on the Pixel 8a.
  - Smaller icons use **only the middle M**, traced from the owner's logo (owner, 2026-12-01; my redrawn versions with waves were rejected and parked in `assets/logo/parked/`). Master: `mesh-tracker-m.svg`; preview `m-check.png`.
  - Themed icon (Android 13+ monochrome layer): `android/mono/mipmap-*/ic_launcher_monochrome.png` (108 dp, M about 52 dp tall, centred).
  - Status bar / notification small icon: `android/status/drawable-*/ic_stat_mesh_tracker.png` (24 dp, white on transparent), used by the tracking notification.
  - Check on the Pixel: home screen, themed icons on and off, the tracking notification, light and dark.
  - The small M icon is a placeholder (owner, 2026-12-01: not happy with it; keep it for now). The owner redraws the small icon after all milestones are done; swap the files in then.
- [ ] Owner request (2026-12-05): Theme picker in the menu (Earth, Stone, Slate, Navy). Each recolours the whole app; this widens M7's "tint only the map" (owner chose one picker for all four). Navy = #00263A, always dark. Built, not committed; owner to try on the phone, then the design studio fits M7's map tints to it.
- [ ] Owner request (2026-12-01, out on a walk with the dog): impossible jumps reset the trail. Seen: after the tag loses and regains GPS, the first fix can land far off and the trail draws a long straight line to it.
  - A new exact fix is **impossible** if (distance from the last trail point - 30 m GPS slack) / time between them is over the node's speed limit: **your trackers 15 m/s** (about 34 mph, faster than a dog can keep up), **everyone else 45 m/s** (about 100 mph). Time comes from the position's own GPS time when it has one, else when it was heard.
  - An impossible fix still moves the dot (never hide where the dog might be), but **no trail line joins it**. It is held as "unconfirmed".
  - Next fix agrees with the unconfirmed one (possible from it): it was a real move. **Old trail cleared**, a new trail starts from the unconfirmed point.
  - Next fix agrees with the old trail instead: the unconfirmed fix was a glitch. It is dropped and the trail carries on.
  - No buzz, no message; the leash and gate use the dot as today. Tuned numbers (15, 45, 30 m) are Claude's picks; tell the owner before changing.
  - Tests: Demo with a fake jump of 2 km in 10 s (no line, then reset or drop); a fast but real run (dog at 12 m/s) never resets; a long GPS gap (5 min, 400 m away) joins normally.
  - [x] v50 (built): MF.trailStep in the core; 7 unit tests (2 km in 10 s held; then real move or glitch; 12 m/s sprint and a 5 min / 400 m gap join; 30 m/s friend at the 45 limit; GPS times used when present). Live on the T1000-E: a fake 20 km jump moved the dot with no trail line (unconfirmed), the next fix at the real spot dropped it as a glitch. Note: the check is against the last trail point, so a 2 km jump after 11 quiet minutes (3 m/s) counts as possible.
- [ ] Owner request (2026-12-01, on a walk): trail smoothing. **Decided: Thin + avg + round** (owner, 2026-12-01; feel reference `prototypes/trail-smoothing.html`, the green-bordered card). Hunt makes so many points the raw trail turns to scribble; in 300 simulated walks this cut the fake wiggle from +44% (typical GPS) and +91% (forest) to under 10%, while staying within about 1 m of raw for accuracy.
  - **Thin:** keep a fix only if it is 15 m or more from the last kept one (about 2.5x GPS wobble). The first fix and the newest fix are always kept.
  - **Average:** each kept point becomes (previous + 2 x itself + next) / 4. Never a trailing average (that lags about 20 m behind the dog). First and last points are not moved.
  - **Round:** 2 passes of corner cutting (Chaikin: new points at 1/4 and 3/4 along each segment), ends kept.
  - Display only: raw fixes stay saved; the leash, gate, distance and Last spot use the real dot. The trail's end always meets the dot exactly.
  - Works per trail piece: the impossible-jump rule above breaks or resets the trail first, and each piece is smoothed on its own (never across a break).
  - All nodes, radar and map view. The fading by age stays as it is.
  - Tests: match the prototype's look on Demo; a sniffing stop (dog still for 5 min) shows as one point, not a knot; a sharp turn after a long straight still reads as a turn; the end of the trail sits on the dot at every update; 15 m is Claude's pick, tell the owner before changing.
  - [x] v50 (built): MF.smoothTrail (thin 15 m, average, 2 rounding passes; ends kept) drawn for every node, cached; the trail's end is moved onto the dot unless the dot is on an unconfirmed jump or a rough position. Unit test: a 5 min sniffing stop (30 fixes within 5 m) becomes one point. Owner checked on the phone (2026-12-01): good.
- [ ] Owner screenshot (2026-12-01): a long press on the Edit button selected its text and opened Android's Copy / Share bar. No UI text should be selectable: `user-select: none` (and `-webkit-touch-callout: none`) on everything except text fields. Check buttons, tabs, rows, the node line under the radar.
  - [x] v50 (built): user-select none and no touch callout on everything; text fields still selectable. Owner checked (2026-12-01): good.
- [ ] Before sharing the app with friends: remove the INTERNET permission Capacitor adds by default (offline-only rule; nothing uses it). Check the app still loads.

## Milestones

- [x] M1: the app on the phone with a real radio. Done 2026-11-30 on the Pixel 8a with the T1000-E (v31-v36). Details under Done below.
- [ ] M2: tracking while the phone is in your pocket. Spec: `docs/milestone-2.md` (defined 2026-12-01). Ready for Claude Code.
  - [x] Baseline on the Pixel 8a (2026-12-01, v36, app open, phone locked 3 min): JS timers keep running for about 60 s, then stop completely; phone GPS stops the moment the screen locks. The leash and gone-silent checks run inside the drawing loop, which only runs while the screen is visible, so today no tracking buzz can fire while locked (in the app or in Chrome).
  - [x] v37: leash and gone-silent checks moved out of the drawing loop into `watchLeash`, run on their own 1 s clock (and still from the drawing loop, so in-hand timing is unchanged). No tuned constants changed. Simulated test with no drawing at all: leash buzz 5 s after passing the leash, return tick, knock after 5 min; same result with drawing on, no double buzzes.
  - [x] Try v37 on the phone (2026-12-01): Demo feels the same (owner).
  - [x] v38: foreground service while a node is followed (connected device + location); starts on follow, stops on unfollow (checked: not following = no service, no notification).
  - [x] Spike: does the WebView keep running JS for 10+ min locked with the service up? Yes, with the keep-visible trick (lock test 2). Swipe-away: no.
    - [x] Lock test 1 (2026-12-01, branch `spike/m2-service`): foreground service (connected device + location) + CPU wake lock + renderer kept important. Not enough: timers still stopped after 60 s. Android did not freeze anything; Chromium pauses the hidden page by itself.
    - [x] Lock test 2: same, plus telling the web view its window is still visible after the phone locks. Locked 12 min: the 1 s clock ticked 60 times every minute (largest gap 1.03 s), phone GPS kept coming about every second. Drawing almost stops (2 frames in 5 s), so the in-pocket flag must come from the native side (step 3).
    - [x] Swipe-away test (2026-12-01): the app process and the service survive, but Capacitor destroys the web view ("App destroyed"), so the web code (leash clock, radio link, buzzes) is gone. The service then holds a wake lock with nothing to do and the notification would falsely say tracking is on. Decision 3 cannot be met with the web code alone.
    - [x] Found: since Android 14 the tracking notification can be swiped away while tracking stays armed (breaks "visible means armed"). Plan: post it again when it is swiped away (step 4).
    - [x] Decided (owner, 2026-12-01): option B. Swipe-away ends tracking, visibly (silent "Tracking stopped - app was closed" notification). Option A (native watcher) parked. Spec updated.
  - [x] v38: in-pocket rules. Android tells the web side when the app is in the pocket. Gate buzzes off; leash and gone-silent on. Demo test, phone locked 70 s+ (2026-12-01): leash buzz 6 s after the dog passed the leash (1.6 s, alarm), gate swung in/out 4 times with no buzz, return tick, gone-silent knock (2.6 s). Screen stayed off.
  - [x] v38: own radio lost after 5 tries while in the pocket plays the gone-silent knock once.
  - [x] Radio-lost knock tested (2026-12-01, T1000-E connected, following another node, phone locked): radio off at 11:53:19, 5 tries (each waits for a connect timeout), gave up and knocked at 11:54:39 (2.6 s, alarm), about 80 s after the drop. Tracking notification stayed up.
  - [x] v38: phone GPS from the service about every 5 s while in the pocket (13 fixes in 70 s); the web view's 1 s GPS comes back in hand.
  - [x] v38: swipe-away (or Back closing the app) ends tracking visibly: service and wake lock stop, "Tracking stopped - app was closed" shows.
  - [x] Swipe-away tested on the phone (2026-12-01, Demo following the dog): service and wake lock stopped, silent "Tracking stopped - App was closed. Tap to open Mesh Finder." notification shown.
  - [x] Notification (v39, built): both bar styles shown side by side on the phone; owner picked the drawn bar (2026-12-01). Android 16 progress style parked.
  - [x] v39: moved out of "Silent" (v38's low-importance channel was folded into the silent row): new "Following" channel, normal importance, no sound, no vibration, no pop-up.
  - [x] v39: collapsed = colored dot + "Following Dog · 0.22 mi NE" / "heard just now". Expanded = same title + leash bar (you, fill in node color, dot, end mark, "leash 0.50 mi"), status in the header line. The Pixel cuts a custom expanded view off after about two lines, so the status moved to the header.
  - [x] v39 states checked on the phone, dark and light: past leash (bar full, "past leash by 600 ft"), gone quiet (hollow dot, faded fill), radio lost ("Radio lost - reconnecting", hollow dot), dog at 0 ft, long names (shortened to 18 characters so the distance stays). No leash = no bar.
  - [x] v39: swiped away while following: comes straight back (tested).
  - [ ] Lock screen: the Pixel shows notifications there as small icons only (phone setting, not the app). Owner to decide whether to change it: Settings > Notifications > Notifications on lock screen.
  - [ ] Run the M2 acceptance tests (in the spec).
    - [x] Stop following (2026-12-01, v39): notification, service and tracking wake lock all gone the same second.
    - [x] Not following: no notification, no service, no tracking wake lock.
    - [x] Tracking notification swiped away: comes straight back.
    - [x] Gate (2026-12-01): ticks in hand (Demo, 15:34:15-17); back right after unlocking (15:34:26, 15:34:53); no gate buzz at all while locked following CRARY silo (15:52-15:55, two circles). Together with v38's Demo run (4 gate crossings locked, no buzz). Note: the CRARY run gave no in-hand ticks either (node 150 mi away, narrow gate), so the "back in hand" part rests on the Demo run.
    - [x] Swipe the app away (2026-12-01, v40, following CRARY silo): task removed 15:55:01, tracking stopped; tapping "Tracking stopped" reopened the app 15:55:04 still following, service and tracking notification back.
    - [x] Re-adopted near a window (2026-12-02 06:35, v51): all 9 rows ok, ping exact. The T1000-E is your tracker again with its true originals saved.
    - [x] M3 B3 adopt failing late (2026-12-02 06:22-06:25): the tag went off during step 9; Hunt/Calm got through once it was back, the ping failed (error 8, no GPS fix indoors after the restart); clean-up confirmed: tag back (refuses 7498, error 37), channel off 7498. Failure path pass. Fixed in v51: routing errors in plain words; the adopt ping keeps asking for about 2.5 min ("waiting for the tag's GPS fix") before giving up with a plain message.
    - [ ] B3 as written (tag off during the changes on the tag, rows 5-7) is too fast to time by hand: about a second. Covered instead by the late-failure run above; a forced early failure needs a test hook (owner's call).
    - [x] M3 Release with true originals (2026-12-02 06:13, v51): every change confirmed, then the admin key removal confirmed (tag refuses 7498, error 37); MF Trackers off 7498. Pass.
    - [x] M3 B2 third try (2026-12-01 21:55-21:58, v51 with the sync wait): all 9 rows ok through the real sheet: true originals saved (incl. LIAG70B and test), new key, MF Trackers slot 3 on both, position only on MF Trackers, step 8 after the radio's sync, Hunt/Calm confirmed, ping exact. Pass. (Replaces the rebuilt originals from the first adoption.)
    - [-] Superseded (2026-12-05): the B2 third try below passed all 9 rows with the sync wait. M3 B2 second try (21:49-21:53, v51): steps 1-7 ok (position off on LongFast, LIAG70B, test); step 8 "No answer": the request went out 2 s before 7498 finished sending its node list after the hop back (race). Clean-up confirmed (tag back, channel off 7498). Fixed: after the hop back, Adopt waits for "Synced node list". Likely also the cause of the first try's step 9 failure. Re-run.
    - [-] Superseded (2026-12-05): the B2 third try below passed step 9, and the 2026-12-02 re-adopt near a window passed all 9 rows. The cause of this run's step 9 failure was not watched; the sync-wait race found in the second try is the likely cause. M3 B2 re-adopt (2026-12-01 21:4x): failed at step 9 ("No answer"). An earlier unseen try had left the tag half set up, and this run saved that as the tag's original, so the clean-up restored a half-adopted tag (role tracker, key still trusted) and left MF Trackers on 7498. Restored by hand to the 21:33 reading, each change confirmed; phone records cleared. Fixed in v51: a half-set-up tag reuses the earlier try's saved settings or stops with a plain message; clean-up removes the radio's channel whenever no working tracker uses it; the failing step is logged. Why step 9 got no answer is still open: re-run while watching.
    - [x] M3 B1 Release (2026-12-01 21:32): tag read back after: role client mute, position 3600/30/10, LongFast precise, LIAG70B 14, test 32, slot 3 off; MF Trackers off 7498. But the admin key was still on the tag: the last (unconfirmed) message was lost. Re-sent by hand: tag then refused 7498 (error 37). Fixed in v51: the key removal is re-sent until the tag reports it gone or refuses (error 37).
    - [x] M3 A3 part 3 (2026-12-01): switched back to 1 min while hunting: confirmed 21:29:57 (60 s read back); knock wait back to 5 min.
    - [x] M3 A3 part 2 (2026-12-01): 2 min heartbeat, tag turned off: last position 21:13:10, knock 21:23:10, exactly 10 min. Pass. (The log line still said "5 minutes": text fixed in v50.)
    - [x] M3 A3 part 1 (2026-12-01): heartbeat switched to 2 min while hunting: Hunt re-sent and confirmed (120 s read back, 20:51). Still 20:51-21:06: 11 positions, all MF Trackers at 32 bits, longest gap 124 s, no knock, no buzz. Pass.
    - [x] M3 A2 (2026-12-01): followed the T1000-E in Hunt (1 min heartbeat), tag turned off: last position 20:43:39, knock 20:49:09 (2.6 s, alarm), 5 min 30 s after the last position. Pass.
    - [x] M3 A1 (2026-12-01, owner): radio off right after letting go: the line waited for the radio; radio back on: Calm confirmed. Pass.
    - [x] Own radio off (2026-12-01, v39, following, phone locked): dropped 3:46:35, notification "Radio lost - reconnecting", 5 tries, gave up 3:47:55 with the knock (alarm), notification "Radio lost". 80 s, same as v38.
    - Moved to the second-radio batch (owner, 2026-12-01): leash walk (H), dog gone silent (G), 1 h battery drop (I).
  - [x] v40: the knock means one thing (owner, 2026-12-01): a node you could hear went quiet while you follow it. Following a node that is already quiet, or connecting the radio while following one, no longer knocks (it did in v39). Simulated: old node no knock; knock 5 min after last heard; again after heard and quiet again. On the phone: followed CRARY silo (last heard months ago) with the radio connected, no knock.
- [x] Lead snap (after M2): build `docs/lead-snap.md`. Stretch-and-snap replaces the fill; kickback snap on release; resistance past 60%; stress whitening past 78%; bead option removed from the menu (code kept behind a flag); check whitening on light node colors.
  - [x] v41 (built, on the phone 2026-12-01): the slide's fill is now a lead in the node's color: 22 px thick at rest, 1.5 px at the end; 1:1 to 60%, then pulls back; pale streak from 78%; snaps when let go at 88% or more (kickback 0.75x, jolt), then stop following with the 8 s Undo. Let go earlier: springs back. Keyboard: 4 x ArrowRight snaps. No vibration. Bead menu hidden behind BEAD_RELEASE (parked); a saved 'bead' acts as the slide.
  - [x] Checked on the Pixel 8a (412 px): measured thickness and streak match the spec at 30/60/80/90/100%; let go at 86%: still following; snap, then Undo gives a fresh thick lead; keyboard snap; snap still lets go when frames stall (screen off).
  - [x] Owner felt it on the phone (2026-12-01): "feels and looks good". Light theme + yellow node: the white streak is faint but kept as is (owner did not want the darker-tint fallback).
- [ ] M3: your tracker, fast when it counts. Spec: `docs/milestone-3.md` (defined 2026-12-01). Build after M2 and the lead snap.
  - [x] v42 (built): protobuf encoder in web/index.html (MeshPacket, Data, AdminMessage get/set config, set owner, begin/commit edit, session passkey, position request); admin answers and routing acks decoded; read-modify-write keeps fields we don't know. `npm test`: 19/19 against hand-worked byte strings.
  - [x] Checked against the real radio (2026-12-01, T1000-E !959fee2, read-only): position config read back (broadcast 3600 s, smart on, GPS every 120 s, min distance 10 m, min interval 30 s, plus gps_mode, flags, GPS pin fields kept), 8-byte session passkey, role CLIENT_MUTE, owner "Meshtastic fee2". Field numbers confirmed. Found and fixed: a write during a read failed (status 201); all Bluetooth reads and writes now take turns through one lock. Sync and poll still fine after the change.
  - [x] Found 2026-12-01 with the second radio: positions over the mesh can be rounded by the channel's position precision (here a grid about 700 m wide). The tag's channel must share exact positions, or Hunt is useless. Owner turned on precise location for the T1000-E on LongFast (2026-12-01): it now shows 22 m away, exact. Decided (owner, 2026-12-01): yes. Adopt sets up a private secondary channel "MF Trackers" (position exact there, off on LongFast); steps in `docs/milestone-3.md` part 1, "The tracker channel". Reason: Meshtastic 2.8 stops precise positions on public channels.
  - [ ] Adopt a tracker: firmware and speed checks, find, pair, set up (save original settings first) including the private tracker channel on your radio and the tag, handshake with an exact Ping; "your tracker" mark only after the handshake; Release tracker restores.
    - [x] v44 (built): encoder for channels (get/set, index + 1), firmware metadata, LoRa preset; 27/27 tests. Read-only check on 7498 (2026-12-01): firmware 2.7.15, LongFast US, channels 0 LongFast (own position off), 1 "LIAG70B", 2 "test", 3-7 free.
    - [x] v44 (built): Adopt sheet (menu > Your trackers > Adopt a tracker) and flow; Release in the same list. Rows run in the order Bluetooth allows with two hops (radio, tag, radio): check radio, find tag, check tag (save its settings), channel key, add to tag, position off on LongFast and exact on MF Trackers, trust radio + tracker role + Calm (one edit, tag restarts), add to radio, test Hunt/Calm/exact Ping. Failure puts things back. Tried on Demo: all 9 rows tick, demo dog becomes your tracker.
    - [x] Adopted the real T1000-E ("Meshtastic test 1", !959fee2) on 2026-12-01. First run: all tag changes landed, but step 9 said "did not take Calm" (read back too early over the mesh) and the clean-up wrongly said the tag was put back (nothing was confirmed). Fixed in v44: every change is re-sent up to 3 times until reading it back matches; clean-up says only what it confirmed. Finished by hand with the fixed code: MF Trackers on 7498 slot 3 (key matches the tag, 7498's own position there off), Hunt confirmed, Calm confirmed, Ping on the tracker channel exact (32 bits, 21 m) once the tag had a GPS fix (indoors after its restart it answered "no response", error 8).
    - [x] Note for Release: the tag's original settings were lost in the first run and rebuilt (role client mute and position settings from the 16:16 read, LongFast precise). Check them when releasing. Covered (2026-12-05): the B2 third try saved the true originals, and Release with them passed on 2026-12-02.
  - [x] Two speeds: Hunt on follow, Calm on unfollow, each confirmed by reading back, retry every 30 s.
    - [x] v45 (2026-12-01, T1000-E with 7498): follow -> "Setting ... to Hunt", confirmed in 35 s; let go -> Calm confirmed 12 s later. Row shows "Calm -> Hunt..." until confirmed ("waiting for your radio" when not connected); the breathing shows the confirmed speed. Retries every 30 s.
    - [x] Design studio, decided 2026-12-01: a heartbeat for Hunt. A tag that is not moving only sends when "broadcast every" comes round (3600 s on the T1000-E, unchanged by Calm/Hunt), so following a sleeping dog knocks "gone silent" after 5 min (seen 6:10:45). Hunt probably needs a short broadcast interval; it is a tuned number. Decided: heartbeat while hunting 1 min (default) or 2 min (setting in Your trackers); Calm 15 min; knock for your trackers after 5 missed beats (5 or 10 min). Spec: `docs/milestone-3.md` part 2, Heartbeat.
    - [x] v48 (built): heartbeat = position broadcast interval, sent with Hunt (1 min default / 2 min) and Calm (15 min), read back; switch "Heartbeat 1 min / 2 min" with its plain line in Menu > Your trackers; changing it while hunting re-sends Hunt; knock wait 10 min only for your tracker in confirmed Hunt with the 2 min heartbeat. Calm with 900 s confirmed on the T1000-E (2026-12-01, 18:48). Tests 29/29.
    - [x] Hunt's 60 s heartbeat accepted by the T1000-E (read back, 2026-12-01 19:13). Heartbeat 1 min test (19:16-19:31, tag lying indoors, followed): positions throughout, longest gap 64 s, no knock, no buzz.
    - [ ] Found: indoors the tag sent about every 20 s, not every 60 s: GPS drift over Hunt's 10 m minimum distance triggers smart position. About 180 sends an hour instead of the spec's 60 (exact re-run: 33 in 15 min, about 130 an hour; gaps mostly 15-20 s). Design studio: fine, or raise Hunt's minimum distance?
    - [x] Heartbeat 2 min test (and tag off: knock about 10 min after the last position). Covered (2026-12-05) by M3 A3 part 2: 2 min heartbeat, tag off, knock exactly 10 min after the last position.
  - [x] v42 (built): breathing dot for your trackers on the radar, bezel and notebook row (Calm one ring 4 s, Hunt two rings 1 s); row says "your tracker" and "Hunt/Calm · age · battery"; Speed on the node sheet. Reduce motion: static ring, thicker for Hunt (checked with Remove animations on). Demo dog counts as your tracker (Hunt when followed).
  - [x] v42 (built): Ping now on every node row and the node sheet (not your own radio): ring fills while waiting, "No answer" after 30 s, 3 min cooldown arc with grey centre, shake + "Ping again in m:ss" during cooldown, "Connect your radio to ping" offline. No buzz. Demo answers in 1.5-4 s. Real ping: second-radio batch.
  - [ ] The way back to Calm: line plus notification until confirmed; after a swipe-away, notification hint and Calm first thing on next start.
    - [x] v47 (built): calm line "Setting X back to Calm..." with a spinner ("waiting for your radio" when not connected); the tracking notification stays up for it and says the same; goes away when Calm is confirmed. "Tracking stopped" after a swipe-away adds "X's tag may still be fast - open Mesh Finder to reset". At start, if a tag still needs Calm, Mesh Finder reconnects to the last radio by itself (found 2026-12-01: after a swipe-away the app never reconnected, so the tag stayed in Hunt).
    - [x] Decided (owner, 2026-12-01): after a swipe-away while following your tracker, reopening resumes following (M2 wins), so the tag stays in Hunt. "Calm first" applies only when you are not following at start.
    - [x] Decided (owner, 2026-12-01): always reconnect to the last radio on start, with safeguards: only the radio you last picked yourself; status "Reconnecting to ..." and the button becomes Cancel; at most 3 tries, then "Could not reach ... Tap Connect radio."; never during the Demo or after you started something yourself. Built in v47.
  - [x] Last spot (part 6, added 2026-12-01): follow with no radio connected; hollow dot at the last heard spot, "no radio" in the same line, leash off and shown off, gate guides to the spot, back to Live on reconnect.
    - v43 (built, on the phone 2026-12-01, radio off): hollow dot on radar and bezel; line "351° N · last heard 4 hr 51 min ago · no radio"; leash ring grey dotted "leash off · no radio" and no leash buzz; gate and gate ticks still on; "At the last spot" within 15 m, no buzz; notification "Last spot - no radio" (no bar); Ping greyed, "Connect your radio"; a node with no position cannot be followed ("No position yet", row says "no position yet").
    - [x] Radio back on (2026-12-01): Live again by itself; the line went back to "heard 2 min ago" with no "no radio".
  - [x] Found 2026-12-05 08:17 (v52, phone connected straight to the T1000-E): following Doggie sent Hunt (get config, then set position with the 60 s heartbeat, twice); the Bluetooth link dropped mid-way ("Not connected to device. Trying again in 30 s."). The owner then followed another node, so the want went back to Calm, which the app believed was already the speed, so nothing was re-sent. If the Hunt write landed, the tag stays fast while the app shows Calm. Check on the tag, then fix: after any unconfirmed speed write, treat the speed as unknown and confirm the wanted one. Fixed 2026-12-05 (v53): a failure after the settings were sent marks the speed "Not confirmed" (counts as possibly fast: calm line and notification stay up) and the wanted speed is always sent again. Tested on the Pixel 8a with a forced Bluetooth fault right after the Hunt write: let go while "Not confirmed", the row read "Not confirmed -> Calm...", Calm confirmed 30 s later.
  - [ ] Run the M3 acceptance tests (in the spec).
- [ ] M4: the direction arc. Spec: `docs/milestone-4.md` (defined 2026-12-01). Build 4th: after M3.
  - [x] Part 0 first (built v54, 2026-12-05; acceptance tests pending) (added 2026-12-01; updated 2026-12-02: old nodes in view keep a faded dot with no name until 1 hour, as built in v49): out-of-view nodes show only their bezel bead; no trail or edge pin for old or far nodes; auto range fits fresh nodes only, ceiling 3 mi (never below leash x 1.08); followed node keeps its hollow dot when old and in range; edge pins parked behind a flag.
  - [ ] Part 0b (added 2026-12-01): All nodes moves into the menu (tall sheet with search; radar shows everyone while open); tabs are only groups plus "+"; search and "New since you last looked" in the group editor; Start tab when there are no groups. Match the proposed side of `prototypes/all-nodes-menu.html`.
  - [x] (built v54) Spread from fix age, speed (3 m/s your trackers, 1.5 m/s others) and distance; followed node only; nothing under 1 degree.
  - [x] (built v54) Band only (Overflow parked); only inside 200 m, fading in from 250 m; damped; information only.
  - [x] (built v54) Map view: the same spread as a faint band on the heading tape (owner picked option A, 2026-12-02). Same fade and damping as the dial; behind one flag. Dial-only (B) is parked.
  - [ ] Run the M4 acceptance tests (in the spec).
- [ ] M5: the last stretch (combined guess and near mode). Spec: `docs/milestone-5.md` (defined 2026-12-01). Build 5th: after M4. Do not start until the owner has done the nRF Connect test; if it is not done, stop and ask.
  - [ ] Bench: does the T1000-E advertise Bluetooth while nothing is connected? (decides near mode; GPS-only otherwise)
  - [ ] Combined guess (particle filter: GPS + Bluetooth + your steps and heading), offline, tunable numbers.
  - [ ] Gate by distance as the default (full ring within 10 m with hold; buzz rests when wide); Fixed stays as a setting.
  - [ ] Outer band from 200 m with damping; bead with hold times; GPS dot and ripple; full ring hides the bezel dot and swells the band on fixes; radar dot always.
  - [ ] Near mode on/off automatically by Bluetooth.
  - [ ] Run the M5 acceptance tests (in the spec).
- [x] M6 owner feedback round 1 (2026-12-02, on `prototypes/radio-sheet.html`). Right: the speed control is fun and makes sense; the chosen settings are simple and complete; channel management in this sheet; Scan QR / Show QR should become a core, pleasant part (the app is used by sharing). To change (next prototype, v2):
  - Pin lock on the speed dial and slider (owner idea): pull the pin from its notch to the hole ring to unlock, drag to choose, let go and it drops heavy into a hole (stages the change). No bounce, no vibration. Sheet scroll freezes while the pin is out.
  - Value readout above the control, never under the thumb; letting go of the ring does nothing; the tray rises as a slim bar, not over the dial.
  - Channel removal more deliberate: prototype A slide-to-remove, B fraying pull, C two-tap arm; all show "Only place you hear ..." first and keep the 8 s Undo.
  - First setup for a new radio (region not set): pair, check firmware and battery, region, name, join friends by QR or "I'm the first", done shows your QR.
  - Remove primary-channel rename from the sheet (the name sets the frequency slot); primary changes only via QR Replace all.
  - Decided (owner, 2026-12-02: "go with your suggestions"): speed and region live under a folded Advanced section, pin-locked; normal changes come from setup and friends' QRs. Firmware: setup checks the version (2.7.1 or newer) and battery, never updates; old firmware points to the Meshtastic app. Primary rename removed.
  - [x] v2 tried by the owner (2026-12-02). Right: small plain explanations of advanced settings; the first setup walk-through. Decided: the speed control is the pin slider (dial parked). Changes for v3:
    - Every radio-wide option, name included, moves into Advanced.
    - Moving the speed slider shows a bubble under it, "tap to change", which opens the key turn. Touching anything else snaps the slider back to the current speed and removes the bubble. (Same for region.) This replaces the bottom tray.
    - Slider feel: resistance when picking the pin up, acceleration when it drops.
    - Fray is the channel-removal gesture (slide A and two-tap C parked): the row is tied to a post by cords; hold, then drag the row away and the cords snap one by one.
    - Advanced gets a radio check (read only), "Back to last working settings" and "Reset radio to new".
  - [x] v3 tried by the owner (2026-12-02). Right: the speed pin's weight (sticky pick-up, accelerating drop) took it from good to great; the speech-bubble window (now design rule 3.8, use sparingly); the explanations in Advanced. Changes for v4: name back on the main sheet (it doesn't affect channels, and changing it in groups is fun); channel removal uses the lead-snap language instead of fraying.
  - [x] v4 approved by the owner (2026-12-02). Final design written into `docs/milestone-6.md`. Deck may build M6 in its turn (after M5).
  - [x] v2 prototype built: `prototypes/radio-sheet-v2.html` (v1 kept). Owner to try: pin dial vs pin slider, removal A/B/C, first setup (Radio: New / old firmware / low battery).
- [x] M6 design studio first (2026-12-02): prototype built (`prototypes/radio-sheet.html`, speed control A dial vs B slider); waiting on the owner. Original note: prototype the whole Your radio sheet (name, region, speed dial with detents, channels, QR, staged tray) beside the existing key prototype. Deck: do not start M6 until this is ticked.
- [ ] M6: your radio (field-kit settings and first setup). Spec: `docs/milestone-6.md` (final 2026-12-02), feel reference `prototypes/radio-sheet-v4.html`. Build next (owner, 2026-12-05: ahead of M4's remaining items and M5; reuses M3's encoder and adopted trackers).
  - [x] Owner reminder (2026-12-05): work from today's handoff on first setup and the Your radio sheet next, after the M3 tests. Order change confirmed by the owner 2026-12-05 ("m6 first").
  - [ ] Encoder additions: set_owner, set_config (LoRa), set_channel, begin/commit edit, factory_reset_config (never factory_reset_device), ChannelSet for the QR link, with round-trip tests.
    - [x] Built v55 (2026-12-05): set_owner, set_config, set_channel and begin/commit were already in from M3; added factory_reset_config (99; device wipe 94 left out of the encoder and tested), LoRa region and speed change keeping every other field, ChannelSet link encode and decode (base64url, padded or not, `?add=true`). 51/51 tests.
    - [ ] Owner: paste one channel link from the Meshtastic app (Channels, Share, copy link) so the round-trip test uses a real link. The default-channel test link is recalled, not checked.
  - [ ] "Your radio" sheet: Share plates first, name (byte bars), channel list with "only here" names, read-only info, folded Advanced with plain explanations.
  - [ ] Speed pin slider (sticky pick-up, accelerating drop; numbers in the spec) and region picker, each opening the change bubble.
  - [ ] Change bubble (rule 3.8): Now vs New, friends-left-behind line, the key; touching elsewhere snaps back. No vibration.
  - [ ] Channel removal with the lead snap (reuse the follow slide's constants); primary and MF Trackers refuse with a reason.
  - [ ] Moving together: trackers first (stop if no answer), one-restart batch, 2 min listen, automatic switch-back, "Look for Rex on new settings"; no-tracker "Go back" plate for 10 min; save "last working settings" before every key turn.
  - [ ] QR: Show (pick channels, standard Meshtastic link) and Scan (camera plus paste); Add by default, a different speed or Replace all goes through the bubble. Check BarcodeDetector in the Pixel 8a WebView first. Checked 2026-12-05: present, qr_code supported (WebView Chrome 158); no decoder needed.
  - [ ] Advanced: Check my radio (read only), Back to last working settings, Reset radio to new (config reset, then setup, tracker channel added back).
  - [ ] First setup for a new radio: pair, check (firmware 2.7.1+, battery), region from the phone, name, join by QR / I'm the first / skip, done with your QR.
  - [ ] Hunting lock: key greyed with "Finish the search first"; recovery plate still allowed.
  - [ ] Run the M6 acceptance tests (in the spec).
- [x] M7 design decided (2026-12-02): Adaptive spacing (12 px rule, 2 to 50 m), Earth/Stone/Slate, contrast numbers, trail above lines, 40% old nodes kept, labels on. Written into `docs/milestone-7.md`; design rule 2.9 added. Deck may build M7 in its turn.
- [x] M7 owner feedback (2026-12-02): 2 m lines read well at 800 m and 5 m lines at 1.5 km, even while shaking; more line detail is fine because the lines are muted; trail reads best above the lines; colors: one warm (Earth), one neutral (Stone), one cool (Slate), affecting only the map base and lines, not the UI. Grayscale rule: contrast is hierarchy (map lines quiet, trail and nodes strongest, old nodes fading). Still to settle: adaptive threshold (prototype uses 12 px), old-node fade floor, final palette values.
- [x] M7 design studio first (2026-12-02): prototype built (`prototypes/terrain-lines.html`); waiting on the owner to try it and pick spacing, color and label rules. Original note: prototype the topo lines (spacing options on gentle ground, index lines, calm colors, trail over the lines, light and dark) before the Deck builds. Deck: do not start M7 until this is ticked.
- [ ] M7: offline terrain. Spec: `docs/milestone-7.md` (defined 2026-12-01). Build 7th, last.
  - [ ] Build the Wisconsin region pack (30 m heights) and report its real size to the owner before integrating.
  - [ ] Topo lines in the map view (adaptive interval, index lines, a few labels), coverage edge hatched "no terrain data".
  - [ ] Heights: your elevation on the You sheet; "+40 m" relative heights on node rows and sheets; approximate, none outside coverage.
  - [ ] Safeguards: checksums on first start, finder works without the pack, never buzzes.
  - [ ] Run the M7 acceptance tests (in the spec).

## When the MeshTracker X1 arrives (later, owner 2026-12-01)

- [ ] Radio test: connect, gate and leash buzzes.
- [ ] Bench tests: fixed interval under 15 s; GPS wander; battery in Hunt; buzzer on message; barometer altitude in position packets; Bluetooth signal at distance.

- [ ] M8 (final milestone, added by the owner 2026-12-02): first-time app welcome: setup, test and walk-through, once. Placeholder spec: `docs/milestone-8.md`. Define in the design studio after M7.

## Parked

- Emoji icon from the radio's name (owner, 2026-12-02): an emoji at the start of the long name becomes your icon on friends' maps. A separate "Icon" option in Your radio writes it into the name, so other Meshtastic apps just see it as part of the name. For later.
- Speech bubbles above friends' nodes on the map for canned messages or emoji (owner, 2026-12-02; rule 3.8). For later.
- Fray (three strands) for removing a channel: parked 2026-12-02 for the lead snap; prototype kept in `prototypes/radio-sheet-v3.html`.

- Owner redraws the small app icon (status bar and themed) once every milestone is finished (2026-12-01).

- Android 16 progress-style tracking notification (M2 step 4 option 1): Android draws the bar; no end mark or "you" label, Android 16 only. Owner picked the drawn bar.

Every parked idea comes back in the Mesh Finder Lab build eventually (owner, 2026-12-01): a place to play with them and try combinations.

- Direction arc Overflow style (parked 2026-12-01: the gate now means distance). Painted ring and settling bead displays; pie-style gate fill. Noticing a dog sitting still to tighten faster.
- Hold to beep the tag (near mode), and opt-in Geiger ticks for warmer/colder.
- Fog circle, breadcrumb dots with heading chevron, Ping hint when the fog is big (shelved 2026-12-01: today's fading trail and dot read better on a shaky phone while moving).
- Terrain extras: faint topo lines behind the radar, hillshading, more region packs (CO/UT/MT) in later app versions.
- "Mesh Finder Lab": a second build of the same project (not a fork) for untested and backburner ideas, way later, once the main app is where the owner likes it. First candidate inside it: a simplified chat test. Full Meshtastic settings parity also only ever goes there.
- Things nearby (owner likes it; on hold 2026-12-01 to focus on the milestones): plain Bluetooth beacons with fixed IDs on keys and packs, warmer/colder, reusing M5. Candidates: Minew E8 (keys), Blue Charm BC04P, RuuviTag Pro 2in1 (packs). Never AirTag/Pebblebee/Find Hub.
- Claude as a model inside Android Studio's built-in chat (needs a pay-per-use API key).
- Separate dog lane; LR2021 FLRC fast mode; custom firmware with self-expiring fast mode.
- Dog-compass handheld; tape-measure antenna direction finding; UWB.
- Lock-screen radar overlay; Android Live Update chip; Stop button that needs unlocking; leash anchored to a spot.
- Native watcher so tracking survives a swipe-away (M2 option A, parked 2026-12-01).
- Pull the bead off the bezel, with a node-colored thread that thins before it snaps (owner loves it; removed as an option 2026-12-01, kept for later).
- Beacon motion alerts ("your pack is being moved"), must follow visible-means-armed.
- Companion messaging app (owner idea, tabled 2026-12-01 for later): one inbox with tabs for texts, Meshtastic, Discord and more. Starting leanings, not decided: a separate app that shares Mesh Finder's radio link (only one app can hold the radio's Bluetooth at a time); texts and Discord through a notification mirror (no logins, offline, no history). Known walls: Discord bans self-bots on personal accounts; reading SMS needs the app to be the default SMS app. Beeper is the existing online version to compare against.
- Edge pins with chevrons for off-view nodes (removed by M4 part 0, 2026-12-01; code behind a flag).
- Radio sheet extras (M6, parked 2026-12-01): hop limit and transmit power; "Ask each time" and "Match Meshtastic" QR behaviors; hold-a-plate and lever gestures for applying; writing the channel link to an NFC tag.
- Always-watch leash (`prototypes/watch-leash.html`); drag handle on the leash ring; the fun spring on the bezel unroll (`prototypes/unroll.html`); by-distance gate.

## Done

### Milestone 1 history (2026-11-30)

- [x] Commit this starter kit to the `mesh-finder-android` repo and push.
- [x] Clone the repo on the Steam Deck (2026-11-30, at ~/AndroidStudioProjects/mesh-finder-android). Opening in Android Studio is milestone 1 step 1.
- [x] Install the Claude Code plugin in Android Studio and test it (select lines, ask about them).
- [x] Phone: turn on USB debugging (Pixel 8a, installs over USB since 2026-11-30).
- [x] Get a USB-C hub for the Steam Deck (charge while the phone is plugged in). Done 2026-12-01.
- [x] Confirm the approach: hybrid Capacitor chosen (2026-11-30). App id `io.github.tbohell.meshfinder`, app name `Mesh Finder`.
- [ ] Milestone 1 (see `docs/milestone-1.md`).
  - [x] Install Node.js 26 LTS on the Deck (in ~/.local, no system changes).
  - [x] Scaffold Capacitor 9 (`webDir: web`), add Android platform; debug APK builds from the command line.
  - [x] Plugins: bluetooth-le 8.4.0, geolocation 8.2.6, keep-awake 8.0.1. Haptics held back until `navigator.vibrate` is tested.
  - [x] Manifest: VIBRATE added; Bluetooth scan/connect and location come from the plugins.
  - [x] Open `android/` in Android Studio once and let Gradle sync (2026-11-30, synced in about 1 min, no issues).
  - [x] Bluetooth adapter in `web/index.html` as v31: one radio link, Web Bluetooth in Chrome, BLE plugin in the app. Passes a fake-radio test (connect, sync, reconnect, disconnect) for both. v30 tagged as backup.
  - [x] Test the v31 Bluetooth adapter on the phone (2026-11-30, Pixel 8a + T1000-E): finds the radio, connects, syncs stored nodes. Note: the Meshtastic app must be disconnected first.
  - [x] Fix: reconnect gave up too early (each failed try counted twice). One retry at a time now; still 5 tries, 2 s steps.
  - [x] "No radio found" hint in the picker and the menu.
  - [x] Retest reconnect on the phone (2026-11-30): radio off about 16 s, reconnected on try 2, one try at a time.
  - [ ] Repeat the radio tests with the MeshTracker X1.
  - [-] Dropped (owner, 2026-12-01): check v31 still connects in Chrome on Android (Web Bluetooth path). Chrome is disabled on the Pixel; the app is the target.
  - [x] GPS through the plugin when native: not needed, WebView GPS works (keep-awake: see below).
  - [x] On the phone: Demo, compass and buzz patterns work inside the WebView (2026-11-30). No haptics plugin needed.
  - [x] Phone GPS works inside the WebView (fix about +-18 to 25 m). No geolocation plugin needed so far.
  - [x] v33: tap the radar centre for a "You" sheet: position, accuracy, fix age, source, Copy coordinates. Tested on the Pixel 8a; fits 360/390/412 widths.
  - [x] Keep-awake: the screen stays on while tracking in the app (checked on the Pixel 8a, 2026-11-30).
  - [x] v34 (built, on the phone): coordinate formats in Menu -> Coordinates (decimal, deg min, deg min sec, MGRS/USNG); the You sheet and Copy use the choice. MGRS checked against an independent method to under 1 mm.
  - [x] v34: radio card at the top of the menu (status, name, Bluetooth signal, radio battery, nodes, last data, one Connect/Disconnect button, Demo as a link); signal-bar status icon on the menu button (green on, amber connecting/reconnecting with pulsing bars, grey off).
  - [x] Test the v34 radio card while connected to the T1000-E (2026-11-30): works.
  - [x] v35 (built, on the phone): radios are listed inside the menu's radio card (name, bars, dBm, strongest first); tap one to connect; the menu stays open. Chrome keeps its own chooser.
  - [x] v35 fix: during Connecting/Syncing the button says Cancel (it said "Connect radio" but disconnected). Syncing is amber until the node list is in. Cancel stops the connect at any step.
  - [x] v35: no status mark on the menu button (bars, then a dot, both felt crowded). The active tab's status stripe flashes amber while looking/connecting/syncing, steady green when connected, grey when off; dimmed instead of flashing under reduce-motion.
  - [x] v35: no orange focus ring after touch (closing a sheet handed focus back to the menu button); rings still show for keyboard users.
  - [x] Try v35 on the phone, then commit and push.
  - [x] v36: sheets (menu, You, node, group) start below the phone's status bar in the app (safe area; no change in a browser tab).
  - [x] v36: native buzzes in the app (BuzzPlugin, Android waveform, usage ALARM). The WebView's navigator.vibrate is ignored until the first tap after a restart, so a leash alert after a restart could stay silent. Chrome still uses navigator.vibrate. Tested: buzzes reach the motor with no tap after a fresh start. Owner decision: keep buzzes on in silent mode and Do Not Disturb.
  - [x] Install on the phone over USB and run the acceptance checklist (2026-11-30, Pixel 8a; results below).
  - Acceptance results:
    - [x] Installs and opens to the v30 notebook; Demo works; compass and phone GPS work; screen stays awake.
    - [x] Real radio (T1000-E): connects, nodes appear, reconnects by itself after radio off/on.
    - [x] Buzz patterns feel right (owner, on the phone).
    - [x] Light and dark at 360x640, 390x844, 412x915: no sideways scroll, compass and menu card fit, 46 px buttons.
    - [x] No buzz for any UI action: all 5 buzz calls are inside tracking and need a followed node; 15 UI actions on the phone gave 0 vibrations.
    - [-] Dropped (owner, 2026-12-01): same web/index.html in Chrome on Android. Chrome is disabled on the Pixel (Firefox has no Web Bluetooth).
    - [ ] MeshTracker X1: connect, gate/leash buzzes (needs the X1).

