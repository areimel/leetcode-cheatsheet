# Valid Palindrome: QA review

Checked: `npm run video -- check problems/valid-palindrome` gives 0 errors, 24 warnings (23 expected
outside_safe_zone, 1 contrast). `snap` taken (5 frames). Narration 54.507 s, 94 words, 16 lines.
SPEC.md is missing: no spec exists for this video, so spec-level checks were done against the brief only.

## Brief checks
| # | Item | Result |
|---|---|---|
| 1 | Facts | PASS. Hook, mirror, walk, trap and recap claims all trace to the article. Worked example "A b,a" is re-traced below. |
| 2 | Script limits | PASS. Max line 9 words; 94 words; 54.5 s; recap lines `caption: false`; no banned words. |
| 3 | Captions vs speech | PASS. `say` matches `text` (O(n) → "O of n", O(1) → "O of one"). |
| 4 | Scene contract | PASS. All 5 ids match root, `LC.scene`, `__timelines`; element ids prefixed; only hook lacks `LC.screen`. |
| 5 | Banned code | PASS for tweens. `gsap.set('#mirror-axis', { left })` at mirror.html:20 is a set, not a tween (see P2). |
| 6 | Timing discipline | PASS. Offsets are small and relative to `c.t(i)`. |
| 7 | Sizes | PASS for read text (≥42px). Recap mini cells are small (see P2). No scene over 150 lines (max 47). |
| 8 | Duplication | PASS. No block of 8+ similar lines across scenes; pointer and row setup is in `lib.js`. |

## Walk re-trace (solution.py on "A b,a")
left=0, right=4. s[0]='A', s[4]='a' both alnum, equal lowered: left=1, right=3.
s[1]=' ' not alnum: left=2. s[2]='b' alnum, s[3]=',' not alnum: right=2.
left<right false, return True. Matches walk.html (left hops 0→1→2, right 4→3→2, both on b, "true").
Trap "0P": '0' and 'P' both alnum, '0' != 'p', return False. letters-only variant gives True. Matches trap.html.

## Findings
- **P1** `compositions/trap.html`, t≈39.4 s, index labels "0" and "1" under the night ground.
  Contrast 2.17:1 (WCAG AA needs 3:1). Fix: give the index labels in this scene a light colour
  (paper or ink-light) instead of the default dark ink.
- **P1** `compositions/trap.html`, t≈40.9 s, the right tag sits on the index "1" and hides it.
  Also `walk.html`, t≈27.3 s: the right tag stem covers index "4". Fix: drop the index labels under the
  tag cell in these two scenes, or lift the tag with a larger offset.
- **P2** `compositions/hook.html` / caption plaque, t≈13.6 s: "That costs O(n) space. Two pointers need
  none." wraps and leaves "none." alone on line 2. Fix: widen the caption plaque in the kit, or accept.
- **P2** `compositions/recap.html` (mini rows, size 56): cell letters render around 20px,
  small at phone width. Fix: size 64+ or drop the mini rows and keep only the three chips.
- **P2** `compositions/mirror.html:20`: `gsap.set` on `left` for the axis. Not a tween and set once,
  so it passes; move it into the CSS (`left: 538px` is already there) if you want the rule to be strict.
- **P2** `compositions/recap.html` at t≈51.5 s: the recap title and the mini rows show a tiny glyph
  overlap with the red seal and sun. Cosmetic only.

No P0 findings. The facts, walk, trap and recap all match the article and solution.

## Polish pass (status of each finding)
- P1 trap index contrast: **fixed.** `lib.row` takes `light: true`; trap index numbers and label use paper ink.
  One `contrast_aa_failure` warning remains at t=39.2 s: it is the cell "0" deliberately faded to 0.35
  for the wrong ("skip the zero") step, so the low contrast is the point. **Kept.**
- P1 tags covering index labels: **fixed.** The right tag is lowered to row bottom + 58 px in `lib.pointers`,
  below the index numbers, in every scene. Trap row moved up to y 660 so the plaque stays clear of the tag.
- P2 hook caption wrapped: **fixed.** Line 4 is now "That costs O(n) space. Pointers need none." (one line). Voice re-run: 97 words, 54.263 s.
- P2 recap mini letters: **fixed.** Mini rows are size 68 (were 56), x 700.
- P2 `gsap.set` on the axis: **fixed.** The axis is positioned and hidden in CSS; only a tween shows it.
- P2 recap title/seal near the sun: **kept.** Same placement as the pattern videos; the seal lands on the sun on purpose.
- SPEC.md missing: **fixed.** Written as built.

Final: `check` 0 errors, 23 warnings (22 outside_safe_zone + the kept contrast one). Compositions + lib.js: 267 lines.
