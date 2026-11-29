# Search in Rotated Sorted Array: storylines

Picked: **A**. The article's own example, `nums = [4, 5, 6, 7, 0, 1, 2]`, `target = 0` (answer 4, 7 cells),
walks in three iterations. Trap: `[3, 1]`, target 1, from "Watch out for" (the `<=`). Seal 転 means
"turn, rotate": the array has been turned at a pivot, and the search must cope with the turn.

- **A. One half is always sorted** (picked). Hook: plain binary search fails on a rotated row, O(log n) required. I: the rotation point lies in one half only, so the other is sorted. II: check whether target is in the sorted half's range; walk to index 4. III: `<` vs `<=` on `[3, 1]`. Recap: three rows plus time and space.
- **B. Find the pivot first.** Binary search for the minimum, then search the right side. Rejected: the article says no pivot-finding pre-pass is needed.
- **C. Two sorted staircases.** Draw the array as two ascending runs and ask which run the target belongs to. Nice picture, but it implies a split the article never makes; the article reasons per half around mid.

## Hand trace

`solution.py` on `[4, 5, 6, 7, 0, 1, 2]`, target 0:
1. lo=0, hi=6, mid=3, nums[mid]=7 != 0. nums[lo]=4 <= 7: left [0,3] sorted. 4 <= 0 < 7? No -> lo = 4.
2. lo=4, hi=6, mid=5, nums[mid]=1 != 0. nums[lo]=0 <= 1: left [4,5] sorted. 0 <= 0 < 1? Yes -> hi = 4.
3. lo=4, hi=4, mid=4, nums[mid]=0 == target -> return 4.

Answer: 4.

Trap, `[3, 1]`, target 1:
- With `<=`: lo=0, hi=1, mid=0, nums[mid]=3 != 1. 3 <= 3: left sorted. 3 <= 1 < 3? No -> lo = 1. Then mid=1, nums[1]=1 == target -> return 1.
- With `<`: 3 < 3 false -> treated as right half sorted: 3 < 1 <= 1? 3 < 1 false -> hi = mid - 1 = -1. Loop ends, returns -1 (wrong).
