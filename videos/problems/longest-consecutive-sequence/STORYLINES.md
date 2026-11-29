# Longest Consecutive Sequence: storylines

Picked: **A**. One input, the article's own `nums = [100, 4, 200, 1, 3, 2]` (answer 4, the run
1, 2, 3, 4). Seal 連 means "to connect, in a row, continuous": the numbers that follow each other.

- **A. Only start at the start** (built). Hook: counting a run from every number re-walks it, n squared. I: put numbers in a set, a start is a number whose x - 1 is missing. II: walk the set, skip non-starts, walk the one real run. III: drop the start check and 2 re-walks 3 and 4. Recap: hash set, find the start, walk the run.
- **B. Sorting is banned.** Hook shows sorting as the easy answer and its O(n log n) cost versus the O(n) the problem demands; then set, start, walk. Matches the article's first sentence but spends the hook on a non-solution.
- **C. Count the touches.** Each number is stepped on at most twice (outer loop, run). Chapters count touches per cell with small tallies. Explains the O(n) proof well, but tallies on six cells are busy and it needs a counter piece.
