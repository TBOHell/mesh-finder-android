# Milestone 3: your tracker, fast when it counts

Defined with the owner in the design studio, 2026-12-01. Build after M2 and the lead snap.

## Goal

When you follow your own tracker (the dog's T1000-E), Mesh Finder switches it to fast updates by itself, switches it back when you stop, and never leaves it fast without you seeing that. Setting a tracker up happens inside Mesh Finder ("Adopt a tracker"), so the Meshtastic app is not needed.

Five parts: **Adopt a tracker**, **two speeds**, **Ping now**, **the way back to Calm**, **Last spot** (added 2026-12-01).

## Owner decisions (2026-12-01)

1. **Two speeds**: Calm and Hunt. (The earlier 3-step plan with "Follow" is dropped: with a 15 s firmware floor the middle step gained little, and fewer radio changes means fewer chances to fail.)
2. **Hunt starts automatically** when you follow one of your own trackers; Calm returns when you stop following.
3. **A fast tag shows itself**: the node's dot "breathes" (slow for Calm, quick for Hunt) and its row says "Hunt".
4. **Ping now** on every node's row and sheet, friends' nodes included. Ring fills while waiting, then a cooldown arc. No buzz.
5. **App closed while the tag is in Hunt** (swipe-away, M2 option B): the warning is the "Tracking stopped" notification's title, "Rex's tag may still be fast", text "Tracking stopped: app was closed. Tap to set it back." (owner, 2026-12-09: a collapsed notification shows one line; check a long name never cuts "fast"), and the next app start sets it back to Calm first thing.
6. **Field kit, not full Meshtastic**: only the settings this needs. No fork. Wi-Fi, MQTT, display and extra modules stay out (offline rule). Full parity and chat are parked for a far-later "Lab" build.
7. **Last spot** (added 2026-12-01): you can follow a node with no radio connected. The app is honest that it is following a memory, not the dog: hollow dot at the last heard spot, leash off and shown as off, gate still guides you there.

## 1. Adopt a tracker (one guided flow, once per tag)

```
0 CHECK     your radio's firmware is 2.7.1 or newer (needed for live position on a private channel);
            if not, say so plainly and stop before changing anything
1 FIND      hold the tag near the phone; trackers nearby listed strongest first; tap yours
2 PAIR      Android asks for the tag's Bluetooth pairing PIN, once
            then check the tag's firmware (2.7.1+) and that its speed preset matches your radio;
            if either is wrong, say so plainly and stop (nothing changed yet)
3 SET UP    save the tag's current settings first, then:
            a. tracker channel on YOUR radio (skip if it already has it: second tracker)
            b. the same tracker channel on the tag
            c. tag's position: off on LongFast (primary), exact on the tracker channel
            d. trust your radio (admin key = your radio's public key) - tracker role - Calm speed
            e. name and color - button (only what the firmware lets you turn off)
            a ring fills as each setting lands
4 HANDSHAKE back on your radio: send Hunt, then Calm, over the mesh, then a Ping on the tracker
            channel. All confirmed and the Ping comes back exact -> "your tracker" mark.
UNDO        "Release tracker" restores the tag's saved settings (admin key last) and removes the
            tracker channel from your radio only if no other adopted tracker uses it.
```

- The "your tracker" mark appears only after a real round trip worked. A node without it is never changed by Mesh Finder.
- The flow lives on a tall sheet (forms on sheets). Every step shows progress; any failure says plainly what to try, and nothing is left half-set: if step 3 fails, restore the saved settings.
- Your radio and the tag: if Android can hold both Bluetooth connections, keep both; if not, step away from your radio for the adoption and reconnect automatically in step 4. Either way the owner just follows the flow.
- Store per adopted tracker: node number, name, color, saved original settings, adopted date.

### The tracker channel (added 2026-12-01, owner: yes)

Why: positions on LongFast can be rounded (the second radio saw a grid about 700 m wide), and Meshtastic 2.8 no longer sends precise positions on public (known-key) channels at all. A private secondary channel keeps the dog's position exact through firmware updates, and keeps it off the public mesh (where it would also reveal home, where the dog sleeps).

```
  Tag -- LongFast (primary, public): chat and mesh as before, position OFF
     \-- "MF Trackers" (secondary, private key): position EXACT (32 bits), live updates
  Your radio: gets "MF Trackers" too (same name, same key, any free slot)
```

| Part | Value |
|---|---|
| Name | "MF Trackers" (one channel for all your trackers; the X1 joins the same one) |
| Key | random 256-bit, made on the phone once, stored with the adopted trackers |
| Role | secondary; the primary channel (LongFast) and the speed preset are never touched, so nothing splits from the mesh and no key-turn is needed |
| Tag position | precision 0 on the primary, 32 on "MF Trackers" (firmware sends live position on one channel only) |
| Your radio's own position | unchanged |
| Free slot | if your radio or the tag has all 8 channels in use: plain message ("No free channel on your radio - remove one in the Meshtastic app"), stop, nothing changed |
| Already there | a second tracker reuses the existing channel and key |
| Tag on another speed (owner, 2026-12-09) | the tag is matched to your speed and frequency slot over Bluetooth (it is in your hand, so it cannot be stranded) and the row says so: "Rex's tag was on Medium Fast; set to Long Fast like your radio". The old speed and slot are saved with its other original settings. Release of a speed-matched tag asks you to hold it near the phone and puts everything back over Bluetooth in one checked edit; over the mesh the old speed can't go back (your key must come off last), so the mesh Release stays as a fallback that leaves the tag on your speed and says so (owner, 2026-12-09). Your radio never moves. A different region stops with a plain button to set the tag to yours. The Test row proves they hear each other |
| Sharing | not shared by default. M6 "Show QR" leaves it out unless you tick it; a friend you share it with sees the dog exactly |
| Ping | always sent on the tracker channel (a position sent back directly is clamped to the channel it was asked on) |

Steps in the field set-up, as the owner sees them on the Adopt sheet (each a row with a filling ring, ticked when it lands):

1. "Checking your radio" (firmware 2.7.1+, free channel slot)
2. "Checking the tag" (firmware 2.7.1+, same speed as your radio, free channel slot)
3. "Making your private tracker channel" (only the first time; a second tracker says "Using your tracker channel")
4. "Adding it to your radio"
5. "Adding it to the tag"
6. "Moving the tag's position to the private channel" (off on LongFast, exact on the tracker channel)
7. "Trusting your radio" (admin key) and the rest of step 3
8. "Test: Hunt, Calm, Ping" (the ping must come back exact, not rounded)

Any failure: the plain reason, the saved settings go back on the tag, and a channel added to your radio in this run is removed again if no tracker uses it.

## 2. Two speeds (set remotely on your trackers only)

| | Calm (not following) | Hunt (following) |
|---|---|---|
| Smart position | on | on |
| Minimum interval | 60 s | 15 s (firmware floor) |
| Minimum distance | 25 m | 25 m (was 10 m; owner, 2026-12-09: GPS drift indoors sent about 130 an hour; near mode does the close work) |
| Heartbeat (broadcast every, even when still) | 15 min | **1 min (default) or 2 min** (setting) |
| GPS update | to match | to match |
| Hop limit | unchanged (3) | unchanged (3) |

Hop limit stays the same in both: with only two speeds, Hunt also covers a dog that is far away, where relays matter.

### Heartbeat (added 2026-12-01, owner)

Why: smart position only sends when the tag moves. A sleeping dog sent nothing until the hourly broadcast came round, so following it knocked "gone silent" after 5 min (false alarm, seen on the T1000-E). The heartbeat is the firmware's position broadcast interval, set by Hunt and Calm like the other values.

| Setting: Heartbeat while hunting | 1 min (default) | 2 min |
|---|---|---|
| Still dog sends | every minute | every 2 min |
| Gone-silent knock for your trackers | after 5 min of nothing (5 missed beats; today's tuned value) | after 10 min (5 missed beats) |
| Radio use while still | about 60 sends an hour | about 30 an hour |

- Lives in Menu > Your trackers, as a two-position switch with a detent (not a number box). Under it, one plain line that changes with it: "Still dog checks in every minute. Warns after 5 min of silence." / "...every 2 min. Warns after 10 min of silence." Safest (1 min) is the default.
- Changing it while hunting re-sends Hunt (same read-back and 30 s retry). The knock wait switches only once the tag confirms the new heartbeat.
- Calm heartbeat is 15 min with either choice, so a dog at home never shows as "hours ago".
- The 10 min knock wait applies only to your own trackers with the 2 min heartbeat; friends' nodes keep 5 min.
- Check on the T1000-E that the firmware accepts 60 s on the tracker channel (read it back); if it clamps to a higher number, report it to the owner before going on.

- Follow one of your trackers -> send Hunt. Stop following (lead snap) -> send Calm.
- Each change is confirmed by reading the setting back. Until confirmed, retry every 30 s while the app runs.
- Friends' nodes are never changed. Following them works exactly as today.

## 3. A fast tag shows itself

```
Calm:  (o)   one faint ring, slow breath (about a 4 s cycle)
Hunt:  ((o)) two rings, quick breath (about a 1 s cycle)
row:   (o) Dog - your tracker
           Hunt - 240 m - 4 s ago - battery 82%          [ping]
```

- Breathing only on your trackers. The existing ripple when a new position arrives stays.
- Reduce motion: no breathing; a thicker static ring means Hunt.
- Battery from the tag's own telemetry on its row and sheet.

## 4. Ping now

- A round button on every node's row and on its sheet.
- Tap: the ring fills while waiting for the answer (time out after about 30 s with a plain "No answer"). A fresh fix resets the age readout.
- Then a cooldown arc refills before the next ping (start at 3 min, matching the firmware's reported limit on position requests; check on the phone). Tapping during cooldown gives a small shake and shows the time left.
- Never buzzes. Never changes settings.
- For your trackers, the request goes on the tracker channel (a ping over LongFast would come back rounded).

## 5. The way back to Calm

- After you stop following your tracker, until the tag confirms Calm: the calm summary line says "Setting Dog back to Calm..." with a small progress mark, and the M2 notification stays (it says the same) so the state is visible on the lock screen too.
- Confirmed: the line and notification go away.
- App swiped away while in Hunt: the notification's title is "Rex's tag may still be fast" (the tag's name; shorten the name, never the word "fast"), text "Tracking stopped: app was closed. Tap to set it back." Next app start: send Calm first, show the same line until confirmed.

## 6. Last spot (following with no radio connected)

Why: "go to where the dog was last heard" is the first thing you do when a dog is lost, and that is exactly when your radio may be dead, in the truck, or out of Bluetooth range. Your phone GPS still works, so the dial can guide you to the spot accurately. It just cannot know whether the dog moved since.

When: following a node while your own radio is not connected (never connected this session, or lost and the reconnect tries ran out). It also applies right after app start when the followed node was saved.

```
  Live (radio connected)          Last spot (no radio)
   Rex  120 m  heard 12 s ago      Rex  340 m  last heard 18 min ago
   solid dot, moves                hollow dot, fixed at the last spot
   leash armed                     no radio - leash off
```

| Part | Live | Last spot |
|---|---|---|
| Dot (radar and bezel) | solid, moves | hollow, fixed where last heard (same look as "gone quiet") |
| Gate and distance | to the node | to the last spot; your GPS keeps it accurate |
| Status line | "heard 12 s ago" | "last heard 18 min ago" and "no radio", in one line, never apart |
| Leash buzz | armed | **off and shown as off** (visible means armed: it cannot warn you, so it must not look like it can) |
| Gate buzz | on | on, pointing you to the spot |
| Arriving | | inside 15 m of the spot: the line says "At the last spot" (no buzz) |
| Radio reconnects | | back to Live by itself, no tap; any fresh fix replaces the spot |
| Notification (M2) | leash bar | hollow dot, "Last spot - no radio", no leash fill |

- Nothing is sent to the node while there is no radio; Hunt and Ping wait. Ping now is greyed with "Connect your radio".
- If the tag was in Hunt when your radio dropped, it stays in Hunt (fast fixes waiting for you when the radio comes back). The way back to Calm (part 5) still runs once the radio returns.
- A node with no saved position cannot be followed in Last spot; its row says "no position yet".

## Technical notes (for Claude Code)

- The app's protobuf code is hand-written and mostly decode-only. M3 needs a small encoder for MeshPacket, Data, AdminMessage (get/set config, set owner, security admin key) and the position request. Keep it in the same style inside `web/index.html` (no library, single file), and add round-trip tests against known byte strings.
- Remote admin to the tag goes over the mesh with your radio's key (PKI admin). Confirm on the T1000-E that a remote position-config change does not need a reboot (owner tested earlier: remote changes are fine).
- Position request for Ping: a position packet to the node with want_response, sent on the tracker channel's index for your trackers.
- The tracker channel needs set_channel (Channel with index, role SECONDARY, settings name/psk/module_settings.position_precision) and get_channel, plus reading the firmware version from my_info / metadata. Add them to the encoder with round-trip tests. The 256-bit key comes from crypto.getRandomValues on the phone.

## Acceptance tests (Pixel 8a, T1000-E)

- [x] Adopt the T1000-E from a factory-like state: all 4 steps, the ring fills, the "your tracker" mark appears only after the handshake. Pass (2026-12-01 B2 third try and 2026-12-02 re-adopt: all 9 rows, mark after the ping; see TODO.md).
- [ ] Adopt fails halfway (turn the tag off in step 3): settings restored, plain message, no mark.
- [x] Release tracker: original settings back, mark gone, Mesh Finder no longer changes it. Pass (2026-12-02 06:13, v51: every change confirmed, tag refuses 7498).
- [x] Follow your tracker: Hunt confirmed within a minute; positions arrive about every 15 s while moving; dot breathes quickly; row says Hunt. 2026-12-05 walk (v52, 8:43-8:51, tag outdoors): 26 positions in 8 min, gaps mostly 15-21 s (median about 19 s; four at 28-31 s, likely one lost send each). Hunt confirmed 77 s after the request with the phone in the pocket (earlier runs: 11 s and 35 s). Pass (owner, 2026-12-05: accepted as is; row said Hunt).
- [ ] Lead snap: Calm confirmed; "Setting Dog back to Calm..." shows until then, on screen and on the lock screen.
- [x] Turn your radio off right after letting go: the line stays and retries; radio back on: Calm confirmed. Pass (2026-12-01, M3 A1).
- [ ] Swipe the app away while in Hunt: notification says the tag may still be fast; reopen from it: still following, tag stays in Hunt (owner, 2026-12-01: following wins; Calm first thing applies only when not following at start). 2026-12-05, v52: reopened from the notification at 8:21, reconnected by itself, still following Doggie in Hunt. Waiting on the owner: did the notification show the "may still be fast" line?
- [x] Follow a friend's node: nothing is sent to it; no Hunt. Pass (2026-12-05, v52, following "Re: Pete (Repeater)" on 7498: zero Bluetooth writes recorded, no Hunt).
- [ ] Ping a friend's node and your tracker: ring, fresh fix, cooldown arc, shake when tapped during cooldown, no buzz.
- [x] Last spot: follow the T1000-E, then turn your radio off. Hollow dot at the last spot, "no radio" in the same line, leash shown off, gate guides you there, "At the last spot" inside 15 m, no buzz on arrival. Radio back on: Live again with no tap. Pass (2026-12-01, v43 on the phone, radio off then on).
- [x] Last spot after a restart: close the app, start it with the radio off; the followed node opens in Last spot. A node with no saved position says "no position yet". Pass (2026-12-05, v52, following Re: Pete with 7498 off: after the 3 start-up tries (about 40 s) the line read "last heard 2 days ago · no radio", hollow bead, "leash off"; BIG OINKER refused with "No position yet"; Connect with 7498 back on: Live again, still following).
- [ ] Tracker channel: after Adopt, the T1000-E's position arrives exact on "MF Trackers"; a node on LongFast only (the second radio, without the channel) no longer sees the dog's position.
- [x] Ping your tracker: answer is exact (not on a grid). Some firmware versions use the primary channel's precision instead; if the answer is rounded, report the firmware version to the owner. Pass (2026-12-01: 32 bits, 21 m, on MF Trackers; 2026-12-02 re-adopt ping exact).
- [ ] Adopt with all 8 channel slots full on your radio: plain message, nothing changed. Adopt a second tracker: reuses the channel. Release the last tracker: channel removed from your radio.
- [ ] Adopt with a tag on a different speed preset (for example LongTurbo, the new US default in firmware 2.8): the tag is matched to your speed and frequency slot over Bluetooth, the row says so, Test passes, Release restores the old speed (owner, 2026-12-09). A different region: plain stop with a button to set the tag to yours.
- [x] Heartbeat 1 min: follow the T1000-E lying still for 15 min: a fresh position about every minute, no knock. Turn the tag off: knock about 5 min after the last position. Pass (2026-12-01 19:16-19:31, longest gap 64 s; M3 A2 knock 5 min 30 s after the last position).
- [x] Heartbeat 2 min: same, positions about every 2 min, no knock while still; tag off: knock about 10 min after the last position. Switch back to 1 min while hunting: confirmed, knock wait back to 5 min. Pass (2026-12-01, M3 A3 parts 1-3: knock exactly 10 min; switch back confirmed).
- [x] Reduce motion: no breathing, static ring. Pass (2026-12-01, v42 with Remove animations on).
- [ ] Battery: T1000-E battery drop over 1 h in Hunt (report the number).
- [ ] Extreme values: names with emoji or very long names in the adopt flow; two trackers adopted; adopting the same tag twice.

## Parked (not in M3)

- A third "Follow" speed.
- Your radio's own settings (region, speed preset, channels by QR): M6.
- Mesh Finder Lab build, chat.
