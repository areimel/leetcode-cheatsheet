# Linked List Cycle: storylines

Picked: **A**. Example is the article's own `3 -> 2 -> 0 -> -4 -> (back to 2)` (4 nodes, fits on screen), answer `true`.
Seal 輪 means "ring, loop": the cycle is a ring and the two runners chase round it.

- **A. Two runners on a ring** (picked). Hook: a hash set remembers every node, O(n) space; promise two pointers in O(1). I: slow one step, fast two, fast gains one per turn. II: walk the 4-node list until both land on -4. III: compare nodes, not values (`[1, 1, 1]` has no cycle). Recap: three rows plus time and space.
- **B. The set of footprints.** Dwell on the visited set filling up, then replace it with two pointers. Rejected: spends the film on the approach we are replacing.
- **C. The null checks.** Centre on `fast and fast.next` and the empty list. Rejected: it is a guard, not the idea; the article lists it as one of four pitfalls.

## Hand trace

`solution.py`: `slow = fast = head; while fast and fast.next: slow = slow.next; fast = fast.next.next; if slow is fast: return True; return False`.
Nodes: A=3, B=2, C=0, D=-4; D.next = B.

| Step | check (fast, fast.next) | slow | fast | slow is fast? |
|---|---|---|---|---|
| start | | A (3) | A (3) | |
| turn 1 | A, B ok | B (2) | C (0) | no |
| turn 2 | C, D ok | C (0) | B (2) (C.next=D, D.next=B) | no |
| turn 3 | B, C ok | D (-4) | D (-4) (B.next=C, C.next=D) | yes, return True |

Answer: true. Trap example: `[1,1,1]`, no cycle: comparing values would match at turn 1 (slow=2nd, fast=3rd, both 1) and wrongly say true; `is` differs; fast then has fast.next = null and returns false.
