# Binary Search (problem): QA review

Checked: `npm run video -- check problems/binary-search` gave `0 errors, 27 warnings`. `snap` ran and the
contact sheet was read (`.hyperframes/artifacts/snapshots/0b15de53-*/contact-sheet.jpg`, frames at 0, 13, 26, 39, 52 s).
Duration 51.847 s. Spoken words 98 (each line at most 10 words). The worked example was re-traced by hand against
`solution.py` and matches.

## Findings

### P0 (wrong or misleading)
None. Every spoken claim and number is in the article. The walk (`mid = 2`, `3 < 9`, `lo = 3`, `mid = 4`, return 4),
the trap (`lo = hi = 0`, `0 < 0` false, returns -1 under `<`; `<=` finds it) and the recap time/space match
`solution.py` and the frontmatter.

### P1 (rule broken or clearly hurts)
1. **recap, row 1 vs chapter I.** `compositions/recap.html:12-13` and `script.json` recap lines. Chapter I is
   "Half Is Ruled Out", but the recap rows say "Keep a range." and "Check the middle." The "half is ruled out" idea
   never comes back. Fix: change the first recap line in `script.json` to "Keep a range, drop half." (or "Drop half
   each look.") and update the row text in `compositions/recap.html:12` to match. Keep it under 12 words. Re-run `voice`.

### P2 (polish)
2. **hook.html:25-26, direct `gsap.set` on `left` and `width`.** Brief item 5 says no tween of `left`/`top`/`width`.
   These are static layout sets, not animated, but they break the letter of the rule. Fix: move the
   `left`/`width` values into the `#hook-stairs` and `#hook-ticks` CSS in the `<style>` block, computed in `lib.js`
   as `LC.bsp`-style inline style, or set them with `style` on creation.
3. **Safe-zone warnings (27).** The row is 145 px cells, so cell 5 and the `target` plaque sit in the right-edge
   zone (`hook.html #hook-target` 2.88 s, `range.html #range-hi` 14.4 s, `walk.html #walk-hi` 20.2 s,
   `trap.html #trap-bad` 37.4 s, recap mini-row cells 3-4). Also captions sit in the bottom zone. Fix if wanted:
   `lib.js` `nums` size 145 to 130 and `.bsp-target` `left: 760px` to `left: 700px`. The captions and card
   warnings come from `compositions/kit/` and `videos/_kit/`, which this QA may not edit, so they are noted, not fixed.
   The SPEC already says these were kept on purpose.
4. **Snapshot of the sheet count.** REVIEW.md before this pass said 26 warnings; the current `check` reports 27.
   Harmless, but update the note if it is kept.

## Passed without findings
- Script limits: lines at most 10 words; 98 words total; `cues.json` total 51.847 s (≤ 55 s); recap lines have
  `caption: false`; no banned words; no line starts with "Introducing".
- Captions vs speech: every `say` matches `text` (only "O(log n)" respelled as "O of log n").
- Scene contract: all five `compositions/<id>.html` exist; `data-composition-id`, `LC.scene`, `__timelines` agree;
  element ids are prefixed by scene; `LC.screen` is in range, walk, trap, recap and absent in hook.
- Banned code: no `Math.random`, `Date.now`, `setTimeout`, `setInterval`, `requestAnimationFrame`, `repeat: -1`,
  `.from(`, `fetch(`. Font sizes all 40 px or larger. Scene files 37-63 lines.
- Timing: moves are offset from `c.t()` / `c.end()`.
- Duplication: no block of 8 or more similar lines repeated across scenes.
- Colour roles: indigo/teal/ochre/red/green match the overview use.
- Snapshots: target plaque, row, lo/hi/mid tags, strike and dimming, `lo = mid + 1`, stamp and recap rows show
  no overlaps or clipping at the sampled frames.

## Polish pass
- P1 fixed: recap row 1 is now "Keep a range, drop half." (re-voiced, 52.712 s, 109 words).
- P2 fixed: hook `left`/`width` moved into CSS (`#hook-ticks`, `#hook-stairs`).
- Row shrunk 145 -> 130 px (trap row too), target plaque left 700; recap minis size 54 at x 748 so row 1 text clears them.
- Item 4 ignored. Final check: 0 errors, 24 warnings (safe-zone, expected). Poster 30.4 s unchanged.
