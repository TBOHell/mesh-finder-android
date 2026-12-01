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
- [x] Build order picked (2026-12-01): M2, lead snap, M3, then M4, M5, M6, M7 (dog-finding first). The nRF Connect Bluetooth test must be done before M5 starts.
- [ ] Rewrite-from-scratch review of v31-v36.

- [ ] Optional: is about 80 s from losing your own radio to the knock acceptable? (5 tries, each waits for a connect timeout; retry count and gaps unchanged.)

## Hardware and decisions (T1000-E is the dog tag for now)

- [ ] Second-radio test batch (owner's plan, 2026-12-01: run near the end, in one go). First the owner finds the other node and puts it on the same channel as the T1000-E. Then run M2's leash walk (H), dog gone silent (G) and 1 h battery drop (I), plus any later second-radio tests.

- [ ] Option A (main mesh, recommended) vs Option B (separate dog lane).
- [ ] Bench-test the T1000-E: fixed interval under 15 s with smart position off; GPS wander over 5 min; battery drop after 1 h at the fastest rate; buzzer sounds when a message arrives; Bluetooth signal with nRF Connect at 5, 20, 50, 80, 125 m.
- [ ] Sketch a collar mount that covers or shields the T1000-E's button.

## Small stuff

- [x] Get a USB-C hub for the Steam Deck (charge while the phone is plugged in). Done 2026-12-01.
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
    - [x] Own radio off (2026-12-01, v39, following, phone locked): dropped 3:46:35, notification "Radio lost - reconnecting", 5 tries, gave up 3:47:55 with the knock (alarm), notification "Radio lost". 80 s, same as v38.
    - Moved to the second-radio batch (owner, 2026-12-01): leash walk (H), dog gone silent (G), 1 h battery drop (I).
  - [x] v40: the knock means one thing (owner, 2026-12-01): a node you could hear went quiet while you follow it. Following a node that is already quiet, or connecting the radio while following one, no longer knocks (it did in v39). Simulated: old node no knock; knock 5 min after last heard; again after heard and quiet again. On the phone: followed CRARY silo (last heard months ago) with the radio connected, no knock.
- [ ] Lead snap (after M2): build `docs/lead-snap.md`. Stretch-and-snap replaces the fill; kickback snap on release; resistance past 60%; stress whitening past 78%; bead option removed from the menu (code kept behind a flag); check whitening on light node colors.
  - [x] v41 (built, on the phone 2026-12-01): the slide's fill is now a lead in the node's color: 22 px thick at rest, 1.5 px at the end; 1:1 to 60%, then pulls back; pale streak from 78%; snaps when let go at 88% or more (kickback 0.75x, jolt), then stop following with the 8 s Undo. Let go earlier: springs back. Keyboard: 4 x ArrowRight snaps. No vibration. Bead menu hidden behind BEAD_RELEASE (parked); a saved 'bead' acts as the slide.
  - [x] Checked on the Pixel 8a (412 px): measured thickness and streak match the spec at 30/60/80/90/100%; let go at 86%: still following; snap, then Undo gives a fresh thick lead; keyboard snap; snap still lets go when frames stall (screen off).
  - [x] Owner felt it on the phone (2026-12-01): "feels and looks good". Light theme + yellow node: the white streak is faint but kept as is (owner did not want the darker-tint fallback).
