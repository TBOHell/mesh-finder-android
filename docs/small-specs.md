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

## Direction arc capsule

From `TODO.md`: Direction arc: outlined capsule on the bezel's outer lip (design studio, 2026-12-05). Built v64 (B = 4, owner 2026-12-05).

- **Why:** the arc is drawn at Ro+10, 6 px wide, while Ro = S/2-3, so about 10 px fall off the drawing area (flat cut at the bottom, off screen at the sides on the Pixel). Rule: nothing draws past the screen edge.
- **Where:** on the bezel's outer lip (option A; beat B "make room", 22 px smaller, and C "inner lip", which crowds the beads on the inner edge).
- **Shape:** a capsule (rounded ends), 8 px wide, with a 3 px outline in the page background `--bg` in every theme (owner, 2026-12-05, at build time; the studio had picked `--ink` for light themes because a background outline there measured only 1.8 to 2.6:1 against the gate. On the phone it reads as a cut-out: white rim against the orange gate in light themes).
- **Bump:** the capsule stands out B px past the bezel rim; the bezel shrinks by 2B in diameter to make room, so nothing passes the screen edge. **B = 4** (owner, 2026-12-05): 8 px of diameter, about 2% at 360 wide. Constants `ARC_BUMP`, `ARC_W`, `ARC_LINE`, `ARC_FILL` in `web/index.html`.
- **Fill:** 75% normally, 100% in near mode (M5), so it stays readable as the Bluetooth guess when the gate fills the bezel.
- **Notch:** on the capsule's inner side, at the best guess.
- **Contrast targets:** outline vs gate 2.0:1 or more (dark, 34% gate) up to 5.7:1 (light, 70% gate); outline vs arc 3.9:1 (light), 4.7:1 (dark). A plain 40% arc on a full-ring gate measured 1.13:1 (light), 1.17:1 (dark), which is why the outline exists.
- **Rule (owner, 2026-12-05):** look-alike shades side by side get a thick contrasting outline plus a physical bump; a hairline is not enough. The thin groove line was tried and parked (`docs/parked.md`).
- **Open (owner):** hide the arc below a minimum distance (for example 30 m)? It sits near its widest at close range (drift capped at 98% of distance; about 88 degrees across at 9 ft).
- **Check:** 360x640, 390x844, 412x915, every theme light and dark, arc widths 2 and 85 degrees, near mode with a full-ring gate; nothing clipped at any edge; the bead drag-off distance (`Ro + 10` in `web/index.html`) still feels right with the smaller bezel.

## Light-theme orange

From `TODO.md`: Light-theme orange (owner, 2026-12-07). Reference: `prototypes/orange-picks/index.html`, Medium.

- **Words and filled buttons: `#b25000`.** Rings, bars, outlines, the radar and the arc keep `#d2691e`. Dark themes and Navy keep `#ff8c3a` everywhere.
- **How:** a second variable, `--accent-ink`: `#b25000` in the light `:root`, `var(--accent)` in dark and Navy. Use it wherever `--accent` colors text, and as the fill (and its border) under white words: `button.primary`, `.seg button[aria-pressed=true]`. White on `#ff8c3a` in dark themes is unchanged here.
- **Chosen plate (`.rs-plate.chosen`), light themes:** no 10% orange tint. With it the words drop to about 4.1:1; the 2 px border already says "chosen".
- **Orange swatches, all kept (owner, 2026-12-07: "I like that orange"):**

  | Name | Hex | Use |
  |---|---|---|
  | Medium | `#b25000` | Light themes: words, filled buttons |
  | Light | `#d2691e` | Light themes: shapes |
  | Bright | `#ff8c3a` | Dark themes and Navy |
  | Dark | `#a34d12` | Parked, not used |

- **Why:** 4.5 to 5.2:1 on the light page and paper colors (goal 4.5; `#d2691e` is 3.2 to 3.6). Lost: `#a34d12`, too dark.
- **Check:** every light theme at 360x640, 390x844, 412x915; dark themes look the same as before.

## Tab gray

From `TODO.md` (studio round 2026-12-12, owner pick 1B): light-theme inactive tab names measured 3.95-4.04:1 (target 4.5). Instead of a tab-only ink, darken `--mute` everywhere.

- **`--mute` darkens in the light themes:** Earth `#6b6a65` -> `#62615c`, Stone `#686868` -> `#5e5e5e`, Slate `#5d6873` -> `#545e68` (4.60-4.62:1 on the tab). The dark themes and Navy keep their own `--mute`.
- **One gray, one meaning:** no new tab-only token and no new gray (`--stale` stays as it is). `--mute` is the secondary text color, used about 60 times, so darkening it lifts contrast everywhere it appears.
- **Few colors (owner):** keep the palette to a few colors and tones of them. Every screen shifts a little: look at each after the change.
- **Check:** inactive tab names reach 4.5:1; every light theme at 360x640, 390x844, 412x915; dark themes and Navy look the same as before.

## Studio picks

From `TODO.md`: Studio picks (owner, 2026-12-07; `prototypes/studio-picks/`). The M6 spec has the two first-setup changes; the guest pass spec has the rest.

- **First setup:** no speed slider under "I'm the first"; a PIN hint before Android's box (`docs/milestone-6.md`, First setup).
- **Adopt, tag on another speed:** the tag moves to your speed; your radio never moves. It replaces "Set the same speed on both in the Meshtastic app". Speed only: a different region still refuses. The tag's old speed is saved with its other original settings.
- **Check my radio, tracker channel missing:** a "Put it back" button on that row, using the key saved on the phone. Check itself still writes nothing. No free slot: say so, change nothing.
- **Who you'd lose:** leave out a tracker that is moving with you; name one that isn't.
- **No change (confirmed):** Replace all keeps refusing when it would move you off a tracker's frequency; Add skips channels with no name, Replace all copies them.

## Studio round 3

From studio board 3 (owner, 2026-12-12; `prototypes/studio-round-2026-12-12/meta.md`, Board 3). Two small builds here; pick 1C (near mode's gate) is in `docs/milestone-5.md`.

### All nodes grip ridges (pick 2B)

```
 still            held              past full (60 px+)
 .----------.     .----------.      .------------.
 | ======== |     |##========|      |  ≡≡≡≡≡≡≡≡  |   ridges squeeze together,
 | ======== |     |##========|      |            |   recess widens a little
 | ======== |     |##========|      '------------'
 '----------'     '----------'       x0.2 stretch shows below the header
  All nodes        recess presses in,
                   ridges turn orange
```

- **Replaces the pill** at the top of the All nodes header, and the pill's widening when held (44 -> 58 px; `docs/notebook-depth.md` section 4). The pill's orange when held stays, now on the ridges.
- **Still:** three ridges, each 2 px tall with 1 px rounded ends, 3 px apart, in `--mute`; inside a recess 56 px wide, padding 5 px by 8 px, radius 8 px, fill `--bg`, `inset 0 1px 2px rgba(0,0,0,.18)`. No new color: `--mute` is the gray darkened in board 2.
- **Held** (pointer down on the handle or header): the recess presses in, `inset 0 2px 4px rgba(0,0,0,.3)`, fill `--line`, and the ridges turn `--accent` (a shape, so `#d2691e` in light themes, `#ff8c3a` in dark and Navy; owner, 2026-12-12); 120 ms, then holds. Released, they go back to `--mute` with the recess.
- **Past full:** with q = min(1, past / 60 px), the ridge gap goes 3 -> 1 px and the recess widens by up to 8% (scaleX 1 + 0.08q). The give is at the finger; the x0.2 stretch below shows the page moving. Release: the ridges spread back with the sheet's own spring.
- **Header** grows 4 px to fit the recess. The drag area stays the handle and the header, never the list.
- **Keyboard:** the handle keeps its focus ring and label; Arrow Up pulls toward full, as today.
- **Reduce motion:** held and released states switch without easing; the squeeze still follows the finger (it is the finger's own motion).
- **Check:** 360x640, 390x844, 412x915, large text, every theme, light and dark: the ridges read as a grip and the recess never reads as a gap.
- Parked: A (the pill that squashes), C (a finger notch cut into the sheet edge: faint give, and it read as a gap at 360 wide). `docs/parked.md`.

### First setup PIN line above Connect (pick 3A)

```
 Menu, Radio card
  No radio · Not connected
  Android will ask for a PIN.          <- new, blue rule at its left
  Radio with a screen: type the
  number it shows. No screen: 123456.
  [      Connect radio      ]
  Try Demo instead
```

- **Why here:** Android shows its own PIN box the moment the app connects, before first setup can open (setup opens only once a connected radio reports no region). The M6 Pair page that was meant to carry this line is not built: the Bluetooth plugin can't pass the PIN. So the line sits on the door you're about to open.
- **Words:** "Android will ask for a PIN." (bold) then "Radio with a screen: type the number it shows. No screen: 123456."
- **Where:** in the Radio card, just above "Connect radio", as a `hint left` paragraph with a 3 px `--blue` rule on its left. The existing line under the buttons (disconnect the Meshtastic app first) stays.
- **When:** only while no radio has ever connected on this phone (`meshfinder.lastRadio` is empty). After the first connection the line goes; a radio Android already knows doesn't ask again. Adopt keeps its own PIN line (it pairs a tag, a different radio).
- **Nothing else changes:** Mesh Finder still has no PIN field; Android's box takes the PIN.
- **Later:** if the Pair page is built, its line replaces this one.
- Parked: B (wait for the Pair page). `docs/parked.md`.

