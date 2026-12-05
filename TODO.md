# Still to do

Shared by the claude.ai chat and Claude Code in Android Studio. Tick items off, add new ones, and move dropped ideas to Parked instead of deleting them.

**How we work (owner, 2026-12-01):** big-picture design happens in the claude.ai chat (the design studio). Once a milestone is defined there, Claude Code works through it here step by step. When the items below run out, stop and tell the owner to come back to the design studio. Do not invent new work or start an undefined milestone.

## Now: define the next milestones (design studio)

- [ ] Rewrite-from-scratch review of v31-v36.

- [ ] Optional: is about 80 s from losing your own radio to the knock acceptable? (5 tries, each waits for a connect timeout; retry count and gaps unchanged.)

## Hardware and decisions (T1000-E is the dog tag for now)

- [ ] Second-radio test batch (owner's plan, 2026-12-01: run near the end, in one go). First the owner finds the other node and puts it on the same channel as the T1000-E. Then run M2's leash walk (H), dog gone silent (G) and 1 h battery drop (I), plus any later second-radio tests. Also M3 group C (owner, 2026-12-02: later): all 8 channel slots full, a tag on another speed preset, a second tracker, adopting the same tag twice, emoji and very long names in Adopt.

- [ ] Bench-test the T1000-E: fixed interval under 15 s with smart position off; GPS wander over 5 min; battery drop after 1 h at the fastest rate; buzzer sounds when a message arrives; Bluetooth signal with nRF Connect at 5, 20, 50, 80, 125 m.
- [ ] Sketch a collar mount that covers or shields the T1000-E's button.

## Small stuff

- [ ] App icon (owner OK, 2026-12-01). Files in `assets/logo/`:
  - Launcher (adaptive): foreground = the logo (see the v2 note below) scaled so the whole mark sits inside the 72 dp visible circle (it already fits; see `logo-size-check.png`); background = solid navy #0C2A3C (sampled from the logo). Regenerate all mipmap densities (Android Studio: Image Asset).
  - **New logo (owner, 2026-12-02): `assets/logo/mesh-finder-logo-v2-1024.png` replaces v1** (v1 parked in `assets/logo/parked/mesh-tracker-logo-1024-v1.png`). Use it for the launcher icon in place of v1: textured navy background with a green M and a blue swoosh. The swoosh reaches near the left and right edges, so scale the foreground until the whole mark sits inside the 72 dp visible circle (check with a preview like `logo-size-check.png`), and take the background colour from the new image. Smaller icons still use the traced M until the owner redraws them.
  - Done so far: 2 items, in `docs/done-log.md`.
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
  - Done so far: 1 item, in `docs/done-log.md`.
- [ ] Owner request (2026-12-01, on a walk): trail smoothing. **Decided: Thin + avg + round** (owner, 2026-12-01; feel reference `prototypes/trail-smoothing.html`, the green-bordered card). Hunt makes so many points the raw trail turns to scribble; in 300 simulated walks this cut the fake wiggle from +44% (typical GPS) and +91% (forest) to under 10%, while staying within about 1 m of raw for accuracy.
  - **Thin:** keep a fix only if it is 15 m or more from the last kept one (about 2.5x GPS wobble). The first fix and the newest fix are always kept.
  - **Average:** each kept point becomes (previous + 2 x itself + next) / 4. Never a trailing average (that lags about 20 m behind the dog). First and last points are not moved.
  - **Round:** 2 passes of corner cutting (Chaikin: new points at 1/4 and 3/4 along each segment), ends kept.
  - Display only: raw fixes stay saved; the leash, gate, distance and Last spot use the real dot. The trail's end always meets the dot exactly.
  - Works per trail piece: the impossible-jump rule above breaks or resets the trail first, and each piece is smoothed on its own (never across a break).
  - All nodes, radar and map view. The fading by age stays as it is.
  - Tests: match the prototype's look on Demo; a sniffing stop (dog still for 5 min) shows as one point, not a knot; a sharp turn after a long straight still reads as a turn; the end of the trail sits on the dot at every update; 15 m is Claude's pick, tell the owner before changing.
  - Done so far: 1 item, in `docs/done-log.md`.
- [ ] Owner screenshot (2026-12-01): a long press on the Edit button selected its text and opened Android's Copy / Share bar. No UI text should be selectable: `user-select: none` (and `-webkit-touch-callout: none`) on everything except text fields. Check buttons, tabs, rows, the node line under the radar.
  - Done so far: 1 item, in `docs/done-log.md`.
- [ ] Before sharing the app with friends: remove the INTERNET permission Capacitor adds by default (offline-only rule; nothing uses it). Check the app still loads.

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
  - Done so far: 4 items, in `docs/done-log.md`.
  - [ ] Part 0b (added 2026-12-01): All nodes moves into the menu (tall sheet with search; radar shows everyone while open); tabs are only groups plus "+"; search and "New since you last looked" in the group editor; Start tab when there are no groups. Match the proposed side of `prototypes/all-nodes-menu.html`.
  - [ ] Run the M4 acceptance tests (in the spec).
- [ ] M5: the last stretch (combined guess and near mode). Spec: `docs/milestone-5.md` (defined 2026-12-01). Build 5th: after M4. Do not start until the owner has done the nRF Connect test; if it is not done, stop and ask.
  - [ ] Bench: does the T1000-E advertise Bluetooth while nothing is connected? (decides near mode; GPS-only otherwise)
  - [ ] Combined guess (particle filter: GPS + Bluetooth + your steps and heading), offline, tunable numbers.
  - [ ] Gate by distance as the default (full ring within 10 m with hold; buzz rests when wide); Fixed stays as a setting.
  - [ ] Outer band from 200 m with damping; bead with hold times; GPS dot and ripple; full ring hides the bezel dot and swells the band on fixes; radar dot always.
  - [ ] Near mode on/off automatically by Bluetooth.
  - [ ] Run the M5 acceptance tests (in the spec).
- [ ] M6: your radio (field-kit settings and first setup). Spec: `docs/milestone-6.md` (final 2026-12-02), feel reference `prototypes/radio-sheet-v4.html`. Build next (owner, 2026-12-05: ahead of M4's remaining items and M5; reuses M3's encoder and adopted trackers).
  - Done so far: 1 item, in `docs/done-log.md`.
  - [ ] Encoder additions: set_owner, set_config (LoRa), set_channel, begin/commit edit, factory_reset_config (never factory_reset_device), ChannelSet for the QR link, with round-trip tests.
    - Done so far: 1 item, in `docs/done-log.md`.
    - [ ] Owner: paste one channel link from the Meshtastic app (Channels, Share, copy link) so the round-trip test uses a real link. The default-channel test link is recalled, not checked.
  - [ ] (step 1 built v56, 2026-12-05: read-only sheet plus name Save/Undo, checked on the Pixel 8a with 7498; Share plates greyed until QR) "Your radio" sheet: Share plates first, name (byte bars), channel list with "only here" names, read-only info, folded Advanced with plain explanations.
  - [ ] Speed pin slider (sticky pick-up, accelerating drop; numbers in the spec) and region picker, each opening the change bubble.
  - [ ] Change bubble (rule 3.8): Now vs New, friends-left-behind line, the key; touching elsewhere snaps back. No vibration.
  - [ ] Channel removal with the lead snap (reuse the follow slide's constants); primary and MF Trackers refuse with a reason.
  - [ ] Moving together: trackers first (stop if no answer), one-restart batch, 2 min listen, automatic switch-back, "Look for Rex on new settings"; no-tracker "Go back" plate for 10 min; save "last working settings" before every key turn.
  - [ ] QR: Show (pick channels, standard Meshtastic link) and Scan (camera plus paste); Add by default, a different speed or Replace all goes through the bubble. Check BarcodeDetector in the Pixel 8a WebView first. Checked 2026-12-05: present, qr_code supported (WebView Chrome 158); no decoder needed.
  - [ ] Advanced: Check my radio (read only), Back to last working settings, Reset radio to new (config reset, then setup, tracker channel added back).
  - [ ] First setup for a new radio: pair, check (firmware 2.7.1+, battery), region from the phone, name, join by QR / I'm the first / skip, done with your QR.
  - [ ] Hunting lock: key greyed with "Finish the search first"; recovery plate still allowed.
  - [ ] Run the M6 acceptance tests (in the spec).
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

- [ ] Milestone 1 (see `docs/milestone-1.md`).
  - Done so far: 27 items, in `docs/done-log.md`.
  - [ ] Repeat the radio tests with the MeshTracker X1.
  - Acceptance results:
    - Done so far: 6 items, in `docs/done-log.md`.
    - [ ] MeshTracker X1: connect, gate/leash buzzes (needs the X1).

