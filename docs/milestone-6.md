# Milestone 6: your radio (field-kit settings)

Defined with the owner in the design studio, 2026-12-01. Build after M3, because it reuses M3's protobuf encoder and the adopted-tracker list.
Feel reference: `prototypes/radio-key.html` (the turn-the-key gesture and the move-together flow; open it in Chrome).

## Goal

Change the few radio settings you need in the field without opening the Meshtastic app, and never lose the dog by doing it. Field kit only, not a copy of Meshtastic: Wi-Fi, MQTT, display, and modules stay out (owner, 2026-12-01).

## Owner decisions (2026-12-01)

1. **Scope: core plus name.** Region, speed preset, and channels (scan, show, share by QR), plus your radio's long and short name. Battery, firmware, hardware model, and node ID are read-only.
2. **Risky changes need the key.** Speed, region, primary channel, and Replace all are staged first and applied together with a **turn-the-key** gesture: grab the key, turn it 90 degrees against a detent, and it clicks and locks. Let go early and it springs back. It must feel nothing like the lead snap (that one means "let go of a node").
3. **QR scan defaults to Add.** New channels are added and yours are kept. If the QR also changes speed or region, that part is staged for the key. **Replace all** is a separate, deliberate choice.
4. **Locked while hunting.** While any tracker is at Hunt speed or the radar is in focus, the key is greyed out with the line "Finish the search first". Names and channel adds still work.

## Safe vs risky

| Change | Kind | How it applies |
|---|---|---|
| Long or short name | safe | Save plate, then an 8 s Undo |
| Add a secondary channel | safe | Add, then an 8 s Undo |
| Remove a secondary channel | safe | Swipe the row away, then an 8 s Undo. Never "MF Trackers" while a tracker is adopted (it shows a lock; Release tracker removes it) |
| Speed preset | risky | Staged, then the key |
| Region | risky | Staged, then the key |
| Primary channel name or key | risky | Staged, then the key |
| Replace all (from a QR) | risky | Staged, then the key |

Risky changes split you from anyone who stays on the old settings. Before the key, the sheet always shows **old vs new side by side**, plus a plain line such as "3 friends heard this hour are on Long Fast and won't hear you after this. Share your QR with them."

## The sheet (tall sheet, opened from the You sheet)

```
YOUR RADIO
+---------------------------+
| Name   [Tim's Pixel ] [TP]|
| Battery 82%   Firmware 2.6|   read-only
|---------------------------|
| Region      ( US )        |   list picker
| Speed       <-o----->     |   dial with detents:
|   Long Fast               |   "farther, slower" <-> "closer, faster"
|---------------------------|
| Channels                  |
|  0 Primary   Friends      |
|  1           Dog          |
|  [Scan QR]   [Show QR]    |
|---------------------------|
|  OLD          NEW         |   appears only when something is staged
|  Long Fast    Medium Fast |
|      ( turn the key )     |   in the thumb zone
+---------------------------+
```

- The speed dial lists only presets the radio's firmware reports as supported; deprecated ones are hidden. Include LongTurbo (firmware 2.8 makes it the default for new US radios; it cannot hear LongFast), so a friend's new radio can be matched. Labels are plain words, with the Meshtastic name underneath.
- Staged changes show as a small tray above the key. Tapping a staged row reverts it (no popup).
- **Show QR**: tick which channels to share (default: all except the private tracker channel "MF Trackers" from M3; tick it to let a friend see your trackers exactly). The QR is the standard Meshtastic channel URL (`https://meshtastic.org/e/#...`, a base64url ChannelSet with channel settings plus LoRa config), so friends can scan it in the Meshtastic app too. Generated offline.
- **Scan QR**: camera view on a tall sheet, plus "Paste a link" for a URL sent by text. A code that isn't a Meshtastic channel link gets a plain line ("Not a Meshtastic channel code") and nothing changes.

## The key (for Claude Code; match the prototype)

| Part | Value |
|---|---|
| Grab | pointer down on the key head only (large target, about 72 px); a tap does nothing |
| Turn | follows your finger's angle around the key center, 0 to 90 degrees clockwise |
| Resistance | past 60 degrees the key turns about half as far as your finger (a detent to push through) |
| Commit | at 88 degrees or more: snaps to 90, a press-in click (scale 0.94 for 120 ms), and it locks |
| Early release | springs back to 0 with a weighted ease over about 350 ms; nothing happens |
| Feedback | a thin ring around the key fills with the angle; the ring is in the accent color |
| Vibration | **none** (vibration means tracking only) |
| Reduce motion | no spring animation (jumps back); ring fill and click stay |

## Moving together (the safety net)

All risky changes go to the radio in one batch (begin edit, set config and channels, commit edit), so it restarts once.

1. **Trackers first.** If any adopted tracker exists and the change affects the mesh (speed, region, primary channel), each tracker is told first, over the current settings, with M3's admin messages. Wait up to 30 s for its acknowledgement, retrying 3 times.
   - If a tracker does not acknowledge: **stop, change nothing**, and say so plainly ("Rex's tag didn't answer. Nothing was changed."). Your radio has not moved, so you are still on the same settings as everyone else.
2. **Your radio moves.** The app sends the batch; the radio restarts; the app reconnects over Bluetooth. After reconnecting it reads the settings back and checks they match.
   - If the radio is not back within 60 s: a plain line ("Your radio is still restarting. Keep it close.") and keep trying. The app cannot restore a radio it cannot reach.
3. **Listen for the trackers** for 2 minutes (any packet from each one counts).
   - All heard: done, with an 8 s Undo (Undo runs the same move-together flow back).
   - Any tracker not heard: **your radio switches back automatically** and the sheet says "Rex wasn't heard on the new settings. Your radio went back." Then show one large plate: **"Look for Rex on new settings"**. It moves only your radio to the new settings for 2 minutes and comes back on its own if the tag is still not heard. This plate is allowed while hunting, because it is a recovery step, not a new change.
4. **No trackers adopted**: steps 1 and 3 are skipped. The 8 s Undo is replaced by a **"Go back" plate that stays for 10 minutes** or until any known node is heard. It does not switch back on its own, because you may simply be alone.

The whole flow lives on the sheet as a short progress strip (Trackers, Your radio, Listening), each step filling as it goes. No popups.

## Names

- Long name up to 24 bytes (Meshtastic 2.8 limit; older firmware allowed 39, use 24 everywhere), short name up to 4 characters. The fields count bytes, not letters, so an emoji uses up more room; show the remaining room as a small filling bar under the field.
- Blank names are not allowed: the Save plate stays disabled, with a quiet hint.

## Code notes (for Claude Code)

- Extend M3's encoder: AdminMessage set_owner, set_config (LoRa), set_channel, begin_edit_settings, commit_edit_settings; ChannelSet encode and decode for the QR link (base64url, both padded and unpadded). Add round-trip tests against links made by the Meshtastic app.
- QR generation: a small QR encoder kept inside `web/index.html` (single file, no network). QR reading: the camera through the WebView (`getUserMedia`) plus `BarcodeDetector`; check that the Pixel 8a's WebView supports it, and if not, report to the owner before adding a decoder. Camera permission is asked only when Scan is opened.
- Chrome (web) version: the same sheet works over Web Bluetooth; scanning uses the same camera path.
- The hunting lock reads the existing follow state; do not add a new mode.

## Acceptance tests (Pixel 8a, T1000-E adopted as the dog, one friend radio)

- [ ] Rename your radio; friend sees the new name; Undo restores it.
- [ ] Change speed with the T1000-E on: tag moves first, radio restarts once, tag heard within 2 min, done.
- [ ] Change speed with the T1000-E switched off: tag doesn't answer, nothing changes, plain message.
- [ ] Tag acknowledges but then is shielded (in a metal box) during the listen window: your radio goes back on its own; "Look for Rex on new settings" finds it once unshielded.
- [ ] Unplug or power off your radio mid-change: plain message, no half-set state when it comes back.
- [ ] Key: early release springs back; tap does nothing; no vibration; works one-handed at all three widths.
- [ ] Hunting: key greyed with the hint; recovery plate still works.
- [ ] QR: scan a Meshtastic app QR (same speed): channels added, nothing else changes. Scan one with a different speed: speed is staged and waits for the key. Replace all needs the key.
- [ ] QR made by Mesh Finder scans correctly in the Meshtastic app.
- [ ] Extreme values: 24-byte name, 25-byte name (refused), emoji name, blank, 8 channels, a non-Meshtastic QR, a broken link, a QR from another region.
- [ ] Light and dark; 360x640, 390x844, 412x915; reduce motion.

## Parked

- Hop limit and transmit power on the sheet.
- "Ask each time" and "Match Meshtastic" QR behaviors.
- Other key gestures: hold a big plate, throw a lever.
- Writing the channel link to an NFC tag.
- Full settings parity (Lab build only).
