# Top K Frequent Elements: storylines

Picked: **A**. One input, `nums = [1, 1, 1, 2, 2, 3]`, `k = 2` (answer `[1, 2]`), taken from the
article. Seal 頻 means "frequent / frequency": the whole problem is ranking numbers by how often
they appear.

- **A. The count is the address** (built). Hook: counting is easy, ranking by sorting costs n log n. I: counts never exceed n, so use the count as a bucket index. II: walk buckets from n down, take numbers, stop at k. III: make n + 1 buckets (tiny input `[4, 4]` shows the crash and the fix). Recap: three rows, then O(n) time and space.
- **B. Heap first.** Hook with the min-heap of size k (O(n log k)) as the "good answer", then bucket sort as the upgrade. Matches how the article tells the interview story, but a heap needs a picture the kit does not have.
- **C. The stop check.** Same walk, but the Watch-out chapter is "check k inside the inner loop" with a bucket holding two numbers. Needs a second input and the walk is already the whole of chapter II.
