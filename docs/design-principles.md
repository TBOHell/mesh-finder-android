# My Design Principles & Working Preferences
*Distilled from building Mesh Finder (offline Meshtastic tracker: compass + radar + notebook), Nov 2026. Each rule notes **what** it is, **when/where** it applies, **why** it matters, and a real example.*

**Who this is for:** Me, an industrial designer at heart. I love how things are made and how physical objects work more than making things pretty. I build lightweight, offline, personal tools that I and my friends rely on outdoors, sometimes in high-stakes moments, like finding my dog after she ran into a state forest. I learn best by touching, seeing, and comparing. I forget things easily, so structure and reminders matter.

---

## 1. Core philosophy

### 1.1 Physical analogs, behaving like the real thing
- **What:** Model interfaces on real objects: notebooks with planner tabs, paper sheets pulled from behind tabs, a compass bezel, beads you pull off a ring, dials with detents, a slider you push to the end. They must *behave* like the object, not just look like it: pages have weight and tilt when swiped, sheets slide out from *behind* the tabs, a bead snaps home if dropped back.
- **When/where:** Every UI. Especially navigation (tabs and pages), settings (dials, not number boxes), and destructive or important actions (physical gestures).
- **Why:** Real-world objects come with built-in intuition and muscle memory. If a thing acts like its real counterpart, nobody needs to be taught how to use it.
- **Example:** Groups as planner tabs beat a "bubble" switcher. The tabs exist in 3D space, inactive ones sit lower and faded, and the selected one is in front with a status stripe.

### 1.2 Mechanical over digital
- **What:** Prefer physical, mechanical, visible mechanisms over hidden software logic, both in hardware (wires and relays over chips) and in UI (a visible gate wedge over a hidden threshold).
- **Why:** You can see how it works, predict it, and trust it.

### 1.3 Safeguards so built-in they go unnoticed (my highest praise)
- **What:** Protection against mistakes should be part of the gesture itself, not a confirmation popup.
- **When/where:** Anything risky: stopping tracking, deleting, changing tracking settings mid-use.
- **Why:** Popups train you to tap "OK" without reading. A gesture that physically can't happen by accident is safer *and* calmer.
- **Examples:** Slide-to-release (you must push all the way, and it springs back if you let go early). Pull the bead off the bezel. Dials that only turn when grabbed. Two-tap arm for "Forget". An 8-second Undo instead of "Are you sure?".

### 1.4 Simple, intuitive, interactive, and calm
- **What:** The fewest elements that do the job. Remove before adding. Keep the main instrument clean; empty space is fine.
- **When/where:** Every review. Ask "what can go?" before "what can we add?"
- **Why:** Clutter hides the one thing that matters (where is my dog?).
- **Examples:** Removed the CoMaps bridging ("felt bloated"), the data above the radar, the top node button, and the no-Bluetooth banner. Kept the top corners empty.

### 1.5 Reliability beats features
- **What:** When a feature and dependability conflict, dependability wins.
- **Why:** These tools get used in the field, offline, under stress.
- **Example:** Pinned "always tracked" nodes were rejected because more buzzing sources means more false alarms.

---

## 2. Feedback

### 2.1 Unobtrusive, elegant, but obvious feedback (universal rule)
- **What:** Every user input gets clear, quiet confirmation that it's working: a ring that fills during a long-press, a bar that fills under the heading tape, a ripple when a new position arrives, a button that presses in slightly, a page that tilts as you drag it.
- **When/where:** All UI projects, every input, especially holds, drags, and anything with a delay.
- **Why:** This is what moves a design from *usable* to *intuitive*. Without feedback you wonder "is it doing anything?"

### 2.2 One signal = one meaning
- **What:** Each output channel means exactly one thing, always. In Mesh Finder, vibration means only **tracking** (entering the gate, left or right of it, past the leash, gone silent). No UI buzzes at all.
- **When/where:** Haptics, sounds, colors, status dots, gestures.
- **Why:** A signal that sometimes means something else "cries wolf", and people learn to ignore it. A buzz you trust is worth more than a buzz on every tap.

### 2.3 Motion hides jumps; motion has weight
- **What:** Avoid layout jumps with continuous motion that has mass: a page turn with weight, sheets rising with a slight overshoot, one shape that transforms instead of two layouts that swap (the compass ring unrolls into the map's heading tape while you hold).
- **When/where:** Transitions between views, focus changes, anything that would otherwise "pop".
- **Why:** Sudden disappearing and reappearing is jarring and disorienting. Smooth, physical motion keeps you oriented.
- **Lesson:** A blur once covered the jump between views. When the motion became one continuous shape, the blur was no longer needed and was removed. Fix the jump instead of hiding it.
- **Rule:** Always respect "reduce motion" settings.

### 2.4 Let the display carry information visually
- **What:** Shapes and sizes encode meaning so you don't need to read numbers.
- **Example:** In "By distance" mode, the gate's width shows how far the node is: wide means close, narrow means far.
- **Why:** You can read it in a glance while walking, driving, or one-handed.

### 2.5 Visible means armed
- **What:** Anything that can buzz must be visible on screen *and* something you chose. In Mesh Finder, the only leash is the one on the node you're following, drawn as a dashed ring you can see.
- **When/where:** Every alert, alarm, or background watcher.
- **Why:** A buzz should never be a surprise. If you can see whether it's on and where it is, you trust it. A setting you forgot about (an "always watch" list) turns into an annoyance and teaches you to ignore the buzz.
- **Example:** The "always watch" leash for several nodes was prototyped and parked: useful, but easy to forget it's on.

### 2.6 Smooth tension for one deliberate action; fraying for consequences
- **What:** A single, long, deliberate action (like letting go of a followed node) gets tension that builds smoothly and releases in one clean break: the node-colored lead thins as you slide, you can hold the strain, and it snaps only when you let go. Separate breaking strands, like a fraying rope, are reserved as a warning that what you're doing has bad consequences (for example, forgetting a node).
- **Why:** One action, one smooth build-up, is calm and satisfying. Step-by-step breaks read as damage, so save them for when damage is the message.
- **Example:** "Stretch and snap" (B) won over "three strands" (C) for stopping following, 2026-12-01.

- **Update 2026-12-02:** the owner moved removing a channel to the same lead language as stopping a follow: one lead that thins under tension and snaps when you let go past the breaking point. Fraying strands were tried for it and parked. One gesture language for letting go of things.

### 2.7 Readable on the move beats more information
- **What:** When in doubt, show less and keep it steady. Smooth and damped over jumpy; one clear cue over several precise ones. The data is inexact, so the display should never twitch with every reading.
- **When/where:** Anything you read while walking, driving or holding a shaking phone: the dial, bands, distances, trails.
- **Why:** A display that jumps can't be read at a glance, and a glance is all you get in the field.
- **Examples:** Today's fading trail and dot beat fog circles and breadcrumbs; the outer band is damped like a needle in oil; old and far nodes leave the radar and keep only their bezel bead (2026-12-01).

### 2.8 Old has two steps, one meaning
- **What:** Gray means "old", in two steps. After 10 minutes the position is old: the age text turns gray and the radar dot fades to 40% and loses its name (2026-12-02; it no longer leaves the radar). After 1 hour the node is probably gone: the whole row greys and sinks to the bottom of lists.
- **Why:** One color, one meaning (2.2), just stronger as it ages. Nothing else uses gray this way.

### 2.9 Contrast is hierarchy (check it in grayscale)
- **What:** How far a thing stands out from its background shows how much it matters. Check every screen in grayscale. Things you act on (your position, a followed node, the trail) get the most contrast. Background information (terrain lines, labels) sits in the middle grays. Old things fade. Things of equal weight (you and the dog) get equal brightness, and color is the next step that tells them apart.
- **Numbers (M7 map, contrast against the map background):** thin lines about 1.5:1 (1.7 in dark), index lines 2.2 (2.4), height labels 2.6 (2.8), trail 3.5 or more with a dark edge in light mode, you and node dots 3.0 or more, an old node at 40% opacity about 1.6. Adjust these numbers rather than eyeballing.
- **Why:** In a squint or a shaking glance, only the contrast survives. If the map outshouts the dog, the hierarchy is wrong.

---

## 3. Interaction rules

### 3.1 Hold-to-activate belongs on big targets
- **What:** Long-press only on large areas (the whole compass, the middle of the radar, roomy list rows). Never in a cramped spot between other controls.
- **Why:** A resting thumb can trigger a hold by accident. Large areas make holds deliberate.

### 3.2 One hand, thumb zone
- **What:** Put frequent controls in the bottom half. Top corners are hard to reach, so use them for glance-only status or leave them empty. Avoid two-hand gestures (pinch) on small or moving targets.
- **Why:** Real use is one-handed: holding a leash, a steering wheel, or a radio.

### 3.3 Gestures must not collide
- **What:** A swipe meant for one thing must not operate another (a page swipe shouldn't move a slider). Fine controls need a deliberate grab.
- **Why:** Accidental changes to tracking settings are dangerous and invisible.

### 3.4 Safest option is the default; alternatives are opt-in
- **What:** Ship the most foolproof gesture as the default and offer more physical or advanced ones as options.
- **Example:** Slide-to-release is the default; "Pull the bead" is an option.

### 3.5 Undo over confirm; arm before destroy
- **What:** Reversible actions get a short Undo window (Mesh Finder uses 8 seconds) with a visible draining bar. Destructive actions need a two-tap arm.
- **Why:** You stay in flow and still can't lose data by accident.

### 3.6 Consistent escape hatches
- **What:** The control that opened something also closes it (tap the menu square again). Escape, the close button, tapping outside, and dragging down all close sheets.
- **Why:** You never feel trapped, and you don't have to remember which way out works.

### 3.7 Exit a big mode only on purpose
- **What:** Full-screen modes (the map view) close with a deliberate hold, never a stray tap.

### 3.8 Speech bubbles are for things that need context, and they are rare
- **What:** A speech-bubble window that points at a specific UI element. Use it only for (1) important decisions that need a second input (a risky change: the bubble holds the key), (2) important information whose meaning depends on one element (setup introductions, a warning about one node), and (3) later, things that belong to one node on the map (a friend's canned message or emoji above their node).
- **Rule:** Touching anywhere else closes it, and if it held an unapplied change, the control snaps back to where it was.
- **Why:** The pointer shows exactly what the bubble is about. Used everywhere, it turns into noise.
- **Example:** Moving the speed pin opens "Change speed to Medium Fast, tap to change" under the slider (M6 prototype v3, 2026-12-02).

---

## 4. Layout and visual language

### 4.1 Vibrant on neutral
- **What:** Calm, earthy, neutral surfaces (paper, bezel, topo lines), with bright color reserved for what matters: nodes, the gate, status. Full light and dark themes.
- **Why:** Your eye goes straight to the important thing.

### 4.2 The instrument is the hero
- **What:** The compass and radar fill as much of the screen as possible. The outer bezel stays fixed while the inside changes. It sits a consistent distance from the screen edges.
- **Why:** A stable frame means your eye knows where to look. Size equals readability outdoors.

### 4.3 Lists on pages, forms on sheets
- **What:** Notebook pages hold short, tappable lists. Anything with fine text, explanations, or many options goes on a tall pull-out sheet.
- **Why:** Squeezed forms are hard to read and use. (We learned this from v16, where the menu as a page was too cramped.)

### 4.4 Put controls next to what they change
- **What:** If you need to *watch* something while adjusting it, the control should be beside it, or on it.
- **Example:** Gate width and zoom are changed right on the compass: drag either edge of the gate, pinch to zoom. The menu sliders for them were removed.

### 4.5 Status at a glance, always visible
- **What:** Connection status as a colored dot on the menu square and a stripe on the active tab.
- **Why:** You never need to open a menu to know whether the radio is alive.

### 4.6 Fit every screen
- **What:** Design for small phones (360x640) first, then check medium and large. Nothing should scroll the whole page. Keep a fallback layout for tiny screens in mind.

---

## 5. How I like to work with Claude (process)

| Rule | When | Why |
|---|---|---|
| **Always include simple sketches** (inline diagrams of layouts, zones, side-by-side options) | Explaining any idea, even basic ones | I understand visually much faster than from text |
| **End every reply with a short prompt to pull the to-do list**: a divider line, then `To do (say "todo")` (and `Open questions (say "questions")` where they exist); no pasted list (changed 2026-12-06; was a full "Still to do" list) | Every reply in a project | I forget things; one word brings the list back without the noise of a list every reply |
| **No emojis** | Every reply | I don't want them |
| **Prototype options side by side before committing** | Any big UI decision | I decide by touching, not imagining (bubble vs tabs, the four calm-mode gestures) |
| **Pros and cons checked against my design philosophy** | Weighing an idea | Keeps decisions consistent with the rules above |
| **Compare old vs new (tables, before/after)** | After each change | I learn by seeing where I was, where I am, and where I'm going |
| **Test weird and extreme values on every new input** (huge, negative, zero, blank, emoji, non-numeric) | Every new field or setting | Prevents overflows and crashes |
| **Test every screen size, light and dark, plus regressions** | Before each release | Small screens break first |
| **Rewrite-from-scratch review** | After a batch of changes or a milestone | Learn better structure from hindsight, even if we don't rewrite |
| **Number versions and keep backups** | Every release | I can compare and go back |
| **Park ideas, don't delete them** | When an option loses | Today's loser may fit a future layout (the bubble switcher for small screens) |
| **Walk me through steps plainly** | Tools I'm new to (Android Studio, APK builds) | So I can do it myself |
| **Make my insights into rules when I name them** | When I say "make this a rule" | My preferences compound over projects |

---

## 6. Patterns Claude noticed (extra observations)

1. **I think in 3D space and physical models.** I described tabs "existing in 3D space" and grabbing a bead "like a figure off a 3D terrain model". Spatial metaphors land instantly.
2. **I judge designs by real-world stakes.** Every decision comes back to "what happens in the field when it matters?" (the lost dog, off-roading in CO/UT/MT, handing radios to friends).
3. **I'd rather remove than add.** Scope trimming is a feature: Android only, offline only, CoMaps bridging dropped.
4. **I want to name principles.** When something clicks I want it turned into a rule. This document is that habit.
5. **I evaluate in detail, option by option.** I give nuanced verdicts (e.g., "pinch is the weakest, but keep the physicality going full steam"), so give me real choices, not one answer.
6. **I like tactility in motion.** Weight, springs, detents, snapping, fills. These are what make me say "I love it".
7. **Consistency of meaning matters beyond haptics.** The same color, gesture, or position should always mean the same thing.
8. **Feedback and safeguards are one idea.** The best feedback *is* the safeguard: the slide's fill shows progress *and* prevents accidents.
9. **I respond to real screenshots and sketches.** Show the actual state, not a description of it.
10. **I prefer self-owned, lightweight, offline tools** over big apps. "The official app sucks except for settings" means I'll build my own focused tool.

---

## 7. Paste-ready short version (for main preferences)

> I'm an industrial designer who loves how things work. For any UI: model it on real physical objects and make it behave like them (tabs, sheets, dials with detents, sliders). Prefer mechanical/visible over hidden logic. Safeguards should be built into gestures so they go unnoticed (slide to confirm, grab to turn, Undo instead of popups). Always give unobtrusive, elegant, but obvious feedback for every input (filling rings or bars, press-in, ripples). Each signal means one thing only (e.g., haptics only for the core purpose, never UI noise), and anything that can buzz must be visible on screen and something I chose (visible means armed). Use weighted, continuous motion instead of layout jumps; respect reduced motion. Hold-to-activate only on large targets; keep controls in the one-hand thumb zone; gestures must never collide with fine controls. Safest option as default, alternatives opt-in. Lists on pages, forms on tall sheets; controls beside or on what they change. Vibrant accents on a calm neutral base, light and dark. Remove before adding; reliability beats features. When working with me: no emojis, always include simple sketches, end replies with a divider and a short prompt to say "todo" for the to-do list (no pasted list), prototype options side by side, compare old vs new, weigh pros and cons against these principles, test extreme values and all screen sizes, do a rewrite-from-scratch review after milestones, and park losing ideas instead of deleting them.
