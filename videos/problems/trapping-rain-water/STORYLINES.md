# Trapping Rain Water: storylines

Picked: **A**. Shape follows PROBLEM-BRIEF: I key insight, II walk the example, III watch out.
Example `height = [2, 0, 4, 0, 3]` (answer 5, checked against `solution.py`): smaller than the article's
`[4, 2, 0, 3, 2, 5]`, and unlike it, both pointers move. Seal 雨 means "rain": the water that stays between the bars.

- **A. The limit, the walk, max first** (picked). Hook: five bars, prefix arrays cost O(n) space, two pointers need none. I: a bar holds the lower of its tallest walls minus itself; the shorter side's running max is that limit. II: walk `[2, 0, 4, 0, 3]`, left twice then right twice, total 5. III: watch out "update the max before computing water": adding first gives 0 - 2 = -2. Recap: three rows plus time and space.
- **B. Moving the taller side.** Watch-out III shows the wrong pointer move. Rejected: the failure takes several steps to show on a five-bar row, while the stale max fails on the very first bar.
- **C. Prefix arrays versus pointers.** Two extra rows beside the bars, then collapse them into two numbers. Rejected: too much for the diagram zone, and the article gives the pointer version as the answer.

## Hand trace

`height = [2, 0, 4, 0, 3]`, `left = 0, right = 4, left_max = right_max = 0, water = 0`.
solution.py: if `h[left] < h[right]`: update `left_max`, add `left_max - h[left]`, `left += 1`; else the same on the right.

| step | l | r | h[l] vs h[r] | branch | max updated | added | water |
|---|---|---|---|---|---|---|---|
| 1 | 0 | 4 | 2 < 3 | left | left_max 2 | 2 - 2 = 0 | 0 |
| 2 | 1 | 4 | 0 < 3 | left | left_max 2 | 2 - 0 = 2 | 2 |
| 3 | 2 | 4 | 4 < 3 no | right | right_max 3 | 3 - 3 = 0 | 2 |
| 4 | 2 | 3 | 4 < 0 no | right | right_max 3 | 3 - 0 = 3 | 5 |
| end | 2 | 2 | left == right, loop ends | | | | **5** |

Cross-check by the formula `min(left max, right max) - height`: bar 1: min(2, 4) - 0 = 2; bar 3: min(4, 3) - 0 = 3; the others 0. Total 5.
Prefix arrays shown in the hook: `left_max = [2, 2, 4, 4, 4]`, `right_max = [4, 4, 4, 3, 3]`.

## Trap trace (Watch out: update the max before computing water)

Same input, first step (`left = 0`, `h[0] = 2`, `left_max = 0`).
- Wrong order (add, then update): `water += left_max - h[0] = 0 - 2 = -2`. Negative water.
- Article's order (update, then add): `left_max = max(0, 2) = 2`, `water += 2 - 2 = 0`. Correct; this is step 1 above.

## Decisions kept on purpose (polish pass)
- Hook contrasts prefix arrays (O(n) space) with two pointers instead of brute force and n squared. The article frames the waste this way (two prefix arrays, then "to get O(1) space"), and says nothing about brute force, so the video cannot claim it.
- The `left` tag is red and `right` is indigo, matching the two-pointers overview video (`videos/two-pointers/lib.js`). Red here means "left", not "wrong"; wrong is shown by a red bar, a strike and the red stamp.
