# Binary Search: storylines

Picked: **A**. All three use the kit's woodblock look. Seal 半 ("half").
Worked example: the Binary Search article's `nums = [-1, 0, 3, 5, 9, 12]`, `target = 9` → index 4.

- **A. Halving the row** (picked). Hook: a left-to-right scan checks cell after cell and ignores that the row is sorted. Three cards: keep `lo`/`hi` and look at the middle, drop the half that cannot hold 9 (`lo = mid + 1`), then the same row as a yes/no test `nums[i] ≥ 9` (F F F F T T) to show the "first true" form behind minimum speed and first bad version. One row, one target, start to finish.
- **B. The rotated row.** Use Search in Rotated Sorted Array (`[4, 5, 6, 7, 0, 1, 2]`, target 0): each chapter finds the sorted half, checks the range, discards. Shows the harder case, but skips the plain template a first-time viewer needs.
- **C. Guess the answer.** Koko Eating Bananas framing: guess a speed, test it, halve the range of speeds. Best for "binary search on the answer", but the article gives no concrete piles, so every number would be invented.
