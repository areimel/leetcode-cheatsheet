# Linked List Cycle: QA review

Checked: `npm run video -- check` 0 errors, 21 warnings (all `layout/outside_safe_zone`). Snapshots at 0, 12.9, 20, 25.9, 31.6, 32.3, 38.8, 39.6, 51.5 s, plus the contact sheets.

## Brief items

| # | Item | Result | Evidence |
|---|---|---|---|
| 1 | Facts | PASS | Walk re-traced against `solution.py`: turn 1 slow 2, fast 0; turn 2 slow 0, fast 2; turn 3 both -4, `is` true. Speeds: slow 2 to 0 (one step), fast 2 to -4 (two steps). Trap `[1,1,1]`: value check matches on turn 1, `is` gives false. Time O(n), space O(1) match frontmatter. Hook "set costs O(n) space" matches article. |
| 2 | Script limits | PASS | 93 words (85-112). Longest line 9 words. `cues.json` total 51.74 s (≤ 55 s). Recap lines `caption: false`. No banned words, no "Introducing". |
| 3 | Captions vs speech | PASS | All `say` fields match `text` (two, zero, minus four, ones, O of n, O of one). |
| 4 | Scene contract | PASS | All 5 files: root id, `LC.scene`, `__timelines` match. Only hook lacks `LC.screen(`. |
| 5 | Banned code | PASS | No hits. `'left'` in walk.html is a screen direction argument, not a tween. |
| 6 | Timing discipline | PASS | Moves use `c.t(i)` with small offsets. |
| 7 | Sizes | PASS | Smallest text 36 px (recap cost plaque). Max scene length 48 lines. |
| 8 | Duplication | PASS | Shared `LC.llc.setup` / `LC.llc.plaque` are used. No repeated block of 8+ lines. |

Scratchpad checks: frame 0 (0 s) shows the full list 3, 2, 0, -4 with the back arc. Recap has no struck state. Recap row I "Two speeds" echoes chapter I "Slow and Fast".

## Findings

**P0 (wrong or misleading):** none.

**P1 (clearly hurts):** none.

**P2 (polish)**
- **20.1 s, `compositions/speeds.html` `#speeds-gap`.** The plaque "gap shrinks by 1 a turn" claims a gap that is never drawn. Fix: draw the node gap between the two runners, or change the plaque to "fast gains 1 node a turn".
- **15.6-19.6 s, `compositions/speeds.html`.** Both runners start on node 2, so the chase looks simplified. Already noted in the builder's REVIEW. Fix optional: start fast one node behind slow.
- **32.3 s, `compositions/walk.html`.** The fast tag's connector crosses the back arc near -4. Fix: move the fast tag or shorten its connector.
- **38.8-39.6 s, `compositions/trap.html`.** The "false" stamp has no on-screen reason. Fix optional: add a small plaque such as "fast.next is null".
- **Safe-zone warnings (21).** Seal 輪 and card text near the top edge, recap title on the left edge, recap cost on the bottom edge, `#hook-seen` span on the right edge. Same as the series, so accepted unless the series is also being tightened.

Not checked: colour roles against the linked-list overview's `SPEC.md` (red is used for the fast pointer and the head tag here; the overview was not opened).

## Process notes
- The QA brief forbids npm, but the task brief asked for `check` and `snap`, so both were run. `snap` wrote only to `.hyperframes/artifacts/snapshots/`.
