# Reverse Linked List: storylines

Picked: **A**. Seal 逆 means "reverse, backwards": the whole problem is turning every arrow
the other way. Example is the article's own list `1 -> 2 -> 3 -> 4 -> 5` (5 nodes, fits one row).
The hook's waste is the article's: you can't walk backwards, so copying values into an array
and back costs O(n) extra space.

- **A. Flip the arrows in place** (picked). Hook: array copy costs O(n) space. I: reversing = every `next` points back; `prev` starts as `None`. II: walk 1..5, save next, point at prev, step; last prev is the head. III: pointing at prev before saving next loses the rest; save first, return `prev`. Recap: three rows plus time and space.
- **B. Recursion on the way back up.** Show the call stack unwinding and flipping arrows. Rejected: the article says it costs O(n) stack space and the iterative one is the one to write.
- **C. Empty and single-node lists.** Dwell on the no-special-case edge cases. Rejected: too thin to carry a walk; it fits a chapter bullet, not the film.

## Hand trace

Code: `head.next, prev, head = prev, head, head.next` (right side is read first, then assigned).
Start: `prev = None`, `head = 1`. List `1 -> 2 -> 3 -> 4 -> 5 -> None`.

| Step | save next | flip | prev after | head after |
|---|---|---|---|---|
| 1 | next = 2 | 1.next = None | 1 | 2 |
| 2 | next = 3 | 2.next = 1 | 2 | 3 |
| 3 | next = 4 | 3.next = 2 | 3 | 4 |
| 4 | next = 5 | 4.next = 3 | 4 | 5 |
| 5 | next = None | 5.next = 4 | 5 | None |

Loop ends (`head` is None). Return `prev` = node 5: `5 -> 4 -> 3 -> 2 -> 1 -> None`. Matches the article.
Trap (III): doing `head.next = prev` first at node 1 leaves nothing pointing to 2, so 2-5 are lost.
