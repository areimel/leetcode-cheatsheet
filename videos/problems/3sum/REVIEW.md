# 3Sum: QA review

Read-only QA against `src/content/docs/patterns/two-pointers/3sum.mdx`, `solutions/3sum/solution.py`,
`script.json`, `cues.json` and `compositions/*.html`. `check`: 0 errors, 42 warnings (all `outside_safe_zone`).
Snapshots: beats sheet, phone sheet, recap end frames at 49.9 s and 52.4 s.

## Checks

| # | Item | Result |
|---|---|---|
| 1 | Facts | PASS. Every number and label traces to the article or to the worked example (see trace below). |
| 2 | Script limits | PASS. 16 lines, 105 words (85-112), max 9 words per line, total 52.855 s (≤ 58), recap lines `caption: false`, no banned words or "Introducing". |
| 3 | Captions vs speech | PASS. All six `say` overrides match `text` (symbols respelled only). |
| 4 | Scene contract | PASS. hook, fix, walk, dupes, recap: ids match root, `LC.scene`, and `__timelines`. Element ids are prefixed. Four scenes call `LC.screen`; hook does not. |
| 5 | Banned code | PASS. No `Math.random`, `Date.now`, timers, `repeat: -1`, `.from(`, `fetch(`, or tweens of width/height/left/top. |
| 6 | Timing discipline | PASS. Moves use `c.t(i)`/`c.end(i)` with small offsets. The only absolute value is `y: 1200` (layout, not timing). |
| 7 | Sizes | PASS. Smallest text is 38 px (found plaques). Largest scene file is 61 lines. |
| 8 | Duplication | PASS. Shared logic is in `lib.js` (`LC.threeSum`), not repeated across scenes. |

## Trace (re-worked by hand against solution.py)

Sorted `[-4, -1, -1, 0, 1, 2]`, n = 6.

- i=0 (-4): left 1→5. Sums -3, -3, -2, -1, then left meets right. No hit. Matches walk (sums -3, -2, -1).
- i=1 (-1): no skip (nums[1] != nums[0]). left 2, right 5: -1-1+2 = 0, record. left 3, right 4: -1+0+1 = 0, record. Matches walk.
- i=2 (-1): skipped because nums[2] == nums[1]. Without the skip: left 3, right 5 gives 1 (> 0), so right moves to 4, then -1+0+1 = 0 records a second time. Matches dupes.
- i=3 (0): left 4, right 5 gives 3 (> 0). No hit.
- Result `[[-1,-1,2],[-1,0,1]]` matches the article.

Hook arithmetic (unsorted `[-1,0,1,2,-1,-4]`, triple at cells 0-2) and the "need a pair: sum 4" plaque (0 - (-4)) are correct.

## Findings

**P0 (wrong or misleading):** none.

**P1 (clearly hurts):**

1. **dupes, 34.3-36.9 s (`compositions/dupes.html` line 25).** The sum plaque starts as `−1 = −1`, a tautology on screen. It shows for about 1.5 s before the next beat. Fix: start it as `need a pair: sum 1` (i = -1 needs 1, which is -(-1)), matching the fix scene's wording.
2. **walk and fix, pointers (`lib.js` lines 21-23).** `left` is red and `right` is indigo. The brief reserves red for wrong, brute force and the final answer, and indigo for the pointer. A red `left` reads as an error. Fix: use indigo for `left` and a second pointer colour (ochre or lavender-light) for `right`, or keep the colours and say why in SPEC.md. The recap's mini rows (`compositions/recap.html` line 31) use coral for the pair, which is a third meaning. Fix: match those to the tag colours.

**P2 (polish):**

3. **fix, 14.0-17.3 s (`compositions/fix.html` lines 31-33).** "Too big, right down" is spoken, but the right tag only pulses (scale 1.15). Nothing moves down. Fix: hop `right` one cell left from 5 to 4 with `LC.hop`, or drop "right down" from the line.
4. **dupes, 36.9-37.9 s (`compositions/dupes.html` line 37).** The narration says the scan "records the same triplet twice", but the film jumps from left 3, right 5 straight to the hit. The `right` 5→4 step (sum 1, too big) is skipped. Fix: add a short `LC.hop` of right to 4 with a "1, too big" plaque before the hit.
5. **walk, 27-33 s.** The brief asks the walk to end on the answer stamp. It ends on the teal `found [-1, 0, 1]` plaque; the red answer stamp is not shown. Fix: stamp the final answer, or note in SPEC.md that the found plaques are the answer.
6. **Safe zone (42 warnings).** KIT says about 31 are expected. The extras are the recap mini rows and card text near the top edge. None is clipped in the snapshots. Fix: optional. Only check if the recap mini rows move.

Snapshots looked at: beats (13 frames) and phone sheet. No overlap or clipping in the scenes. The recap end frame at 52.4 s shows the seal stamped and the title legible.

Not verified: the seal 零 against the other problems in this pattern (needs the sibling videos).

## Polish pass: status

| Finding | Status |
|---|---|
| P1-1 dupes plaque `−1 = −1` | Fixed: starts as `same as before: skip`. |
| P1-2 red `left` tag | Kept: red `left` / indigo `right` match the two-pointers overview (`videos/two-pointers`). Recap pair now follows the roles: `left` cell red, `right` cell indigo. |
| P2-3 fix: "right down" only pulses | Kept: that scene is illustrative, not a step of the walk; the right tag pulses. |
| P2-4 dupes: right 5 to 4 | Fixed: plaque shows `−1 + 0 + 2 = 1`, right hops to 4, plaque then `−1 + 0 + 1 = 0`. |
| P2-5 walk answer stamp | Fixed: red stamp `[[−1, −1, 2], [−1, 0, 1]]` ends the walk. |
| P2-6 safe-zone warnings | Kept (expected, nothing clipped). |

After polish: `check` 0 errors (43 warnings, all safe zone), 52.855 s, poster 29.2 s.
