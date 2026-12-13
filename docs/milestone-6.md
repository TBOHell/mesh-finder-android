# Milestone 6: your radio (field-kit settings and first setup)

Defined with the owner in the design studio, 2026-12-01; final design 2026-12-02 after four prototype rounds. Build after M5, because it reuses M3's protobuf encoder and the adopted-tracker list.

**Feel reference: `prototypes/radio-sheet-v4.html`** (the approved version; open it in Chrome on the phone). Earlier rounds are kept for comparison: `radio-sheet.html` (v1), `-v2` (dial, three removal options), `-v3` (fray). The key alone: `prototypes/radio-key.html`.

## Goal

Change the few radio settings you need in the field without opening the Meshtastic app, set up a brand-new radio in a few calm steps, and never lose the dog by doing either. Field kit only, not a copy of Meshtastic: Wi-Fi, MQTT, display, and modules stay out (owner, 2026-12-01). Sharing by QR is the heart of it: the app is used by bringing friends in.

## Owner decisions

2026-12-01:
1. **Scope: core plus name.** Region, speed preset, channels (scan, show, share by QR), and your radio's long and short name. Battery, firmware, hardware model, and node ID are read-only.
2. **Risky changes need the key** (turn 90 degrees against a detent). It must feel nothing like the lead snap.
3. **QR scan defaults to Add.** Replace all is a separate, deliberate choice.
4. **Locked while hunting.** The key is greyed out with "Finish the search first". Names and channel adds still work.

2026-12-02 (after prototypes v1 to v4):
5. **Share comes first.** "Show my QR" and "Scan a friend's QR" are two big plates at the top of the sheet, and the last step of first setup shows your QR.
6. **Main sheet: Share, Name, Channels, radio info.** Name stays on the main sheet: it doesn't affect channels, and changing it in groups is fun.
7. **Advanced (folded): region, speed, check and reset.** Everything radio-wide lives here, each with a short plain explanation (owner: "exactly what I like to see"). A friend's QR normally sets speed (never region: owner, 2026-12-05); manual changes are the rare case.
8. **Speed control: the pin slider** (the dial is parked). The pin is sticky to pick up and drops with acceleration, then a hard stop (owner: "pushed it from good to great").
9. **Change bubble.** Dropping the pin on a new speed (or picking a new region) opens a speech bubble under the control, pointing at the choice: "Change speed to Medium Fast, tap to change". Tapping it opens Now vs New, who you'd lose, and the key. Touching anything else snaps the control back to the current setting and closes the bubble. This replaces the staged tray. Speech bubbles are rare; see design rule 3.8.
10. **Removing a channel uses the lead snap** (same language as stopping a follow). Fraying strands, slide-to-remove and two-tap arm were tried and parked.
11. **Primary channel rename is removed.** The primary channel's name picks the radio's frequency slot, so renaming it moves you off everyone's frequency. Primary changes come only from a QR (Replace all).
12. **First setup** runs when the app connects to a radio whose region is not set (how every new radio arrives).
13. **Firmware: check only, never update.** Setup reads the version and battery. Older than 2.7.1 stops setup with a plain line pointing to the Meshtastic app's updater. Mesh Finder makes no network calls and never starts a firmware update.
14. **Check, restore, reset** in Advanced: a read-only radio check, "Back to last working settings", and "Reset radio to new".

## Safe vs risky

| Change | Kind | How it applies |
|---|---|---|
| Long or short name | safe | Save plate, then an 8 s Undo |
| Add a channel (from a QR) | safe | Add, then an 8 s Undo |
| Remove a secondary channel | safe, deliberate | Lead snap (below), then an 8 s Undo. Never the primary; never "MF Trackers" while a tracker is adopted |
| Speed preset | risky | Pin slider, bubble, key |
| Region | risky | Picker, bubble, key |
| Replace all (from a QR) | risky | Bubble, key |
| Match a QR's different speed | risky | Bubble, key (the channel itself is added safely first). To be replaced by the guest pass, `docs/guest-pass.md` |
| Back to last working settings | risky | Bubble, key |
| Reset radio to new | risky | Bubble, key, then first setup |

Every bubble shows **Now vs New** side by side and a plain consequence line, such as "Sam, Jo and Ann (heard this hour) are on Long Fast and won't hear you after this. Share your QR with them." Names come from nodes heard in the last hour on the current settings.

## The sheet (tall sheet, opened from the You sheet)

```
YOUR RADIO                    Tim's Pixel
SHARE
 [ Show my QR ]  [ Scan a friend's QR ]     big plates
NAME
 [Tim's Pixel        ] [TP ]                byte bars underneath
 [ Save name ]
CHANNELS  "hold one, then pull it away until its lead snaps"
 0 Friends      only here: Sam, Jo, Ann   primary
 1 MF Trackers  only here: Rex            locked
 2 Trip
Battery 82%   Firmware 2.8.0   Model   Node
ADVANCED  region, speed, check, reset      folded
 (plain explanation of each part)
 Region   US  v      -> bubble -> key
 Speed    Far: what most radios use
          o--o--(pin)--o--o--o--o--o--o   -> bubble -> key
 [ Check my radio ]
 [ Back to last working settings ]
 [ Reset radio to new ]
```

- Each channel row says who you hear only there ("only here: Sam, Jo, Ann"), from nodes heard on that channel this week.
- **Show QR**: tick which channels to share (default: all except "MF Trackers"; ticking it lets a friend see your trackers exactly). The standard Meshtastic channel URL (`https://meshtastic.org/e/#...`, a base64url ChannelSet with channels plus LoRa config), so the Meshtastic app can scan it too. Generated offline.
- **Scan QR**: camera view on a tall sheet, plus "Paste a link". Not a Meshtastic code, or a broken link: a plain line and nothing changes. Result: "Adds 1 channel: Hike crew. Your channels are kept." with Add (default) and a quiet "Replace all my channels instead". A code matches speed only; a different region gets a plain line pointing to Advanced. Replace all keeps "MF Trackers" and, while a tracker is adopted, is refused if the primary channel would change (it picks the frequency slot) (owner, 2026-12-05).

## The speed pin slider (match the v4 prototype)

| Part | Value |
|---|---|
| Rail | Nine holes, one per preset, from "farther, slower" (Long Slow) to "closer, faster" (Short Turbo). Only presets the firmware reports; include LongTurbo. The current preset's hole is ringed in the accent color |
| Readout | Above the slider, never under the thumb: plain words large, Meshtastic name small, with the state ("now", "keep pulling up to free it", "let go to drop the pin") |
| Pick up (sticky) | Grab the pin and pull up. Until the finger has moved 34 px up, the pin moves only 0.32 as far (at most 11 px), lifts slightly and squashes up to 6%. At 34 px it breaks free and pops to the top over 90 ms. Let go before that: it settles back in 200 ms and nothing changes |
| Choosing | Once free: the sheet stops scrolling, the rail tints, the pin follows the finger sideways and is pulled 60% toward the nearest hole (a detent); the hole under it lights |
| Drop | Let go: 110 ms glide to the hole, then the pin falls with a cubic ease-in (accelerating) over 230 ms, then a hard stop: the rail dips 2.5 px and the pin squashes 7%, recovering over 170 ms. No bounce |
| Same preset | Dropping on the current preset does nothing |
| New preset | Opens the change bubble |
| Snap back | Touching anything outside the bubble: the pin lifts, slides back to the current preset (260 ms) and drops the same way |
| Vibration | **None** (vibration means tracking only) |
| Reduce motion | All moves are instant; the readout and colors still change |

First setup no longer shows the slider (owner, 2026-12-07): "I'm the first" uses Long Fast.

## The change bubble (design rule 3.8)

- Appears under the control with a pointer at the chosen hole (or the region value). Opens with a short pop (scale 0.85 to 1, 280 ms).
- Closed state: one line, "Change speed to **Medium Fast**", with "tap to change".
- Tapped: expands (weighted, 450 ms) to Now vs New, the consequence line, and the key with its progress strip. Scrolls itself into view.
- A touch anywhere else in the sheet closes it; if nothing was applied, the control snaps back. During the move-together flow it cannot be closed.
- After the flow it shows the result and the Undo, Go back, or Look for Rex plate; touching elsewhere then closes it without reverting.

## The key (unchanged from 2026-12-01; match the prototype)

| Part | Value |
|---|---|
| Grab | pointer down on the key head only; a tap does nothing |
| Turn | follows your finger's angle, 0 to 90 degrees clockwise |
| Resistance | past 60 degrees it turns half as far as your finger |
| Commit | at 88 degrees or more: snaps to 90, press-in click (scale 0.94 for 120 ms), locks |
| Early release | springs back over about 350 ms; nothing happens |
| Feedback | a ring around the key fills with the angle, in the accent color |
| While hunting | key at 30% with "Finish the search first"; grabbing it gives a small sideways shake |
| Vibration | **none** |

## Removing a channel: the lead snap (match v4; numbers from `docs/lead-snap.md`)

| Part | Value |
|---|---|
| Start | Hold the row 450 ms; a red bar fills under it. Moving more than 10 px before that cancels (so scrolling still works) |
| Held | The row lifts (shadow); a post appears at its left edge with one lead to the row, in a leather brown (channels have no node color). The row's second line turns into the consequence: "Only place you hear Sam, Jo, Ann." or "Nobody heard only here this week." |
| Pull | Drag right. Track length = 62% of the row width. Lead thickness `1.5 + 20.5 * (1 - p^1.8)` px. 1:1 to 60%, then the lead-snap resistance curve |
| Breaking point | 88%. Stress whitening fades in from 78% to 88% (opacity 0 to 0.6, then 0.95), brightest at 62% of the lead's length |
| Let go below 88% | The lead pulls the row home with a small elastic settle (about 380 ms) |
| Let go at or past 88% | Snap: the lead breaks at 62%, both ends recoil (back-out 1.7 x 0.75) and fade; the row kicks forward 14 x 0.75 px with a 3 x 0.75 px jolt (about 445 ms), then slides off and the channel is removed with an 8 s Undo |
| Primary or locked tracker channel | A thick steel lead that never thins; the row moves at most a few px; the line says why ("A friend's QR can replace it." / "Release the tracker to remove it.") |
| Vibration | **none** |
| Reduce motion | no recoil or slide; the row disappears, Undo shows |

## Advanced: check, restore, reset

- **Check my radio** (read only, says so): region; speed vs the friends you hear ("Long Fast, same as Sam, Jo and Ann", orange if different); tracker channel present and when the tag was last heard (a tag that hears you but whose answers never come back is said plainly, with the relay's name when known, and no fix: owner, 2026-12-09); channel count of 8; firmware; battery. For that tag (owner, 2026-12-12, studio round 2, pick 4B), Check **asks the tag once** (still read-only — only if it was heard in the last 10 min, 30 s wait), and a no-answer or a radio error is said in plain words (error 34 in `ROUTING_WORDS`).
- **Back to last working settings**: Mesh Finder saves the radio's region, speed and channels before every key turn. The plate says when ("Saved automatically at 09:12, before your last change") and is disabled when you're already on them. Applies through the bubble, key and move-together flow.
- **Reset radio to new**: bubble text says what is erased (name, region, speed, channels), what is kept (Bluetooth pairing; the tracker key, saved in Mesh Finder), and to try Check and Back first. After the key: save the tracker key in the app, send a **config factory reset** (keeps Bluetooth bonds; never the full device reset), then first setup opens at its Check step. At the end of setup the tracker channel is added back and Rex is listened for. Locked while hunting like every key action.

## First setup (new radio)

Starts when the app connects to a radio whose region is unset (a new radio won't transmit until it is set), or after Reset. One step per page, pages slide sideways with weight, a five-part progress bar on top, Back and a big Next plate in the thumb zone. No key anywhere: there is nobody to lose yet.

1. **Pair**: "New radio found" with name and signal, and one line before Connect: "Android will ask for a PIN next. It's on the radio's screen, or 123456." Android's own box takes the PIN; Mesh Finder has no PIN field (owner, 2026-12-07). Not built (the plugin can't pass the PIN); until it is, the PIN line sits above Connect radio in the menu (owner, 2026-12-12, studio board 3, pick 3A; `docs/small-specs.md`, Studio round 3).
2. **Check** (reads only): firmware and battery. Firmware older than 2.7.1: "This radio needs an update first" with the Meshtastic app pointer; Next becomes "Check again" and setup cannot continue. Battery under 50%: a note, setup continues.
3. **Region**: "Your phone says United States" (from the phone's country, no network); Next reads "Use US"; "Choose another region" opens the list.
4. **Name**: long and short with byte bars; blank or too long keeps Next disabled with the reason.
5. **Join friends**: "Scan a friend's QR" (the usual way; their QR sets channels and speed, never region (owner, 2026-12-05); a different speed is matched and said in one line (owner, 2026-12-07)), "I'm the first" (group name; speed is Long Fast, no slider (owner, 2026-12-07); the app makes a private group channel), or "Skip for now".
6. **Done**: "Your radio is ready", a one-line summary, and your QR to show a friend. "Open Mesh Finder".

## Moving together (the safety net, unchanged)

All risky changes go to the radio in one batch (begin edit, set config and channels, commit edit), so it restarts once.

1. **Trackers first.** If any tracker is adopted and the change affects the mesh, each tracker is told first, over the current settings. Wait up to 30 s for its acknowledgement, retrying 3 times. No acknowledgement: **stop, change nothing**, "Rex's tag didn't answer. Nothing was changed."
   - **Confirmed by read-back, not acknowledgement (owner, 2026-12-05, after a test):** a tag applies new LoRa settings at once and its acknowledgement goes out on the new settings, where your radio can't hear it (the T1000-E moved while the app said nothing changed). So: begin edit, set LoRa (held), read it back on the old settings, then commit. Still answering on the old settings 15 s after the commit: send the commit again (3 times), then put the held change back. Never answered or never confirmed: nothing was changed (true). Silent after the commit: it moved, your radio follows.
   - **Unsure is remembered (owner, 2026-12-05, options 1 + 3):** from the commit until the tag is heard, Mesh Finder keeps "may be on <new settings>" on the phone, shown on its row and sheet, with a Look plate in Advanced (no key; allowed while hunting). Cleared when heard or re-adopted.
2. **Your radio moves.** Send the batch; it restarts; reconnect; read the settings back and check they match. Not back within 60 s: "Your radio is still restarting. Keep it close." and keep trying.
3. **Listen for the trackers** for 2 minutes. All heard: done, 8 s Undo (runs the same flow back), and the previous settings become "last working settings". Any not heard: **switch back automatically**, "Rex wasn't heard on the new settings. Your radio went back.", then the plate **"Look for Rex on new settings"** (moves only your radio for 2 minutes; allowed while hunting).
4. **No trackers adopted**: steps 1 and 3 are skipped; a **"Go back" plate stays for 10 minutes** or until any known node is heard.

The flow lives inside the bubble as a three-part strip (Trackers, Your radio, Listening). No popups.

## Names

- Long name up to 39 bytes (the radio's limit; owner, 2026-12-09), short name up to 4 bytes. Fields count bytes; a filling bar under each field shows the room left ("13 bytes left"; "Long name is 2 bytes too long (an emoji takes 4)").
- Blank is not allowed: Save stays disabled with the reason.

## Code notes (for Claude Code)

- Extend M3's encoder: AdminMessage set_owner, set_config (LoRa), set_channel, begin_edit_settings, commit_edit_settings, factory_reset_config; ChannelSet encode and decode for the QR link (base64url, padded and unpadded). Round-trip tests against links made by the Meshtastic app.
- Never send factory_reset_device (it also wipes Bluetooth bonds).
- "Last working settings" and the tracker key are stored on the phone (the app's existing local storage), not on the radio.
- QR generation: a small QR encoder inside `web/index.html` (single file, no network). QR reading: camera through the WebView plus `BarcodeDetector`; check the Pixel 8a's WebView supports it, and report to the owner before adding a decoder. Camera permission is asked only when Scan opens.
- Region suggestion in setup: from the phone's locale or SIM country, no network.
- Reuse the lead-snap code from the follow slide (same constants) for channel removal, and the key from the M6 key prototype.
- The hunting lock reads the existing follow state; no new mode.
- Chrome (web) version: the same sheet over Web Bluetooth.

## Acceptance tests (Pixel 8a, T1000-E adopted as the dog, one friend radio)

- [ ] Rename your radio; friend sees the new name; Undo restores it.
- [ ] Speed: pin is sticky to pick up, drops heavy; let go early does nothing; same preset does nothing; new preset opens the bubble; touching elsewhere snaps the pin back.
- [ ] Change speed with the T1000-E on: tag moves first, radio restarts once, tag heard within 2 min, done; last working settings updated.
- [ ] Change speed with the T1000-E off: nothing changes, plain message.
- [ ] Tag shielded during the listen window: radio goes back on its own; "Look for Rex on new settings" finds it once unshielded.
- [ ] Power off your radio mid-change: plain message, no half-set state.
- [ ] Key: early release springs back; tap does nothing; no vibration; one-handed at all three widths.
- [ ] Hunting: key greyed with the hint; recovery plate still works.
- [ ] Remove a channel: hold, pull, let go early returns it; past 88% snaps it with Undo; primary and MF Trackers can't be removed and say why; a vertical scroll over the list never starts a hold.
- [ ] QR: same-speed QR adds channels; different speed or frequency slot makes a guest pass and changes nothing yet (`docs/guest-pass.md`; until it is built, the speed bubble); Replace all needs the key. A Mesh Finder QR scans in the Meshtastic app.
- [ ] Check my radio changes nothing and flags a speed different from friends.
- [ ] Back to last working settings restores the saved region, speed and channels.
- [x] Reset radio to new: pairing kept, setup runs, tracker channel added back and Rex heard.
- [ ] First setup on a new radio: PIN, check, region, name, join by QR, done with QR. Old firmware stops at Check. Low battery shows the note.
- [ ] Extreme values: 39-byte name, 40-byte name (refused), emoji name, blank, 8 channels, a non-Meshtastic QR, a broken link, a QR from another region.
- [ ] Light and dark; 360x640, 390x844, 412x915; reduce motion.

## Parked

- The speed dial with a pin (v2/v3); slide-to-remove, two-tap remove, and fraying strands for channels (v2/v3).
- A built-in firmware updater (would need the network).
- Primary channel rename (moves the frequency slot).
- Emoji icon from the radio's name (owner, 2026-12-02): an emoji at the start of the long name becomes your icon on friends' maps, chosen through its own "Icon" option and stored in the name.
- Speech bubbles above friends' nodes for canned messages or emoji (rule 3.8).
- Hop limit and transmit power on the sheet; "Ask each time" and "Match Meshtastic" QR behaviors; other key gestures; writing the channel link to an NFC tag; full settings parity (Lab build only).
