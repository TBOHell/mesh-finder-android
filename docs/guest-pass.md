# Guest pass: visit a friend on another speed

Written in the design studio, 2026-12-07, part of M6. **Design settled (owner answered G1 to G3, 2026-12-07). Bench job passed 2026-12-07**: the [slot] parts hold. Feel reference: `prototypes/rolodex-switch-toys/index.html`, tab **Quiet box** (D. Bubble shows the same switch without the cover).

```
   Rex o-----[ You ]-----o Scout        your radio, trackers on their leads
               |___|                    the slot
                 ^   push a card up: nothing changes yet
            .---------.
            |   Sam   |                 then turn the big key in the bubble
        (=) '---------' (=)             side knobs flip the cards
```

## Goal

Scan a friend you can't hear (another speed or frequency), visit them for a while, and go home to exactly what you had, without losing a tracker.

## Decided by the owner (2026-12-07)

1. A friend's code becomes a pass when you **couldn't hear them: a different speed or frequency slot** (G1). Friends on the same speed and slot stay in the channel list.
2. Passes live on a **Rolodex**.
3. Push the card in, then turn a **big key in a bubble**. Dragging is never confirmation.
4. When joining, **check or uncheck which trackers come along**.
5. A move that needs a tracker out of range is **refused**.
6. Going home when a tracker can't answer: **lift a cover off the key** (Quiet box: one picture, a title, one line). Touching outside before the key turns hooks the tracker up again.
7. **Home is the first friend's settings** for a new user. No movable house; Advanced covers it.
8. In first setup, a different speed is matched and said in one line.
9. A scanned code never changes region.
10. In first setup a new radio uses **the friend's main channel** (G2).
11. With a pass on, radio-wide changes say **"Go home first"** (G3).
12. Several trackers: **nobody moves until every tracker is ready**.

## Blocked while a pass is on

Speed, region, Replace all, Back, Reset and Adopt (and the pin slider that leads to them): "Go home first", and nothing changes. Names, the channel list, Check my radio and "Look for Rex" still work.

## Found while writing this: same speed is not enough

Radios hear each other only on the same speed **and** the same frequency slot. With the slot left at 0, the firmware picks it from the **primary channel's name**; a blank name uses the speed's name. Secondary channels don't count. ([Meshtastic channel docs](https://meshtastic.org/docs/configuration/radio/channels/), [finding your local mesh](https://meshtastic.org/blog/finding-your-local-mesh/))

| In the app today (read from the v80.3 code, not yet tried on radios) | Likely result |
|---|---|
| Add a friend's channel: it goes in as a secondary (`qrAddChannels`) | Deaf if your primary names differ, with no message |
| Match their speed: only speed is written (`applyLora`) | Same |
| "I'm the first" renames the primary (`suApplyJoin`); the friend who scans it adds it as a secondary | **The group's two radios can't hear each other** |

Blank primaries on both sides hide this, which may be why Match passed on 7498.

**First bench job:** two radios on one speed, primaries named differently, one shared secondary. Confirm they are deaf, then set the same slot on both and confirm they hear.

**Result (workshop, 2026-12-07): confirmed.** 7498 (Heltec V3) and Doggie (T1000-E, fw 2.7.15), both US Long Fast, slot 0, sharing MF Trackers; only 7498 was written, over USB, and put back exactly (exported settings identical).

| 7498 main channel | 7498 slot | Doggie (blank main, slot 0) |
|---|---|---|
| blank | 0 (hashed from "LongFast": 20, 906.875 MHz) | heard |
| "Bench" | 0 (hashed: 62, 917.375 MHz) | deaf: 3 requests, Doggie received nothing |
| "Bench" | 20 | heard both ways on the first try |

The slot is djb2(name) mod 104 (US, 250 kHz), plus 1; a blank name hashes the preset name. Writing the slot number alone, with the names left different, is enough. The [slot] parts are unblocked.

## What a pass holds

| Field | Where it comes from |
|---|---|
| Name | The code's first named channel; "Friend" if none. Can repeat |
| Speed | The code |
| Slot [slot] | The code's slot (`lora.channel_num`, LoRaConfig field 11); if 0, worked out from the code's primary name |
| Channels | The code's named channels |

Never region, never a replacement for your primary channel (first setup with no tracker is not a pass). Passes and the home record are kept on the phone.

- **[slot] The slot number is written, not the primary channel.** It moves only LoRa settings, which is what moving together already sends to a tag, so no tracker's channels are touched.
- If the slot can't be worked out for this region (tested regions only; US first), no pass: "Mesh Finder can't match this radio yet. Nothing changed."
- Custom (non-preset) speeds: no pass; today's plain line stays.
- A code from another region: no pass; today's line pointing to Advanced.
- Scanning the same friend again updates the card (same first channel name and key). If that pass is on: "Go home first".

## Home

Saved **when a pass goes on from home**: region, speed, slot (0 stays 0), the list of channels the pass added, and which trackers came. Going straight from one pass to another is not offered: the slot is full, so pull the card out first. Home is kept until every tracker that came is home or was deliberately left, so a crash or a flat phone can't lose it. At connect, a saved home with the radio already on it means finish cleaning up; on the pass, it shows as on; on anything else, keep the record and say "Your radio isn't on Sam's settings or home", with Go home.

## The screen

A tall sheet, **Friends' passes**, opened from a plate under Share in Your radio. The plate shows only when at least one pass exists and reads "With Sam" while one is on. A scan that makes a pass opens it with that card in front.

- Outline shape as well as color means "same shape, can hear" (circle is home). Three shapes; past three, the card's speed name tells them apart.
- Tracker check boxes: all start checked; locked once a pass is on. Hidden with no trackers.
- Everything fits 360x640 without scrolling. Long names shrink, then end in an ellipsis.
- Removing a pass: hold the card and pull, the channel lead snap with its 8 s Undo. Refused while it is on.

## Joining

1. Push the front card up past 56 of the toy's units: it seats. Nothing has changed.
2. The bubble pops: title "Join Sam?", the who-you'd-lose line (never a tracker that is coming along), the key. Touch outside: the card goes back.
3. Key to 90 degrees (the M6 key, same numbers).
4. Make room for the channels first: not enough free slots, refuse before anything moves.
5. Checked trackers move, then your radio (moving together). Any refusal: the card springs back, plain line.
6. Add Sam's channels as secondaries. If that fails after the move: "You're on Sam's speed, but the channel didn't go in." Try again, or go home.

Unchecked trackers stay home; their row says "can't hear you until you go home".

## Going home

1. Pull the seated card down hard (60 units; it gives 0.3 as far before that). The bubble pops: "Go home?".
2. The key turns back from 90 to 0.
3. Trackers that came move first, then your radio, then Sam's channels come out (only those the pass added). The card returns to the wheel.

**A tracker can't answer.** Known at once if not heard for 10 minutes (the app's "old"), otherwise when it fails to answer the first read. The key is blocked, the cover drops over it, and the line reads "Rex can't hear you." Walk closer and it lifts off by itself when Rex is heard. Or lift it (past 60%): "Rex stays with Sam." The key then goes home without him.

**Rex left with Sam:** his row says so, and Sam's card can't be removed. Joining Sam again listens for Rex and picks him up; going home then brings him.

## Safety

- Locked while hunting, like every key ("Finish the search first"). "Look for Rex" still works.
- No vibration. Reduce motion: everything instant, the cover simply on or off.
- **Several trackers:** today `rsApply` finishes one tag before asking the next, so if the second refuses, the first has already moved while the app says "Nothing was changed". Passes must not ship on that. Decided (owner, 2026-12-07): hold and read back **every** tag, then commit them. If one fails after another has committed, your radio follows long enough to bring the moved one back, and the app says which tag is where.

## First setup

- **No tracker adopted:** the friend's code is copied: speed, slot [slot] and channels, main channel included (G2). One line: "Sam's radio is on Medium Fast, so yours is too." No pass, no key: there is nobody to lose.
- **After a Reset with a tracker:** the tag's settings win, so setup starts on those and a friend elsewhere becomes a pass, left off.
- **"I'm the first":** no speed slider; Long Fast (the slider stays in Advanced). [slot] It keeps its private main channel, but pins the standard slot for its speed, so friends who add it can hear it.

## Code notes

- Reuse `rsTagHoldCommit`, `rsMoveRadio`, `rsListen` and the bubble and key. `applyLora` and `loraMatch` gain the slot; read-back must check it.
- `qsc.match` (the Match plate) is replaced by making a pass. The pin slider in Advanced stays.
- `rsSaveLastWorking` before each turn must not overwrite the home record: separate storage.
- Port the toy's springs and thresholds; don't retune without asking.

## Acceptance tests

- [x] Bench job above (2026-12-07, 7498 and Doggie).
- [x] Same speed and slot: added to the channel list, no pass. Different: a pass, and nothing on the radio changes. (2026-12-13, 7498: Medium Fast "Sam" made a pass, slot 15, export identical; Long Fast slot 20 "Pal" added, then Undo. Joining must be driven by PointerEvents: `ps` is a const, out of `peek`'s reach.)
- [ ] Join with no tracker, hear Sam, go home: region, speed, slot and channels read back exactly as before.
- [ ] Join with Doggie checked: tag first, then radio, heard. Home the same way.
- [x] Doggie unchecked: stays home, says so, heard again after going home. (2026-12-13, 7498, driven with `phone.mjs drag`: joined Sam with Doggie unchecked; radio read Medium Fast slot 15, Sam's channel in slot 2; row said "can't hear you until you go home"; going home took the channel out and the export was identical. Heard again: a traceroute from Doggie's USB to 7498 went direct both ways (6.0 and 11.25 dB) and the phone logged Doggie heard after the going-home export. The unchecked row read "comes along" until the sheet rebuilt; v99 makes it read "stays home" as the box changes.)
- [ ] Doggie off before joining: refused, nothing changed.
- [ ] Doggie off while visiting: cover drops; early let-go drops it back; lift, then touch outside re-hooks; lift and turn goes home; rejoin Sam finds him.
- [ ] Two trackers, the second off: neither moves.
- [ ] Radio off mid-join, app killed mid-join, channel add fails: home is still reachable. (2026-12-13, 7498, partial: joined Sam with no tracker, channel in slot 2; app killed 4 s into going home, while the radio restarted onto Long Fast; on relaunch the connect check found it home, took Sam's channel out of slot 2 and cleared the record; export identical. Left: radio off mid-join, app killed mid-join, channel add fails. The app's functions are block-scoped, so `peek` can't stub `setConfirmed` or `log`; a failed channel add needs a real failure, for example killing the app between the radio restart and the add. 2026-12-13, app killed mid-join: **failed**. Doggie unchecked; killed as the sheet read "restarting on Medium Fast". The radio came up on Medium Fast slot 15 without Sam's channel, but on relaunch `meshfinder.home.v1` was gone (no seated card, no way home) and `lastworking` was stale: WebView localStorage reaches disk a few seconds late, so a kill inside that window loses the record `psJoin` saved just before the move. Restored by USB; export identical. Needs a durable write for the home record (owner's call) before the rest of test 9. v100 (2026-12-13): the record goes through the native `MFStore` (SharedPreferences commit) before the radio moves; with no record on a pass's settings the connect check guesses home. Re-run 2026-12-13, 7498, tst1 unchecked: **passed**. Killed as the sheet read "restarting on Medium Fast, US, slot 15"; the radio came up on Medium Fast slot 15 without Sam's channel; on relaunch the record was in `MFStore` (not guessed), the card seated, "Pull the card down hard to go home"; pull, then key home: Long Fast, record cleared, export identical (`~/radio-backups/2026-12-13d/`). Seen: after the kill the sheet said "You're with Sam" although Sam's channel never went in, so you can't hear Sam and nothing offers Try again (open question). Channel add fails, 2026-12-13, 7498, tst1 unchecked: **failed**. Phone Bluetooth switched off (`cmd bluetooth_manager disable`) the moment the log read "Your radio is on Medium Fast, US, slot 15"; the sheet showed "You're on Sam's speed, but the channel didn't go in." with Try again and Go home, as specified. Bluetooth back on, Go home: Long Fast slot 0, "You're home.", record cleared. But Sam's channel was in slot 2: the write reached the radio before the link dropped, only the read-back failed, so `psAddChannels` never put its name in `home.channels` and `psDropChannels` left it. Export differed only in the channel URL (`~/radio-backups/2026-12-13e/`); slot 2 deleted by USB, export identical. Fix (owner OK, 2026-12-13): the channel's name goes in the home record before the write. v101 re-run, 2026-12-13, 7498, tst1 unchecked: **passed**. Bluetooth cut from an in-page 50 ms poll the moment the log read "Your radio is on Medium Fast, US, slot 15" (a 2 s log poll was too slow: the channel went in and read back first); the sheet showed "You're on Sam's speed, but the channel didn't go in." with Try again and Go home; the write had landed (slot 2 "Sam" by USB) and the record held `["Sam"]`. The app then gave up reconnecting (a stray cutter switched Bluetooth off a second time), so it was relaunched: the connect check found it with Sam; pull, key home: Long Fast, "Sam out of slot 2", record cleared, export identical (`~/radio-backups/2026-12-13f/`). Go home straight from the failed sheet, without a relaunch, is untried. Left: radio off mid-join (owner unplugs 7498); the guessed home is untried on a radio.)
- [x] Eight channels full; a code with 8; 0, 1 and 20 passes; names blank, 1 letter, 30 bytes, emoji; the same code twice; other region; custom speed. (2026-12-13, v101, 7498, tst1 unchecked, partial: codes fed to `qrScanResult` from node-built links. Blank name: pass "Friend", "only holds a default channel". 1 letter "A", 30 bytes, emoji "🐕Dog🌲": each a pass, saved. The same code twice: "Updated A’s pass", still one card. Other region (EU 868): no pass, the region line. Custom speed: no pass, the custom line. A code with 8 (7 named, 6 free): "Only room for 6 more"; it still made a pass, and joining it said "No room for C2’s channels ... Nothing changed." Eight full (F3-F8 added by USB, app relaunched): joining Sam said "No room for Sam’s channel ... Nothing changed." Channels deleted by USB; export identical (`~/radio-backups/2026-12-13g/`). Left: 0, 1 and 20 passes on the wheel, and how long and emoji names look on the card. The phone still holds these test passes. 2026-12-13, v101, 360x640 (`wm size 1080x1920`, density 480), lists written with `passesSave` from the saved passes: **passed**. 0: "No passes yet", a knob turn or push does nothing and says "Scan a friend on another speed to make one." 1 (A): a knob turn stays on A. 20 (P01-P20, copies of A and Sam): the wheel turns through P09 to P20 and stops there; at most 4 cards stand behind the front one. Names: the 30-byte name ends "Abcdefghijkl…" on the wheel and "Abcdefghi…" seated and in "Join Abcdefghi…", inside the card; "🐕Dog🌲" whole. Seating the long name and pulling it back: "Nothing changed", no home record. Test passes deleted; Sam kept for test 11.)
- [ ] With a pass on, "Go home first" (G3), test 11. (2026-12-14, v101, 7498 by Bluetooth, tst1 unchecked, partial. 7498 had no USB cable in, so the record is the app's own read of the radio (all LoRa fields, channel names, roles and keys) before and after: identical (`~/radio-backups/2026-12-14/`). Joined Sam (Medium Fast slot 15, Sam in slot 2). Region (Europe 868), speed pin (Medium Fast to Medium Slow; the pin snaps back to "now"), Replace all (from a rescan of Sam's code), Back, Reset and Adopt each said "Go home first: your radio is on Sam’s settings. Friends’ passes brings you back. Nothing changed." and nothing moved. Check my radio still ran ("Nothing was changed"). Pull, key home: Long Fast, record cleared. Not as written: rescanning the on pass's own code says "You already have this channel: Sam." instead of "Go home first" (the card is left alone, so nothing changes; owner's call whether the words must match). Left: names and the channel list (no guard on their paths, not driven), "Look for Rex" (needs a lost tracker).)
- [ ] Hunting lock; reduce motion; light and dark in every theme; 360x640, 390x844, 412x915.

## Parked

Key ring, rack and pinion, pull the pin, unhook, lean on the key, No words, One sign, a pass for every friend, the movable house: Design Brain's bible keeps why.
