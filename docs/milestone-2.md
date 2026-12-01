# Milestone 2: tracking while the phone is in your pocket

Defined with the owner in the design studio, 2026-12-01.

## Goal

If the owner locks the phone and pockets it while following a node (the dog), Mesh Finder keeps watching and still buzzes when it matters. Today it stops about 60 s after locking, and phone GPS stops at once (baseline in `TODO.md`), so a dog running past the leash gives no buzz.

## The idea: two modes, "in hand" and "in pocket"

"In pocket" means the app is not visible: the screen is locked or off, or another app is in front.

```
                     IN HAND (app visible)      IN POCKET (app not visible)
radar / map          drawn                      not drawn
gate buzzes          on                         OFF (the phone points nowhere)
leash buzz           on                         on   (same pattern, same 5 s delay)
gone-silent knock    on                         on   (same 5 min)
phone GPS            live                       about every 5 s (to measure; see tests)
radio link           connected, reconnects      connected, reconnects
notification         shown                      shown on the lock screen
```

Nothing tuned changes: buzz patterns, leash delay, silent time, exit-buzz count all stay as they are.

## Owner decisions (2026-12-01)

1. **Runs only while following a node.** No followed node: no background work, no notification. The notification is the "visible means armed" sign: if it is there, tracking is armed; if not, nothing can buzz.
2. **Gate buzzes are off in the pocket.** Leash and gone-silent stay on.
3. **Changed 2026-12-01 (owner, option B, after the spike):** swiping the app away from recents **ends tracking, visibly**. The spike showed the web view is destroyed on a swipe-away, so nothing could keep watching. The service stops, and the notification is replaced by a plain, silent one: "Tracking stopped - app was closed" (tap to reopen). Nothing looks armed when it isn't. Otherwise tracking keeps going until the owner stops following inside the app (slide to release, as today). Originally: swipe-away does not stop tracking; that needs a native watcher (parked, option A).
4. **Own radio lost while in the pocket:** if all 5 reconnect tries fail, play the gone-silent knock (same meaning: "you can no longer see the dog"). It plays once per loss, like the node's gone-silent knock.
5. **Notification: the leash bar.** Collapsed shows the plain line; expanded shows the leash bar.

## The notification

```
COLLAPSED (option A)
+------------------------------------------------+
| (o) Following Dog  -  240 m NE                  |
|     heard 12 s ago                              |
+------------------------------------------------+

EXPANDED (option B: the leash bar)
+------------------------------------------------+
| (o) Following Dog  -  240 m NE                  |
|     heard 12 s ago                              |
| you [==========(o)--------------|] leash 400 m  |
+------------------------------------------------+
```

- **(o) is the followed node's own color** from the app (the color its dot has on the radar), in the small dot before the name, the filled part of the bar, and the dot on the bar. The bar should read as "this node, on a leash".
- The bar runs from you (left) to the leash length (end mark). The node's dot sits at its distance. Rope paying out: full means at the leash end.
- **Past the leash:** bar full, dot pulled to the end mark, text "past leash by 40 m".
- **Gone quiet** (no position for 5 min, same as the app): the dot turns hollow where it was last heard, the fill fades, text "heard 6 min ago".
- **No leash set** (leash off): no bar; collapsed and expanded both show the plain line.
- **Own radio lost:** the line says so plainly ("Radio lost - reconnecting", then "Radio lost") and the dot turns hollow.
- Distances and directions use the app's units. Direction is a compass word (N, NE...), never an arrow: the phone in a pocket points nowhere.
- **Silent notification.** It never makes its own sound or vibration. All buzzes come from the tracking logic only (one signal, one meaning). Updates no faster than every few seconds, and only when the text or bar actually changes.
- **No "Stop following" button**, on purpose: a pocket press on the lock screen must never end tracking without the owner knowing. Tapping the notification opens the app.

### How to build the bar (suggested; confirm on the phone)

1. First choice: Android 16's progress-style notification (the Pixel 8a runs Android 16): a bar in the node's color with a small "tracker" icon that moves along it. Check that the color and the moving icon actually show on the lock screen.
2. Fallback: a custom expanded layout that shows the bar as a small bitmap drawn by the app (bar, node dot, end mark). Works on all Android versions.

Prototype both on the phone side by side if the first one looks wrong, then let the owner pick.

**Decided 2026-12-01 (owner):** the drawn bar (2). Built in v39. Found on the Pixel 8a: a custom expanded view is cut off after about two lines, so expanded shows the title and the bar, and the status line ("heard 12 s ago", "past leash by 40 ft", "Radio lost") moves up into the header. The channel is normal importance with no sound or vibration, because low importance put it in the folded "Silent" row.

## Technical approach (for Claude Code)

1. **Move the leash and gone-silent checks out of the drawing loop** onto their own 1 s timer, so they don't depend on the screen being drawn. No tuned constants change. (Already planned in `TODO.md`.)
2. **Foreground service** while a node is followed, with types for the connected Bluetooth device and location. Start it when following starts (while the app is visible), stop it when following stops.
3. **Spike first:** does the WebView keep running JavaScript with the service up and the phone locked for 10+ minutes? If yes, the existing tracking code keeps working. If no, fall back to a small native watcher for leash, gone-silent and radio-lost that receives the node positions and leash from the web side.
4. **Phone GPS in the pocket:** through the service, about every 5 s. Measure battery (see tests) before settling the rate.
5. **Swipe-away (option B):** stop the service and the wake lock, and show the silent "Tracking stopped - app was closed" notification. Reopening the app shows the current state.
6. **Keep the web code running when locked:** while tracking, tell the web view its window is still visible after the phone locks (spike, lock test 2: Chromium otherwise pauses the page after 60 s). The in-pocket flag comes from the native side, not from the page's visibility.
7. **Notification swiped away** (allowed since Android 14) while tracking: post it again, so the armed sign is always there.

## Acceptance tests (Pixel 8a, T1000-E as the "dog")

- [ ] Follow the T1000-E, lock the phone, wait 10 min: the notification stays and updates.
- [ ] Walk the T1000-E past the leash while the phone is locked in a pocket: the leash buzz comes after the usual 5 s delay, same pattern as in hand.
- [ ] Walk it back: the return tick comes and the buzzes stop.
- [ ] Turn the T1000-E off: the gone-silent knock comes after 5 min, phone locked.
- [ ] Turn your own radio off: after 5 failed reconnects the knock comes; the notification says "Radio lost".
- [ ] Gate: no gate buzzes while locked; gate buzzes return as soon as the app is visible.
- [ ] Stop following in the app: the notification disappears and nothing can buzz.
- [ ] Not following anything: no notification, no background work.
- [ ] Swipe the app away while following: tracking stops, the "Tracking stopped - app was closed" notification shows, nothing can buzz; reopen shows the right state.
- [ ] Swipe the tracking notification away while following: it comes back.
- [ ] Notification: collapsed line, expanded leash bar in the node's color, the node dot moves; past-leash, gone-quiet, no-leash and radio-lost states all look as designed, light and dark.
- [ ] Battery: phone battery drop over 1 hour following in the pocket. Report the number to the owner.

## Parked (not in M2)

- A radar drawn over the lock screen.
- Android "Live Update" status-bar chip.
- A Stop button that needs the phone unlocked first.
- Watching several nodes in the pocket (always-watch leash).
- Option A: a native watcher (own radio link, leash, gone-silent, radio-lost in Android code) so tracking survives a swipe-away. Revisit if swiping away by habit turns out to be a real problem.
