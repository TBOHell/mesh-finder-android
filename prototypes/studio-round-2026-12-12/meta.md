# Studio round 2026-12-12 (boards 2 and 3)

- Date: 2026-12-12
- Version: v92 (no app changes)
- Milestone: M6; touches M2, M4, M5
- Status: active
- Tags: contrast, one-meaning, physical-analog, perception, feedback, layered
- Entry file: https://claude.ai/artifact/YZmVKg2ozpwzfsHML8DQ23 (private to the owner; the board's HTML was not copied here, the link keeps the latest version)
- Summary: Five studio items on one board of five cards, options side by side with a pick each, feel toys for the rubber band and the close-range arc, live contrast for the tabs, row wording for Check. The owner picked 1B 2C 3A 4B 5C.
- Findings (owner, 2026-12-12): five decided; written into the specs on 2026-12-12:
  1. Light tab names: B, darken `--mute` everywhere to the candidate hexes (Earth #62615c, Stone #5e5e5e, Slate #545e68). `docs/small-specs.md` (Tab gray), `docs/notebook-depth.md` section 2.
  2. Rubber band past full: C, stretch the contents (owner over the agent's B); the sheet keeps covering the whole page at full; the give shows grabbing the handle works the page. Tuned x0.2 unchanged. `docs/notebook-depth.md` section 4.
  3. Close-range arc for friends: A, fade by spread (full at 45 deg, gone at 60 deg each side, eased; bead and distance stay). `docs/milestone-4.md`.
  4. Check's "never come back": B, Check asks the tag once (read-only, only if heard in the last 10 min, 30 s wait); no answer or a radio error is said in plain words. Needs words for error 34 in `ROUTING_WORDS`. `docs/milestone-6.md`.
  5. Children's museum lens: C, folded into principles; layered depth is universal principle 18 (owner: universal). The lens stays as a review checklist. No app-repo spec.
- Board 3 (https://claude.ai/artifact/W2MZ3LXWXz2ptVcryJYSVp, private to the owner), picked 2026-12-12: 1C 2B 3A; written into the specs on 2026-12-12:
  1. Near mode's gate under Bluetooth jitter: C, smooth it, never fade (owner over the agent's A). Uses M5's existing 2 s averaging and 2 s width ease; a new acceptance test checks it doesn't lag walking in. The arc's fade stays friends-only. `docs/milestone-5.md`, `docs/milestone-4.md`.
  2. All nodes handle: B, grip ridges that press in when held and squeeze past full. `docs/small-specs.md` (Studio round 3), `docs/notebook-depth.md` section 4.
  3. First-setup PIN hint: A, one line above Connect radio while no radio has connected yet. `docs/small-specs.md` (Studio round 3), `docs/milestone-6.md`.
  Parked: 1A same fade, 1B soft edges, compass needle fade; 2A squashing pill, 2C finger notch; 3B wait for the Pair page.
- Parked: tab option C (lighter tab); board 3's losers (above).
- Design bible: `design-brain/projects/mesh-finder/bible.md#studio-round-2-the-owners-picks`
