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
5. **App closed while the tag is in Hunt** (swipe-away, M2 option B): the "Tracking stopped" notification adds "Dog's tag may still be fast - open Mesh Finder to reset", and the next app start sets it back to Calm first thing.
6. **Field kit, not full Meshtastic**: only the settings this needs. No fork. Wi-Fi, MQTT, display and extra modules stay out (offline rule). Full parity and chat are parked for a far-later "Lab" build.
7. **Last spot** (added 2026-12-01): you can follow a node with no radio connected. The app is honest that it is following a memory, not the dog: hollow dot at the last heard spot, leash off and shown as off, gate still guides you there.

## 1. Adopt a tracker (one guided flow, once per tag)

```
1 FIND      hold the tag near the phone; trackers nearby listed strongest first; tap yours
2 PAIR      Android asks for the tag's Bluetooth pairing PIN, once
3 SET UP    save the tag's current settings first, then:
            trust your radio (admin key = your radio's public key) - tracker role - Calm speed
            - name and color - button (only what the firmware lets you turn off)
            a ring fills as each setting lands
4 HANDSHAKE back on your radio: send Hunt, then Calm, over the mesh.
            Both confirmed -> the node gets the "your tracker" mark.
UNDO        "Release tracker" restores the saved settings (admin key last).
```

- The "your tracker" mark appears only after a real round trip worked. A node without it is never changed by Mesh Finder.
- The flow lives on a tall sheet (forms on sheets). Every step shows progress; any failure says plainly what to try, and nothing is left half-set: if step 3 fails, restore the saved settings.
- Your radio and the tag: if Android can hold both Bluetooth connections, keep both; if not, step away from your radio for the adoption and reconnect automatically in step 4. Either way the owner just follows the flow.
- Store per adopted tracker: node number, name, color, saved original settings, adopted date.

## 2. Two speeds (set remotely on your trackers only)

| | Calm (not following) | Hunt (following) |
|---|---|---|
| Smart position | on | on |
| Minimum interval | 60 s | 15 s (firmware floor) |
| Minimum distance | 25 m | 10 m |
| GPS update | to match | to match |
| Hop limit | unchanged (3) | unchanged (3) |

Hop limit stays the same in both: with only two speeds, Hunt also covers a dog that is far away, where relays matter.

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

## 5. The way back to Calm

- After you stop following your tracker, until the tag confirms Calm: the calm summary line says "Setting Dog back to Calm..." with a small progress mark, and the M2 notification stays (it says the same) so the state is visible on the lock screen too.
- Confirmed: the line and notification go away.
- App swiped away while in Hunt: the "Tracking stopped" notification adds "Dog's tag may still be fast - open Mesh Finder to reset". Next app start: send Calm first, show the same line until confirmed.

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
- Position request for Ping: a position packet to the node with want_response.

## Acceptance tests (Pixel 8a, T1000-E)

- [ ] Adopt the T1000-E from a factory-like state: all 4 steps, the ring fills, the "your tracker" mark appears only after the handshake.
- [ ] Adopt fails halfway (turn the tag off in step 3): settings restored, plain message, no mark.
- [ ] Release tracker: original settings back, mark gone, Mesh Finder no longer changes it.
- [ ] Follow your tracker: Hunt confirmed within a minute; positions arrive about every 15 s while moving; dot breathes quickly; row says Hunt.
- [ ] Lead snap: Calm confirmed; "Setting Dog back to Calm..." shows until then, on screen and on the lock screen.
- [ ] Turn your radio off right after letting go: the line stays and retries; radio back on: Calm confirmed.
- [ ] Swipe the app away while in Hunt: notification says the tag may still be fast; reopen: Calm first thing.
- [ ] Follow a friend's node: nothing is sent to it; no Hunt.
- [ ] Ping a friend's node and your tracker: ring, fresh fix, cooldown arc, shake when tapped during cooldown, no buzz.
- [ ] Last spot: follow the T1000-E, then turn your radio off. Hollow dot at the last spot, "no radio" in the same line, leash shown off, gate guides you there, "At the last spot" inside 15 m, no buzz on arrival. Radio back on: Live again with no tap.
- [ ] Last spot after a restart: close the app, start it with the radio off; the followed node opens in Last spot. A node with no saved position says "no position yet".
- [ ] Reduce motion: no breathing, static ring.
- [ ] Battery: T1000-E battery drop over 1 h in Hunt (report the number).
- [ ] Extreme values: names with emoji or very long names in the adopt flow; two trackers adopted; adopting the same tag twice.

## Parked (not in M3)

- A third "Follow" speed.
- Your radio's own settings (region, speed preset, channels by QR): M6.
- Mesh Finder Lab build, chat.
