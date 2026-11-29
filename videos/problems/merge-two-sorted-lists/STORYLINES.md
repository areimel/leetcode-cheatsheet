# Merge Two Sorted Lists: storylines

Picked: **A**. Seal 合 means "merge, join, fit together". Example is the article's own:
`list1 = [1, 2, 4]`, `list2 = [1, 3, 4]` -> `[1, 1, 2, 3, 4, 4]` (6 cells, two rows of 3).
The article gives no brute force, so the hook uses its own framing: creating new nodes
"works but wastes O(n + m) space and misses the point".

- **A. Relink, don't copy** (picked). Hook: two sorted rows, new-nodes copy wastes space. I: smallest value is at one of two fronts; a dummy head removes the first-node question. II: compare fronts, attach smaller, ending on the leftover 4 and `dummy.next`. III: forgetting the leftover loses the last 4. Recap: three rows plus time and space.
- **B. Zipper.** Two lists as the two sides of a zipper that meet in one chain. Charming, but the metaphor is not in the article.
- **C. Merge sort first.** Open on merge sort and show this as its merge step. Rejected: Sort List is a variation, and the article only mentions merge sort in passing.

## Hand trace

Nodes: list1 = a1, a2, a4; list2 = b1, b3, b4 (letter = list, number = value).
Start: dummy = tail; list1 = a1, list2 = b1.

| Step | list1 front | list2 front | Swap? | Attach | After |
|---|---|---|---|---|---|
| 1 | a1 (1) | b1 (1) | no (1 < 1 false) | a1 | tail = a1, list1 = a2 |
| 2 | a2 (2) | b1 (1) | yes (1 < 2) -> list1 = b1, list2 = a2 | b1 | tail = b1, list1 = b3 |
| 3 | b3 (3) | a2 (2) | yes -> list1 = a2, list2 = b3 | a2 | tail = a2, list1 = a4 |
| 4 | a4 (4) | b3 (3) | yes -> list1 = b3, list2 = a4 | b3 | tail = b3, list1 = b4 |
| 5 | b4 (4) | a4 (4) | no (4 < 4 false) | b4 | tail = b4, list1 = None |

Loop ends (list1 is None). `tail.next = None or a4` = a4 (the leftover 4, from list2).
Return `dummy.next`: a1 -> b1 -> a2 -> b3 -> b4 -> a4 = **[1, 1, 2, 3, 4, 4]**. Matches the article.
Attach order by value: 1, 1, 2, 3, 4 (loop), then 4 (leftover) = "1, 1, 2, 3, and then a 4" then "the leftover 4".
Chapter III failure: skip the leftover and `tail.next` stays `None` after b4, so the result is [1, 1, 2, 3, 4], missing a4.
