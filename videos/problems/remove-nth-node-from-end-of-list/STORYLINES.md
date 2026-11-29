# Remove Nth Node From End of List: storylines

Picked: **A**. Example is the article's own: `[1, 2, 3, 4, 5]`, `n = 2` -> `[1, 2, 3, 5]` (dummy + 5 nodes = 6 tiles, fits).
Seal 距 means "distance, gap": the whole trick is a fixed gap of `n` between `fast` and `slow`.

- **A. The gap** (picked). Hook: two passes (count, then walk back) versus one. I: dummy head, fast moves n ahead. II: both move together, slow stops before 4, relink. III: removing the head with no dummy leaves slow nothing to stand on; with a dummy it works (`[1, 2]`, n = 2 -> `[2]`). Recap: gap, together, dummy, O(n)/O(1).
- **B. Ruler on the list.** Treat the gap as a ruler slid along the list. Pretty, but "ruler" is not in the article.
- **C. Off-by-one focus.** Spend chapter II on the `while fast.next` stop condition. Rejected: the article's headline idea is the gap; the stop condition is one bullet.

## Hand trace

`solution.py`, head = [1,2,3,4,5], n = 2. List: dummy(0) -> 1 -> 2 -> 3 -> 4 -> 5 -> None.
1. `fast = slow = dummy`.
2. Loop n = 2 times: fast -> 1, fast -> 2. Gap of 2 (slow on dummy, fast on node 2).
3. `fast.next` (3) exists: fast 3, slow 1.
4. `fast.next` (4) exists: fast 4, slow 2.
5. `fast.next` (5) exists: fast 5, slow 3.
6. `fast.next` is None: stop. fast on last node 5, slow on 3.
7. `slow.next = slow.next.next`: 3 -> 4 becomes 3 -> 5. Node 4 removed.
8. Return `dummy.next` = 1: [1, 2, 3, 5]. Correct.

Trap, head = [1,2], n = 2: fast = slow = dummy; loop: fast 1, fast 2; `fast.next` None, no walk; slow still on dummy;
`dummy.next = dummy.next.next` = 2; return `dummy.next` = [2]. Correct (head removed).
