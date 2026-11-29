# Minimum Window Substring: QA review

Measured: `npm run video -- check problems/minimum-window-substring` gives `0 errors, 34 warnings`. Warnings are 33 `outside_safe_zone` (expected per KIT.md) and 1 `contrast_aa_failure` (see P2-1).
Snapshots looked at: 0 s, 13.8 s, 27.6 s, 41.4 s, 54.9 s (contact sheet and frames 00, 02, 03).

## Checks

| # | Item | Result |
|---|---|---|
| 1 | Facts | FAIL on cost (P1-1). Other facts pass: the `missing` counter, the BAC walk, and the `AA` trap all match the article and `solution.py`. |
| 2 | Script limits | PASS. 15 lines, 106 spoken words, max line 10 words, total 55.145 s (Hard limit 58 s). Recap lines have `caption: false`. No banned words, no line starts with "Introducing". |
| 3 | Captions vs speech | PASS. Only `say` overrides: "A A" for "AA" and "O of m plus n" for the O(...) line. |
| 4 | Scene contract | PASS. Ids match in all five files. Element ids are prefixed. Only `missing`, `walk`, `count` and `recap` call `LC.screen`. `hook` does not. |
| 5 | Banned code | PASS. No `Math.random`, `Date.now`, timers, `repeat: -1`, `.from(`, `fetch(`, or tweens of width/height/left/top. The `height` options on `LC.hop` are arc heights, not tweens. |
| 6 | Timing | PASS. Every move is `c.t(i)`/`c.end(i)` plus offsets of 0.1 to 2.6 s. |
| 7 | Sizes | PASS. Smallest read text is 28 px (index labels). Lines per scene file max 67. |
| 8 | Duplication | PASS. No helper repeated in two or more scenes. |

## Trace (`solution.py` on s = "ABDOBAC", t = "ABC")

Missing goes 3, 2 (A), 1 (B), then D, O, B, A are surplus (need goes negative). C gives 0. Shrink drops A, B, D, O (left goes 0 to 4). Window [4,6] is "BAC", length 3, recorded. B is then re-counted and missing is 1. Return "BAC". The walk scene matches each step: `missing 2`, `1`, `0`, `left` 0 to 4, `6 - 4 + 1 = 3`, the red B, `missing 1`, stamp BAC.

Trap `t = "AA"`, `s = "ABA"`: missing 2, then 1 at the first A, then 0 at the second A (window [0,2] = "ABA"). The count scene matches.

## Findings

**P1-1. Hook does not state the brute-force cost.** Time 4.1 to 7.4 s. File `videos/problems/minimum-window-substring/script.json`, hook line 2: "Brute force checks every substring: far too slow." PROBLEM-BRIEF requires the hook to name the cost. The article says O(m² · n). Fix: change the line to "Brute force checks every substring: m squared times n, far too slow." (about 11 words, ≤ 12). Then run `npm run video -- voice problems/minimum-window-substring` and `check` again. The scene code uses `c.t()`, so the other timings will follow.

**P2-1. Length plaque flagged for contrast at 27.57 s.** Time 27.6 s. File `compositions/walk.html`, `#walk-len`, which pops at `c.t(2) + 0.3` = 27.5 s. The snapshot was taken mid-entrance, so the dim plaque is probably a transition frame and not the settled look. The text colour pair itself (#f0c15c on #23305a) is fine. Fix: take `snap --at 29.5` to confirm the settled plaque. If it is still faded, make the plaque opaque at full alpha.

**P2-2. Final ABA stamp is not verified in any snapshot.** Time about 42.7 s. File `compositions/count.html`, `#count-ans`. No snapshot falls after the stamp is placed (the last count frame is at 41.4 s, and the recap starts at 43.8 s). Fix: take `snap --at 43.2` (after the stamp, before the recap) and confirm it is readable. The builder's REVIEW called it "small"; at 40 px serif it is readable in the contact sheet, but it should be checked.

## Notes (not defects)
- Walk uses `s = "ABDOBAC"`, not the article's 13-letter example. PROBLEM-BRIEF allows a smaller example when the article's does not fit on screen, and STORYLINES records the choice.
- Total length 55.1 s is over the 55 s film-shape guide but under the 58 s Hard limit, so it passes.

## Polish pass

- **P1-1 fixed.** Hook line 2 is now "Brute force checks every substring: O(m² · n), far too slow." (say: "m squared times n"). Voice re-run: 15 lines, 110 words, 56.569 s (Hard limit 58 s). The hook's brute-force scan was slowed to fit the longer line; the other scenes moved only by the offset (+1.4 s) because they use `c.t()`.
- **P2-1 fixed (was a transition frame).** At 29.5 s the `6 - 4 + 1 = 3` plaque is fully opaque and readable. The contrast warning no longer appears.
- **P2-2 fixed.** The ABA stamp is readable at 44.8 s; I raised it to 60 px.
- Kept: the caption wraps as "O(m² ·" / "n), far too slow." (cosmetic; the non-breaking spaces did not stop the break). Kept: `outside_safe_zone` warnings (expected). The phone sheet (`--review`) was not run; only `--at` snaps.
- Poster: 29.5 s. Shared setup was already in `lib.js` and all ids are scene-prefixed, so no refactor was needed.
