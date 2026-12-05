# Small specs

Detail for the "Small stuff" items in `TODO.md`, moved here on 2026-12-05 (owner: keep TODO.md short for token savings), wording unchanged. The TODO line and its "Done so far" count stay in `TODO.md`.

## App icon

From `TODO.md`: App icon (owner OK, 2026-12-01). Files in `assets/logo/`:

- Launcher (adaptive): foreground = the logo (see the v2 note below) scaled so the whole mark sits inside the 72 dp visible circle (it already fits; see `logo-size-check.png`); background = solid navy #0C2A3C (sampled from the logo). Regenerate all mipmap densities (Android Studio: Image Asset).
- **New logo (owner, 2026-12-02): `assets/logo/mesh-finder-logo-v2-1024.png` replaces v1** (v1 parked in `assets/logo/parked/mesh-tracker-logo-1024-v1.png`). Use it for the launcher icon in place of v1: textured navy background with a green M and a blue swoosh. The swoosh reaches near the left and right edges, so scale the foreground until the whole mark sits inside the 72 dp visible circle (check with a preview like `logo-size-check.png`), and take the background colour from the new image. Smaller icons still use the traced M until the owner redraws them.
- Smaller icons use **only the middle M**, traced from the owner's logo (owner, 2026-12-01; my redrawn versions with waves were rejected and parked in `assets/logo/parked/`). Master: `mesh-tracker-m.svg`; preview `m-check.png`.
- Themed icon (Android 13+ monochrome layer): `android/mono/mipmap-*/ic_launcher_monochrome.png` (108 dp, M about 52 dp tall, centred).
- Status bar / notification small icon: `android/status/drawable-*/ic_stat_mesh_tracker.png` (24 dp, white on transparent), used by the tracking notification.
- Check on the Pixel: home screen, themed icons on and off, the tracking notification, light and dark.
- The small M icon is a placeholder (owner, 2026-12-01: not happy with it; keep it for now). The owner redraws the small icon after all milestones are done; swap the files in then.

## Impossible jumps reset the trail

From `TODO.md`: Owner request (2026-12-01, out on a walk with the dog): impossible jumps reset the trail. Seen: after the tag loses and regains GPS, the first fix can land far off and the trail draws a long straight line to it.

- A new exact fix is **impossible** if (distance from the last trail point - 30 m GPS slack) / time between them is over the node's speed limit: **your trackers 15 m/s** (about 34 mph, faster than a dog can keep up), **everyone else 45 m/s** (about 100 mph). Time comes from the position's own GPS time when it has one, else when it was heard.
- An impossible fix still moves the dot (never hide where the dog might be), but **no trail line joins it**. It is held as "unconfirmed".
- Next fix agrees with the unconfirmed one (possible from it): it was a real move. **Old trail cleared**, a new trail starts from the unconfirmed point.
- Next fix agrees with the old trail instead: the unconfirmed fix was a glitch. It is dropped and the trail carries on.
- No buzz, no message; the leash and gate use the dot as today. Tuned numbers (15, 45, 30 m) are Claude's picks; tell the owner before changing.
- Tests: Demo with a fake jump of 2 km in 10 s (no line, then reset or drop); a fast but real run (dog at 12 m/s) never resets; a long GPS gap (5 min, 400 m away) joins normally.

## Trail smoothing

From `TODO.md`: Owner request (2026-12-01, on a walk): trail smoothing. **Decided: Thin + avg + round** (owner, 2026-12-01; feel reference `prototypes/trail-smoothing.html`, the green-bordered card). Hunt makes so many points the raw trail turns to scribble; in 300 simulated walks this cut the fake wiggle from +44% (typical GPS) and +91% (forest) to under 10%, while staying within about 1 m of raw for accuracy.

- **Thin:** keep a fix only if it is 15 m or more from the last kept one (about 2.5x GPS wobble). The first fix and the newest fix are always kept.
- **Average:** each kept point becomes (previous + 2 x itself + next) / 4. Never a trailing average (that lags about 20 m behind the dog). First and last points are not moved.
- **Round:** 2 passes of corner cutting (Chaikin: new points at 1/4 and 3/4 along each segment), ends kept.
- Display only: raw fixes stay saved; the leash, gate, distance and Last spot use the real dot. The trail's end always meets the dot exactly.
- Works per trail piece: the impossible-jump rule above breaks or resets the trail first, and each piece is smoothed on its own (never across a break).
- All nodes, radar and map view. The fading by age stays as it is.
- Tests: match the prototype's look on Demo; a sniffing stop (dog still for 5 min) shows as one point, not a knot; a sharp turn after a long straight still reads as a turn; the end of the trail sits on the dot at every update; 15 m is Claude's pick, tell the owner before changing.
