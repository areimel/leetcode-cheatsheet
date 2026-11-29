# Binary Search: storylines

Picked: **A**. Example is the article's own `nums = [-1, 0, 3, 5, 9, 12]`, `target = 9` (answer `4`, six
cells). The pattern overview (`videos/binary-search/`) already runs this array, so this film stays on the
problem itself: inclusive `[lo, hi]`, rule out half, and the `lo <= hi` trap, shown on the one-cell
row `[5]`, target 5. Seal 中 means "middle": every step looks at `mid`.

- **A. Look in the middle** (picked). Hook: a scan is O(n) and ignores the sort. I: keep an inclusive range, the middle rules out one side. II: two looks, mid 2 then mid 4, return 4. III: with `lo < hi` a one-cell range `[5]` is never checked; use `lo <= hi`. Recap: three rows plus time and space.
- **B. Twenty questions.** Guess a number and hear higher or lower. Familiar, but the article never uses the game, and "log2(n)" is its only count.
- **C. Missing target.** Walk target 2 to `-1` (the article's second example). Rejected: it takes three looks and ends on an empty range, a worse picture than a found answer for a first watch.

## Hand trace

`solution.py`: `lo, hi = 0, len(nums) - 1`; `while lo <= hi`; `mid = lo + (hi - lo) // 2`;
hit returns `mid`; `nums[mid] < target` -> `lo = mid + 1`; else `hi = mid - 1`; fall out returns `-1`.

`nums = [-1, 0, 3, 5, 9, 12]`, `target = 9`:

| Step | lo | hi | mid | nums[mid] | Action |
|---|---|---|---|---|---|
| 1 | 0 | 5 | 0 + 5 // 2 = 2 | 3 | 3 < 9, so `lo = 3`; cells 0-2 ruled out |
| 2 | 3 | 5 | 3 + 2 // 2 = 4 | 9 | equals target, return 4 |

Final answer: **4**. Two looks.

Trap, `nums = [5]`, `target = 5`: `lo = 0`, `hi = 0`. With `while lo < hi` the test `0 < 0` is false, the
loop never runs and it returns `-1` (wrong). With `while lo <= hi`: `0 <= 0`, `mid = 0`,
`nums[0] == 5`, return 0 (right).
